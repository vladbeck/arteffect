import type { Quaternion, Vector3 } from 'three';
import { CFG } from '../config';
import { forwardOf, radToDeg, wrapDeg, yawOf } from '../util';

/** Куда игрок уже смотрел. Только направления, без изображений. */
export class Gaze {
  readonly seen: Vector3[] = [];

  /** Запоминает направление, если в эту сторону ещё не смотрели. */
  offer(q: Quaternion, speed: number, force = false) {
    const c = CFG.calibration;
    if (!force && speed > c.maxSpeed) return;
    const dir = forwardOf(q);
    if (this.seen.every((d) => radToDeg(d.angleTo(dir)) >= c.stepDeg)) this.seen.push(dir);
  }

  /** Сколько направлений смотрит в эту сторону. */
  coverage(yaw: number, within: number) {
    return this.seen.filter((d) => Math.abs(wrapDeg(yawOf(d) - yaw)) < within).length;
  }

  clear() {
    this.seen.length = 0;
  }
}
