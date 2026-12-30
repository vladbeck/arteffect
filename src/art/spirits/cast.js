// Кто приходит: детали, позы, порядок действий. Рост = 1, x вперёд, y вверх, ступни на 0. Пропорции из docs/spirits/cast.json.
import { PAPER, PIGMENTS } from '../compose.js';
import { grass, rye, sparks, water } from './props.js';

const { red, ochre, black, blue, lemon, green, pink } = PIGMENTS;
/*
 * Деталь: полоса [x0, y0, x1, y1] шириной wide, круг round в первой точке или треугольник tri по трём точкам.
 * at: на какой высоте смотреть, что у неё за спиной. like: того же цвета, что другая. own: вода. still: не приседает вместе с ним.
 */
export const LEGS = { back: [-0.05, 0.36, -0.13, -0.03], front: [0.05, 0.36, 0.13, -0.03] };
export const legs = (color, wide = 0.1) => [{ name: 'back', wide, color, at: 0.2 }, { name: 'front', wide, color, at: 0.2 }];
export const halves = (a, b, wide = 0.15) => [{ name: 'left', wide, color: a, at: 0.57 }, { name: 'right', wide, color: b, at: 0.57, unlike: 'left' }];
export const BODY = { left: [-0.075, 0.34, -0.075, 0.8], right: [0.075, 0.34, 0.075, 0.8], head: [0, 0.9] };
/** Ноша в дороге: стоит, ноги вместе, ноги врозь. На углу ступни в одной точке. */
export const gait = (name, load) => ({
  [`${name}stand`]: { ...LEGS, ...load },
  [`${name}pass`]: { ...load, back: [-0.05, 0.36, -0.03, -0.03], front: [0.05, 0.36, 0.04, -0.03] },
  [`${name}stride`]: { ...load, back: [-0.04, 0.36, -0.19, -0.02], front: [0.04, 0.36, 0.19, -0.02] },
  [`${name}corner`]: { ...load, back: [-0.05, 0.36, 0, -0.06], front: [0.05, 0.36, 0, -0.06] },
});
/** Поменять в позах часть деталей. */
const all = (poses, more) => Object.fromEntries(Object.entries(poses).map(([k, v]) => [k, { ...v, ...(typeof more === 'function' ? more(k) : more) }]));

/** Травинки: шаг, где первая, высота. */
export const GRASS = { gap: 0.11, from: 0.46, tall: 0.2, wide: 0.03 };

/*
 * Персонаж. need: сколько ростов ребра ему надо, ahead: сколько он пройдёт за делом, walk: полуширина и высота в дороге, back: сколько ребра нужно позади, enter: с чем приходит, work: место для дела, вперёд и назад.
 * corner: [за сколько ростов до угла начинает, где останавливается]: работает у края.
 * plan(dice, place) -> keys { at, x, pose, turn }, sounds { at, kind, ... }, leave: когда уходить. Шаги в шестнадцатых: 16 он уже на месте.
 */
