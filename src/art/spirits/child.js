// Малыш и папа: малыш бежит вперёд, замирает у угла, просится на руки, дальше они идут вдвоём. Рост взрослого = 1, шаги в шестнадцатых.
// Замысел: docs/scenes/SCENES.md, этап 1.
import { PAPER, PIGMENTS } from '../compose.js';
import { BODY, LEGS, gait, halves, legs } from './cast.js';
import { TALL } from './edges.js';

const { red, black, lemon, pink, green } = PIGMENTS, navy = [22, 32, 72], K = 0.6;
const small = (pose) => Object.fromEntries(Object.entries(pose).map(([n, v]) => [n, v.map((q) => q * K)]));
const KID = { smock: [-0.23, 0.24, 0.23, 0.24, 0.02, 0.84], head: [0.02, 0.83], pack: [-0.4, 0.55, -0.12, 0.55] }, feet = (y, x) => ({ back: [-0.05, y, -x, -0.03], front: [0.05, y, x, -0.03] });
const SEAT = { ...KID, back: [0, 0.27, 0.22, 0.14], front: [0.04, 0.27, 0.28, 0.2] };
/** Ранец не меняет цвет, только тон: по нему малыша узнают. Платью красный нельзя. tall и low: линия, тень и приседание ему по росту. */
export const CHILD = {
  title: 'малыш', walk: [0.3, 0.7], tall: K, low: 0.08, main: 'smock', colors: [lemon, PAPER, green, black],
  parts: [{ name: 'back', wide: 0.075, color: black, at: 0.1 }, { name: 'front', wide: 0.075, color: black, at: 0.1 }, { name: 'pack', wide: 0.17, color: red, at: 0.33, ahead: -0.16, keep: true }, { name: 'smock', tri: true, color: lemon, at: 0.27 }, { name: 'arml', wide: 0.068, color: lemon, like: 'smock' }, { name: 'armr', wide: 0.068, color: lemon, like: 'smock' }, { name: 'head', round: 0.1, color: PAPER, at: 0.5 }],
  poses: {
    stand: small({ ...KID, ...feet(0.28, 0.1), arml: [-0.04, 0.56, -0.16, 0.34], armr: [0.06, 0.56, 0.2, 0.34] }),
    run1: small({ ...KID, back: [-0.05, 0.28, -0.32, 0.08], front: [0.05, 0.28, 0.28, 0], arml: [-0.04, 0.58, -0.24, 0.6], armr: [0.06, 0.58, 0.3, 0.68] }),
    run2: small({ ...KID, back: [-0.03, 0.28, -0.06, -0.03], front: [0.04, 0.28, 0.12, 0.1], arml: [-0.04, 0.58, -0.22, 0.42], armr: [0.06, 0.58, 0.28, 0.46] }),
    scared: small({ ...KID, ...feet(0.24, 0.07), smock: [-0.24, 0.2, 0.2, 0.2, -0.04, 0.78], head: [-0.05, 0.77], pack: [-0.43, 0.5, -0.15, 0.5], arml: [-0.08, 0.52, 0.06, 0.66], armr: [0.02, 0.52, 0.12, 0.7] }),
    up: small({ ...KID, ...feet(0.28, 0.12), arml: [-0.04, 0.58, -0.26, 0.98], armr: [0.06, 0.58, 0.3, 0.98] }),
    sit: small({ ...SEAT, arml: [-0.04, 0.58, -0.26, 0.98], armr: [0.06, 0.58, 0.3, 0.98] }),
    wave: small({ ...SEAT, arml: [-0.04, 0.58, -0.34, 0.72], armr: [0.06, 0.58, 0.42, 0.78] }),
  },
};
const DOWN = { arml: [-0.1, 0.74, -0.18, 0.46], armr: [0.1, 0.74, 0.18, 0.46] }, HOLD = { arml: [-0.1, 0.74, -0.15, 1], armr: [0.1, 0.74, 0.15, 1] };
export const PARENT = {
  title: 'папа', walk: [0.36, 1.15], colors: [navy, pink, PAPER, black],
  parts: [...legs(black), ...halves(navy, pink), { name: 'head', round: 0.1, color: PAPER, at: 0.9 }, { name: 'arml', wide: 0.08, color: navy, like: 'left' }, { name: 'armr', wide: 0.08, color: pink, like: 'right' }],
  poses: {
    ...gait('', { ...BODY, ...DOWN }), ...gait('up ', { ...BODY, ...HOLD }),
    reach: { ...LEGS, left: [-0.09, 0.3, 0.05, 0.72], right: [0.05, 0.26, 0.19, 0.68], head: [0.2, 0.8], back: [-0.05, 0.32, -0.16, -0.03], front: [0.05, 0.32, 0.16, -0.03], arml: [0.06, 0.66, 0.36, 0.4], armr: [0.2, 0.62, 0.46, 0.36] },
  },
};

