// Рёбра пластин как дорога: где стоять, куда идти, где спрятаться. Плоские координаты Sculpture.poly: x вправо, y вверх, единица ширина арта.
import { apart } from '../space.js';

/** Рост человека и шаг. */
export const TALL = 0.06, STEP = TALL * 0.3;
const RAD = Math.PI / 180, SHARP = 20 * RAD, LEVEL = 35 * RAD, GRID = TALL * 0.1, FOOT = TALL * 0.2, SEEK = TALL * 1.2, PI2 = 2 * Math.PI;
/** Сколько места он занимает, в ростах: слева, справа, снизу, сверху. Ход, работа с косой, квадрат на посадке, за пластиной. */
const WALK = [-0.36, 0.36, 0.04, 1.15], WORK = [-0.85, 0.85, 0.04, 1.1], LAND = [-1, 1, 0.04, 1.8], HIDE = [-0.34, 0.34, -1.3, -0.12];
export const nearest = (a) => ((((a + Math.PI) % PI2) + PI2) % PI2) - Math.PI;
/** Запас до соседних пластин. */
const ROOM = 0.012;
const mix = (a, b, t) => a + (b - a) * t;

/** Прямоугольник ростом с человека, стоящего в точке (x, y), вверх по углу a. */
function box(x, y, a, [l, r, d, u]) {
  const ux = Math.cos(a) * TALL, uy = Math.sin(a) * TALL;
  return [[l, d], [r, d], [r, u], [l, u]].map(([p, q]) => [x + uy * p + ux * q, y - ux * p + uy * q]);
}
export function inside(P, x, y, room = 0) {
  return P.every(([ax, ay], i) => { const [bx, by] = P[(i + 1) % P.length], l = Math.hypot(bx - ax, by - ay); return l < 1e-9 || ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / l > room; });
}

/** Край одной пластины. s: путь вдоль края против часовой стрелки. */
export class Edge {
  constructor(plate, body) {
    this.plate = plate;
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

  mod(s) { return ((s % this.long) + this.long) % this.long; }
  /** Точка края: место и куда здесь верх. */
  at(s) {
    s = this.mod(s);
    const e = this.sides.findLast((v) => v.from <= s) ?? this.sides[0], t = (s - e.from) / e.long;
    return { s, x: mix(e.ax, e.bx, t), y: mix(e.ay, e.by, t), up: e.up };
  }
  free(p, room) { const b = box(p.x, p.y, p.up, room); return this.walls.every((w) => apart(b, w.poly, w.room)); }
  hidden(p) { return box(p.x, p.y, p.up, HIDE).every(([x, y]) => inside(this.poly, x, y)); }

  /** Ближайшее место, где человек целиком за пластиной. */
  shelter(s) {
    for (let d = 0; d <= SEEK; d += GRID) for (const k of d ? [d, -d] : [0]) { const p = this.at(s + k); if (this.hidden(p)) return { ...p, s: s + k }; }
    return null;
  }
  /** Остановка: стоит свободно. hide: куда прятаться. На узкой некуда: side, уйдёт линией в ребро на месте. */
  stop(s, up = this.at(s).up) {
    const p = { ...this.at(s), s, up };
    if (!this.free(p, WALK)) return null;
    p.hide = this.shelter(s) ?? { ...p, side: true };
    return p;
  }
  /** Между остановками не задевает ничего, даже поворачиваясь на углу. */
  passes(a, b) {
    for (let k = 1; k < 6; k++) { const p = this.at(mix(a.s, b.s, k / 6)); p.up = a.up + nearest(b.up - a.up) * (k / 6); if (!this.free(p, WALK)) return false; }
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

  /**
   * Места для работы: участок не короче need ростов, не круче 35 градусов. ahead: сколько ростов он пройдёт за делом.
   * way: куда он смотрит вдоль края.
   */
  places(need, ahead) {
    const n = Math.ceil(this.long / GRID), grid = Array.from({ length: n }, (_, i) => this.at((i / n) * this.long)), step = this.long / n;
    const flat = grid.map((p) => Math.abs(nearest(p.up - Math.PI / 2)) <= LEVEL && this.free(p, WALK)), runs = [], out = [];
    for (let i = 0; i < n; i++) if (flat[i] && (!flat[(i + n - 1) % n] || (i === 0 && flat.every(Boolean)))) { let k = 1; while (k < n && flat[(i + k) % n]) k++; runs.push([i, k]); }
    for (const [i, k] of runs) {
      if (k * step < need * TALL) continue;
      for (const way of [1, -1]) {
        // Позади запас на пятку, впереди вся трава.
        const back = TALL * 0.5, front = TALL * (ahead + 0.8);
        for (let d = back; d <= k * step - front; d += TALL * 0.25) {
          const s = way > 0 ? i * step + d : (i + k - 1) * step - d, first = this.stop(s);
          if (!first || !this.free(first, LAND)) continue;
          let ok = true;
          for (let a = 0; ok && a <= ahead + 0.01; a += 0.2) { const p = this.stop(s + way * a * TALL); ok = !!p && this.free(p, WORK); }
          if (ok) out.push({ edge: this, s, way, first });
        }
      }
    }
    return out;
  }
}