const mower = {
  title: 'косарь', need: 2.5, ahead: 1.1, walk: [0.36, 1.15], work: [-0.85, 0.85, 0.04, 1.1], colors: [red, PAPER, black, ochre], prop: grass,
  parts: [...legs(black), ...halves(red, PAPER), { name: 'shaft', wide: 0.028, color: black, at: 0.45 }, { name: 'blade', wide: 0.05, color: black, at: 0.45 }, { name: 'arm', wide: 0.08, color: red, like: 'left' }, { name: 'head', round: 0.1, color: ochre, at: 0.9 }],
  poses: {
    ...gait('', { ...BODY, shaft: [0.17, 0.2, 0.17, 1.05], blade: [0.18, 1.05, -0.2, 1.11], arm: [0.05, 0.68, 0.15, 0.46] }),
    ready: { ...LEGS, ...BODY, shaft: [-0.35, 0.75, 0.5, 0.1], blade: [0.42, 0.06, 0.8, 0.14], arm: [0.05, 0.68, 0.12, 0.42] },
    raise: { ...LEGS, left: [-0.055, 0.33, -0.12, 0.79], right: [0.095, 0.35, 0.03, 0.81], head: [-0.05, 0.9], shaft: [-0.42, 0.56, 0.5, 0.38], blade: [0.44, 0.36, 0.8, 0.5], arm: [0, 0.69, 0.12, 0.47] },
    cut: { ...LEGS, left: [-0.045, 0.33, -0.105, 0.79], right: [0.105, 0.35, 0.045, 0.81], head: [-0.04, 0.9], shaft: [0.35, 0.78, -0.45, 0.1], blade: [-0.42, 0.06, -0.78, 0.16], arm: [-0.05, 0.68, -0.1, 0.42] },
  },
  plan(dice) {
    const swings = [2, 2, 2, 2].map((v) => v + Math.floor(dice() * 2)), blades = [], keys = [{ at: 16, x: 0, pose: 'stand' }, { at: 24, x: 0, pose: 'ready' }], sounds = [];
    // Вместе с последней не больше двенадцати.
    if (swings.every((v) => v === 3)) swings[3] = 2;
    let x = 0, n = 0;
    swings.forEach((cut, i) => {
      const at = 32 + i * 8;
      keys.push({ at: at - 4, x, pose: 'raise' }, { at, x, pose: 'cut' });
      sounds.push({ at, kind: 'hush' }, { at, kind: 'blade', k: i });
      for (let k = 0; k < cut; k++, n++) blades.push({ x: GRASS.from + n * GRASS.gap, cut: at });
      if (i === 3) return;
      x += cut * GRASS.gap;
      keys.push({ at: at + 2, x, pose: 'ready' });
    });
    // Последняя остаётся стоять.
    blades.push({ x: GRASS.from + n * GRASS.gap, cut: Infinity });
    blades.forEach((g, i) => { g.grow = 18 + i; });
    keys.push({ at: 62, x, pose: 'stand' });
    return { blades, keys, sounds, leave: 68 };
  },
};

/** Топор на плече. Полоса из двух половин: под мышкой, на ребре, расколота, впиталась. */
const AXE = { ...BODY, handle: [0.1, 0.45, -0.22, 0.98], iron: [-0.31, 0.93, -0.12, 1.04], arm: [0.05, 0.68, 0.1, 0.46] };
const LOG = { up: { one: [0.485, -0.02, 0.485, 0.4], two: [0.555, -0.02, 0.555, 0.4] }, none: { one: [0.4, -0.06, 0.4, -0.06], two: [0.6, -0.06, 0.6, -0.06] } };
const RAISED = { ...LEGS, left: [-0.05, 0.33, -0.1, 0.79], right: [0.1, 0.35, 0.05, 0.81], head: [-0.02, 0.9], handle: [-0.12, 0.72, -0.3, 1.12], iron: [-0.42, 1.08, -0.2, 1.16], arm: [0, 0.7, -0.14, 0.86] };
const STRUCK = { ...LEGS, left: [-0.08, 0.36, 0.03, 0.81], right: [0.07, 0.33, 0.18, 0.78], head: [0.14, 0.88], handle: [0.15, 0.62, 0.5, 0.5], iron: [0.5, 0.6, 0.55, 0.38], arm: [0.1, 0.7, 0.3, 0.56] };
const woodcutter = {
  title: 'дровосек', enter: 'with ', need: 2.5, ahead: 0, walk: [0.46, 1.15], work: [-0.5, 1.05, 0.04, 1.22], colors: [lemon, green, PAPER, black, ochre],
  parts: [{ name: 'one', wide: 0.072, color: ochre, at: 0.2, still: true }, { name: 'two', wide: 0.072, color: ochre, like: 'one', still: true }, ...legs(black), ...halves(lemon, green), { name: 'handle', wide: 0.04, color: black, at: 0.7 }, { name: 'iron', wide: 0.12, color: PAPER, at: 0.9 }, { name: 'arm', wide: 0.08, color: lemon, like: 'left' }, { name: 'head', round: 0.1, color: PAPER, at: 0.9 }],
  poses: {
    ...gait('with ', { ...AXE, one: [-0.32, 0.5, 0.42, 0.54], two: [-0.32, 0.43, 0.42, 0.47] }),
    ...gait('', { ...AXE, ...LOG.none }),
    set: { ...LEGS, ...AXE, ...LOG.up },
    raise: { ...RAISED, ...LOG.up }, hit: { ...STRUCK, ...LOG.up, iron: [0.5, 0.66, 0.55, 0.44] },
    split: { ...STRUCK, one: [0.46, 0, 0.38, 0.4], two: [0.61, 0, 0.71, 0.38] },
    down: { ...STRUCK, one: [0.46, 0.03, 0.12, 0.05], two: [0.61, 0.03, 1, 0.05] },
    gone: { ...STRUCK, one: [0.46, -0.06, 0.12, -0.06], two: [0.61, -0.06, 1, -0.06] },
  },
  plan: () => ({
    keys: [{ at: 16, x: 0, pose: 'with stand' }, { at: 20, x: 0, pose: 'set' }, ...[24, 40, 56].map((at) => ({ at, x: 0, pose: 'raise' })), { at: 32, x: 0, pose: 'hit' }, { at: 48, x: 0, pose: 'hit' }, { at: 64, x: 0, pose: 'split' }, { at: 66, x: 0, pose: 'down' }, { at: 70, x: 0, pose: 'gone' }, { at: 72, x: 0, pose: 'stand' }].sort((a, b) => a.at - b.at),
    sounds: [{ at: 32, kind: 'wood', shake: 0.35 }, { at: 48, kind: 'wood', shake: 0.35 }, { at: 64, kind: 'split', shake: 0.5 }], leave: 76,
  }),
};

