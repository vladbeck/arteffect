// Последняя сцена: чёрный квадрат ищет место в мире, картина раскрывается из него. Мир: x, y по земле, z вверх. Камера смотрит вдоль своей -z.
import { DEPTH, INK, Sculpture } from './space.js';

export const AWAY = 2.5, MELT = 1.6, FLY = 60 / 108;
const WIDE = 0.72, TALL = 0.68, SHRINK = 0.8, BIG = 2, AWAKE = 1, LOOSEN = 0.15, GONE = 2.4, SWING = 15, ROUND = 26, RAD = Math.PI / 180, LOW = -20 * RAD, HIGH = 60 * RAD, LAID = -60 * RAD, RAISED = -45 * RAD, LAY = 1.2;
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
  /** Марево вокруг объекта: сила и размах в долях высоты экрана. */
  haze = 0; reach = 0.2;
  /** Кольца ряби: { x, y: место на объекте, age, life, far, force, wide }. */
  rings = [];
  /** Ладонь: 0 висит, 1 сложено в чёрный квадрат. */
  fold = 0;
  /** 1: каждая пластина в своём отдельном слое, можно сходиться. */
  #loose = 0;
  /** Игрок правит арт: пластины разведены по слоям и ждут. */
  editing = false;
  /** Телефон почти лежит: 0 арт в мире, 1 та же картина на белом листе. */
  lay = 0;
  #laid = false;
  /** Сколько секунд игрок видит арт в мире. */
  seen = 0;
  #left = 0;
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
    this.close = (side / lens.H) * 1.1;
    this.full = Math.min(0.62, ((this.wide * Math.max(1, this.body.high) * lens.f) / AWAY / lens.H) * 0.62);
    // Сначала массы, линии последними.
    const thin = (p) => (p.form === 'line' ? 1 : 0);
    this.order = [...this.body.plates].sort((a, b) => thin(a) - thin(b) || b.size - a.size);
    this.#aim(eye);
    this.start = eye;
    [this.yaw, this.pitch] = this.look;
  }

  #aim(eye) { const f = turn(eye, [0, 0, -1]); this.look = [Math.atan2(f[0], f[1]), Math.asin(clamp(f[2], -1, 1))]; }

  /** Насколько ещё бело. */
  get white() { return Math.max(1 - smooth(this.time / MELT), this.stage === 'away' ? 1 - smooth((this.time - this.#left) / MELT) : smooth(Math.max(this.fold, this.lay))); }
  /** Ход полёта в точку, 0..1. */
  get flown() { return this.stage === 'away' ? clamp((this.time - this.#left) / GONE, 0, 1) : 0; }
  /** Сколько секунд объект висит целиком. */
  get hung() { return this.stage === 'hang' ? this.time - this.#done : 0; }
  /** Квадрат остался выше экрана: телефон смотрит под ноги. */
  lost = false;

  /** Место выбрано. beat: через сколько секунд ближайшая доля, step: шаг между фигурами. */
  open(beat, step) { this.stage = 'bloom'; this.lost = false; this.#tap = this.time + beat; this.gap = step; }

  /**
   * Под ладонью. pull: докуда сложить, 0..1; closing: камера закрыта. Возвращает true, когда всё собрано.
   * Сходятся только разойдясь по слоям, по местам встают только раскрывшись.
   */
  shutter(pull, closing, dt) {
    if (closing || this.editing) this.#loose = Math.min(1, this.#loose + dt / LOOSEN);
    if (closing && this.#loose >= 1) this.fold = Math.max(pull, this.fold - dt * 2.5);
    if (!closing) {
      this.fold = Math.max(0, this.fold - dt * 2.5);
      if (!this.fold && !this.editing) this.#loose = Math.max(0, this.#loose - dt / AWAKE);
    }
    for (const p of this.body.plates) p.fly = 1 - this.fold;
    if (this.fold >= 1) this.stage = 'shut';
    return this.fold >= 1;
  }
  /** Правка началась. false: арт ещё не успокоился. */
  edit() {
    if (this.stage !== 'hang' || this.fold || this.hung < 1.5) return false;
    this.editing = true; this.body.loosen();
    return true;
  }
  get loosened() { return this.#loose >= 1; }
  /** Место под точкой экрана на пластине, как на картине: по нему она едет за пальцем. */
  point(id, x, y, lens) {
    const { o, d } = this.ray(x, y, lens), z = this.body.plates.find((q) => q.id === id).at, t = (z - o[2]) / d[2], k = (1 - z / this.body.far) / this.body.width, { center } = this.body;
    return [center[0] + (o[0] + d[0] * t) / k, center[1] - (o[1] + d[1] * t) / k];
  }
  /** Ладонь убрали: квадрат улетает в точку. */
  leave() { this.stage = 'away'; this.#left = this.time; this.rings = []; }

  /** Потянули: объект плывёт вокруг игрока. */
  drag(dx, dy) { this.yaw += dx; this.pitch = clamp(this.pitch + dy, LOW, HIGH); }

  step(dt, breath, eye) {
    this.time += dt;
    this.#slow += (breath - this.#slow) * (1 - Math.exp(-dt / 0.12));
    if (this.stage === 'aim') {
      this.#aim(eye);
      // Запас в 5 градусов, чтобы на границе строка не мелькала.
      this.lost = this.look[1] < LOW - (this.lost ? 15 : 20) * RAD;
      const k = 1 - Math.exp(-dt / 0.22);
      this.yaw += (((this.look[0] - this.yaw + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) * k;
      this.pitch += (clamp(this.look[1], LOW, HIGH) - this.pitch) * k;
    }
    if (this.stage === 'bloom') {
      this.order.forEach((p, i) => {
        p.fly = clamp((this.time - this.#tap - i * this.gap) / FLY, 0, 1);
        if (p.fly >= 1 && !this.#sent.has(p)) { this.#sent.add(p); p.vpuff += 0.9;
          const last = i === this.order.length - 1;
          this.ring(p.c[0], p.c[1], 0.012);
          if (last) this.rings.push({ x: 0, y: 0, age: 0, life: 2, far: 1.1, force: 0.022, wide: 0.1 });
          this.onLand?.(p, last);
        }
      });
      if (this.order.every((p) => p.fly >= 1)) { this.stage = 'hang'; this.#done = this.time; }
    }
    this.#level(eye, dt);
    this.#air(dt);
    this.body.step(dt, breath);
  }

  /** Лист: включается, когда телефон почти лёг, выключается с запасом в 15 градусов. */
  #level(eye, dt) {
    const pitch = Math.asin(clamp(turn(eye, [0, 0, -1])[2], -1, 1));
    this.#laid = this.stage === 'hang' && !this.fold && pitch < (this.#laid ? RAISED : LAID);
    this.lay = clamp(this.lay + (this.#laid ? dt : -dt) / LAY, 0, 1);
    if (this.stage === 'hang' && !this.lay) this.seen += dt;
  }

  /** Кольцо ряби от точки объекта. */
  ring(x, y, force) { this.rings.push({ x, y, age: 0, life: 1.1, far: 0.3, force, wide: 0.045 }); if (this.rings.length > 8) this.rings.shift(); }

  /** Воздух: едва дрожит у квадрата, густеет перед раскрытием, расходится вместе с фигурами, успокаивается. */
  #air(dt) {
    const out = this.order.reduce((s, p) => s + p.fly, 0) / this.order.length, wait = this.stage === 'bloom' && this.time < this.#tap;
    const [haze, reach, tau] = this.stage === 'aim' ? [0.9 * smooth((this.time - 0.6) / 1.5), this.close * 1.5, 0.5]
      : wait ? [3, this.close, 0.14]
        : this.stage === 'shut' || this.stage === 'away' ? [0, this.close, 0.3]
        : this.stage === 'bloom' ? [1.5, mix(this.close, this.full, smooth(out * 1.3)), 0.25] : [0.2 + 0.14 * this.#slow, this.full, 0.9];
    const k = 1 - Math.exp(-dt / tau);
    this.haze += (haze - this.haze) * k; this.reach += (reach - this.reach) * k;
    for (const r of this.rings) r.age += dt / r.life;
    this.rings = this.rings.filter((r) => r.age < 1);
  }
  sing(id, vel) { this.body.sing(id, vel); }

  /** Всё нужное для рисования. eye: поворот камеры сейчас. */
  pose(eye, lens) {
    const face = lookAt(this.yaw, this.pitch), t = this.hung, calm = smooth(t / 1.4) * (1 - smooth(this.#loose));
    // Складываясь, объект плывёт из своего места в центр экрана и встаёт прямо.
    const sheet = smooth(this.lay), home = Math.max(smooth(this.fold), sheet), near = (q) => (home ? slerp(q, [1, 0, 0, 0], home) : q);
    const at = turn(near(mul(back(eye), face)), [0, 0, -AWAY]);
    // На листе та же картина: прежний размер и место. Меняется увеличение, а не расстояние: спереди контуры точны только с него.
    const { center: [cx, cy], width } = this.body, real = (width * lens.u * AWAY) / lens.f / this.wide;
    this.zoom = mix(1, real, sheet);
    at[0] += ((cx * lens.u * AWAY) / lens.f / real) * sheet; at[1] -= ((cy * lens.u * AWAY) / lens.f / real) * sheet;
    const yaw = this.hold ?? SWING * Math.sin((2 * Math.PI * Math.max(0, t - 1)) / ROUND) * smooth((t - 1) / 3) * (1 - home);
    const own = spin(1, yaw * RAD), q = mul(near(mul(back(eye), slerp(this.start, face, smooth(this.time / 1.2)))), own), size = this.wide * (1 + 0.012 * this.#slow * calm);
    const [X, Y, Z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(q, v)), T = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(own, v)).flat();
    const { W, H } = lens, f = lens.f * this.zoom, n = 0.1, r = 20;
    this.plates = this.body.place(calm * (1 - 0.65 * sheet), calm);
    // Квадрат отдаёт себя фигурам и исчезает с последней.
    const left = 1 - this.order.reduce((s, p) => s + smooth(p.fly * 1.5), 0) / this.order.length;
    // Улетая, убывает в одно и то же число раз за секунду, как во вступлении. Не меньше двух точек экрана.
    const fled = this.flown, side = this.side * Math.exp(-5.2 * fled ** 1.25), dot = (2 * AWAY) / f / this.wide;
    if (left > 0.001) this.plates = [...this.plates, this.#square(Math.max(side * Math.sqrt(left) * (1 + 0.05 * this.#slow * (1 - fled)), fled ? dot : 0))];
    this.view = {
      body: [...X.map((v) => v * size), 0, ...Y.map((v) => v * size), 0, ...Z.map((v) => v * size), 0, ...at, 1],
      proj: [(2 * f) / W, 0, 0, 0, 0, (2 * f) / H, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0],
      turn: T, lit: smooth(this.time / MELT) * (1 - home),
    };
    return this;
  }

  /** Чёрный квадрат перед всеми слоями: фигуры выходят из-под него. */
  #square(side) {
    const z = DEPTH / 2 + 0.03, h = 0.006, ring = (d) => { const s = (side / 2) * (1 - d / this.body.far); return [[-s, -s, d], [s, -s, d], [s, s, d], [-s, s, d]]; };
    const front = ring(z + h);
    return { id: -1, layer: 99, rgb: INK, size: side * side, normal: [0, 0, 1], poly: front, mark: front.map(() => [0, 0, 0]), front, back: ring(z - h) };
  }

  /** Что происходит с воздухом сейчас, в высотах экрана от его середины. */
  air(lens) {
    const at = (x, y) => { const [X, Y] = this.screen([x, y, 0], lens); return [(X - lens.W / 2) / lens.H, (lens.H / 2 - Y) / lens.H]; };
    return { spot: at(0, 0), haze: this.haze * (1 - smooth(this.lay)), reach: this.reach, rings: this.rings.map((r) => ({ at: at(r.x, r.y), radius: r.age * r.far, force: r.force * (1 - r.age) ** 2, wide: r.wide })) };
  }

  /** Увеличение: 1 в мире, меньше на листе. */
  zoom = 1;
  /** Точка пластины на экране. */
  screen([x, y, z], { f: lensF, W, H }) {
    const f = lensF * this.zoom, b = this.view.body, c = [0, 1, 2].map((i) => b[i] * x + b[4 + i] * y + b[8 + i] * z + b[12 + i]);
    return [W / 2 - (f * c[0]) / c[2], H / 2 + (f * c[1]) / c[2]];
  }

  /** Луч через точку экрана в осях объекта: o + d * метры. */
  ray(x, y, lens) {
    const b = this.view.body, size2 = b[0] ** 2 + b[1] ** 2 + b[2] ** 2, f = lens.f * this.zoom;
    const local = (v) => [0, 4, 8].map((k) => (b[k] * v[0] + b[k + 1] * v[1] + b[k + 2] * v[2]) / size2);
    return { o: local([-b[12], -b[13], -b[14]]), d: local([(x - lens.W / 2) / f, (lens.H / 2 - y) / f, -1]) };
  }

  /** Пластина под пальцем: { id, x, y } в осях объекта, или null. only: искать место только на ней. */
  find(x, y, lens, only = null) {
    if (this.stage !== 'hang' || this.fold > 0) return null;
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
    const { o, d } = this.ray(x, y, lens), t = (best.p.depth - o[2]) / d[2];
    return { id: best.p.id, x: o[0] + d[0] * t, y: o[1] + d[1] * t };
  }
}
