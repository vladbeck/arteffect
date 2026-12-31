// Поле: какую пластину пахать, какими полосами и где машина в каждый миг. Плоские координаты Sculpture.poly, время в шестнадцатых.
import { inside } from './edges.js';

const BAR = 16, TURN = 4, LONG = 8 * BAR, LANE = 0.075, SEEN = 0.55, LEAST = 0.16, GRID = 20;
/** Ширины арта за такт: обычно и не быстрее. */
const PACE = 0.3, FAST = 0.42;
/** Насколько машина уходит за край, в своих длинах: носом при въезде, хвостом при выезде. wide: длина к ширине полосы. */
const SIZE = { tractor: { nose: 0.55, tail: 0.96, wide: 1.07 }, seeder: { nose: 0.55, tail: 0.78, wide: 1.07 }, harvester: { nose: 0.66, tail: 0.56, wide: 1 } };
/** Где у машины ложатся и собираются бугорки: вдоль неё и поперёк, пять окошек сеялки. */
export const SOW = -0.64, REAP = 0.5;
const ROWS = [-0.34, -0.17, 0, 0.17, 0.34], EDGE = 0.009;
const mix = (a, b, t) => a + (b - a) * t;

/** Подходящие пластины, лучшая первой. u вдоль полос, w поперёк. */
export function fields(body) {
  const out = [];
  for (const plate of body.plates) {
    if (plate.size < LEAST * LEAST * 0.7) continue;
    const P = plate.poly, n = P.length;
    // Длинная сторона. У круга её нет: полосы вдоль горизонтали.
    let long = 0, turn = 0;
    if (n < 9 || plate.form === 'half') P.forEach(([x, y], i) => { const [a, b] = P[(i + 1) % n], l = Math.hypot(a - x, b - y); if (l > long + 1e-6) { long = l; turn = Math.atan2(b - y, a - x); } });
    const c = Math.cos(turn), s = Math.sin(turn), flat = P.map(([x, y]) => [x * c + y * s, y * c - x * s]), us = flat.map((p) => p[0]), ws = flat.map((p) => p[1]);
    const u0 = Math.min(...us), u1 = Math.max(...us), w0 = Math.min(...ws), w1 = Math.max(...ws);
    if (Math.min(u1 - u0, w1 - w0) < LEAST) continue;
    const at = (u, w) => [u * c - w * s, u * s + w * c], over = body.plates.filter((q) => q.layer > plate.layer), dots = [];
    let all = 0;
    for (let i = 0; i < GRID; i++) for (let j = 0; j < GRID; j++) {
      const w = mix(w0, w1, (j + 0.5) / GRID), [x, y] = at(mix(u0, u1, (i + 0.5) / GRID), w);
      if (!inside(P, x, y)) continue;
      all++;
      if (!over.some((q) => inside(q.poly, x, y))) dots.push([x, y, w]);
    }
    const seen = dots.length / (all || 1);
    if (seen >= SEEN) out.push({ plate, c, s, at, flat, w0, w1, dots, seen, area: plate.size * seen });
  }
  return out.sort((a, b) => b.area - a.area);
}

/** Докуда пластина тянется внутри полосы. */
function reach(flat, a, b) {
  const us = [];
  flat.forEach(([u, w], i) => {
    const [x, y] = flat[(i + 1) % flat.length];
    if (w >= a && w <= b) us.push(u);
    for (const k of [a, b]) if ((w < k) !== (y < k)) us.push(u + ((x - u) * (k - w)) / (y - w));
  });
  return [Math.min(...us), Math.max(...us)];
}

