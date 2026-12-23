import { CFG } from './config';
import type { Eye } from './input/camera';
import { clamp, visibleRect } from './util';

type RGB = [number, number, number];

export function rgbToHsv(r: number, g: number, b: number): RGB {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return [(h * 60 + 360) % 360, max ? d / max : 0, max];
}

export function hsvToRgb(h: number, s: number, v: number): RGB {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)];
}

export function inHue(h: number, [lo, hi]: [number, number]) {
  return lo <= hi ? h >= lo && h <= hi : h >= lo || h <= hi;
}

/** Чуть усиливает найденный оттенок: он остаётся собой, но держится на фоне неба. */
export function enrich([r, g, b]: RGB): RGB {
  const [h, s, v] = rgbToHsv(r, g, b);
  return hsvToRgb(h, clamp(s * 1.3, 0.66, 0.9), clamp(v * 1.2, 0.5, 0.88));
}

/** Смотрит в кадр восемь раз в секунду: цвет в центре и закрыта ли камера. */
export class Vision {
  fraction = 0;
  color: RGB = [0.5, 0.5, 0.5];
  /** Оттенок, насыщенность, яркость центра (для отладки). */
  center: RGB = [0, 0, 0];
  luma = 0.5;
  detail = 0.1;
  average: RGB = [0.5, 0.5, 0.5];
  /** Обычная яркость места, пока камера открыта. */
  usual = 0.4;
  closed = false;
  /** Номер искомого цвета или -1. */
  target = -1;

  private wait = 0;
  private closedFor = 0;
  private openFor = 0;
  private readonly half = make(128);
  private readonly small = make(CFG.color.size);

  /** Возвращает true, когда появилась новая проба. */
  update(eye: Eye, aspect: number, dt: number): boolean {
    this.wait -= dt;
    if (this.wait > 0) return false;
    const step = 1 / CFG.color.sampleHz;
    this.wait = Math.max(this.wait + step, 0);
    this.whole(eye, step);
    this.middle(eye, aspect);
    return true;
  }

  private read(eye: Eye, x: number, y: number, w: number, h: number) {
    const n = CFG.color.size;
    // В два шага: Safari при сильном уменьшении берёт отдельные точки, и шум мешает.
    this.half.drawImage(eye.image, x, y, w, h, 0, 0, 128, 128);
    this.small.drawImage(this.half.canvas, 0, 0, 128, 128, 0, 0, n, n);
    return this.small.getImageData(0, 0, n, n).data;
  }

  private whole(eye: Eye, step: number) {
    const n = CFG.color.size;
    const d = this.read(eye, 0, 0, eye.width, eye.height);
    const sum = [0, 0, 0];
    const lum = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) {
      const r = d[i * 4] / 255;
      const g = d[i * 4 + 1] / 255;
      const b = d[i * 4 + 2] / 255;
      sum[0] += r;
      sum[1] += g;
      sum[2] += b;
      lum[i] = r * 0.299 + g * 0.587 + b * 0.114;
    }
    this.average = [sum[0] / (n * n), sum[1] / (n * n), sum[2] / (n * n)];
    this.luma = lum.reduce((a, b) => a + b, 0) / (n * n);
    // Лапласиан: плавный перепад света через ладонь деталью не считается.
    let edges = 0;
    for (let y = 1; y < n - 1; y++)
      for (let x = 1; x < n - 1; x++) {
        const i = y * n + x;
        edges += Math.abs(lum[i] - (lum[i - 1] + lum[i + 1] + lum[i - n] + lum[i + n]) / 4);
      }
    this.detail = edges / ((n - 2) * (n - 2));

    const c = CFG.dark;
    const slack = this.closed ? 1.35 : 1;
    const [r, g, b] = this.average;
    const reddish = r > 1.5 * g && r > 1.5 * b;
    const dim = this.luma < Math.min(c.luma, this.usual * c.lumaOfUsual) * slack;
    const flat = this.detail < c.detail * slack && (reddish || this.luma < Math.min(c.wallLuma, this.usual * 0.6));
    if (dim || flat) {
      this.closedFor += step;
      this.openFor = 0;
    } else {
      this.openFor += step;
      this.closedFor = 0;
      if (!this.closed) this.usual += (this.luma - this.usual) * 0.05;
    }
    if (this.closedFor >= c.closeAfter) this.closed = true;
    if (this.openFor >= c.openAfter) this.closed = false;
  }

  private middle(eye: Eye, aspect: number) {
    const v = visibleRect(eye.width, eye.height, aspect);
    const side = Math.min(v.w, v.h) * CFG.color.region;
    const d = this.read(eye, v.x + (v.w - side) / 2, v.y + (v.h - side) / 2, side, side);
    const want = CFG.color.ranges[this.target];
    const all = [0, 0, 0];
    const hit = [0, 0, 0];
    let hits = 0;
    const count = d.length / 4;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255;
      const g = d[i + 1] / 255;
      const b = d[i + 2] / 255;
      all[0] += r;
      all[1] += g;
      all[2] += b;
      if (!want) continue;
      const [h, s, val] = rgbToHsv(r, g, b);
      if (s >= want.sat && val >= want.val && inHue(h, want.hue)) {
        hits++;
        hit[0] += r;
        hit[1] += g;
        hit[2] += b;
      }
    }
    this.center = rgbToHsv(all[0] / count, all[1] / count, all[2] / count);
    this.fraction = hits / count;
    if (hits) this.color = [hit[0] / hits, hit[1] / hits, hit[2] / hits];
  }
}

function make(size: number) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingQuality = 'high';
  return g;
}
