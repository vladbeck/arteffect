// Архитектоны: белый город-башня, харьковские Госпром и «Зеркальная струя» (stream.js). Вырастают из ребра, стоят, звучат и складываются обратно. Рост человека = 1, шаги в шестнадцатых.
// Замысел: docs/geometry/GEOMETRY.md, часть 2. Единственные гости с настоящим объёмом.
import { PAPER, PIGMENTS } from '../compose.js';
import { SIX } from '../score.js';
import { PARENT } from './child.js';
import { stance } from './draw.js';
import { TALL, box, nearest } from './edges.js';
import { stream, streamSounds } from './stream.js';
import { apart } from '../space.js';

const { red, blue, lemon, pink, navy, black, green } = PIGMENTS, RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Высота в ростах: берём самую большую, которая помещается. Таблица нарисована для 5. */
const SIZES = [5, 4, 3], FULL = 5, LEAN = 25 * RAD;
/** Тон лица по рядам: 0 задний, 3 передний. Теневая грань на лице. */
const TONE = [0.66, 0.8, 0.91, 1.02], EDGE = 0.42;
/** Человек на экране около 27 точек: уже 4 точек брусок и уже 1,5 точки грань не видны. */
const THIN = 0.15, LINE = 0.055;
/** Начало роста, складывание, конец. */
const GROW = 16, FOLD = 112, GONE = 128, LAST = 136;
export const END = 141, TRUNK = GROW + 48;

/** Из docs/geometry/architecton.json. at: шестнадцатая от начала второго такта, light: когда на него приходит свет, fold: когда складывается. */
const CITY = [
  // x, z, ширина, глубина, низ, верх, at, ряд, light, fold
  [0, 0, 3.4, 0.8, 0, 0.22, 0, 2, 0, 15], [0.1, 0, 2.5, 0.7, 0.22, 0.5, 4, 2, 0, 14],
  [-0.62, 0.02, 0.5, 0.5, 0.5, 2.5, 8, 1, 4, 13], [0.62, 0.02, 0.46, 0.5, 0.5, 2, 12, 1, 12, 12],
  [-1.08, 0.05, 0.36, 0.42, 0.22, 1.5, 16, 2, 2, 11], [1.05, 0.05, 0.34, 0.42, 0.22, 1.2, 18, 2, 14, 10],
  [-1.45, 0.1, 0.26, 0.36, 0.22, 0.85, 20, 3, 1, 9], [1.4, 0.1, 0.24, 0.36, 0.22, 0.65, 22, 3, 15, 9],
  [0, 0.24, 1.9, 0.16, 1.05, 1.19, 24, 3, 5, 8], [-0.86, -0.05, 0.14, 0.4, 0.5, 2.05, 26, 1, 3, 8],
  [0.9, -0.05, 0.12, 0.4, 0.5, 1.65, 28, 1, 13, 7], [0.45, 0.2, 0.9, 0.16, 1.6, 1.72, 30, 3, 12, 7],
  [-0.42, 0.32, 0.17, 0.2, 0.5, 1, 32, 3, 5, 6], [-0.17, 0.32, 0.17, 0.2, 0.5, 1.3, 33, 3, 7, 6],
  [0.08, 0.32, 0.17, 0.2, 0.5, 1.55, 34, 3, 9, 5], [0.33, 0.32, 0.17, 0.2, 0.5, 0.95, 35, 3, 11, 5],
  [-0.27, 0.14, 0.14, 0.5, 0.5, 3.1, 36, 2, 6, 4], [0.31, 0.14, 0.12, 0.5, 0.5, 2.7, 38, 2, 10, 3],
  [0, -0.02, 0.42, 0.5, 0.5, 4.1, 48, 0, 8, 2], [0.03, -0.02, 0.24, 0.34, 4.1, 4.55, 50, 1, 8, 1],
  // Красный вдвое шире, чем на эскизе: на телефоне он был бы меньше трёх точек.
  [0.03, 0.02, 0.18, 0.16, 4.55, 5, 52, 3, 8, 0],
].map(([x, z, wide, deep, from, to, at, row, light, fold], i) => ({ x, z, wide, deep, from, to, at, row, light, fold, i, long: at === 48 ? 2 : 1, lying: wide > (to - from) * 1.5 && i > 1, flat: wide > (to - from) * 1.5, red: to === 5 }));

