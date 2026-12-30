// Пастух и корова: ведёт её к углу, она упёрлась. Тянет, толкает, садится спиной к ней. Она щиплет траву и уходит сама. Рост взрослого = 1, шаги в шестнадцатых.
// Замысел: docs/scenes/SCENES.md, этап 2.
import { PAPER, PIGMENTS } from '../compose.js';
import { SIX } from '../score.js';
import { BODY, gait, halves, legs } from './cast.js';
import { stance } from './draw.js';
import { TALL } from './edges.js';

const { black, ochre, lemon, pink, red } = PIGMENTS, brown = [134, 84, 34], SNAP = 0.08;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Шляпа сидит на голове. brim: куда смотрят поля, когда он повернул голову. */
const hat = (p, turn = 0) => ({ ...p, brim: [p.head[0] - 0.17 + turn, p.head[1] + 0.05, p.head[0] + 0.17 + turn, p.head[1] + 0.05], crown: [p.head[0] - 0.07, p.head[1] + 0.1, p.head[0] + 0.07, p.head[1] + 0.1] });
const each = (poses) => Object.fromEntries(Object.entries(poses).map(([n, p]) => [n, hat(p)]));
const SIT = { left: [-0.075, 0.04, -0.075, 0.5], right: [0.075, 0.04, 0.075, 0.5], head: [0, 0.6], back: [-0.03, 0.08, 0.28, 0.16], front: [0.28, 0.16, 0.38, -0.02], arml: [-0.1, 0.44, 0.16, 0.2], armr: [0.1, 0.44, 0.24, 0.2] };
export const SHEPHERD = {
  title: 'пастух', walk: [0.45, 1.15], colors: [brown, PAPER, ochre, black],
  parts: [...legs(black), ...halves(brown, PAPER), { name: 'head', round: 0.1, color: ochre, at: 0.9 }, { name: 'arml', wide: 0.08, color: brown, like: 'left' }, { name: 'armr', wide: 0.08, color: PAPER, like: 'right' }, { name: 'brim', wide: 0.05, color: black, at: 0.95 }, { name: 'crown', wide: 0.1, color: black, like: 'brim' }],
  poses: {
    ...each(gait('', { ...BODY, arml: [-0.1, 0.74, -0.18, 0.46], armr: [0.1, 0.74, 0.18, 0.46] })),
    pull: hat({ left: [-0.02, 0.32, -0.24, 0.72], right: [0.12, 0.36, -0.1, 0.78], head: [-0.23, 0.86], back: [0, 0.34, -0.12, -0.03], front: [0.08, 0.34, 0.22, -0.03], arml: [-0.2, 0.68, 0.2, 0.56], armr: [-0.08, 0.68, 0.24, 0.6] }),
    ease: hat({ ...BODY, back: [-0.05, 0.36, -0.12, -0.03], front: [0.05, 0.36, 0.16, -0.03], arml: [-0.04, 0.7, 0.22, 0.52], armr: [0.08, 0.7, 0.24, 0.56] }),
    push: hat({ left: [-0.1, 0.32, 0.1, 0.72], right: [0.03, 0.27, 0.23, 0.67], head: [0.24, 0.82], back: [-0.05, 0.32, -0.36, -0.03], front: [0.03, 0.32, 0, -0.03], arml: [0.1, 0.66, 0.42, 0.52], armr: [0.2, 0.62, 0.46, 0.44] }),
    sit: hat(SIT),
    // Поля съехали назад, к ней: он обернулся.
    glance: hat({ ...SIT, head: [-0.05, 0.6] }, -0.09),
  },
};