/** Полосы по порядку: { a, b: поперёк, from, to: вдоль, dir, at: когда въезжает, run: сколько едет }. */
export function plough(field, dice, kind = 'tractor', longest = LONG) {
  const { nose: NOSE, tail: TAIL, wide: fit } = SIZE[kind];
  const n = Math.max(2, Math.round((field.w1 - field.w0) / LANE)), wide = (field.w1 - field.w0) / n;
  // Плуг чуть уже полосы.
  const unit = Math.min(0.088, wide * fit), rows = [];
  for (let i = 0; i < n; i++) {
    const a = field.w0 + i * wide, b = a + wide, [l, r] = reach(field.flat, a, b);
    rows.push({ a, b, l, r, seen: field.dots.filter((d) => d[2] >= a && d[2] < b).length });
  }
  // Половинками такта: каждая полоса начинается с сильной доли.
  const bars = (row, pace) => Math.max(1, Math.ceil((((row.r - row.l + (NOSE + TAIL) * unit) / pace) * BAR + TURN) / (BAR / 2) - 1e-6) / 2);
  const all = rows.reduce((s, row) => s + bars(row, PACE), 0) * BAR, pace = all <= longest ? PACE : FAST;
  // Не успевает всё: те подряд, где больше видно, лучше от края.
  let best = null;
  for (let i = 0; i < n; i++) {
    let time = 0, seen = 0, k = i;
    while (k < n && time + bars(rows[k], pace) * BAR <= longest) { time += bars(rows[k], pace) * BAR; seen += rows[k].seen; k++; }
    if (k === i) continue;
    const rank = seen + (i === 0 || k === n ? 0.5 : 0);
    if (!best || rank > best.rank) best = { rank, i, k };
  }
  if (!best) return null;
  let list = rows.slice(best.i, best.k), dir = dice() < 0.5 ? 1 : -1, at = 0;
  // Начинает от края пластины.
  if (best.i > 0 || (best.k === n && dice() < 0.5)) list = list.reverse();
  const lanes = list.map((row) => {
    const long = bars(row, pace) * BAR, from = dir > 0 ? row.l - NOSE * unit : row.r + NOSE * unit, to = dir > 0 ? row.r + TAIL * unit : row.l - TAIL * unit, lane = { a: row.a, b: row.b, l: row.l, r: row.r, from, to, dir, at, run: long - TURN };
    at += long; dir = -dir;
    return lane;
  });
  return { kind, field, lanes, unit, wide, end: at - TURN, all: n };
}

/** Сколько после отъезда след ещё держится целиком. */
export const stay = (kind) => (kind === 'seeder' ? TURN + BAR : 0);

/** Где машина: u, w, куда едет (угол в осях полос), номер полосы. */
export function where({ lanes }, pos) {
  const i = Math.max(0, lanes.findLastIndex((v) => v.at <= pos)), v = lanes[i], t = pos - v.at, mid = (v.a + v.b) / 2, way = v.dir > 0 ? 0 : Math.PI;
  const next = lanes[i + 1];
  if (t <= v.run || !next) return { i, u: mix(v.from, v.to, Math.min(1, t / v.run)), w: mid, turn: way };
  // Разворот за краем, в сторону следующей полосы.
  const k = (t - v.run) / TURN, far = (next.a + next.b) / 2;
  return { i, u: mix(v.to, next.from, k), w: mix(mid, far, (1 - Math.cos(Math.PI * k)) / 2), turn: way + Math.PI * k * Math.sign(far - mid) * v.dir };
}

/**
 * Бугорки: { t: шаг, x, y, k: ступень ноты, box: окошко сеялки, again: когда подпрыгнет в конце }. Там, где машина окажется в миг щелчка: сеялка их кладёт, комбайн собирает.
 * beat(t): место щелчка в петле или -1. Ряд зависит от него, поэтому узор повторяется вместе с петлёй.
 */
export function seeds(work, beat, dice) {
  const { field, lanes, unit, kind } = work, off = kind === 'seeder' ? SOW : REAP, luck = Array.from({ length: 32 }, () => Math.floor(dice() * ROWS.length)), out = [];
  const low = Math.min(...lanes.map((v) => v.a)), high = Math.max(...lanes.map((v) => v.b)), up = field.c < 0 ? -1 : 1;
  lanes.forEach((v) => {
    for (let t = Math.ceil(v.at); t <= v.at + v.run; t++) {
      const g = beat(t);
      if (g < 0) continue;
      const row = luck[g % 32], u = mix(v.from, v.to, (t - v.at) / v.run) + v.dir * off * unit, w = (v.a + v.b) / 2 + ROWS[row] * unit, [x, y] = field.at(u, w);
      if (!inside(field.plate.poly, x, y, EDGE)) continue;
      const h = (w - low) / (high - low);
      out.push({ t, x, y, w, box: v.dir > 0 ? row : ROWS.length - 1 - row, k: Math.round((up > 0 ? h : 1 - h) * 6) });
    }
  });
  // Уехала сеялка: волна слева направо, такт с сильной доли.
  if (kind === 'seeder') [...out].sort((a, b) => a.x - b.x).forEach((d, i, all) => { d.again = work.end + TURN + Math.floor((i * BAR) / all.length); });
  return out;
}