/** Колесо стоит перед ним, в дороге он его катит. Спица щёлкает на четверть оборота. */
const WHEEL = [0.38, 0.28], spoke = (k) => (k ? [0.36, 0.09, 0.4, 0.47] : [0.19, 0.26, 0.57, 0.3]);
const LEAN = { left: [-0.19, 0.37, -0.11, 0.78], right: [-0.05, 0.34, 0.03, 0.75], head: [-0.02, 0.88], back: [-0.12, 0.36, -0.16, -0.03], front: [-0.05, 0.36, 0.1, -0.03] };
const PROPS = { wheel: WHEEL, one: [0.38, 0.28, 0.2, -0.02], two: [0.38, 0.28, 0.56, -0.02] };
const PUSH = { ...PROPS, left: [-0.19, 0.36, -0.13, 0.8], right: [-0.05, 0.36, 0.01, 0.79], head: [-0.05, 0.9], arm: [-0.02, 0.68, 0.26, 0.5], knife: [-0.1, 0.5, 0.3, 0.46], one: [0.38, 0.28, 0.12, 0.44], two: [0.38, 0.28, 0.12, 0.38] };
const turning = (name, pose) => ({ [`${name}0`]: { ...pose, spoke: spoke(0) }, [`${name}1`]: { ...pose, spoke: spoke(1) } });
const grinder = {
  title: 'точильщик', corner: [1, 1], walk: [0.64, 1.1], work: [-0.4, 1.1, 0.04, 1.05], colors: [ochre, blue, red, pink, black, PAPER], prop: sparks,
  parts: [{ name: 'one', wide: 0.04, color: black, like: 'wheel', still: true }, { name: 'two', wide: 0.04, color: black, like: 'wheel', still: true }, { name: 'wheel', round: 0.24, color: black, at: 0.28, ahead: 0.38, still: true }, { name: 'spoke', wide: 0.06, color: PAPER, at: 0.28, ahead: 0.38, unlike: 'wheel', still: true }, ...legs(blue), ...halves(ochre, blue, 0.14), { name: 'arm', wide: 0.08, color: ochre, like: 'left' }, { name: 'knife', wide: 0.055, color: red, at: 0.55 }, { name: 'head', round: 0.1, color: pink, at: 0.9 }],
  poses: {
    ...all(gait('', PUSH), (k) => ({ spoke: spoke(k === 'stride' ? 1 : 0) })),
    ...turning('press', { ...LEAN, ...PROPS, arm: [-0.02, 0.68, 0.3, 0.56], knife: [0.1, 0.62, 0.64, 0.5] }),
    ...turning('spin', { ...LEAN, ...PROPS, arm: [-0.02, 0.68, 0.24, 0.62], knife: [0.08, 0.72, 0.6, 0.74] }),
    ...turning('look', { ...LEAN, ...PROPS, head: [-0.06, 0.89], arm: [-0.02, 0.68, 0.18, 0.8], knife: [0.08, 0.88, 0.62, 0.9] }),
  },
  plan() {
    const keys = [{ at: 16, x: 0, pose: 'stand' }], sounds = [], sparks = [];
    for (let at = 20; at < 74; at += 2) keys.push({ at, x: 0, pose: `${at < 32 ? 'spin' : at < 72 && (at - 32) % 16 < 8 ? 'press' : 'look'}${(at / 2) % 2}` });
    [32, 48, 64].forEach((at, k) => { sounds.push({ at, kind: 'grind', k, steps: 8 }); for (let i = 0; i < 8; i++) sparks.push({ at: at + i, n: k * 8 + i }); });
    return { keys, sounds, sparks, leave: 76 };
  },
};