const COW = { body: [-0.5, 0.52, 0.42, 0.52], spot1: [-0.36, 0.56, -0.1, 0.56], spot2: [0.12, 0.46, 0.3, 0.46], tail: [-0.5, 0.68, -0.62, 0.3], udder: [-0.2, 0.3], neck: [0.36, 0.6, 0.56, 0.7], face: [0.5, 0.72, 0.8, 0.66], nose: [0.74, 0.668, 0.82, 0.652], horn1: [0.54, 0.8, 0.5, 0.94], horn2: [0.62, 0.79, 0.68, 0.93], bell: [0.46, 0.47], rope: [0.46, 0.5, 0.46, 0.5] };
const four = (a, b, c, d) => ({ leg1: [-0.42, 0.36, -0.42 + a, -0.03], leg2: [-0.3, 0.36, -0.3 + b, -0.03], leg3: [0.24, 0.36, 0.24 + c, -0.03], leg4: [0.36, 0.36, 0.36 + d, -0.03] });
const STEP1 = { ...COW, ...four(0.1, -0.1, -0.1, 0.1), tail: [-0.5, 0.68, -0.68, 0.36] }, STEP2 = { ...COW, ...four(-0.08, 0.08, 0.08, -0.08) }, STAY = { ...COW, ...four(0, 0, 0, 0) }, STUBBORN = { ...COW, ...four(0.08, 0.08, 0.12, 0.12) };
const GRAZE = { ...COW, ...four(0, 0, 0, 0), neck: [0.38, 0.52, 0.56, 0.3], face: [0.52, 0.28, 0.74, 0.12], nose: [0.7, 0.148, 0.77, 0.1], horn1: [0.6, 0.36, 0.7, 0.44], horn2: [0.54, 0.38, 0.6, 0.5], bell: [0.48, 0.24], rope: [0.48, 0.24, 0.48, 0.24] };
/** Насколько пастух впереди неё и позади, когда толкает. */
const AHEAD = 1.15, BEHIND = 0.95;
const rope = (p, x, y) => ({ ...p, rope: [0.46, 0.5, x, y] });
const leg = (name) => ({ name, wide: 0.075, color: black, at: 0.2, ahead: { leg1: -0.42, leg2: -0.3, leg3: 0.24, leg4: 0.36 }[name] });
/** span: копыта в двух точках края, поэтому угол она берёт дугой. over: деталь лежит на ней самой, пластины за ней не видно. */
export const COWS = {
  title: 'корова', walk: [0.85, 1.05], span: 0.33, tall: 0.85, low: 0.1, main: 'body', colors: [PAPER, black, pink, lemon, red], prop: meadow,
  parts: [{ name: 'rope', wide: 0.032, color: black, at: 0.5, ahead: 0.7 }, { name: 'tail', wide: 0.04, color: black, at: 0.5, ahead: -0.6 }, leg('leg1'), leg('leg3'), { name: 'udder', round: 0.07, color: pink, at: 0.27, ahead: -0.2 }, { name: 'neck', wide: 0.2, color: PAPER, like: 'body' }, { name: 'body', wide: 0.38, color: PAPER, at: 0.52 }, leg('leg2'), leg('leg4'), { name: 'spot1', wide: 0.2, color: black, over: true, unlike: 'body' }, { name: 'spot2', wide: 0.16, color: black, over: true, unlike: 'body' },
    { name: 'horn1', wide: 0.045, color: black, at: 0.88, ahead: 0.55 }, { name: 'horn2', wide: 0.045, color: black, like: 'horn1' }, { name: 'face', wide: 0.2, color: PAPER, like: 'body' }, { name: 'nose', wide: 0.2, color: pink, at: 0.66, ahead: 0.78, unlike: 'body' }, { name: 'bell', round: 0.062, color: lemon, over: true, unlike: 'body' }],
  poses: {
    stand: STAY, step1: STEP1, step2: STEP2,
    'lead stand': rope(STAY, AHEAD - 0.18, 0.46), 'lead step1': rope(STEP1, AHEAD - 0.18, 0.46), 'lead step2': rope(STEP2, AHEAD - 0.18, 0.46),
    // Верёвка в его руках: натянута, когда он откинулся.
    tight: rope(STUBBORN, AHEAD - 0.24, 0.6), slack: rope(STUBBORN, AHEAD - 0.24, 0.56), stubborn: STUBBORN, flick: { ...STUBBORN, tail: [-0.5, 0.68, -0.8, 0.86] },
    graze: GRAZE, chew: { ...GRAZE, face: [0.52, 0.34, 0.76, 0.24], nose: [0.71, 0.262, 0.78, 0.232], neck: [0.38, 0.52, 0.56, 0.36], horn1: [0.6, 0.43, 0.68, 0.53], horn2: [0.53, 0.45, 0.57, 0.58] },
  },
};

/** Травинки перед ней: на шестнадцатую вырастает одна, на долю она одну съедает, от ближней к дальней. */
const BLADES = [0, 1, 2, 3].map((i) => ({ x: 0.68 + i * 0.09, grow: 74 + i, cut: 80 + i * 4 })), HIGH = 0.24;
function meadow(v, f, out, left) {
  BLADES.forEach((g, i) => {
    const up = clamp(((v.pos - g.grow) * SIX) / SNAP, 0, 1) * (1 - clamp(((v.pos - g.cut) * SIX) / SNAP, 0, 1)) * left;
    if (up <= 0) return;
    const st = stance(f, v.edge.point(v.s + v.way * g.x * TALL)), place = (x, y) => st.foot.map((m, k) => m - st.T[k] * v.way * x + st.U[k] * y - st.N[k] * 0.003);
    out.bar(place, st.N, [0, -0.03, 0.02 * up, HIGH * up], 0.035, v.grass ?? v.plate.rgb, 70 + i);
  });
}

/** Угол от неё, когда она встала. */
const EDGE = AHEAD + 0.15;
/** Место: от того, кто толкает, до того, кто тянет. */
export const HERD = { title: 'пастух и корова', walk: [0.45, 1.15], corner: [EDGE + BEHIND, 0.15], work: [-0.45, 0.45, 0.04, 1.15] };

