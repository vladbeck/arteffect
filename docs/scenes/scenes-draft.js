// Черновик новых жителей в формате src/art/spirits/cast.js. Рост взрослого = 1, x вперёд, y вверх, ступни на 0. Не подключать как есть: сверить с кодом.
const red = [178, 30, 28], black = [18, 17, 16], lemon = [246, 206, 72], ochre = [222, 160, 20], navy = [22, 32, 72], pink = [236, 190, 204], brown = [134, 84, 34], blue = [38, 86, 190], PAPER = [239, 236, 228];

const legs = (wide) => [{ name: 'back', wide, color: black, at: 0.2 }, { name: 'front', wide, color: black, at: 0.2 }];
const feet = (y, x) => ({ back: [-0.05, y, -x, -0.03], front: [0.05, y, x, -0.03] });

// ---------- Малыш: 0,6 роста, крупная голова, красный квадратный ранец ----------
const K = 0.6, k = (o) => Object.fromEntries(Object.entries(o).map(([n, v]) => [n, v.map((q) => Math.round(q * K * 1000) / 1000)]));
const KID = { smock: [-0.23, 0.24, 0.23, 0.24, 0.02, 0.84], head: [0.02, 0.83], pack: [-0.4, 0.55, -0.12, 0.55] };
export const child = {
  title: 'малыш', walk: [0.3, 0.7], colors: [lemon, red, PAPER, black],
  parts: [...legs(0.06), { name: 'pack', wide: 0.17, color: red }, { name: 'smock', tri: true, color: lemon }, { name: 'arml', wide: 0.045, color: lemon }, { name: 'armr', wide: 0.045, color: lemon }, { name: 'head', round: 0.1, color: PAPER }],
  poses: {
    stand: k({ ...KID, ...feet(0.28, 0.1), arml: [-0.04, 0.56, -0.16, 0.34], armr: [0.06, 0.56, 0.2, 0.34] }),
    run1: k({ ...KID, back: [-0.05, 0.28, -0.32, 0.08], front: [0.05, 0.28, 0.28, 0], arml: [-0.04, 0.58, -0.24, 0.6], armr: [0.06, 0.58, 0.3, 0.68] }),
    run2: k({ ...KID, back: [-0.03, 0.28, -0.06, -0.03], front: [0.04, 0.28, 0.12, 0.1], arml: [-0.04, 0.58, -0.22, 0.42], armr: [0.06, 0.58, 0.28, 0.46] }),
    scared: k({ ...KID, ...feet(0.24, 0.07), smock: [-0.24, 0.2, 0.2, 0.2, -0.04, 0.78], head: [-0.05, 0.77], pack: [-0.43, 0.5, -0.15, 0.5], arml: [-0.08, 0.52, 0.06, 0.66], armr: [0.02, 0.52, 0.12, 0.7] }),
    up: k({ ...KID, ...feet(0.28, 0.12), arml: [-0.04, 0.58, -0.24, 0.92], armr: [0.06, 0.58, 0.28, 0.92] }),
    sit: k({ ...KID, back: [0, 0.27, 0.22, 0.14], front: [0.04, 0.27, 0.28, 0.2], arml: [-0.04, 0.58, -0.24, 0.92], armr: [0.06, 0.58, 0.28, 0.92] }),
    hold: k({ ...KID, ...feet(0.28, 0.14), arml: [-0.04, 0.58, 0.2, 0.8], armr: [0.06, 0.58, 0.28, 0.86] }),
  },
};

