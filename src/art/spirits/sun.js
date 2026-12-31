// Солнце: трое катят красный круг в гору, он срывается с угла и сам всходит у них за спиной, уже лимонный. Рост человека = 1, шаги в шестнадцатых.
// Замысел: docs/geometry/GEOMETRY.md, часть 1. x: в гору вдоль ребра, y: от ребра наружу, начало у нижнего конца участка.
import { PAPER, PIGMENTS } from '../compose.js';
import { apart } from '../space.js';
import { BODY, LEGS, halves, legs } from './cast.js';
import { stance } from './draw.js';
import { TALL, alike, box, inside, nearest } from './edges.js';

const { red, maroon, blue, lemon, black, navy, sage, ochre } = PIGMENTS, RAD = Math.PI / 180;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Шаги в гору и один назад. На 44 круг встаёт на самый угол. */
const PUSHES = [[8, 1], [16, 1], [20, 1], [24, 1], [28, 1], [32, 1], [36, -1], [40, 1], [44, 1]], NET = PUSHES.reduce((s, v) => s + v[1], 0);
/** Отпустили руки, сорвался, всходит, взошёл, оборачиваются, уходит вверх. */
const EASE = 48, SLIP = 64, RISE = 80, UP = 112, TURNS = [116, 120, 124], CHEER = 126, AWAY = 128;
/** Длиннее нельзя: в ролик на 13 тактов помещается 141 шаг. */
export const END = 138;
/** Ребро, наклон, самый широкий шаг. Первый стоит в FIRST от точки, где круг касается ребра, остальные через APART. */
const LEAST = 4.5, MOST = 6.6, SLOPE = [8 * RAD, 40 * RAD], STRIDE = 0.55, FIRST = 1.42, APART = 0.56, EAST = 0.95;

const HANG = { arml: [-0.1, 0.74, -0.17, 0.44], armr: [0.1, 0.74, 0.17, 0.44] };
const PUSH = { left: [0.02, 0.34, 0.13, 0.79], right: [0.15, 0.31, 0.27, 0.75], head: [0.29, 0.86], back: [0.04, 0.36, -0.22, -0.03], front: [0.1, 0.36, 0.12, -0.03], arml: [0.17, 0.7, 0.5, 0.66], armr: [0.26, 0.64, 0.52, 0.56] };
const POSES = {
  stand: { ...LEGS, ...BODY, ...HANG }, push: PUSH, step: { ...PUSH, back: [0.04, 0.36, -0.04, -0.03], front: [0.1, 0.36, 0.27, -0.03] },
  reach: { ...PUSH, arml: [0.17, 0.72, 0.55, 0.8], armr: [0.26, 0.66, 0.6, 0.68] }, cheer: { ...LEGS, ...BODY, arml: [-0.1, 0.76, -0.24, 1.14], armr: [0.1, 0.76, 0.24, 1.14] },
};
const man = (title, a, b, head) => ({
  title, walk: [0.36, 1.15], colors: [a, b, head, black, ochre], poses: POSES,
  parts: [...legs(black), ...halves(a, b), { name: 'head', round: 0.1, color: head, at: 0.9 }, { name: 'arml', wide: 0.08, color: a, like: 'left' }, { name: 'armr', wide: 0.08, color: b, like: 'right' }],
});
/** Первый у самого круга, он же его рисует. */
export const ROLLERS = [{ ...man('катит солнце', blue, lemon, PAPER), prop: disc }, man('катит вторым', sage, PAPER, ochre), man('катит третьим', PAPER, navy, PAPER)];