/** Коромысло. tilt: какой конец ниже, l и r: сколько воды. Вода внутри ведра. */
const pails = (tilt, l, r, low = 0) => {
  const a = 0.74 - tilt - low, b = 0.74 + tilt - low, pail = (x, y) => [x, y - 0.5, x, y - 0.3], fill = (x, y, k) => [x, y - 0.49, x, y - 0.49 + 0.18 * k];
  return { yoke: [-0.48, a, 0.48, b], cordl: [-0.45, a, -0.45, a - 0.3], cordr: [0.45, b, 0.45, b - 0.3], paill: pail(-0.45, a), pailr: pail(0.45, b), waterl: fill(-0.45, a, l), waterr: fill(0.45, b, r), chest: [0, 0.5 - low, 0, 0.74 - low], head: [0, 0.9 - low] };
};
const skirt = (dx = 0, low = 0) => ({ skirt: [-0.26 + dx, -0.02, 0.26 + dx, -0.02, 0, 0.62 - low] });
const step = (name, l, r) => ({ [`${name}stand`]: { ...pails(0, l, r), ...skirt() }, [`${name}pass`]: { ...pails(-0.03, l, r), ...skirt(-0.04) }, [`${name}stride`]: { ...pails(0.03, l, r), ...skirt(0.04) }, [`${name}corner`]: { ...pails(0, l, r), skirt: [-0.12, -0.06, 0.12, -0.06, 0, 0.62] } });
const woman = {
  title: 'женщина с вёдрами', corner: [1.2, 0.3], falls: true, walk: [0.58, 1.08], work: [-0.6, 0.62, 0.04, 1.05], colors: [blue, lemon, PAPER, black, red], prop: water,
  parts: [{ name: 'skirt', tri: true, color: blue, at: 0.25, still: true }, { name: 'chest', wide: 0.24, color: lemon, at: 0.6, unlike: 'skirt' }, { name: 'yoke', wide: 0.04, color: black, at: 0.74 }, { name: 'cordl', wide: 0.028, color: black, like: 'yoke' }, { name: 'cordr', wide: 0.028, color: black, like: 'yoke' }, { name: 'paill', wide: 0.2, color: PAPER, at: 0.35, ahead: -0.45 }, { name: 'pailr', wide: 0.2, color: PAPER, at: 0.35, ahead: 0.45 }, { name: 'waterl', wide: 0.17, own: true }, { name: 'waterr', wide: 0.17, own: true }, { name: 'head', round: 0.1, color: PAPER, at: 0.9 }],
  poses: {
    ...step('', 0, 0), ...step('full ', 1, 1), ...step('half ', 1, 0),
    dip: { ...pails(0, 0, 0, 0.17), ...skirt(0, 0.17) }, fill: { ...pails(0, 0.5, 0.5, 0.17), ...skirt(0, 0.17) }, filled: { ...pails(0, 1, 1, 0.17), ...skirt(0, 0.17) },
    // Переднее ведро ниже и пустеет. Потом она повернулась, и впереди второе.
    pour: { ...pails(-0.1, 1, 0), ...skirt() }, pour2: { ...pails(-0.1, 0, 0), ...skirt() }, turned: { ...pails(0, 0, 1), ...skirt() },
  },
  plan: () => ({
    keys: [{ at: 16, x: 0, pose: 'stand' }, { at: 20, x: 0, pose: 'dip' }, { at: 24, x: 0, pose: 'fill' }, { at: 28, x: 0, pose: 'filled' }, { at: 32, x: 0, pose: 'full stand' }, { at: 34, x: 0.3, pose: 'full stride' }, { at: 36, x: 0.6, pose: 'full pass' }, { at: 38, x: 0.9, pose: 'full stride' }, { at: 40, x: 0.9, pose: 'full stand' }, { at: 48, x: 0.9, pose: 'pour' }, { at: 56, x: 0.9, pose: 'half stand' }, { at: 60, x: 0.9, pose: 'turned', turn: true }, { at: 64, x: 0.9, pose: 'pour2', turn: true }, { at: 72, x: 0.9, pose: 'stand', turn: true }],
    drops: [{ at: 48, n: 0 }, { at: 64, n: 1 }], sounds: [{ at: 56, kind: 'note', under: true, shake: 0.6 }, { at: 72, kind: 'note', under: true, lower: 1, shake: 0.5 }], leave: 76, until: 106,
  }),
};

