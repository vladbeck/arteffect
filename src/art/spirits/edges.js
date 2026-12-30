// Рёбра пластин как дорога: где стоять, куда идти, где спрятаться. Плоские координаты Sculpture.poly: x вправо, y вверх, единица ширина арта.
import { apart } from '../space.js';

/** Рост человека и шаг. */
export const TALL = 0.06, STEP = TALL * 0.3;
/** Дальше этого цвета спорят, ближе сливаются. */
export const alike = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 80;
const RAD = Math.PI / 180, SHARP = 20 * RAD, LEVEL = 50 * RAD, GRID = TALL * 0.1, FOOT = TALL * 0.2, SEEK = TALL * 1.6, PI2 = 2 * Math.PI;
/** Место квадрата на посадке, в ростах: слева, справа, снизу, сверху. */
const LAND = [-1, 1, 0.04, 1.8];
export const nearest = (a) => ((((a + Math.PI) % PI2) + PI2) % PI2) - Math.PI;
/** Запас до соседних пластин. */
const ROOM = 0.012;
const mix = (a, b, t) => a + (b - a) * t;
const level = (p) => Math.abs(nearest(p.up - Math.PI / 2)) <= LEVEL;

/** Прямоугольник ростом с человека, стоящего в точке (x, y), вверх по углу a. */
export function box({ x, y, up: a }, [l, r, d, u]) {
  const ux = Math.cos(a) * TALL, uy = Math.sin(a) * TALL;
  return [[l, d], [r, d], [r, u], [l, u]].map(([p, q]) => [x + uy * p + ux * q, y - ux * p + uy * q]);
}
export function inside(P, x, y, room = 0) {
  return P.every(([ax, ay], i) => { const [bx, by] = P[(i + 1) % P.length], l = Math.hypot(bx - ax, by - ay); return l < 1e-9 || ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / l > room; });
}