// ---------- Взрослый: родитель, пастух, дворники. Меняются цвета и ноша ----------
const BODY = { left: [-0.075, 0.34, -0.075, 0.8], right: [0.075, 0.34, 0.075, 0.8], head: [0, 0.9] };
const adult = (a, b, head) => [...legs(0.1), { name: 'left', wide: 0.15, color: a }, { name: 'right', wide: 0.15, color: b, unlike: 'left' }, { name: 'head', round: 0.1, color: head }, { name: 'arml', wide: 0.07, color: a, like: 'left' }, { name: 'armr', wide: 0.07, color: b, like: 'right' }];
const POSES = {
  stand: { ...BODY, ...feet(0.36, 0.12), arml: [-0.1, 0.74, -0.18, 0.46], armr: [0.1, 0.74, 0.18, 0.46] },
  stride: { ...BODY, ...feet(0.36, 0.19), arml: [-0.1, 0.74, -0.24, 0.5], armr: [0.1, 0.74, 0.26, 0.5] },
  reach: { left: [-0.09, 0.3, 0.05, 0.72], right: [0.05, 0.26, 0.19, 0.68], head: [0.2, 0.8], ...feet(0.32, 0.16), arml: [0.06, 0.66, 0.36, 0.4], armr: [0.2, 0.62, 0.46, 0.36] },
  carry: { ...BODY, ...feet(0.36, 0.17), arml: [-0.1, 0.74, -0.15, 1], armr: [0.1, 0.74, 0.15, 1] },
  pull: { left: [-0.02, 0.32, -0.24, 0.72], right: [0.12, 0.36, -0.1, 0.78], head: [-0.23, 0.86], back: [0, 0.34, -0.12, -0.03], front: [0.08, 0.34, 0.22, -0.03], arml: [-0.2, 0.68, 0.2, 0.56], armr: [-0.08, 0.68, 0.24, 0.6] },
  push: { left: [-0.1, 0.32, 0.1, 0.72], right: [0.03, 0.27, 0.23, 0.67], head: [0.24, 0.82], back: [-0.05, 0.32, -0.36, -0.03], front: [0.03, 0.32, 0, -0.03], arml: [0.1, 0.66, 0.42, 0.52], armr: [0.2, 0.62, 0.46, 0.44] },
  sit: { left: [-0.075, 0.04, -0.075, 0.5], right: [0.075, 0.04, 0.075, 0.5], head: [0, 0.6], back: [-0.03, 0.08, 0.28, 0.16], front: [0.28, 0.16, 0.38, -0.02], arml: [-0.1, 0.44, 0.16, 0.2], armr: [0.1, 0.44, 0.24, 0.2] },
};
export const parent = { title: 'родитель', walk: [0.36, 1.7], colors: [navy, pink, PAPER, black], parts: adult(navy, pink, PAPER), poses: POSES };
export const shepherd = {
  title: 'пастух', walk: [0.45, 1.15], colors: [brown, PAPER, ochre, black], poses: Object.fromEntries(Object.entries(POSES).map(([n, p]) => [n, { ...p, brim: [p.head[0] - 0.17, p.head[1] + 0.05, p.head[0] + 0.17, p.head[1] + 0.05], crown: [p.head[0] - 0.07, p.head[1] + 0.1, p.head[0] + 0.07, p.head[1] + 0.1] }])),
  parts: [...adult(brown, PAPER, ochre), { name: 'brim', wide: 0.04, color: black }, { name: 'crown', wide: 0.09, color: black }],
};
export const sweeper = { title: 'дворник', walk: [0.5, 1.15], colors: [blue, lemon, PAPER, black], parts: adult(blue, lemon, PAPER), poses: POSES };

// ---------- Корова: рост 0,85, белая с чёрными прямоугольниками ----------
const COW = { body: [-0.5, 0.52, 0.42, 0.52], spot1: [-0.36, 0.56, -0.1, 0.56], spot2: [0.12, 0.46, 0.3, 0.46], tail: [-0.5, 0.68, -0.62, 0.3], udder: [-0.2, 0.3], neck: [0.36, 0.6, 0.56, 0.7], face: [0.5, 0.72, 0.8, 0.66], nose: [0.74, 0.668, 0.82, 0.652], horn1: [0.54, 0.8, 0.5, 0.94], horn2: [0.62, 0.79, 0.68, 0.93], bell: [0.46, 0.47] };
const four = (a, b, c, d) => ({ leg1: [-0.42, 0.36, -0.42 + a, -0.03], leg2: [-0.3, 0.36, -0.3 + b, -0.03], leg3: [0.24, 0.36, 0.24 + c, -0.03], leg4: [0.36, 0.36, 0.36 + d, -0.03] });
const leg = (name) => ({ name, wide: 0.075, color: black });
export const cow = {
  title: 'корова', walk: [0.85, 1.05], colors: [PAPER, black, pink, lemon, red],
  parts: [{ name: 'tail', wide: 0.03, color: black }, leg('leg1'), leg('leg3'), { name: 'udder', round: 0.07, color: pink }, { name: 'neck', wide: 0.2, color: PAPER, like: 'body' }, { name: 'body', wide: 0.38, color: PAPER }, leg('leg2'), leg('leg4'), { name: 'spot1', wide: 0.2, color: black, unlike: 'body' }, { name: 'spot2', wide: 0.16, color: black, unlike: 'body' },
    { name: 'horn1', wide: 0.035, color: black }, { name: 'horn2', wide: 0.035, color: black }, { name: 'face', wide: 0.2, color: PAPER, like: 'body' }, { name: 'nose', wide: 0.2, color: pink }, { name: 'bell', round: 0.055, color: lemon }],
  poses: {
    stand: { ...COW, ...four(0, 0, 0, 0) }, step1: { ...COW, ...four(0.1, -0.1, -0.1, 0.1), tail: [-0.5, 0.68, -0.68, 0.36] }, step2: { ...COW, ...four(-0.08, 0.08, 0.08, -0.08) },
    stubborn: { ...COW, ...four(0.08, 0.08, 0.12, 0.12), tail: [-0.5, 0.68, -0.72, 0.62] },
    graze: { ...COW, ...four(0, 0, 0, 0), neck: [0.38, 0.52, 0.56, 0.3], face: [0.52, 0.28, 0.74, 0.12], nose: [0.7, 0.148, 0.77, 0.1], horn1: [0.6, 0.36, 0.7, 0.44], horn2: [0.54, 0.38, 0.6, 0.5], bell: [0.48, 0.24] },
  },
};