/** Этаж Госпрома в ростах. Окна всех корпусов на одной сетке, поэтому ленты продолжают друг друга. */
const FLOOR = 0.235, GLASS = [58, 64, 76];
/** Харьковский Госпром, сжатый по ширине и выпрямленный: две башни по сторонам середины, крылья ниже к краям, мосты, мачта справа. */
const HOUSE = [
  // x, z, ширина, глубина, низ, верх, at, ряд, fold, вид. Пара: слева на шестнадцатую раньше или вместе.
  [0, -0.25, 0.9, 0.3, 0, 1.25, 0, 0, 15],
  [-0.78, 0, 0.72, 0.5, 0, 2.45, 4, 2, 14], [0.78, 0, 0.72, 0.5, 0, 2.45, 8, 2, 13],
  [-0.4, 0.22, 0.22, 0.4, 0, 1.72, 12, 3, 12, 'glass'], [0.4, 0.22, 0.22, 0.4, 0, 1.72, 12, 3, 12, 'glass'],
  [-1.14, 0.22, 0.2, 0.4, 0, 1.72, 16, 3, 11], [1.14, 0.22, 0.2, 0.4, 0, 1.72, 18, 3, 11],
  [-2.14, 0, 0.52, 0.5, 0, 2, 20, 2, 10], [2.14, 0, 0.52, 0.5, 0, 2, 22, 2, 10],
  [-2.5, 0.12, 0.28, 0.42, 0, 1.5, 24, 3, 9], [2.5, 0.12, 0.28, 0.42, 0, 1.5, 26, 3, 9],
  [-2.77, 0.2, 0.28, 0.4, 0, 1.12, 28, 3, 8], [2.77, 0.2, 0.28, 0.4, 0, 1.12, 30, 3, 8],
  [-0.76, -0.02, 0.48, 0.4, 2.45, 2.9, 32, 1, 7], [0.76, -0.02, 0.48, 0.4, 2.45, 2.9, 33, 1, 7],
  [-0.74, -0.02, 0.26, 0.3, 2.9, 3.12, 34, 2, 6], [0.74, -0.02, 0.26, 0.3, 2.9, 3.12, 35, 2, 6],
  [-2.1, -0.02, 0.32, 0.4, 2, 2.36, 36, 1, 5], [2.1, -0.02, 0.32, 0.4, 2, 2.36, 36, 1, 5],
  [-1.56, 0.12, 0.72, 0.3, 1.12, 1.52, 37, 3, 4, 'bridge'], [1.56, 0.12, 0.72, 0.3, 1.12, 1.52, 39, 3, 4, 'bridge'],
  [0.74, -0.02, 0.17, 0.17, 3.12, 3.5, 48, 3, 3, 'mast'], [0.74, -0.02, 0.15, 0.15, 3.5, 3.88, 49, 3, 2, 'mast'], [0.74, -0.02, 0.15, 0.15, 3.88, 4.24, 50, 3, 1, 'mast'], [0.74, -0.02, 0.15, 0.15, 4.24, 4.65, 51, 3, 0, 'mast'],
].map(([x, z, wide, deep, from, to, at, row, fold, kind], i) => ({ x, z, wide, deep, from, to, at, row, fold, kind, i, long: 1, lying: kind === 'bridge', flat: kind === 'bridge', red: to === 3.88 || to === 4.65,
  floors: kind === 'mast' ? [] : Array.from({ length: 12 }, (_, n) => n).filter((n) => { const lo = 0.07 + n * FLOOR; return lo >= from + 0.03 && lo + 0.125 <= to - 0.04; }) }));

/**
 * Три архитектона. half: половина ширины. aside: сколько от неё до человека. shape: силуэт ящиками, слева, справа и сверху.
 * light: когда приходит свет. На белом городе он идёт слева направо, в Госпроме зажигает окна этаж за этажом и остаётся.
 */
