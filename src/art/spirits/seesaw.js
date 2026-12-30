// Качели: малыш и приятель кладут полосу на верхний угол и качаются. Папа садится, приятель взлетает к нему в руки. Рост взрослого = 1, шаги в шестнадцатых.
// Замысел: docs/scenes/SCENES.md, этап 3. Место не на ребре, а на углу: x вправо и y вверх от него, люди стоят отвесно.
import { PAPER, PIGMENTS } from '../compose.js';
import { SIX } from '../score.js';
import { CHILD, PARENT } from './child.js';
import { TALL, box, inside } from './edges.js';

const { red, black, blue, green, lemon } = PIGMENTS, RAD = Math.PI / 180, UP = Math.PI / 2, SNAP = 0.08;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Полоса: полдлины, толщина, наклон. Где сидят и на какой высоте её держат над головой. */
const HALF = 1.25, THICK = 0.1, TILT = 12 * RAD, SEAT = 1.03, HIGH = 0.42;
export const ROOM = [-1.4, 1.4, -0.35, 1.6];

export const KID = { ...CHILD, prop: plank };
/** Такой же, но в зелёном и с синим ранцем. */
export const FRIEND = { ...CHILD, title: 'приятель', colors: [green, PAPER, lemon, black], parts: CHILD.parts.map((p) => (p.name === 'pack' ? { ...p, color: blue } : p.color === lemon ? { ...p, color: green } : p)) };
const SIT = { left: [-0.075, 0.04, -0.075, 0.5], right: [0.075, 0.04, 0.075, 0.5], head: [0, 0.6], back: [-0.03, 0.08, 0.28, 0.16], front: [0.28, 0.16, 0.38, -0.02] };
export const DAD = { ...PARENT, poses: { ...PARENT.poses,
  sit: { ...SIT, arml: [-0.1, 0.44, 0.16, 0.2], armr: [0.1, 0.44, 0.24, 0.2] },
  catch: { ...SIT, arml: [-0.08, 0.44, 0.3, 0.52], armr: [0.1, 0.44, 0.38, 0.46] },
  lift: { ...PARENT.poses.stand, arml: [-0.1, 0.72, -0.26, 0.76], armr: [0.1, 0.72, 0.26, 0.76] },
} };

/** Верхние углы, где оба бока уходят вниз хотя бы на 13 градусов. side: 1, если пологий бок справа. */
export function tops(edge) {
  const n = edge.sides.length, out = [];
  edge.sides.forEach((b, i) => {
    const a = edge.sides[(i + n - 1) % n], left = { dx: b.ax - b.bx, dy: b.ay - b.by, long: b.long }, right = { dx: a.ax - a.bx, dy: a.by - a.ay, long: a.long };
    if (left.dx <= 0 || right.dx <= 0) return;
    for (const v of [left, right]) { v.fall = Math.atan2(v.dy, v.dx); v.wide = v.dx / TALL; }
    const side = left.fall <= right.fall ? -1 : 1, [soft, hard] = side < 0 ? [left, right] : [right, left], first = { s: b.from, x: b.ax, y: b.ay, up: UP };
    if (soft.fall < 13 * RAD || soft.fall > 50 * RAD || hard.fall > 82 * RAD || !edge.free(first, ROOM)) return;
    out.push({ edge, s: b.from, way: 1, first, side, soft, hard, prior: edge.plate.form === 'tri' ? 1 : 0 });
  });
  return out;
}

