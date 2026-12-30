// Кто приходит: детали, позы, порядок действий. Рост = 1, x вперёд, y вверх, ступни на 0. Пропорции из docs/spirits/cast.json.
import { PAPER, PIGMENTS } from '../compose.js';

const { red, ochre, black } = PIGMENTS;
/** Деталь: полоса между двумя точками [x0, y0, x1, y1] шириной wide или круг в первой точке. at: на какой высоте смотреть, что у неё за спиной. */
const PARTS = [
  { name: 'back', wide: 0.1, color: black, at: 0.2 },
  { name: 'front', wide: 0.1, color: black, at: 0.2 },
  { name: 'left', wide: 0.15, color: red, at: 0.57 },
  { name: 'right', wide: 0.15, color: PAPER, at: 0.57 },
  { name: 'shaft', wide: 0.028, color: black, at: 0.45 },
  { name: 'blade', wide: 0.05, color: black, at: 0.45 },
  { name: 'arm', wide: 0.08, color: red, at: 0.57 },
  { name: 'head', round: 0.1, color: ochre, at: 0.9 },
];
const LEGS = { back: [-0.05, 0.36, -0.13, -0.03], front: [0.05, 0.36, 0.13, -0.03] };
const BODY = { left: [-0.075, 0.34, -0.075, 0.8], right: [0.075, 0.34, 0.075, 0.8], head: [0, 0.9] };
/** Коса на плече: так он приходит и уходит. */
const CARRY = { ...BODY, shaft: [0.17, 0.2, 0.17, 1.05], blade: [0.18, 1.05, -0.2, 1.11], arm: [0.05, 0.68, 0.15, 0.46] };
const POSES = {
  stand: { ...LEGS, ...CARRY },
  // Шаг: ноги вместе, ноги врозь. На углу ступни в одной точке.
  pass: { ...CARRY, back: [-0.05, 0.36, -0.03, -0.03], front: [0.05, 0.36, 0.04, -0.03] },
  stride: { ...CARRY, back: [-0.04, 0.36, -0.19, -0.02], front: [0.04, 0.36, 0.19, -0.02], head: [0.03, 0.9] },
  corner: { ...CARRY, back: [-0.05, 0.36, 0, -0.06], front: [0.05, 0.36, 0, -0.06] },
  ready: { ...LEGS, ...BODY, shaft: [-0.35, 0.75, 0.5, 0.1], blade: [0.42, 0.06, 0.8, 0.14], arm: [0.05, 0.68, 0.12, 0.42] },
  raise: { ...LEGS, left: [-0.055, 0.33, -0.12, 0.79], right: [0.095, 0.35, 0.03, 0.81], head: [-0.05, 0.9], shaft: [-0.42, 0.56, 0.5, 0.38], blade: [0.44, 0.36, 0.8, 0.5], arm: [0, 0.69, 0.12, 0.47] },
  cut: { ...LEGS, left: [-0.045, 0.33, -0.105, 0.79], right: [0.105, 0.35, 0.045, 0.81], head: [-0.04, 0.9], shaft: [0.35, 0.78, -0.45, 0.1], blade: [-0.42, 0.06, -0.78, 0.16], arm: [-0.05, 0.68, -0.1, 0.42] },
};

/** Травинки: шаг, где первая, высота. */
export const GRASS = { gap: 0.11, from: 0.46, tall: 0.2, wide: 0.03 };

/**
 * Косарь. need: сколько ростов ребра ему надо. Шаги в шестнадцатых от начала визита.
 * plan(dice) возвращает травинки { x, grow, cut }, остановки { at, x, pose }, звуки { at, kind, k } и когда уходить.
 */
const mower = {
  need: 2.5, ahead: 1.1, parts: PARTS, poses: POSES, colors: [red, PAPER, black, ochre],
  plan(dice) {
    const swings = [2, 2, 2, 2].map((v) => v + Math.floor(dice() * 2)), grass = [], keys = [{ at: 16, x: 0, pose: 'stand' }, { at: 24, x: 0, pose: 'ready' }], sounds = [];
    // Вместе с последней не больше двенадцати.
    if (swings.every((v) => v === 3)) swings[3] = 2;
    let x = 0, n = 0;
    swings.forEach((cut, i) => {
      const at = 32 + i * 8;
      keys.push({ at: at - 4, x, pose: 'raise' }, { at, x, pose: 'cut' });
      sounds.push({ at, kind: 'hush' }, { at, kind: 'blade', k: i });
      for (let k = 0; k < cut; k++, n++) grass.push({ x: GRASS.from + n * GRASS.gap, cut: at });
      x += cut * GRASS.gap;
      if (i < 3) keys.push({ at: at + 2, x, pose: 'ready' });
    });
    // Последняя остаётся стоять.
    grass.push({ x: GRASS.from + n * GRASS.gap, cut: Infinity });
    grass.forEach((g, i) => { g.grow = 18 + i; });
    keys.push({ at: 62, x: x - swings[3] * GRASS.gap, pose: 'stand' });
    return { grass, keys, sounds, leave: 68 };
  },
};

export const CAST = { mower };