export const PLANS = {
  tower: { bars: CITY, half: 1.7, aside: 0.55, light: 96, shade: 2.4, shape: [[-1.7, 1.7, 0.9], [-1.3, 1.25, 1.55], [-0.98, 0.98, 2.55], [-0.4, 0.42, 3.15], [-0.24, 0.24, 5.05]] },
  gosprom: { bars: HOUSE, half: 2.95, aside: 0.5, light: 88, shade: 4, shape: [[-2.95, 2.95, 1.2], [-2.45, 2.45, 2.4], [-1.18, 1.18, 3.15], [0.6, 0.88, 4.7]] },
  stream: { half: 2.05, aside: 0.5, shade: 2.8, shape: [[-2.11, 1.99, 0.62], [-2.05, 2.05, 1.12], [-1.02, 1.02, 3.3], [-0.85, 0.85, 3.7], [-0.47, 0.47, 4.4], [-0.1, 0.1, 5.1]] },
};
/** Нота по высоте верха: выше брус, выше нота. */
for (const plan of [PLANS.tower, PLANS.gosprom]) { const tops = [...new Set(plan.bars.map((b) => b.to))].sort((a, b) => a - b); for (const b of plan.bars) b.note = Math.round((tops.indexOf(b.to) / (tops.length - 1)) * 9); }

const SIDE = { arml: [-0.1, 0.74, -0.18, 0.46], armr: [0.1, 0.74, 0.18, 0.46] };
/** Смотрит вверх: голова откинута. */
const LOOK = { ...PARENT.poses.stand, left: [-0.075, 0.34, -0.095, 0.8], right: [0.075, 0.34, 0.055, 0.8], head: [-0.045, 0.91] };
const poses = { ...PARENT.poses, look: { ...LOOK, ...SIDE }, point: { ...LOOK, arml: SIDE.arml, armr: [0.09, 0.74, 0.34, 1.06] } };
/** Двое у подножия. Первый несёт и саму башню. */
export const GUIDE = { ...PARENT, title: 'архитектон', poses, prop: tower, colors: [blue, lemon, PAPER, black, green], parts: PARENT.parts.map((p) => ({ ...p, color: { left: blue, arml: blue, right: lemon, armr: lemon }[p.name] ?? p.color })) };
export const GUEST = { ...PARENT, title: 'зритель', poses, colors: [pink, navy, PAPER, black, red] };

/** У Госпрома и «Струи» второй в цветах герба Харькова: зелёный и золото рога изобилия. Первый и так жёлто-синий. */
const FIELD = [22, 134, 66], HORN = [232, 150, 50];
export const KHARKIV = { ...GUEST, title: 'харьковчанин', colors: [FIELD, HORN, PAPER, black], parts: PARENT.parts.map((p) => ({ ...p, color: { left: FIELD, arml: FIELD, right: HORN, armr: HORN }[p.name] ?? p.color })) };
PLANS.gosprom.guest = PLANS.stream.guest = KHARKIV;

/** Силуэт ступенчатой горой, в ростах: слева, справа, снизу, сверху. */
export const outline = ({ shape }, k) => shape.map(([a, b, top]) => [a * k, b * k, 0.04, top * k]);
/** Где стоят двое: от середины башни. */
const beside = (plan, high) => plan.half * (high / FULL) + plan.aside;

/** Места на прямых верхних рёбрах с наклоном до 25 градусов. Башня стоит на пластине, поэтому мешают только те, что ближе к зрителю. */
export function lots(edge, kind) {
  const plan = PLANS[kind], out = [], front = edge.body.plates.filter((q) => q.layer > edge.plate.layer), free = (p, r) => { const b = box(p, r); return front.every((q) => apart(b, q.poly, Math.min(q.margin, 0.006))); };
  for (const side of edge.sides) {
    if (Math.abs(nearest(side.up - Math.PI / 2)) > LEAN) continue;
    for (const high of SIZES) {
      const half = (beside(plan, high) + 0.45) * TALL, shape = outline(plan, high / FULL);
      let found = 0;
      for (let d = half; d <= side.long - half; d += TALL * 0.3) {
        const s = side.from + d, first = edge.at(s);
        if (!shape.every((r) => free(first, r))) continue;
        const men = [1, -1].map((k) => edge.stop(s + k * beside(plan, high) * TALL));
        if (men.every(Boolean)) { out.push({ kind, plan, edge, s, way: 1, first, high, prior: high, men, top: box(first, [0, 0.1, 0, high])[3] }); found++; }
      }
      if (found) break;
    }
  }
  return out;
}