const BEAM = (y) => ({ beam: [-0.65, y, 0.65, y] }), wideLegs = (y, x) => ({ back: [-0.12, y, -x, -0.03], front: [0.12, y, x, -0.03] });
const TORSO = (y, top) => ({ left: [-0.14, y, -0.14, top], right: [0.14, y, 0.14, top], head: [0, top + 0.01, 0, top + 0.16] });
const arms = (y0, x1, y1) => ({ arml: [-0.26, y0, -x1, y1], armr: [0.26, y0, x1, y1] });
const LIFTED = { ...TORSO(0.36, 0.84), ...arms(0.78, 0.4, 1.12), ...BEAM(1.2) };
const strongman = {
  title: 'силач', size: 7 / 6, need: 2.5, ahead: 0, walk: [0.68, 1.32], work: [-0.7, 0.7, 0.04, 1.32], colors: [red, black, ochre, blue],
  parts: [...legs(black, 0.15), ...halves(red, black, 0.28), { name: 'arml', wide: 0.12, color: red, like: 'left' }, { name: 'armr', wide: 0.12, color: black, like: 'right' }, { name: 'head', wide: 0.16, color: ochre, at: 0.92 }, { name: 'beam', wide: 0.16, color: blue, at: 0.9 }],
  poses: {
    ...all(gait('', LIFTED), (k) => (k === 'stand' ? wideLegs(0.36, 0.2) : k === 'pass' ? wideLegs(0.36, 0.1) : k === 'stride' ? wideLegs(0.36, 0.25) : { back: [-0.12, 0.36, -0.03, -0.06], front: [0.12, 0.36, 0.03, -0.06] })),
    low: { ...wideLegs(0.3, 0.24), ...TORSO(0.29, 0.71), ...arms(0.64, 0.44, 0.92), ...BEAM(1) },
    ground: { ...wideLegs(0.36, 0.2), ...TORSO(0.36, 0.84), ...arms(0.76, 0.38, 0.45), ...BEAM(0.08) },
    grip: { ...wideLegs(0.22, 0.28), ...TORSO(0.2, 0.62), ...arms(0.54, 0.44, 0.14), ...BEAM(0.08) },
    shake: { ...wideLegs(0.36, 0.2), ...TORSO(0.35, 0.83), ...arms(0.77, 0.43, 1.09), beam: [-0.65, 1.155, 0.65, 1.185] },
  },
  plan() {
    const keys = [{ at: 16, x: 0, pose: 'stand' }, { at: 20, x: 0, pose: 'low' }, { at: 22, x: 0, pose: 'ground' }, { at: 32, x: 0, pose: 'grip' }, { at: 40, x: 0, pose: 'stand' }];
    for (let at = 44; at < 56; at++) keys.push({ at, x: 0, pose: at % 2 ? 'stand' : 'shake' });
    keys.push({ at: 56, x: 0, pose: 'low' }, { at: 60, x: 0, pose: 'grip' }, { at: 64, x: 0, pose: 'ground' }, { at: 70, x: 0, pose: 'grip' }, { at: 72, x: 0, pose: 'low' }, { at: 74, x: 0, pose: 'stand' });
    return { keys, sounds: [{ at: 32, kind: 'swell', steps: 8 }, { at: 40, kind: 'note', shake: 0.4 }], leave: 76 };
  },
};