/** Места у самого угла: { cow: где она встанет, back: сколько ростов до этого пройдёт, road: дорога за угол }. */
export function meadows(edge, cow) {
  const out = [];
  for (const p of edge.places()) {
    const c = edge.corners.find((v) => Math.abs(edge.mod(p.way * (v.s - p.s)) - HERD.corner[0] * TALL) < TALL * 0.05);
    // Позади ему ещё сидеть.
    if (!c || edge.corners.some((v) => edge.mod(-p.way * (v.s - p.s)) < TALL * 0.4)) continue;
    const s = p.s + p.way * BEHIND * TALL, here = cow.stop(s);
    if (!here) continue;
    let back = 0;
    for (let d = 0.1; d <= 1.76; d += 0.1) { const q = cow.stop(s - p.way * d * TALL); if (!q || Math.abs(q.up - here.up) > 0.01) break; back = d; }
    if (back < 0.4) continue;
    const road = away(cow, here, p.way);
    if (road) out.push({ ...p, cow: here, back, road });
  }
  return out;
}
/** Дорога за угол и до места, где она уйдёт. Углы берёт дугой, поэтому проверяем и между шагами. */
function away(cow, from, way) {
  const list = [];
  let best = 0;
  for (let i = 1; i <= 11; i++) {
    const s = from.s + way * i * 0.3 * TALL, stop = cow.stop(s);
    if (!stop || ![1, 2].every((k) => cow.free(cow.at(s - (way * k * 0.3 * TALL) / 3), cow.walk))) break;
    list.push(stop);
    // Вся за углом. Дальше лучше, а спрятаться целиком ещё лучше.
    if (i * 0.3 > EDGE + 0.45 && (cow.hidden(stop) || !best || !cow.hidden(list[best - 1]))) best = i;
  }
  return best ? list.slice(0, best) : null;
}

export const GO = 100, FOLLOW = 110;
/** Кто где. q: сколько ростов от места, где она встала. in: 0 спрятан, 1 наполовину. back: повёрнут назад. */
export function herding(back) {
  const n = clamp(Math.round(back / 0.25), 3, 7), from = 32 - n * 4, cow = [{ at: from - 4, q: -back, pose: 'lead stand', in: 0 }, { at: from - 2, q: -back, pose: 'lead stand', in: 1 }, { at: from - 1, q: -back, pose: 'lead stand' }], man = cow.map((k) => ({ ...k, pose: 'stand', q: k.q + AHEAD })), sounds = [];
  for (let i = 0; i < n; i++) {
    const at = from + i * 4, q = -back + (back * (i + 1)) / n;
    cow.push({ at, q, pose: i % 2 ? 'lead step2' : 'lead step1' }); man.push({ at, q: q + AHEAD, pose: i % 2 ? 'pass' : 'stride' });
    sounds.push({ at, kind: 'bell', k: i % 2 });
  }
  // Упёрлась. Он откидывается на первую и третью долю.
  for (const at of [32, 40]) { cow.push({ at, q: 0, pose: 'tight' }, { at: at + 4, q: 0, pose: 'slack' }); man.push({ at, q: AHEAD, pose: 'pull', back: true }, { at: at + 4, q: AHEAD, pose: 'ease', back: true }); }
  sounds.push({ at: 32, kind: 'bow', k: 0, steps: 12 });
  // Обходит её спереди от нас и толкает. Она ведёт хвостом.
  cow.push({ at: 48, q: 0, pose: 'stubborn' }, { at: 56, q: 0, pose: 'flick' }, { at: 60, q: 0, pose: 'stubborn' });
  for (let i = 0; i < 7; i++) man.push({ at: 48 + i, q: AHEAD - ((AHEAD + BEHIND) * (i + 1)) / 7, pose: i % 2 ? 'pass' : 'stride', back: true });
  man.push({ at: 56, q: -BEHIND, pose: 'push' }, { at: 60, q: -BEHIND, pose: 'stand' }, { at: 62, q: -BEHIND, pose: 'push' }, { at: 64, q: -BEHIND, pose: 'stand' }, { at: 72, q: -BEHIND, pose: 'sit', back: true });
  // Полтакта ничего. Потом трава.
  for (const { cut } of BLADES) cow.push({ at: cut, q: 0, pose: 'graze' }, { at: cut + 2, q: 0, pose: 'chew' });
  cow.push({ at: 96, q: 0, pose: 'stand' });
  sounds.push({ at: 98, kind: 'bow', k: 1, steps: 4 });
  man.push({ at: 104, q: -BEHIND, pose: 'glance', back: true }, { at: 108, q: -BEHIND, pose: 'stand' });
  return { cow, man, sounds };
}