/** Край одной пластины для одного человека. s: путь вдоль края против часовой стрелки. */
export class Edge {
  constructor(plate, body, hero) {
    this.plate = plate; this.body = body; this.hero = hero;
    const size = hero.size ?? 1, [wide, high] = hero.walk;
    this.walk = [-wide, wide, 0.04, high].map((v) => v * size);
    this.hide = [-wide + 0.02, wide - 0.02, -high - 0.15, -0.12].map((v) => v * size);
    // Две одинаковые точки подряд дороги не дают.
    this.poly = plate.poly.filter((p, i, all) => { const q = all[(i + 1) % all.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; });
    const P = this.poly, n = P.length;
    this.sides = P.map(([ax, ay], i) => { const [bx, by] = P[(i + 1) % n]; return { ax, ay, bx, by, long: Math.hypot(bx - ax, by - ay), up: Math.atan2(ax - bx, by - ay) }; });
    let s = 0;
    for (const e of this.sides) { e.from = s; s += e.long; }
    this.long = s;
    /** Настоящие углы. Мелкие изломы круга не в счёт. */
    this.corners = this.sides.map((e, i) => ({ s: e.from, up: this.sides[(i + n - 1) % n].up, turn: nearest(e.up - this.sides[(i + n - 1) % n].up) })).filter((c) => Math.abs(c.turn) > SHARP).map((c) => ({ s: c.s, up: c.up + c.turn / 2 }));
    // Мешают: свой слой и всё, что ближе к зрителю, с запасом. И нижние, до которых эту пластину можно продавить.
    this.walls = body.plates.filter((q) => q !== plate && !plate.under.includes(q)).map((q) => ({ poly: q.poly, room: Math.min(q.margin, ROOM) }));
  }

  /** Точка, где человек стоит, или лошадь: у неё копыта в двух точках края, а середина между ними. */
  at(s) {
    const h = (this.hero.span ?? 0) * TALL;
    if (!h) return this.point(s);
    const a = this.point(s - h), b = this.point(s + h);
    return { s: this.mod(s), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, up: Math.atan2(a.x - b.x, b.y - a.y) };
  }
  mod(s) { return ((s % this.long) + this.long) % this.long; }
  /** Точка края: место и куда здесь верх. */
  point(s) {
    s = this.mod(s);
    const e = this.sides.findLast((v) => v.from <= s) ?? this.sides[0], t = (s - e.from) / e.long;
    return { s, x: mix(e.ax, e.bx, t), y: mix(e.ay, e.by, t), up: e.up };
  }
  /** Место для дела: вперёд и назад оно разное. Вправо от него это против хода way. */
  work(way) { const k = this.hero.size ?? 1, [l, r, d, u] = this.hero.work.map((v) => v * k); return way > 0 ? [-r, -l, d, u] : [l, r, d, u]; }
  free(p, room) { const b = box(p, room); return this.walls.every((w) => apart(b, w.poly, w.room)); }
  hidden(p) { return box(p, this.hide).every(([x, y]) => inside(this.poly, x, y)); }

  /** Ближайшее место, где человек целиком за пластиной. */
  shelter(s) {
    for (let d = 0; d <= SEEK; d += GRID) for (const k of d ? [d, -d] : [0]) { const p = this.at(s + k); if (this.hidden(p)) return { ...p, s: s + k }; }
    return null;
  }
  /** Остановка: стоит свободно. hide: куда прятаться. На узкой некуда: side, уйдёт линией в ребро на месте. */
  stop(s, up = this.at(s).up) {
    const p = { ...this.at(s), s, up };
    if (!this.free(p, this.walk)) return null;
    p.hide = this.shelter(s) ?? { ...p, side: true };
    return p;
  }
  /** Между остановками не задевает ничего, даже поворачиваясь на углу. */
  passes(a, b) {
    for (let k = 1; k < 6; k++) { const p = this.at(mix(a.s, b.s, k / 6)); p.up = a.up + nearest(b.up - a.up) * (k / 6); if (!this.free(p, this.walk)) return false; }
    return true;
  }

  /** Дорога в сторону way (1 против часовой), пока свободно. На углу ступни сходятся в одну точку. */
  route(from, way, most) {
    const list = [];
    for (let p = from; list.length < most; ) {
      const next = p.s + way * STEP;
      let q;
      // Угол ближе шага: сначала на него, потом за него.
      // У тонкой линии два угла рядом.
      const c = this.corners.map((v) => ({ ...v, d: this.mod(way * (v.s - p.s)) })).filter((v) => v.d > 1e-6 && v.d <= (p.corner ? FOOT * 1.5 : STEP + FOOT)).sort((a, b) => a.d - b.d)[0];
      if (c) { q = this.stop(p.s + way * c.d, c.up); if (q) q.corner = true; } else q = this.stop(p.corner ? p.s + way * FOOT : next);
      if (!q || !this.passes(p, q)) break;
      list.push(q); p = q;
    }
    return list;
  }

  /** Место: первая остановка и всё дело свободны. air: сюда сядет и белый квадрат. */
  #place(s, way, ahead) {
    const first = this.stop(s);
    if (!first) return null;
    for (let a = 0; a <= ahead + 0.01; a += 0.2) { const p = this.stop(s + way * a * TALL); if (!p || !level(p) || !this.free(p, this.work(way))) return null; }
    return { edge: this, s, way, first, air: this.free(first, LAND) };
  }
  /** Все места этого человека. way: куда он смотрит вдоль края. */
  places() { return this.hero.corner ? this.#corners() : this.#runs(); }

  /** Участок не короче need ростов, не круче 35 градусов. */
  #runs() {
    const { need, ahead, back: rear = 0.5 } = this.hero, n = Math.ceil(this.long / GRID), grid = Array.from({ length: n }, (_, i) => this.at((i / n) * this.long)), step = this.long / n;
    const flat = grid.map((p) => level(p) && this.free(p, this.walk)), runs = [], out = [];
    for (let i = 0; i < n; i++) if (flat[i] && (!flat[(i + n - 1) % n] || (i === 0 && flat.every(Boolean)))) { let k = 1; while (k < n && flat[(i + k) % n]) k++; runs.push([i, k]); }
    for (const [i, k] of runs) {
      if (k * step < need * TALL) continue;
      for (const way of [1, -1]) {
        // Позади запас на пятку, впереди всё его дело.
        const back = TALL * rear, front = TALL * (ahead + 0.8);
        for (let d = back; d <= k * step - front; d += TALL * 0.25) { const p = this.#place(way > 0 ? i * step + d : (i + k - 1) * step - d, way, ahead); if (p) out.push(p); }
      }
    }
    return out;
  }

  /** У края: до угла впереди from ростов, у самого угла to. */
  #corners() {
    const { corner: [from, to], falls } = this.hero, out = [];
    for (const c of this.corners) for (const way of [1, -1]) for (const more of [0, 0.4]) {
      const s = c.s - way * (from + more) * TALL, last = c.s - way * (to + more) * TALL;
      // Между ним и углом другого угла нет.
      if (this.corners.some((o) => o !== c && this.mod(way * (o.s - s)) < (from + more + 0.2) * TALL)) continue;
      const p = this.#place(s, way, from - to);
      if (!p) continue;
      if (falls && !(p.fall = this.#fall(this.at(last), way))) continue;
      out.push(p);
    }
    return out;
  }
  /** Куда упадёт капля из ведра за краем: первая пластина прямо вниз. */
  #fall(p, way) {
    const c = Math.cos(p.up) * TALL, s = Math.sin(p.up) * TALL, x = p.x - s * way * 0.45 + c * 0.15, y = p.y + c * way * 0.45 + s * 0.15;
    for (let d = 0.2; d <= 10; d += 0.05) {
      const v = y - d * TALL;
      if ([-0.09, 0.09].some((r) => inside(this.poly, x + r * TALL, v))) return null;
      const plate = this.body.plates.filter((q) => q !== this.plate && inside(q.poly, x, v)).sort((a, b) => b.layer - a.layer)[0];
      if (plate) return d >= 1 ? { plate, x, y: v } : null;
    }
    return null;
  }
}
