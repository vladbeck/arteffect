// Что видит страница: камера телефона или фото на Mac. Скопировано из игры и упрощено.
// Кадр живёт только в памяти.
import { mul, slerp } from './hang.js';

const WANT = { audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } };

/** Камера в готовый <video>. Бросает 'insecure' | 'denied' | 'missing'. */
export async function openCamera(video) {
  if (!window.isSecureContext || !navigator.mediaDevices) throw 'insecure';
  const connect = async () => {
    video.srcObject = await navigator.mediaDevices.getUserMedia(WANT);
    await video.play();
    const until = performance.now() + 5000;
    while (!video.videoWidth) {
      if (performance.now() > until) throw new Error('no frames');
      await new Promise((r) => setTimeout(r, 40));
    }
  };
  try {
    await connect();
  } catch (e) {
    throw e?.name === 'NotAllowedError' ? 'denied' : 'missing';
  }
  // iOS гасит камеру, когда вкладка уходит в фон.
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState !== 'visible') return;
    try {
      const track = video.srcObject?.getVideoTracks()[0];
      if (!track || track.readyState === 'ended') await connect(); else await video.play();
    } catch { /* следующая попытка при следующем возвращении */ }
  });
  return { image: video, get w() { return video.videoWidth || 720; }, get h() { return video.videoHeight || 1280; } };
}

export const photoEye = (bitmap) => ({ image: bitmap, w: bitmap.width, h: bitmap.height, still: true });

/** Часть кадра, которая видна на экране с такими пропорциями. */
export function visible(eye, aspect) {
  const w = Math.min(eye.w, eye.h * aspect), h = w / aspect;
  return { x: (eye.w - w) / 2, y: (eye.h - h) / 2, w, h };
}

export function sheet(w, h, read = false) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: read });
  g.imageSmoothingQuality = 'high';
  return g;
}

/** Восемь раз в секунду: закрыта ли камера и меняется ли кадр. Пороги из игры. */
export class Watch {
  closed = false; luma = 0.5; detail = 0.1; change = 0; usual = 0.4;
  #wait = 0; #shut = 0; #open = 0; #last = null;
  #half = sheet(128, 128, true); #small = sheet(32, 32, true);

  update(eye, dt) {
    if ((this.#wait -= dt) > 0) return;
    const n = 32, step = 0.125;
    this.#wait = Math.max(this.#wait + step, 0);
    // В два шага: Safari при сильном уменьшении берёт отдельные точки, и шум мешает.
    this.#half.drawImage(eye.image, 0, 0, eye.w, eye.h, 0, 0, 128, 128);
    this.#small.drawImage(this.#half.canvas, 0, 0, n, n);
    const d = this.#small.getImageData(0, 0, n, n).data, lum = new Float32Array(n * n), sum = [0, 0, 0];
    for (let i = 0; i < n * n; i++) {
      const [r, g, b] = [d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255];
      sum[0] += r; sum[1] += g; sum[2] += b;
      lum[i] = r * 0.299 + g * 0.587 + b * 0.114;
    }
    this.luma = lum.reduce((a, b) => a + b) / (n * n);
    let edges = 0;
    for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
      const i = y * n + x;
      edges += Math.abs(lum[i] - (lum[i - 1] + lum[i + 1] + lum[i - n] + lum[i + n]) / 4);
    }
    this.detail = edges / (n - 2) ** 2;
    if (this.#last) this.change = lum.reduce((s, v, i) => s + Math.abs(v - this.#last[i]), 0) / (n * n);
    this.#last = lum;

    const slack = this.closed ? 1.35 : 1, [r, g, b] = sum;
    const reddish = r > 1.5 * g && r > 1.5 * b;
    const dim = this.luma < Math.min(0.1, this.usual * 0.45) * slack;
    const flat = this.detail < 0.007 * slack && (reddish || this.luma < Math.min(0.3, this.usual * 0.6));
    if (dim || flat) { this.#shut += step; this.#open = 0; } else {
      this.#open += step; this.#shut = 0;
      if (!this.closed) this.usual += (this.luma - this.usual) * 0.05;
    }
    if (this.#shut >= 0.25) this.closed = true;
    if (this.#open >= 0.25) this.closed = false;
  }
}

/** Датчики: скорость поворота и крен вправо-влево. */
export class Motion {
  ready = false; speed = 0; lean = 0;
  /** Поворот камеры в мире, сглаженный. Нет датчиков: null. */
  view = null;
  #q = null; #last = null;

  /** Вызывать прямо в нажатии: iOS требует жест. */
  ask() {
    const D = window.DeviceOrientationEvent;
    return D?.requestPermission ? D.requestPermission().catch(() => 'denied') : Promise.resolve('granted');
  }
  listen() { addEventListener('deviceorientation', this.#on); }

  #on = (e) => {
    if (e.alpha === null || e.beta === null || e.gamma === null) return;
    const R = Math.PI / 360, [a, b, c] = [e.alpha * R, e.beta * R, e.gamma * R];
    const [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
    this.#q = [ca * cb * cc - sa * sb * sc, ca * sb * cc - sa * cb * sc, ca * cb * sc + sa * sb * cc, ca * sb * sc + sa * cb * cc];
    this.ready = true;
    // Где верх в осях телефона. Так крен верен и для лежащего, и для стоящего телефона.
    const up = [-Math.cos(2 * b) * Math.sin(2 * c), Math.sin(2 * b)];
    const t = ((screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI) / 180;
    const right = up[0] * Math.cos(t) - up[1] * Math.sin(t);
    this.lean = (-Math.asin(Math.max(-1, Math.min(1, right))) * 180) / Math.PI;
  };

  update(dt) {
    if (!this.#q || dt <= 0) return;
    if (this.#last) {
      const dot = Math.min(1, Math.abs(this.#q.reduce((s, v, i) => s + v * this.#last[i], 0)));
      this.speed += ((2 * Math.acos(dot) * 180) / Math.PI / dt - this.speed) * (1 - Math.exp(-dt / 0.14));
    }
    this.#last = this.#q;
    // Экран мог лечь на бок: поворот вокруг оси взгляда.
    const h = -((screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI) / 360, q = mul(this.#q, [Math.cos(h), 0, 0, Math.sin(h)]);
    // Стоит: гасим дрожь датчика. Движется: идём следом без отставания.
    this.view = this.view ? slerp(this.view, q, 1 - Math.exp(-dt / (this.speed > 25 ? 0.018 : 0.07))) : q;
  }
}
