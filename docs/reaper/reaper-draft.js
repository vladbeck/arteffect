// Черновик Жницы в формате src/art/spirits/cast.js. Рост = 1, x вперёд, y вверх, ступни на 0. Не подключать как есть: сверить с кодом.
const red = [178, 30, 28], black = [18, 17, 16], green = [28, 104, 62], PAPER = [239, 236, 228]; // уже есть в игре
export const rye = [205, 122, 66], storm = [84, 106, 126]; // два новых цвета, только у Жницы

const r3 = (v) => Math.round(v * 1000) / 1000;
/** Корпус от пояса с наклоном вперёд, градусы. low: насколько присела. */
const torso = (lean, low = 0) => {
  const a = (lean * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), hip = [0, 0.5 - low], at = (u, v) => [r3(hip[0] + u * c + v * s), r3(hip[1] - u * s + v * c)];
  return {
    left: [...at(-0.065, -0.02), ...at(-0.065, 0.3)], right: [...at(0.065, -0.02), ...at(0.065, 0.3)], head: at(0, 0.4),
    scarf: [...at(-0.03, 0.5), ...at(-0.03, 0.32), ...at(-0.23, 0.33)],
  };
};
const skirt = (dx = 0, low = 0) => ({ skirt: [r3(-0.24 + dx), -0.02, r3(0.24 + dx), -0.02, 0, r3(0.62 - low)], hem: [r3(-0.2 + dx), 0.06, r3(0.2 + dx), 0.06] });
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

export const reaper = {
  title: 'жница', need: 2.5, ahead: 0.8, walk: [0.44, 1.1], work: [-0.65, 0.75, 0.04, 1.1], colors: [red, PAPER, storm, rye, green, black],
  parts: [
    { name: 'skirt', tri: true, color: storm, at: 0.25 }, { name: 'hem', wide: 0.05, color: green, at: 0.06, unlike: 'skirt' },
    { name: 'hand', wide: 0.07, color: PAPER, like: 'right' },
    { name: 'left', wide: 0.13, color: red, at: 0.65, unlike: 'skirt' }, { name: 'right', wide: 0.13, color: PAPER, at: 0.65, unlike: 'left' },
    { name: 'scarf', tri: true, color: rye, like: 'head' }, { name: 'head', round: 0.1, color: rye, at: 0.9 },
    { name: 'iron1', wide: 0.036, color: black, at: 0.45 }, { name: 'iron2', wide: 0.032, color: black, like: 'iron1' }, { name: 'iron3', wide: 0.022, color: black, like: 'iron1' },
    { name: 'grip', wide: 0.05, color: rye, like: 'head' }, { name: 'arm', wide: 0.07, color: red, like: 'left' },
  ],
  poses: {
    stand: { ...UP, ...skirt() }, pass: { ...UP, ...skirt(-0.04) }, stride: { ...UP, ...skirt(0.05) },
    corner: { ...UP, skirt: [-0.12, -0.06, 0.12, -0.06, 0, 0.62], hem: [-0.09, 0.03, 0.09, 0.03] },
    grab: { ...torso(42, 0.05), ...skirt(-0.03, 0.05), hand: [0.2, 0.66, 0.46, 0.33], arm: [0.14, 0.62, -0.02, 0.34], ...sickle(-0.02, 0.34, -60) },
    cut: { ...torso(56, 0.09), ...skirt(-0.05, 0.09), hand: [0.24, 0.6, 0.47, 0.33], arm: [0.2, 0.54, 0.4, 0.13], ...sickle(0.4, 0.13, -28) },
    tie: { ...torso(30, 0.03), ...skirt(-0.02, 0.03), hand: [0.16, 0.7, 0.44, 0.24], arm: [0.13, 0.64, 0.4, 0.2], ...sickle(0.34, 0.28, 60) },
    lift: { ...torso(-4), ...skirt(), hand: [-0.02, 0.72, 0.18, 0.52], arm: [0.06, 0.7, 0.26, 0.5], ...sickle(0.3, 0.52, 40) },
    set: { ...torso(-22, 0.03), ...skirt(0.03, 0.03), hand: [-0.16, 0.68, -0.42, 0.28], arm: [0, 0.68, 0.18, 0.5], ...sickle(0.18, 0.5, -10) },
  },
  plan() {
    const keys = [{ at: 16, x: 0, pose: 'stand' }], rye = [], sheaves = [], sounds = [];
    [0, 1, 2].forEach((i) => {
      const at = 32 + i * 16, x = r3(i * 0.4);
      for (let k = 0; k < 3; k++) rye.push({ x: r3(RYE.bunch[i] + (k - 1) * RYE.gap), grow: 18 + i * 3 + k, cut: at + 4 });
      keys.push({ at, x, pose: 'grab' }, { at: at + 4, x, pose: 'cut' }, { at: at + 8, x, pose: 'tie' }, { at: at + 10, x, pose: 'lift' }, { at: at + 12, x, pose: 'set' });
      if (i < 2) keys.push({ at: at + 14, x: r3(x + 0.4), pose: 'stand' });
      sheaves.push({ x, tie: at + 8, lift: at + 10, set: at + 12, gone: 84 + i * 4 });
      sounds.push({ at: at + 4, kind: 'sickle', k: i }, { at: at + 12, kind: 'thud' }, { at: 84 + i * 4, kind: 'sheaf', k: i });
    });
    keys.push({ at: 80, x: 0.8, pose: 'stand' });
    return { keys, rye, sheaves, sounds, leave: 94 };
  },
};
