// Последняя сцена: картина отходит от экрана и повисает в мире. Мир: x, y по земле, z вверх. Камера смотрит вдоль своей -z.
import { Sculpture } from './space.js';

export const AWAY = 2.5, MOVE = 4;
const WIDE = 0.72, TALL = 0.68, SHRINK = 0.8, UP = 4, SWING = 15, ROUND = 26, THIN = 0.02, RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const inOut = (t) => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2; };
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// Кватернионы [w, x, y, z].
export const mul = ([a, b, c, d], [e, f, g, h]) => [a * e - b * f - c * g - d * h, a * f + b * e + c * h - d * g, a * g - b * h + c * e + d * f, a * h + b * g - c * f + d * e];
export const spin = (axis, a) => { const s = Math.sin(a / 2), q = [Math.cos(a / 2), 0, 0, 0]; q[axis + 1] = s; return q; };
const back = ([w, x, y, z]) => [w, -x, -y, -z];
export const turn = (q, [x, y, z]) => mul(mul(q, [0, x, y, z]), back(q)).slice(1);
export function slerp(a, b, t) {
  let d = a.reduce((s, v, i) => s + v * b[i], 0);
  if (d < 0) { b = b.map((v) => -v); d = -d; }
  const w = Math.acos(Math.min(1, d)), s = Math.sin(w), q = s < 1e-5 ? a.map((v, i) => mix(v, b[i], t)) : a.map((v, i) => (v * Math.sin((1 - t) * w) + b[i] * Math.sin(t * w)) / s), l = Math.hypot(...q);
  return q.map((v) => v / l);
}
/** Взгляд по азимуту и высоте, экран стоит ровно. */
export const lookAt = (yaw, pitch) => mul(spin(2, -yaw), spin(0, Math.PI / 2 + pitch));

export class Hang {
  time = 0; #breath = 0; #slow = 0;
  /** Для снимков: остановить поворот объекта на этом угле. */
  hold = null;

  /**
   * plates: снизу вверх. lens: { f, W, H, u }: фокус, экран и единица картины в точках экрана.
   * eye: поворот камеры в этот миг.
   */
  constructor(plates, lens, eye) {
    this.body = new Sculpture(plates, (w, high) => {
      const start = (w * lens.u) / lens.f; // видимая ширина картины на экране, как доля расстояния
      this.wide = AWAY * Math.min((WIDE * lens.W) / lens.f, (TALL * lens.H) / lens.f / high, SHRINK * start, 1.5 / AWAY);
      return AWAY / this.wide;
    });
    const s = this.wide / this.body.width, [cx, cy] = this.body.center;
    this.near = (s * lens.f) / lens.u;
    this.from = [cx * s, -cy * s, -this.near];
    const f = turn(eye, [0, 0, -1]), yaw = Math.atan2(f[0], f[1]), pitch = clamp(Math.asin(clamp(f[2], -1, 1)) + UP * RAD, -1.2, 1.2);
    this.face = lookAt(yaw, pitch);
    this.spot = turn(this.face, [0, 0, -AWAY]);
  }

  /** Насколько ещё бело. */
  get white() { return 1 - smooth(this.time / (MOVE * 0.62)); }
  get hung() { return Math.max(0, this.time - MOVE); }

  step(dt, breath) {
    this.time += dt;
    this.#breath = breath;
    this.#slow += (breath - this.#slow) * (1 - Math.exp(-dt / 0.12));
    this.body.step(dt, breath);
  }
  sing(id, vel) { this.body.sing(id, vel); }

  /** Всё нужное для рисования. eye: поворот камеры сейчас. */
  pose(eye, lens) {
    const e = inOut(this.time / MOVE), away = back(eye), start = turn(eye, this.from);
    const at = turn(away, start.map((v, i) => mix(v, this.spot[i], e))), dist = Math.hypot(...at);
    const yaw = this.hold ?? SWING * Math.sin((2 * Math.PI * Math.max(0, this.time - MOVE * 0.7)) / ROUND) * smooth((this.time - MOVE * 0.7) / 3);
    const own = spin(1, yaw * RAD), q = mul(mul(away, slerp(eye, this.face, e)), own), size = this.wide * (1 + 0.012 * this.#slow * e);
    const [X, Y, Z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(q, v)), T = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(own, v)).flat();
    const { f, W, H } = lens, n = 0.1, r = 20;
    this.plates = this.body.place(dist / this.wide, mix(THIN, 1, e), smooth(this.time / 1.2));
    this.view = {
      body: [...X.map((v) => v * size), 0, ...Y.map((v) => v * size), 0, ...Z.map((v) => v * size), 0, ...at, 1],
      proj: [(2 * f) / W, 0, 0, 0, 0, (2 * f) / H, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0],
      turn: T, lit: smooth(this.time / MOVE),
    };
    return this;
  }

  /** Точка пластины на экране. */
  screen([x, y, z], { f, W, H }) {
    const b = this.view.body, c = [0, 1, 2].map((i) => b[i] * x + b[4 + i] * y + b[8 + i] * z + b[12 + i]);
    return [W / 2 - (f * c[0]) / c[2], H / 2 + (f * c[1]) / c[2]];
  }

  /** Тап: какая пластина под пальцем и порыв от этой точки. Мимо объекта: ничего. */
  tap(x, y, lens) {
    if (!this.view || this.time < MOVE * 0.7) return null;
    let best = null;
    for (const p of this.plates) {
      const poly = p.front.map((v) => this.screen(v, lens));
      let inside = false, near = Infinity;
      poly.forEach(([ax, ay], i) => {
        const [bx, by] = poly[(i + 1) % poly.length], t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1), 0, 1);
        near = Math.min(near, Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y));
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      });
      // Сначала верхняя под пальцем, иначе ближайшая рядом.
      const rank = inside ? -1 - p.layer : near;
      if (rank <= 24 && (!best || rank < best.rank)) best = { p, rank };
    }
    if (!best) return null;
    // Луч через палец до плоскости пластины, в осях объекта.
    const b = this.view.body, size2 = b[0] ** 2 + b[1] ** 2 + b[2] ** 2, ray = [(x - lens.W / 2) / lens.f, (lens.H / 2 - y) / lens.f, -1];
    const local = (v) => [0, 4, 8].map((k) => (b[k] * v[0] + b[k + 1] * v[1] + b[k + 2] * v[2]) / size2);
    const o = local([-b[12], -b[13], -b[14]]), d = local(ray), t = (best.p.depth - o[2]) / d[2];
    this.body.gust(o[0] + d[0] * t, o[1] + d[1] * t, best.p.id);
    return best.p.id;
  }
}
