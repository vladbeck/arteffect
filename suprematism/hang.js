// Последняя сцена: чёрный квадрат ищет место в мире, картина раскрывается из него. Мир: x, y по земле, z вверх. Камера смотрит вдоль своей -z.
import { DEPTH, INK, Sculpture } from './space.js';

export const AWAY = 2.5, MELT = 1.6, FLY = 60 / 108;
const WIDE = 0.72, TALL = 0.68, SHRINK = 0.8, BIG = 2, SWING = 15, ROUND = 26, RAD = Math.PI / 180, LOW = -20 * RAD, HIGH = 60 * RAD;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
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
  time = 0; stage = 'aim'; #slow = 0; #tap = 0; #done = 0; #sent = new Set();
  /** Для снимков: остановить поворот объекта на этом угле. */
  hold = null;
  /** Пластина села на место. */
  onLand = null;

  /**
   * plates: снизу вверх. lens: { f, W, H, u }: фокус, экран и единица картины в точках экрана.
   * side: сторона чёрного квадрата в точках экрана. eye: поворот камеры в этот миг.
   */
  constructor(plates, lens, side, eye) {
    this.body = new Sculpture(plates, (w, high) => {
      const start = (w * lens.u) / lens.f; // видимая ширина картины на экране, как доля расстояния
      this.wide = BIG * AWAY * Math.min((WIDE * lens.W) / lens.f, (TALL * lens.H) / lens.f / high, SHRINK * start);
      return AWAY / this.wide;
    });
    for (const p of this.body.plates) p.fly = 0;
    this.side = ((side / lens.f) * AWAY) / this.wide;
    // Сначала массы, линии последними.
    const thin = (p) => (p.form === 'line' ? 1 : 0);
    this.order = [...this.body.plates].sort((a, b) => thin(a) - thin(b) || b.size - a.size);
    this.#aim(eye);
    this.start = eye;
    [this.yaw, this.pitch] = this.look;
  }

  #aim(eye) { const f = turn(eye, [0, 0, -1]); this.look = [Math.atan2(f[0], f[1]), Math.asin(clamp(f[2], -1, 1))]; }

  /** Насколько ещё бело. */
  get white() { return 1 - smooth(this.time / MELT); }
  /** Сколько секунд объект висит целиком. */
  get hung() { return this.stage === 'hang' ? this.time - this.#done : 0; }
  /** Квадрат остался выше экрана: телефон смотрит под ноги. */
  get lost() { return this.stage === 'aim' && this.look[1] < LOW - 20 * RAD; }

  /** Место выбрано. beat: через сколько секунд ближайшая доля, step: шаг между фигурами. */
  open(beat, step) { this.stage = 'bloom'; this.#tap = this.time + beat; this.gap = step; }

  /** Потянули: объект плывёт вокруг игрока. */
  drag(dx, dy) { this.yaw += dx; this.pitch = clamp(this.pitch + dy, LOW, HIGH); }

  step(dt, breath, eye) {
    this.time += dt;
    this.#slow += (breath - this.#slow) * (1 - Math.exp(-dt / 0.12));
    if (this.stage === 'aim') {
      this.#aim(eye);
      const k = 1 - Math.exp(-dt / 0.22);
      this.yaw += (((this.look[0] - this.yaw + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) * k;
      this.pitch += (clamp(this.look[1], LOW, HIGH) - this.pitch) * k;
    }
    if (this.stage === 'bloom') {
      this.order.forEach((p, i) => {
        p.fly = clamp((this.time - this.#tap - i * this.gap) / FLY, 0, 1);
        if (p.fly >= 1 && !this.#sent.has(p)) { this.#sent.add(p); p.vpuff += 0.9; this.onLand?.(p, i === this.order.length - 1); }
      });
      if (this.order.every((p) => p.fly >= 1)) { this.stage = 'hang'; this.#done = this.time; }
    }
    this.body.step(dt, breath);
  }
  sing(id, vel) { this.body.sing(id, vel); }

  /** Всё нужное для рисования. eye: поворот камеры сейчас. */
  pose(eye, lens) {
    const face = lookAt(this.yaw, this.pitch), t = this.hung, calm = smooth(t / 1.4);
    const at = turn(back(eye), turn(face, [0, 0, -AWAY]));
    const yaw = this.hold ?? SWING * Math.sin((2 * Math.PI * Math.max(0, t - 1)) / ROUND) * smooth((t - 1) / 3);
    const own = spin(1, yaw * RAD), q = mul(mul(back(eye), slerp(this.start, face, smooth(this.time / 1.2))), own), size = this.wide * (1 + 0.012 * this.#slow * calm);
    const [X, Y, Z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(q, v)), T = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(own, v)).flat();
    const { f, W, H } = lens, n = 0.1, r = 20;
    this.plates = this.body.place(calm, calm);
    // Квадрат отдаёт себя фигурам и исчезает с последней.
    const left = 1 - this.order.reduce((s, p) => s + smooth(p.fly * 1.5), 0) / this.order.length;
    if (left > 0.001) this.plates = [...this.plates, this.#square(this.side * Math.sqrt(left) * (1 + 0.05 * this.#slow))];
    this.view = {
      body: [...X.map((v) => v * size), 0, ...Y.map((v) => v * size), 0, ...Z.map((v) => v * size), 0, ...at, 1],
      proj: [(2 * f) / W, 0, 0, 0, 0, (2 * f) / H, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0],
      turn: T, lit: smooth(this.time / MELT),
    };
    return this;
  }

  /** Чёрный квадрат перед всеми слоями: фигуры выходят из-под него. */
  #square(side) {
    const z = DEPTH / 2 + 0.03, h = 0.006, ring = (d) => { const s = (side / 2) * (1 - d / this.body.far); return [[-s, -s, d], [s, -s, d], [s, s, d], [-s, s, d]]; };
    const front = ring(z + h);
    return { id: -1, layer: 99, rgb: INK, size: side * side, normal: [0, 0, 1], poly: front, front, back: ring(z - h) };
  }

  /** Точка пластины на экране. */
  screen([x, y, z], { f, W, H }) {
    const b = this.view.body, c = [0, 1, 2].map((i) => b[i] * x + b[4 + i] * y + b[8 + i] * z + b[12 + i]);
    return [W / 2 - (f * c[0]) / c[2], H / 2 + (f * c[1]) / c[2]];
  }

  /** Пластина под пальцем: { id, x, y } в осях объекта, или null. only: искать место только на ней. */
  find(x, y, lens, only = null) {
    if (this.stage !== 'hang') return null;
    let best = null;
    for (const p of this.plates) {
      if (p.id < 0 || (only !== null && p.id !== only)) continue;
      const poly = p.front.map((v) => this.screen(v, lens));
      let inside = false, near = Infinity;
      poly.forEach(([ax, ay], i) => {
        const [bx, by] = poly[(i + 1) % poly.length], t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1), 0, 1);
        near = Math.min(near, Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y));
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      });
      // Сначала верхняя под пальцем, иначе ближайшая рядом.
      const rank = inside ? -1 - p.layer : near;
      if ((rank <= 24 || only !== null) && (!best || rank < best.rank)) best = { p, rank };
    }
    if (!best) return null;
    // Луч через палец до плоскости пластины, в осях объекта.
    const b = this.view.body, size2 = b[0] ** 2 + b[1] ** 2 + b[2] ** 2, ray = [(x - lens.W / 2) / lens.f, (lens.H / 2 - y) / lens.f, -1];
    const local = (v) => [0, 4, 8].map((k) => (b[k] * v[0] + b[k + 1] * v[1] + b[k + 2] * v[2]) / size2);
    const o = local([-b[12], -b[13], -b[14]]), d = local(ray), t = (best.p.depth - o[2]) / d[2];
    return { id: best.p.id, x: o[0] + d[0] * t, y: o[1] + d[1] * t };
  }
}
