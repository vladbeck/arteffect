import { Euler, Quaternion, Vector3 } from 'three';
import { CFG } from '../config';
import { clamp, degToRad, ease, forwardOf, radToDeg } from '../util';

export type MotionResult = 'ok' | 'denied' | 'missing';

/** Поворот телефона (или мыши) как сглаженный кватернион. Вперёд: -Z. */
export class Orientation {
  readonly q = new Quaternion();
  /** Скорость поворота, градусов в секунду. */
  speed = 0;

  private raw = new Quaternion();
  private lastRaw = new Quaternion();
  private yawFix = new Quaternion();
  private gotEvent = false;
  private primed = false;
  private euler = new Euler();
  private turn = new Quaternion();
  /** Взгляд поворачивает мышь, а не датчики. */
  get byMouse() {
    return this.mouse !== null;
  }
  private mouse: { yaw: number; pitch: number } | null = null;

  /** Вызывать прямо в обработчике нажатия: iOS требует жест. */
  requestPermission(): Promise<'granted' | 'denied'> {
    const D = window.DeviceOrientationEvent as unknown as
      | { requestPermission?: () => Promise<'granted' | 'denied'> }
      | undefined;
    if (!D?.requestPermission) return Promise.resolve('granted');
    return D.requestPermission().catch(() => 'denied' as const);
  }

  async listen(): Promise<MotionResult> {
    window.removeEventListener('deviceorientation', this.onEvent);
    window.addEventListener('deviceorientation', this.onEvent);
    const until = performance.now() + CFG.sensors.waitFirst * 1000;
    while (!this.gotEvent && performance.now() < until) await new Promise((r) => setTimeout(r, 50));
    return this.gotEvent ? 'ok' : 'missing';
  }

  useMouse(el: HTMLElement) {
    if (this.mouse) return;
    this.mouse = { yaw: 0, pitch: 0 };
    let from: { x: number; y: number } | null = null;
    let drag = false;
    el.addEventListener('pointerdown', (e) => (from = { x: e.clientX, y: e.clientY }));
    window.addEventListener('pointerup', () => {
      from = null;
      drag = false;
    });
    window.addEventListener('pointermove', (e) => {
      // Маленький сдвиг: это ещё касание, а не поворот.
      if (from && Math.hypot(e.clientX - from.x, e.clientY - from.y) > CFG.touch.slop) drag = true;
      if (drag) this.lookBy(-e.movementX * 0.14, e.movementY * 0.14);
    });
  }

  lookBy(yaw: number, pitch: number) {
    if (this.mouse) this.lookAt(this.mouse.yaw + yaw, this.mouse.pitch + pitch);
  }
  lookAt(yaw: number, pitch: number) {
    if (this.mouse) this.mouse = { yaw, pitch: clamp(pitch, -80, 80) };
  }

  /** Текущее направление становится азимутом 0. Компас не нужен. */
  setForward() {
    const f = forwardOf(this.raw);
    // Телефон лежит почти плашмя: берём направление его верхнего края.
    if (Math.abs(f.y) > 0.85) f.copy(new Vector3(0, f.y < 0 ? 1 : -1, 0).applyQuaternion(this.raw));
    this.yawFix.setFromAxisAngle(new Vector3(0, 1, 0), Math.atan2(f.x, -f.z));
    this.primed = false;
  }

  update(dt: number) {
    if (this.mouse) {
      this.euler.set(degToRad(this.mouse.pitch), degToRad(-this.mouse.yaw), 0, 'YXZ');
      this.raw.setFromEuler(this.euler);
    }
    if (dt > 0) {
      const now = radToDeg(this.raw.angleTo(this.lastRaw)) / dt;
      this.speed += (now - this.speed) * ease(dt, 0.14);
      this.lastRaw.copy(this.raw);
    }
    const target = this.turn.copy(this.yawFix).multiply(this.raw);
    if (!this.primed) {
      this.q.copy(target);
      this.primed = true;
      this.speed = 0;
      return;
    }
    const fast = clamp((this.speed - 5) / 40, 0, 1);
    const tau = CFG.sensors.smoothStill + (CFG.sensors.smoothFast - CFG.sensors.smoothStill) * fast;
    this.q.slerp(target, ease(dt, tau));
  }

  private static readonly tilt = new Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2);
  private static readonly z = new Vector3(0, 0, 1);

  private onEvent = (e: DeviceOrientationEvent) => {
    if (e.alpha === null || e.beta === null || e.gamma === null) return;
    const angle = screen.orientation?.angle ?? (window as { orientation?: number }).orientation ?? 0;
    this.euler.set(degToRad(e.beta), degToRad(e.alpha), degToRad(-e.gamma), 'YXZ');
    this.raw
      .setFromEuler(this.euler)
      .multiply(Orientation.tilt)
      .multiply(new Quaternion().setFromAxisAngle(Orientation.z, -degToRad(angle)));
    if (!this.gotEvent) {
      this.gotEvent = true;
      this.lastRaw.copy(this.raw);
    }
  };
}