/** Горки: прямая сторона, у верхнего конца угол, за которым бок уходит вниз, над ней и за углом свободно. */
export function hills(edge) {
  const { plate, body } = edge, out = [];
  if (plate.form === 'circle' || plate.form === 'half') return out;
  const near = body.plates.filter((q) => q !== plate && q.layer >= plate.layer), front = near.filter((q) => q.layer > plate.layer);
  const open = (r, list) => list.every((q) => apart(r, q.poly, Math.min(q.margin, 0.006)));
  edge.sides.forEach((side, i) => {
    const lean = Math.abs(nearest(side.up - Math.PI / 2)), long = side.long / TALL, n = edge.sides.length;
    if (lean < SLOPE[0] || lean > SLOPE[1] || long < LEAST) return;
    // way: в гору вдоль края. next: бок за верхним углом.
    const way = side.by > side.ay ? 1 : -1, next = edge.sides[(i + way + n) % n];
    if (nearest(next.up - side.up) * way < 45 * RAD) return;
    const len = Math.min(long, MOST), base = long - len, at = (x) => (way > 0 ? side.from + (base + x) * TALL : side.from + side.long - (base + x) * TALL);
    const step = Math.min(STRIDE, (len - FIRST - APART * 2 - 0.2) / NET), spot = (x, y = 0) => { const p = edge.at(at(0) + way * x * TALL); return { ...p, x: p.x + Math.cos(side.up) * y * TALL, y: p.y + Math.sin(side.up) * y * TALL }; };
    const mid = { ...edge.at(at(len / 2)), up: side.up }, zone = (a, b, d, u) => box(mid, way > 0 ? [len / 2 - b, len / 2 - a, d, u] : [a - len / 2, b - len / 2, d, u]);
    const road = zone(0, len, 0.05, 2.05), past = zone(len, len + 1.2, -1.2, 2), rise = zone(0, 2, 0.05, 2.6);
    if (!open(road, near) || !open(past, near) || !open(rise, front)) return;
    const lower = body.ranked.filter((q) => q.layer < plate.layer).reverse(), over = (x, y) => { const p = spot(x, y); return lower.find((q) => inside(q.poly, p.x, p.y))?.color; };
    // Сливается со своей пластиной или с той, что за ним: темнее.
    const like = (rgb, ...spots) => [plate.color, ...spots.map(([x, y]) => over(x, y))].some((c) => c && alike(rgb, c));
    const hot = like(red, [len - step * NET, 1], [len, 1]) ? maroon : red, warm = like(lemon, [EAST, 1.4]) ? ochre : lemon;
    out.push({ kind: 'sun', edge, s: at(len / 2), way: 1, first: mid, up: way, at, len, step, low: spot(0), next, hot, warm, rooms: [road, past, rise], view: [...road, ...past, ...rise].map(([x, y]) => ({ x, y })) });
  });
  // Сначала самые длинные.
  return out.sort((a, b) => b.len - a.len);
}

/** Ход троих: { at, x, pose, in, back }. x: ростов от нижнего конца, back: лицом вниз. И все звуки. */
export function rolling({ len, step }) {
  const start = len - step * NET, sounds = [];
  const men = [0, 1, 2].map((i) => {
    let x = start - FIRST - i * APART;
    const at = i / 2, keys = [{ at, x, pose: 'stand', in: 0 }, { at: at + 2, x, pose: 'stand', in: 1 }, { at: at + 4, x, pose: 'stand' }, { at: at + 6, x, pose: 'push' }];
    // Шаг из трёх коротких толчков: круг тяжёлый.
    for (const [at, way] of PUSHES) { for (let n = 0; n < 3; n++) { x += (way * step) / 3; keys.push({ at: at + n * (way < 0 ? 0.6 : 1), x, pose: n < 2 ? 'step' : 'push' }); } }
    keys.push({ at: EASE + 2, x, pose: 'stand' });
    if (!i) keys.push({ at: SLIP + 1, x, pose: 'reach' }, { at: RISE + 12, x, pose: 'stand' });
    keys.push({ at: TURNS[i], x, pose: 'stand', back: true });
    if (i === 2) keys.push({ at: CHEER, x, pose: 'cheer', back: true });
    keys.push({ at: AWAY + 2 + i, x, pose: 'stand', back: true }, { at: AWAY + 4 + i, x, pose: 'stand', back: true, in: 1 }, { at: AWAY + 6 + i, x, pose: 'stand', back: true, in: 0 });
    return keys;
  });
  let k = 0;
  for (const [at, way] of PUSHES) { sounds.push({ at, kind: 'shove', k: way < 0 ? k - 2 : k }); k += way; }
  sounds.push({ at: EASE + 1, kind: 'poise', steps: SLIP - EASE - 1 }, { at: SLIP + 4, kind: 'crash', shake: 0.3 });
  [0, 2, 4, 7].forEach((n, i) => sounds.push({ at: RISE + i * 8, kind: 'dawn', k: n, steps: UP - RISE - i * 8 }));
  sounds.push({ at: UP, kind: 'sunrise', shake: 0.3 }, { at: CHEER, kind: 'lift', k: 3 });
  return { men, sounds, end: END };
}