/** Все ключи сценки: { at, x, y, turn, pose, face, in, arc }. x: к пологому боку плюс. in: 0 спрятан, 1 наполовину. arc: летит столько шагов. */
export function swinging({ soft, hard }) {
  // Стоят на боку там, где он ещё не ушёл глубоко.
  const spot = (v, most, deep) => { const x = Math.min(most, deep / Math.tan(v.fall), v.wide * 0.85); return { x, y: -x * Math.tan(v.fall) }; };
  const one = spot(soft, 0.85, 0.32), far = spot(hard, 0.85, 0.32), two = { x: -far.x, y: far.y }, dad = spot(soft, 0.98, 0.45), aside = spot(soft, Math.max(0.1, dad.x - 0.5), 0.32);
  // Конец полосы при наклоне k: 1 пологий бок внизу, -1 вверху. Наклон на углу поворачивает и того, кто сидит.
  const end = (who, k, up = 0) => { const a = -k * TILT, x = who * SEAT, y = THICK + up; return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a), turn: a }; };
  // Малыши сидят ниже: у них под подолом поджаты ноги.
  const perch = (who, k) => end(who, k, -0.075);
  const kid = [], friend = [], man = [], board = [{ at: 0, y: 0.16, k: 0, wide: 0 }, { at: 3, y: 0.16, k: 0, wide: 1 }, { at: 8, y: HIGH, k: 0, wide: 1 }, { at: 16, y: THICK / 2, k: 0, wide: 1 }], sounds = [{ at: 16, kind: 'thud' }];
  const come = (list, p, at, pose) => list.push({ at, ...p, pose, in: 0 }, { at: at + 2, ...p, pose, in: 1 }, { at: at + 4, ...p, pose });
  come(kid, one, 0, 'stand'); come(friend, two, 0, 'stand');
  for (const [list, p, who, at] of [[kid, one, 1, 20], [friend, two, -1, 24]]) list.push({ at: 8, ...p, pose: 'up' }, { at: 16, ...p, pose: 'stand' }, { at: at - 1, ...p, pose: 'up' }, { at, ...perch(who, 0), pose: 'sit' });
  /** Кто внизу, сидит тихо, кто вверху, машет. */
  const tip = (at, k, a = kid, b = friend) => { board.push({ at, y: THICK / 2, k, wide: 1 }); if (a) a.push({ at, ...(a === man ? end : perch)(1, k), pose: a === man ? 'sit' : k > 0 ? 'wave' : 'sit' }); if (b) b.push({ at, ...perch(-1, k), pose: k < 0 ? 'wave' : 'sit' }); };
  for (let at = 32; at <= 80; at += 8) { const k = (at / 8) % 2 ? -1 : 1; tip(at, k); sounds.push({ at, kind: 'swing', k: k > 0 ? 0 : 1 }); }
  // Малыш уступает место: без него перевешивает приятель.
  kid.push({ at: 84, ...aside, pose: 'stand', away: true });
  tip(84, -1, null); sounds.push({ at: 84, kind: 'swing', k: 1 });
  come(man, dad, 82, 'stand');
  // Папа сел. Приятель летит к нему в руки, малыш подпрыгивает.
  tip(96, 1, man, null); sounds.push({ at: 96, kind: 'slam' });
  const lap = end(1, 1, 0.42);
  friend.push({ at: 96, x: lap.x - 0.36, y: lap.y, turn: 0, pose: 'up', arc: 8 }, { at: 104, x: lap.x - 0.36, y: lap.y, turn: 0, pose: 'sit' });
  man.push({ at: 100, ...end(1, 1), pose: 'catch' });
  kid.push({ at: 97, ...aside, pose: 'up' }, { at: 105, ...aside, y: aside.y + 0.12, pose: 'up' }, { at: 106, ...aside, pose: 'up' }, { at: 108, ...aside, pose: 'stand' });
  // Встали, подняли полосу втроём и унесли.
  man.push({ at: 112, ...dad, pose: 'stand' }, { at: 116, ...dad, pose: 'lift' }); friend.push({ at: 112, ...two, pose: 'stand' }, { at: 116, ...two, pose: 'up' }); kid.push({ at: 116, ...aside, pose: 'up' });
  board.push({ at: 112, y: THICK / 2, k: 0, wide: 1 }, { at: 116, y: HIGH, k: 0, wide: 1 }, { at: 122, y: HIGH - 0.2, k: 0, wide: 1 }, { at: 124, y: HIGH - 0.3, k: 0, wide: 0 });
  for (const [list, p, pose] of [[man, dad, 'lift'], [friend, two, 'up'], [kid, aside, 'up']]) list.push({ at: 122, ...p, pose, in: 1 }, { at: 124, ...p, pose, in: 0 });
  return { kid, friend, man, board, sounds, end: 126 };
}

/** Спрячется ли он целиком за пластиной, если опустится отсюда. */
export const covered = (edge, p, tall) => box(p, [-0.24, 0.24, -tall - 0.12, -0.06]).every(([x, y]) => inside(edge.poly, x, y));
/** Цвет полосы: красный, а на красном белый. bad(цвет): сливается. */
export const paint = (bad) => [red, PAPER, black].find((c) => !bad(c)) ?? red;

/** Полоса лежит на угле. Приходит и уходит поворотом из линии. */
function plank(v, f, out, left) {
  const { keys, side, rgb } = v.board, i = keys.findLastIndex((k) => k.at <= v.pos);
  if (i < 0 || left <= 0) return;
  const b = keys[i], a = keys[i - 1] ?? b, t = smooth(((v.pos - b.at) * SIX) / SNAP), y = mix(a.y, b.y, t) - 0.12 * v.crouch * (b.y > 0.2 ? 1 : 0), wide = mix(a.wide, b.wide, t) * left, turn = -mix(a.k, b.k, t) * TILT * side, c = Math.cos(turn), s = Math.sin(turn), { x: X, y: Y } = v.place.first;
  if (wide <= 0.02) return;
  const put = (p, q) => f.at(X + (p * c - (y + q) * s) * TALL, Y + (p * s + (y + q) * c) * TALL).map((m, k) => m + f.N[k] * 0.0004);
  out.bar(put, f.N, [-HALF, 0, HALF, 0], THICK * wide, rgb, 110);
}