/** Жница. Два цвета только у неё: в PIGMENTS они изменили бы сами арты. */
const straw = [205, 122, 66], storm = [84, 106, 126];
const r3 = (v) => Math.round(v * 1000) / 1000;
/** Корпус от пояса с наклоном вперёд, градусы. low: насколько присела. */
const torso = (lean, low = 0) => {
  const a = (lean * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), hip = [0, 0.5 - low], at = (u, v) => [r3(hip[0] + u * c + v * s), r3(hip[1] - u * s + v * c)];
  return {
    left: [...at(-0.065, -0.02), ...at(-0.065, 0.3)], right: [...at(0.065, -0.02), ...at(0.065, 0.3)], head: at(0, 0.4),
    scarf: [...at(-0.03, 0.5), ...at(-0.03, 0.32), ...at(-0.23, 0.33)],
  };
};
const gown = (dx = 0, low = 0) => ({ skirt: [r3(-0.24 + dx), -0.02, r3(0.24 + dx), -0.02, 0, r3(0.62 - low)], hem: [r3(-0.2 + dx), 0.06, r3(0.2 + dx), 0.06] });
/** Серп из рукояти и трёх полос. x, y: кисть, a: поворот. */
const sickle = (x, y, a) => {
  const t = (a * Math.PI) / 180, p = (u, v) => [r3(x + u * Math.cos(t) - v * Math.sin(t)), r3(y + u * Math.sin(t) + v * Math.cos(t))], q = [[-0.03, 0], [0.08, 0], [0.2, 0.07], [0.23, 0.2], [0.14, 0.31]].map(([u, v]) => p(u, v));
  return { grip: [...q[0], ...q[1]], iron1: [...q[1], ...q[2]], iron2: [...q[2], ...q[3]], iron3: [...q[3], ...q[4]] };
};
const UP = { ...torso(0), arm: [0.04, 0.72, 0.2, 0.5], hand: [-0.04, 0.72, -0.16, 0.5], ...sickle(0.2, 0.5, -20) };

/** Рожь: три пучка по три стебля. Выше травы косаря, с колосом. */
export const RYE = { bunch: [0.5, 0.9, 1.3], gap: 0.075, tall: 0.44, wide: 0.026, ear: [0.12, 0.05] };
/** Где вязанка относительно неё: перед ней, в руках, поставлена позади. */
export const SHEAF = { tie: [0.5, 0], lift: [0.2, 0.3], set: [-0.45, 0], tall: 0.42, wide: 0.28 };