/** Круг. Пока его катят, он прижат к рукам первого. left: 1 на месте, 0 уже нет: ложится ребром в линию. */
function disc(v, f, out, left) {
  const { pos, place } = v, { len, step, low, first, up: way, next, hot, warm } = place, back = -(f.thick / 2 + 0.003);
  if (left <= 0 || pos < 0) return;
  const n = [Math.cos(first.up), Math.sin(first.up)], e = [n[1] * way * -1, n[0] * way], dim = (c) => c.map((m) => m * 0.5);
  const put = ([x, y], z) => f.at(low.x + (e[0] * x + n[0] * y) * TALL, low.y + (e[1] * x + n[1] * y) * TALL).map((m, i) => m + f.N[i] * z);
  // cut: [x, y, наружу x, y]. Видно только то, что вышло из-за края: у тонкой пластины круг иначе торчал бы снизу.
  const draw = (cx, cy, r, turn, rgb, wide, z, cut = null) => {
    const over = ([x, y]) => (x - cut[0]) * cut[2] + (y - cut[1]) * cut[3], trim = (P) => (cut ? P.flatMap((a, i) => { const b = P[(i + 1) % P.length], u = over(a), w = over(b); return [...(u >= 0 ? [a] : []), ...(u >= 0 !== w >= 0 ? [a.map((m, k) => m + ((b[k] - m) * u) / (u - w))] : [])]; }) : P);
    const ring = trim(Array.from({ length: 48 }, (_, i) => [cx + r * wide * Math.cos((i * Math.PI) / 24), cy + r * Math.sin((i * Math.PI) / 24)])), c = Math.cos(turn), s = Math.sin(turn), w = 0.045 * r;
    const line = trim([[0, -w], [r * 0.985, -w], [r * 0.985, w], [0, w]].map(([a, b]) => [cx + (a * c - b * s) * wide, cy + a * s + b * c]));
    if (ring.length > 2) out.shape(ring.map((p) => put(p, z)), f.N, rgb, ring, 230);
    if (line.length > 2) out.shape(line.map((p) => put(p, z + 0.0006)), f.N, dim(rgb), line, 231);
  };
  const start = len - step * NET, roll = (x) => Math.PI / 4 - (x - start);
  if (pos < SLIP) {
    const wide = smooth((pos - 2) / 5) * left, x = (v.shown.p.s - place.at(0)) / (place.at(1) - place.at(0)) + FIRST;
    if (wide <= 0.02) return;
    draw(x, 1, 1, roll(x), hot, wide, 0);
    const st = stance(f, { ...first, x: low.x + e[0] * x * TALL, y: low.y + e[1] * x * TALL }), { ranked } = v.edge.body;
    out.shadow({ foot: st.foot, N: st.N, T: st.T.map((m) => m * 4.5 * wide), U: st.U.map((m) => m * 2) }, ranked.filter((q) => q.layer < v.plate.layer).reverse(), v.turn, 0.75 * wide);
  } else if (pos < RISE) {
    // Через угол, потом вниз по боку и за пластину. (dx, dy): вниз по боку, (ox, oy): от него наружу.
    const o = [Math.cos(next.up), Math.sin(next.up)], ox = o[0] * e[0] + o[1] * e[1], oy = o[0] * n[0] + o[1] * n[1], dx = oy, dy = -ox;
    const turn = clamp((pos - SLIP) / 2.4, 0, 1), q = clamp((pos - SLIP - 2.4) / 3.2, 0, 1);
    if (q >= 1) return;
    const a = mix(Math.PI / 2, Math.atan2(oy, ox), turn * turn), go = q * 1.5, into = smooth(q * 1.1) * 2.1;
    draw(len + Math.cos(a) + dx * go - ox * into, Math.sin(a) + dy * go - oy * into, 1, roll(len) - (Math.PI / 2 - a) * 2 - go, hot, left, q > 0 ? back : 0, q > 0 ? [len, 0, ox, oy] : null);
  } else {
    // Всходит ровно, а не ступенью: единственное плавное движение. Потом выше и в точку.
    const t = smooth((pos - RISE) / (UP - RISE)), off = smooth((pos - AWAY) / 8), r = 1 - off;
    if (r > 0.02) draw(EAST, mix(-1.05, 1.45, t) + off, r, Math.PI / 2 + 0.5 * (1 - t), warm, left, back, t < 1 ? [0, 0, 0, 1] : null);
  }
}