/** Ход двоих и все звуки. */
export function building({ bars, light }) {
  const person = (at, up) => [{ at, pose: 'stand', in: 0 }, { at: at + 2, pose: 'stand', in: 1 }, { at: at + 4, pose: 'stand' }, { at: GROW + 16, pose: 'look' }, ...(up ? [{ at: TRUNK + 6, pose: 'point' }, { at: 88, pose: 'look' }] : []), { at: GONE, pose: 'stand' }, { at: LAST, pose: 'stand', in: 1 }, { at: LAST + 2, pose: 'stand', in: 0 }];
  const sounds = [], men = [person(4, true), person(8, false)];
  if (!bars) return { men, sounds: [...streamSounds(GROW, FOLD), { at: TRUNK, kind: 'trunk', shake: 0.45 }], end: END };
  const loud = new Set([48]);
  for (const b of bars) { if (loud.has(b.at)) continue; loud.add(b.at); sounds.push({ at: GROW + b.at, kind: b.kind === 'bridge' ? 'span' : 'stone', k: b.note }); }
  sounds.push({ at: TRUNK, kind: 'trunk', shake: 0.45 });
  // На одну шестнадцатую одна нота, самый высокий брус. В Госпроме нота на этаж.
  const best = (key, n) => bars.filter((b) => b[key] === n).sort((a, b) => b.to - a.to)[0];
  for (let n = 0; n < 16; n++) {
    const lit = bars === HOUSE ? n < 12 && n : best('light', n).note, down = best('fold', n);
    if (lit !== false) sounds.push({ at: light + n, kind: 'facade', k: lit });
    sounds.push({ at: FOLD + n, kind: 'pebble', k: down.note });
  }
  return { men, sounds, end: END };
}

/** Сколько бруса выросло: маленький перелёт и возврат. */
function grown(b, pos) {
  const t = (pos - GROW - b.at) / b.long, down = (pos - FOLD - b.fold) / 1;
  if (t <= 0 || down >= 1) return 0;
  const up = t >= 1.8 ? 1 : t < 1 ? 1.07 * smooth(t) : 1 + 0.07 * (1 - smooth((t - 1) / 0.8));
  return down > 0 ? 1 - smooth(down) : up;
}

