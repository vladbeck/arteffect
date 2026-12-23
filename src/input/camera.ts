import { LinearFilter, Texture, VideoTexture, type Quaternion } from 'three';
import { CFG } from '../config';

/** Источник изображения: настоящая камера или нарисованный двор. */
export interface Eye {
  readonly image: HTMLVideoElement | HTMLCanvasElement;
  readonly texture: Texture;
  readonly width: number;
  readonly height: number;
  /** На сколько секунд изображение отстаёт от датчиков. */
  readonly lag: number;
  update(q: Quaternion, time: number): void;
}

export type CameraError = 'cameraDenied' | 'cameraMissing' | 'insecure';

const WANT: MediaStreamConstraints = {
  audio: false,
  video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
};

export class PhoneEye implements Eye {
  readonly image = document.createElement('video');
  texture!: Texture;
  get lag() {
    return CFG.sensors.videoLag;
  }

  get width() {
    return this.image.videoWidth || 720;
  }
  get height() {
    return this.image.videoHeight || 1280;
  }

  static async open(): Promise<PhoneEye> {
    if (!window.isSecureContext || !navigator.mediaDevices) throw 'insecure' satisfies CameraError;
    const eye = new PhoneEye();
    const v = eye.image;
    v.muted = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    // Safari может остановить видео, которого нет в документе.
    v.className = 'eye';
    document.body.append(v);
    try {
      await eye.connect();
    } catch (e) {
      v.remove();
      throw (e as DOMException)?.name === 'NotAllowedError' ? 'cameraDenied' : 'cameraMissing';
    }
    eye.texture = new VideoTexture(v);
    eye.texture.minFilter = eye.texture.magFilter = LinearFilter;
    eye.texture.generateMipmaps = false;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') void eye.wake();
    });
    return eye;
  }

  update() {}

  private async connect() {
    const stream = await navigator.mediaDevices.getUserMedia(WANT);
    this.image.srcObject = stream;
    await this.image.play();
    const until = performance.now() + 5000;
    while (!this.image.videoWidth) {
      if (performance.now() > until) throw new Error('no frames');
      await new Promise((r) => setTimeout(r, 40));
    }
  }

  /** iOS гасит камеру, когда вкладка уходит в фон. */
  private async wake() {
    try {
      const track = (this.image.srcObject as MediaStream | null)?.getVideoTracks()[0];
      if (!track || track.readyState === 'ended') await this.connect();
      else await this.image.play();
    } catch {
      /* следующая попытка при следующем возвращении на страницу */
    }
  }
}
