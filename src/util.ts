import { MathUtils, Quaternion, Vector3 } from 'three';

export const { clamp, lerp, smoothstep, degToRad, radToDeg } = MathUtils;

/** Доля пути к цели за dt при постоянной времени tau. */
export const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);

/** Направление по азимуту (вправо положительный) и высоте. */
export function dirFrom(yawDeg: number, pitchDeg: number, out = new Vector3()) {
  const y = degToRad(yawDeg);
  const p = degToRad(pitchDeg);
  return out.set(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
}
export const yawOf = (d: Vector3) => radToDeg(Math.atan2(d.x, -d.z));
export const pitchOf = (d: Vector3) => radToDeg(Math.asin(clamp(d.y, -1, 1)));
export const forwardOf = (q: Quaternion, out = new Vector3()) => out.set(0, 0, -1).applyQuaternion(q);
export const wrapDeg = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

/** Видимая часть кадра при заполнении экрана без полей. */
export function visibleRect(w: number, h: number, aspect: number) {
  const src = w / h;
  if (src > aspect) {
    const vw = h * aspect;
    return { x: (w - vw) / 2, y: 0, w: vw, h };
  }
  const vh = w / aspect;
  return { x: 0, y: (h - vh) / 2, w, h: vh };
}

/** iPhone и iPad: `standalone` есть только у них. */
export const apple = navigator.maxTouchPoints > 0 && 'standalone' in navigator;
/** Игра открыта с иконки, без панелей браузера. */
export const fromIcon =
  matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (apple && !!(navigator as { standalone?: boolean }).standalone);