/** Рисует первый из двоих. left: 1 всё на месте, 0 уже нет: складывается в линию. */
function tower(v, f, out, left) {
  if (left <= 0 || v.pos < 0) return;
  const { high, first, plan: { bars, half, light, shade } } = v.place, k = high / FULL, st = stance(f, first), { sheet } = out, N = st.N;
  // Коснулись пластины: дрожь идёт от основания к верху.
  const shy = (y) => Math.sin(Math.PI * clamp(v.crouch * 1.7 - (y / FULL) * 0.7, 0, 1)) * 0.07 * (0.3 + y / FULL);
  const put = (x, y, z) => { const a = x * k + shy(y); return st.foot.map((m, i) => m + st.T[i] * a + st.U[i] * y * k + N[i] * z * k * TALL * 0.5); };
  const tint = (c, tone) => c.map((m, i) => Math.min(250, m * tone * (c === PAPER ? mix(1, [0.83, 0.82, 0.8][i], sheet) : 1)));
  const T = st.T.map((m) => m / TALL), L = T.map((m) => -m), U = st.U.map((m) => m / Math.hypot(...st.U));
  const quad = (pts, n, rgb, w, h, id) => out.shape(pts, n, rgb, [[0, 0], [w, 0], [w, h], [0, h]], id);
  // План основания: линия по ребру.
  const plan = Math.min(smooth(v.pos / 12), 1 - smooth((v.pos - GONE) / 6)) * left;
  if (plan > 0.01) quad([put(-half, 0, 0.37), put(-half + 2 * half * plan, 0, 0.37), put(-half + 2 * half * plan, 0.09, 0.37), put(-half, 0.09, 0.37)], N, tint(PAPER, 1.02), 2 * half, 0.09, 200);
  let top = 0;
  // «Струя» не из одних брусьев: рисует себя сама. Складывается в обратном порядке, верх первым.
  if (!bars) top = stream({ put, quad, tint, N, T, U, L, k, left, pos: v.pos, thin: THIN / k, line: LINE, rise: (at, long = 1) => grown({ at, long, fold: at >= 48 ? 0 : 15 - Math.floor((at * 13) / 38) }, v.pos) * left });
  for (const b of bars ?? []) {
    const g = grown(b, v.pos) * left;
    if (g <= 0.01) continue;
    const wide = Math.max(b.wide, Math.min(0.22, THIN / k)), thick = b.to - b.from, [x0, x1] = [b.x - wide / 2, b.x + wide / 2], z1 = b.z + b.deep / 2, z0 = b.z - b.deep / 2;
    // Лежачий растёт вбок, стоячий вверх. Основание и ступень поднимаются из ребра.
    const { lying } = b, X1 = lying ? x0 + wide * g : x1, Y0 = b.from, Y1 = lying ? b.to : b.from + thick * g;
    top = Math.max(top, Y1);
    const past = v.pos - light - b.light, warm = b.red || b.floors || past < 0 ? 0 : smooth(past / 0.5) * (1 - smooth((past - 1.2) / 2.2));
    const base = b.red ? red : PAPER, face = tint(base, b.red ? 1.05 : TONE[b.row]).map((m, i) => mix(m, lemon[i], warm)), dark = tint(base, EDGE).map((m, i) => mix(m, lemon[i] * 0.5, warm));
    const line = b.flat ? clamp(thick * 0.24, LINE / k, thick * 0.5) : clamp(wide * 0.2, LINE / k, wide * 0.42), id = 201 + b.i;
    if (b.flat) {
      const y = Math.min(Y1, Y0 + line);
      quad([put(x0, y, z1), put(X1, y, z1), put(X1, Y1, z1), put(x0, Y1, z1)], N, face, wide, thick, id);
      quad([put(x0, Y0, z1), put(X1, Y0, z1), put(X1, y, z1), put(x0, y, z1)], N, dark, wide, line, id);
    } else {
      quad([put(x0, Y0, z1), put(x1 - line, Y0, z1), put(x1 - line, Y1, z1), put(x0, Y1, z1)], N, face, wide, thick, id);
      quad([put(x1 - line, Y0, z1), put(x1, Y0, z1), put(x1, Y1, z1), put(x1 - line, Y1, z1)], N, dark, line, thick, id);
    }
    // Ленты окон, у лестниц стекло сплошь. Светятся с нижнего этажа вверх и гаснут, когда корпус складывается.
    for (const n of b.floors ?? []) {
      const lo = 0.07 + n * FLOOR, hi = lo + (b.kind === 'glass' ? FLOOR : 0.125), edge = b.kind === 'glass' ? 0.055 : 0.045, right = b.flat ? X1 - edge : x1 - line - 0.02;
      if (hi > Y1 + 0.001 || right <= x0 + edge) continue;
      const lit = smooth((v.pos - light - n) / 0.6), glow = GLASS.map((c, m) => mix(c, lemon[m], lit));
      quad([put(x0 + edge, lo, z1 + 0.03), put(right, lo, z1 + 0.03), put(right, hi, z1 + 0.03), put(x0 + edge, hi, z1 + 0.03)], N, glow, wide, 0.12, id);
    }
    // Верх светлее лица, правый борт самый тёмный.
    quad([put(x0, Y1, z1), put(X1, Y1, z1), put(X1, Y1, z0), put(x0, Y1, z0)], U, tint(base, 1.04), wide, b.deep, id);
    quad([put(X1, Y0, z1), put(X1, Y0, z0), put(X1, Y1, z0), put(X1, Y1, z1)], T, tint(base, 0.5), b.deep, thick, id);
    quad([put(x0, Y0, z0), put(x0, Y0, z1), put(x0, Y1, z1), put(x0, Y1, z0)], L, tint(base, TONE[b.row] * 0.86), b.deep, thick, id);
    quad([put(X1, Y0, z0), put(x0, Y0, z0), put(x0, Y1, z0), put(X1, Y1, z0)], N.map((m) => -m), tint(base, 0.6), wide, thick, id);
  }
  // Одна мягкая тень от всей башни.
  if (top > 0.6) { const { ranked } = v.edge.body; out.shadow({ foot: st.foot, N, T: st.T.map((m) => m * shade * k), U: st.U.map((m) => m * top * k) }, ranked.filter((q) => q.layer < v.plate.layer).reverse(), v.turn, 0.75 * left); }
}