const FROM = 2, EDGE = 0.2, NEAR = 0.5;
/** Вдвоём: малыш на плечах, поэтому проход выше. От места до угла два роста. */
export const PAIR = { title: 'малыш и папа', walk: [0.36, 1.7], corner: [FROM, EDGE], work: [-0.36, 0.36, 0.04, 1.7] };
/** Насколько малыш выше ребра на плечах и когда папа с ним пошёл. */
export const SEATED = 0.84, GO = 78;

/** Места у самого угла. Запас позади: { back } ростов, если свободно, чтобы разбежаться. */
export function runs(edge) {
  const end = (FROM - EDGE) * TALL;
  return edge.places().filter((p) => edge.corners.some((c) => { const d = edge.mod(p.way * (c.s - p.s)) - end; return Math.abs(d - EDGE * TALL) < TALL * 0.05; })).map((p) => {
    const road = edge.route(p.first, -p.way, 7), k = road.findIndex((v) => v.corner), clear = k < 0 ? road : road.slice(0, k);
    // Лучше начать там, где можно спрятаться за пластиной.
    const from = clear.findLast((v) => edge.hidden(v)) ?? (edge.hidden(p.first) ? null : clear.at(-1));
    return { ...p, back: from ? Math.abs(from.s - p.first.s) / TALL : 0 };
  });
}

/** Кто где. q: сколько ростов прошёл от начала, in: 0 спрятан, 1 наполовину. back: повёрнут к другому. */
export function outing(back) {
  const D = FROM - EDGE + back, step = D / 20, kid = [{ at: 0, q: 0, pose: 'stand', in: 0 }, { at: 2, q: 0, pose: 'stand', in: 1 }, { at: 3, q: 0, pose: 'stand' }], sounds = [];
  const run = (from, n, q) => { for (let i = 0; i < n; i++) { kid.push({ at: from + i, q: q + step * (i + 1), pose: i % 2 ? 'run2' : 'run1' }); sounds.push({ at: from + i, kind: 'patter', k: [0, 2, 1, 3][i % 4] }); } };
  run(4, 12, 0);
  // Оглянулся, подождал, побежал. У угла замер на целый такт.
  kid.push({ at: 16, q: step * 12, pose: 'stand', back: true });
  run(24, 8, step * 12);
  kid.push({ at: 32, q: D, pose: 'scared' }, { at: 48, q: D, pose: 'stand', back: true }, { at: 56, q: D, pose: 'up', back: true }, { at: 70, q: D - 0.14, pose: 'up', back: true, down: -0.42 }, { at: 72, q: D - NEAR, pose: 'sit', down: -SEATED }, { at: 76, q: D - NEAR, pose: 'wave', down: -SEATED });
  // Папа: вышел следом, постоял, подошёл.
  const far = D - NEAR, n = Math.min(14, Math.max(4, Math.round(far / 0.22))), n1 = n >> 1, n2 = n - n1, dad = [{ at: 12, q: 0, pose: 'pass', in: 0 }, { at: 14, q: 0, pose: 'pass', in: 1 }, { at: 16, q: 0, pose: 'stand' }];
  const walk = (from, count, done) => { for (let i = 0; i < count; i++) { dad.push({ at: from + i * 2, q: (far * (done + i + 1)) / n, pose: i % 2 ? 'pass' : 'stride' }); sounds.push({ at: from + i * 2, kind: 'stroll' }); } dad.push({ at: from + count * 2, q: (far * (done + count)) / n, pose: 'stand' }); };
  walk(20, n1, 0); walk(54 - n2 * 2, n2, n1);
  dad.push({ at: 64, q: far, pose: 'reach' }, { at: 72, q: far, pose: 'up stand' });
  return { kid, dad, sounds };
}
