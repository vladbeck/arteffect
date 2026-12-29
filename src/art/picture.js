// Картина, которую можно трогать. Единица длины: корень из площади поля, начало в середине.
import { PIGMENTS, layers, outline } from './compose.js';
import { INK } from './space.js';

export const MIN = 5, MAX = 15, START = 9;
/** Предел роста фигуры: длина и площадь в долях поля. */
const LONG = 0.9, WHOLE = 0.35, THIN = 0.025, STRIP = 2.6;
const GROW = 0.45, HOLD = 1.25, FLY = 1.15;
const FORMS = ['rect', 'strip', 'line', 'tri', 'right', 'circle', 'half'];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const out = (t) => 1 - (1 - clamp(t, 0, 1)) ** 3;
const inOut = (t) => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2; };
const areaOf = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
/** До 80% предела ровно за пальцами, дальше мягко упирается. */
const soft = (v, L) => (L <= 0 ? 0 : v <= 0.8 * L ? v : L * (0.8 + 0.2 * Math.tanh((v / L - 0.8) / 0.2)));
const plain = (o) => outline({ ...o, x: 0, y: 0, a: 0 });

/** Внутри ли точка. Контуры выпуклые. */
function inside(poly, x, y) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i], [bx, by] = poly[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

/** Расстояние от середины до края по 96 лучам: чтобы одна форма перетекала в другую. */
function rays(poly) {
  return Array.from({ length: 96 }, (_, n) => {
    const c = Math.cos((n / 96) * 2 * Math.PI), s = Math.sin((n / 96) * 2 * Math.PI);
    let far = 0;
    poly.forEach(([ax, ay], i) => {
      const [bx, by] = poly[(i + 1) % poly.length], dx = bx - ax, dy = by - ay, d = c * dy - s * dx;
      if (Math.abs(d) < 1e-9) return;
      const t = (ax * dy - ay * dx) / d, u = (ax * s - ay * c) / d;
      if (t > far && u >= -1e-6 && u <= 1 + 1e-6) far = t;
    });
    return far;
  });
}

class Figure {
  constructor(shape, index, z) {
    const long = shape.w / shape.h;
    this.index = index; this.z = z;
    this.form = shape.k === 'rect' && long > STRIP ? 'strip' : shape.k;
    this.w = shape.w; this.h = shape.h; this.a = this.ta = shape.a; this.flip = shape.flip;
    this.x = this.tx = shape.x; this.y = this.ty = shape.y;
    this.vx = this.vy = 0;
    this.color = PIGMENTS[shape.color]; this.paint = 1;
    this.from = shape.from;
    this.visible = index < START;
    this.show = 0; this.held = false; this.window = false; this.flying = false;
    this.bump = this.vbump = this.turn = this.vturn = 0;
    this.breath = 0;
    this.grainwise = this.h > this.w ? 90 : 0; // штрих вдоль длинной стороны, при вытягивании не поворачивается
    this.lag = 1; // размер от колеса догоняет плавно
    this.morph = null;
  }

  /** Для звука и движения прямоугольный треугольник: просто треугольник. */
  get family() { return this.form === 'right' ? 'tri' : this.form; }
  get kind() { return this.form === 'strip' || this.form === 'line' ? 'rect' : this.form; }

  /** Отклик на касание: виден в том же кадре, дальше затухает. */
  kick(side) {
    this.bump = 0.07; this.vbump = 0;
    this.turn = side * 2.5; this.vturn = side * 60;
  }

  /** Звучит её нота: лёгкий вздох, слабее касания. */
  sing(vel) { if (!this.held) this.vbump += 0.9 * vel; }

  /** Какие стороны можно тянуть отдельно: 'both', только длину 'w' или никакую. */
  get sides() { return this.form === 'line' ? 'w' : this.form === 'circle' || this.form === 'half' ? null : 'both'; }
  /** Вытянули: прямоугольник и полоса переходят друг в друга. */
  settle() { if (this.form === 'rect' || this.form === 'strip') this.form = Math.max(this.w / this.h, this.h / this.w) > STRIP ? 'strip' : 'rect'; }

  /** Следующая форма. Площадь, угол и место прежние. */
  next() {
    const before = plain({ k: this.kind, w: this.w, h: this.h, flip: this.flip }), area = areaOf(before);
    const longest = 0.81 / area; // длиннее 0,9 поля полоса не бывает
    let i = FORMS.indexOf(this.form);
    do i = (i + 1) % FORMS.length; while (FORMS[i] === 'line' && longest < 14);
    this.form = FORMS[i];
    const ratio = { rect: 1.3, strip: Math.min(5, longest), line: Math.min(45, longest), tri: 1.2, right: 1.5, circle: 1, half: 2 }[this.form];
    this.w = Math.sqrt(area * ratio); this.h = this.w / ratio;
    const k = Math.sqrt(area / areaOf(plain({ k: this.kind, w: this.w, h: this.h })));
    this.w *= k; this.h *= k;
    this.grainwise = 0;
    this.morph = { from: rays(before), to: rays(plain({ k: this.kind, w: this.w, h: this.h, flip: this.flip })), t: 0 };
  }

  step(dt) {
    this.vbump += (-520 * this.bump - 20 * this.vbump) * dt; this.bump += this.vbump * dt;
    this.vturn += (-260 * this.turn - 13 * this.vturn) * dt; this.turn += this.vturn * dt;
    this.show += ((this.visible || this.flying ? 1 : 0) - this.show) * (1 - Math.exp(-dt / 0.07));
    if (this.morph && (this.morph.t += dt / 0.24) >= 1) this.morph = null;
    this.a += (this.ta - this.a) * (1 - Math.exp(-dt / 0.035));
    this.lag += (1 - this.lag) * (1 - Math.exp(-dt / 0.05));
    if (this.paint < 1) this.paint = Math.min(1, this.paint + dt / 0.3);
    if (this.flying) { this.x += this.vx * dt; this.y += this.vy * dt; } else if (this.held) { this.x = this.tx; this.y = this.ty; } else {
      this.vx += (90 * (this.tx - this.x) - 17 * this.vx) * dt; this.x += this.vx * dt;
      this.vy += (90 * (this.ty - this.y) - 17 * this.vy) * dt; this.y += this.vy * dt;
    }
  }

  outline(grow = 0) {
    const s = Math.max(0, this.show * this.lag * (1 + this.bump + this.breath)), a = this.a + this.turn;
    if (this.morph) {
      const t = inOut(this.morph.t), { from, to } = this.morph, r = (a * Math.PI) / 180;
      return from.map((f, i) => { const d = mix(f, to[i], t) * s, q = (i / 96) * 2 * Math.PI + r; return [this.x + d * Math.cos(q), this.y + d * Math.sin(q)]; });
    }
    return outline({ k: this.kind, w: Math.max(this.w * s, grow), h: Math.max(this.h * s, grow), a, flip: this.flip, x: this.x, y: this.y });
  }

  get rgb() {
    if (this.paint >= 1) return this.color;
    return this.color.map((v, i) => Math.round(mix(this.was[i], v, this.paint)));
  }

  /** rgb: 0–255, любой цвет, не только пигмент. */
  dye(rgb) {
    this.was = this.rgb; this.color = rgb; this.paint = 0;
  }
}

export class Picture {
  age = 0;
  flown = [];
  /** 0 картина, 1 всё собрано в чёрный квадрат. */
  gather = 0;

  constructor({ shapes, aspect }) {
    this.aspect = aspect;
    this.half = [Math.sqrt(aspect) / 2, 1 / Math.sqrt(aspect) / 2];
    const order = layers(shapes);
    this.figures = shapes.map((s, i) => new Figure(s, i, order.indexOf(s)));
    this.stack = [...this.figures].sort((a, b) => a.z - b.z);
  }

  get settled() { return this.age > HOLD + FLY + (START - 1) * 0.05; }
  /** Насколько побелел мир. */
  get white() { return inOut((this.age - HOLD) / 1); }
  get count() { return this.figures.filter((f) => f.visible).length; }

  step(dt) {
    this.age += dt;
    if (!this.settled) return;
    for (let left = dt; left > 0; left -= 1 / 120) for (const f of this.figures) f.step(Math.min(left, 1 / 120));
    for (const f of this.figures) if (f.flying && f.outline().every(([x, y]) => Math.abs(x) > this.half[0] * 1.3 || Math.abs(y) > this.half[1] * 1.3)) {
      f.flying = false; f.show = 0; f.vx = f.vy = 0;
    }
  }

  /** Сейчас видимые фигуры снизу вверх: { figure, poly, rgb }. */
  scene() {
    if (this.settled) return this.stack.filter((f) => f.show > 0.01).map((f) => (this.gather > 0 ? this.#gathered(f) : { figure: f, poly: f.outline(), rgb: f.rgb, at: { x: f.x, y: f.y, a: f.a + f.turn + f.grainwise, seed: f.index } }));
    return this.stack.filter((f) => f.visible).flatMap((f) => {
      const g = out((this.age - f.index * 0.04) / GROW), t = inOut((this.age - HOLD - f.index * 0.05) / FLY), o = f.from;
      f.show = 1;
      if (g <= 0) return [];
      // Растёт из середины предмета, потом перелетает на своё место в картине.
      const at = { x: mix(o.x, f.x, t), y: mix(o.y, f.y, t), a: mix(o.a, f.a, t) };
      const poly = outline({ k: f.kind, flip: f.flip, ...at, w: mix(o.w, f.w, t) * g, h: mix(o.h, f.h, t) * g });
      at.a += f.grainwise; at.seed = f.index;
      return [{ figure: f, poly, rgb: o.rgb.map((v, i) => Math.round(mix(v, f.color[i], t))), at }];
    });
  }

  /** Поворот фигуры к углу a: ровно за пальцами. */
  twist(f, a) { f.ta = a; }

  /** Размер: в k раз от [w, h]. axis: только эту сторону. least: наименьшая длина. ease: догонять плавно. */
  resize(f, [w, h], k, axis, least, ease = false) {
    if (axis) {
      const [a, b] = axis === 'w' ? [w, h] : [h, w], v = Math.log(k);
      const up = Math.log(Math.min(LONG / a, WHOLE / (a * b))), down = Math.log(a / (b >= least ? THIN : least));
      f[axis] = a * Math.exp(v > 0 ? soft(v, up) : -soft(-v, down)); f[axis === 'w' ? 'h' : 'w'] = b; f.morph = null;
      return;
    }
    const long = Math.max(w, h), up = Math.log(Math.min(LONG / long, Math.sqrt(WHOLE / (w * h)))), down = Math.log(long / least), v = Math.log(k);
    const s = Math.exp(v > 0 ? soft(v, up) : -soft(-v, down)), was = f.w;
    f.w = w * s; f.h = h * s; f.morph = null;
    if (ease) f.lag *= was / f.w;
  }

  /** Вытянуть: стороны были [w, h], стали длиннее на dw и dh. least: наименьшая длина. */
  pull(f, [w, h], dw, dh, least) {
    // У треугольника контур больше его сторон: край идёт ровно за пальцем.
    const [ew, eh] = f.form === 'tri' ? [1.2, 1.3] : [1, 1];
    const side = (a, b, d) => { const v = Math.log(Math.max(1e-3, 1 + d / a)); return v > 0 ? soft(v, Math.log(LONG / a)) : -soft(-v, Math.log(a / (b >= least ? THIN : least))); };
    let x = side(w, h, dw / ew), y = f.sides === 'both' ? side(h, w, dh / eh) : 0;
    // Площадь упёрлась: уступает только то, что росло.
    const grow = Math.max(x, 0) + Math.max(y, 0), over = Math.log((w * h) / Math.max(WHOLE, w * h)) + x + y;
    if (over > 0 && grow > 0) { const k = Math.max(0, 1 - over / grow); if (x > 0) x *= k; if (y > 0) y *= k; }
    f.w = w * Math.exp(x); f.h = h * Math.exp(y); f.morph = null;
    const long = f.w >= f.h ? 'w' : 'h';
    f[long] = Math.max(f[long], Math.min(least, Math.max(w, h)));
  }

  /** Лежит ли точка на фигуре. min: наименьшая область касания. */
  on(f, x, y, min) { return inside(f.outline(min), x, y); }

  /** Готовая картина для пространства: видимые фигуры снизу вверх, без вздохов и поворотов на лету. */
  plates() {
    return this.stack.filter((f) => f.visible).map((f) => ({ id: f.index, form: f.family, rgb: f.color, a: f.ta + f.grainwise, poly: outline({ k: f.kind, w: f.w, h: f.h, a: f.ta, flip: f.flip, x: f.tx, y: f.ty }) }));
  }

  /** Сторона чёрного квадрата и насколько он уже вырос. */
  get side() { return this.half[0] * 0.84; }
  get square() { return this.side * inOut((this.gather - 0.45) / 0.55); }

  /** Фигура на пути в квадрат: стягивается, выпрямляется, чернеет. В конце лежит внутри целиком. */
  #gathered(f) {
    const g = this.gather, small = Math.min(1, (this.side * 0.42) / Math.max(f.w, f.h)), s = mix(1, small, g) * f.show * (1 + f.bump);
    const at = { a: mix(f.a, 90 * Math.round(f.a / 90), g), x: mix(f.x, (f.x / this.half[0]) * this.side * 0.22, g), y: mix(f.y, (f.y / this.half[1]) * this.side * 0.22, g) };
    const poly = outline({ k: f.kind, flip: f.flip, w: f.w * s, h: f.h * s, ...at });
    at.a += f.grainwise; at.seed = f.index;
    return { figure: f, poly, rgb: f.rgb.map((v, i) => Math.round(mix(v, INK[i], g))), at };
  }

  /** Самая большая фигура едва заметно дышит вместе с пульсом. */
  breathe(v) {
    const big = this.figures.reduce((b, f) => (f.visible && (!b || f.w * f.h > b.w * b.h) ? f : b), null);
    for (const f of this.figures) f.breath = f === big ? 0.022 * v : 0;
  }

  /** Что от фигуры нужно звуку. x и y от 0 до 1: слева направо и снизу вверх. */
  voice(f) {
    return { id: f.index, form: f.family, x: f.tx / this.half[0] / 2 + 0.5, y: 0.5 - f.ty / this.half[1] / 2, area: f.w * f.h, rgb: f.color, a: f.a };
  }
  voices() { return this.figures.filter((f) => f.visible).map((f) => this.voice(f)); }

  /** Верхняя фигура под пальцем. min: наименьшая область касания. */
  hit(x, y, min) {
    const list = this.stack.filter((f) => f.visible && !f.held).reverse();
    return list.find((f) => inside(f.outline(), x, y)) ?? list.find((f) => inside(f.outline(min), x, y));
  }

  /** Вернуть улетевшую или показать следующую. */
  add() {
    if (this.count >= Math.min(MAX, this.figures.length)) return null;
    const f = this.flown.pop() ?? this.figures.find((g) => !g.visible && g.show < 0.5);
    if (!f) return null;
    f.visible = true;
    if (f.flying) f.flying = false;
    return f;
  }

  /** Убрать последнюю. */
  remove() {
    if (this.count <= MIN) return null;
    const f = this.figures.filter((g) => g.visible && !g.held).at(-1);
    if (f) f.visible = false;
    return f;
  }

  throw(f, vx, vy, home) {
    f.flying = true; f.visible = false; f.vx = vx; f.vy = vy;
    [f.tx, f.ty] = home;
    this.flown.push(f);
  }

  drop(f) {
    f.tx = clamp(f.tx, -this.half[0], this.half[0]); f.ty = clamp(f.ty, -this.half[1], this.half[1]);
    f.vx = f.vy = 0;
  }
}