const reaper = {
  title: 'жница', need: 2.5, back: 0.68, ahead: 0.8, walk: [0.44, 1.1], work: [-0.65, 0.75, 0.04, 1.1], colors: [red, PAPER, storm, straw, green, black], prop: rye, main: 'left',
  parts: [
    { name: 'skirt', tri: true, color: storm, at: 0.25 }, { name: 'hem', wide: 0.05, color: green, at: 0.06, unlike: 'skirt' },
    { name: 'hand', wide: 0.07, color: PAPER, like: 'right' },
    { name: 'left', wide: 0.13, color: red, at: 0.65, unlike: 'skirt' }, { name: 'right', wide: 0.13, color: PAPER, at: 0.65, unlike: 'left' },
    { name: 'scarf', tri: true, color: straw, like: 'head' }, { name: 'head', round: 0.1, color: straw, at: 0.9 },
    { name: 'iron1', wide: 0.06, color: black, at: 0.45 }, { name: 'iron2', wide: 0.052, color: black, like: 'iron1' }, { name: 'iron3', wide: 0.036, color: black, like: 'iron1' },
    { name: 'grip', wide: 0.05, color: straw, like: 'head' }, { name: 'arm', wide: 0.07, color: red, like: 'left' },
  ],
  poses: {
    stand: { ...UP, ...gown() }, pass: { ...UP, ...gown(-0.04) }, stride: { ...UP, ...gown(0.05) },
    corner: { ...UP, skirt: [-0.12, -0.06, 0.12, -0.06, 0, 0.62], hem: [-0.09, 0.03, 0.09, 0.03] },
    grab: { ...torso(42, 0.05), ...gown(-0.03, 0.05), hand: [0.2, 0.66, 0.46, 0.33], arm: [0.14, 0.62, -0.02, 0.34], ...sickle(-0.02, 0.34, -60) },
    cut: { ...torso(56, 0.09), ...gown(-0.05, 0.09), hand: [0.24, 0.6, 0.47, 0.33], arm: [0.2, 0.54, 0.4, 0.13], ...sickle(0.4, 0.13, -28) },
    tie: { ...torso(30, 0.03), ...gown(-0.02, 0.03), hand: [0.16, 0.7, 0.44, 0.24], arm: [0.13, 0.64, 0.4, 0.2], ...sickle(0.34, 0.28, 60) },
    lift: { ...torso(-4), ...gown(), hand: [-0.02, 0.72, 0.18, 0.52], arm: [0.06, 0.7, 0.26, 0.5], ...sickle(0.3, 0.52, 40) },
    set: { ...torso(-22, 0.03), ...gown(0.03, 0.03), hand: [-0.16, 0.68, -0.42, 0.28], arm: [0, 0.68, 0.18, 0.5], ...sickle(0.18, 0.5, -10) },
  },
  plan() {
    const keys = [{ at: 16, x: 0, pose: 'stand' }], stalks = [], sheaves = [], sounds = [];
    [0, 1, 2].forEach((i) => {
      const at = 32 + i * 16, x = r3(i * 0.4);
      for (let k = 0; k < 3; k++) stalks.push({ x: r3(RYE.bunch[i] + (k - 1) * RYE.gap), grow: 18 + i * 3 + k, cut: at + 4 });
      keys.push({ at, x, pose: 'grab' }, { at: at + 4, x, pose: 'cut' }, { at: at + 8, x, pose: 'tie' }, { at: at + 10, x, pose: 'lift' }, { at: at + 12, x, pose: 'set' });
      if (i < 2) keys.push({ at: at + 14, x: r3(x + 0.4), pose: 'stand' });
      sheaves.push({ x, tie: at + 8, lift: at + 10, set: at + 12, gone: 84 + i * 4 });
      sounds.push({ at: at + 4, kind: 'sickle', k: i }, { at: at + 12, kind: 'thud' }, { at: 84 + i * 4, kind: 'sheaf', k: i });
    });
    keys.push({ at: 80, x: 0.8, pose: 'stand' });
    return { keys, stalks, sheaves, sounds, leave: 94 };
  },
};

/** Имена из адреса: ?spirits=mower. */
export const CAST = { mower, reaper, woodcutter, grinder, water: woman, strongman };
