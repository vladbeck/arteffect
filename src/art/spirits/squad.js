// Самолёт и спортсмены: кто они, где им хватает места, что делают по шагам, как летят. Рост = 1, шаги в шестнадцатых.
import { PAPER, PIGMENTS } from '../compose.js';
import { DEPTH } from '../space.js';
import { TALL, nearest } from './edges.js';
import { smooth } from './flight.js';

const { red, ochre, black, blue, lemon, green, pink } = PIGMENTS;
const mix = (a, b, t) => a + (b - a) * t;
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };

// ---------- Спортсмены ----------

const BODY = { left: [-0.08, 0.34, -0.08, 0.8], right: [0.08, 0.34, 0.08, 0.8], head: [0, 0.9], roll: [0, 0.42, 0, 0.72] };
const LEGS = { back: [-0.05, 0.36, -0.08, -0.03], front: [0.05, 0.36, 0.08, -0.03] }, WIDE = { back: [-0.05, 0.36, -0.16, -0.03], front: [0.05, 0.36, 0.16, -0.03] };
const arms = (x, y) => ({ arml: [-0.14, 0.72, -x, y], armr: [0.14, 0.72, x, y] });
const RUN = { ...BODY, arml: [-0.14, 0.72, -0.32, 0.56], armr: [0.14, 0.72, 0.32, 0.62] };
const poses = {
  stand: { ...LEGS, ...BODY, ...arms(0.34, 0.47) }, up: { ...LEGS, ...BODY, ...arms(0.34, 0.95) }, hold: { ...LEGS, ...BODY, ...arms(0.34, 0.92) }, astride: { ...WIDE, ...BODY, ...arms(0.34, 0.95) },
  low: { back: [-0.05, 0.2, -0.13, -0.03], front: [0.05, 0.2, 0.13, -0.03], left: [-0.08, 0.18, -0.08, 0.64], right: [0.08, 0.18, 0.08, 0.64], head: [0, 0.74], roll: [0, 0.26, 0, 0.56], arml: [-0.14, 0.56, -0.3, 0.3], armr: [0.14, 0.56, 0.3, 0.3] },
  hang: { ...LEGS, ...BODY, ...arms(0.24, 1.02) }, fold: { ...LEGS, ...BODY, ...arms(0.24, 1.02), roll: [-0.45, 1.06, 0.45, 1.06] },
  pass: { ...RUN, back: [-0.05, 0.36, -0.03, -0.03], front: [0.05, 0.36, 0.04, -0.03] }, stride: { ...RUN, back: [-0.04, 0.36, -0.21, 0], front: [0.04, 0.36, 0.21, 0] }, corner: { ...RUN, back: [-0.05, 0.36, 0, -0.06], front: [0.05, 0.36, 0, -0.06] },
};
const COLORS = [black, ochre, red, blue, green, lemon, PAPER];
/** Ноги, половины туловища, голова. Парашют цвета левой половины. */
export const TEAM = [[black, ochre, red, PAPER, PAPER], [PAPER, red, ochre, blue, PAPER], [blue, black, PAPER, green, red], [red, PAPER, blue, lemon, ochre], [ochre, blue, green, pink, pink]].map(([a, b, left, right, head]) => ({
  title: 'спортсмен', walk: [0.36, 1.05], colors: COLORS, poses,
  parts: [{ name: 'roll', wide: 0.08, color: left, like: 'left' }, { name: 'back', wide: 0.1, color: a, at: 0.2 }, { name: 'front', wide: 0.1, color: b, at: 0.2 }, { name: 'left', wide: 0.16, color: left, at: 0.57 }, { name: 'right', wide: 0.16, color: right, at: 0.57, unlike: 'left' }, { name: 'arml', wide: 0.07, color: left, like: 'left' }, { name: 'armr', wide: 0.07, color: right, like: 'right' }, { name: 'head', round: 0.1, color: head, at: 0.9 }],
}));

/** Место одного: с парашютом и с тем, кто встанет ему на плечи. */
export const ROOM = [-0.52, 0.52, 0.04, 2.1];
const GAP = 0.56, CELL = TALL * 0.1, LEVEL = (35 * Math.PI) / 180, BEND = 0.2;
const row = (n, i) => (i - (n - 1) / 2) * GAP;

/** Где встанет ряд: { edge, s: середина, most: сколько человек }. */
export function rows(edge) {
  const n = Math.ceil(edge.long / CELL), step = edge.long / n, grid = Array.from({ length: n }, (_, i) => edge.at(i * step));
  const good = grid.map((p) => Math.abs(nearest(p.up - Math.PI / 2)) <= LEVEL && edge.free(p, ROOM)), out = [];
  for (let i = 0; i < n; i += 3) {
    let most = 0;
    for (const count of [3, 4, 5]) {
      const half = Math.ceil((row(count, count - 1) * TALL) / step), at = (k) => (((i + k) % n) + n) % n;
      if (2 * half >= n) break;
      let ok = true;
      for (let k = -half; ok && k <= half; k++) ok = good[at(k)] && Math.abs(nearest(grid[at(k)].up - grid[i].up)) < BEND;
      if (!ok) break;
      most = count;
    }
    if (most) out.push({ edge, s: i * step, most, first: grid[i] });
  }
  return out;
}

export const FALL = 16, PASS = 32, READY = 44;
/** Что делает каждый. keys: { at, x, pose, down }, drop: когда выпал, away: 1 убегает вправо, delay: крайние бегут первыми. */
export function drill(n, dice) {
  const W = 48, T = Math.ceil((W + 4 * (2 * n - 1) + 8) / 16) * 16, tops = n === 5 ? [1, 3] : [1], base = n === 3 ? [-0.24, 0.24] : [-0.48, 0, 0.48], end = T + 16;
  let b = 0, t = 0;
  const men = Array.from({ length: n }, (_, i) => {
    const drop = 16 - 4 * Math.floor(n / 2) + 4 * i, land = drop + FALL, x = row(n, i), top = tops.includes(i), to = top ? (n === 5 ? [-0.24, 0.24][t++] : 0) : base[b++];
    const keys = [{ at: land, x, pose: 'fold' }, { at: land + 2, x, pose: 'stand' }], sounds = [{ at: land, kind: 'touch', raw: true, shake: 0.2 }];
    // Волна туда и обратно. Последний поднимает один раз.
    for (const beat of new Set([i, 2 * (n - 1) - i])) { const at = W + 4 * beat; keys.push({ at, x, pose: 'up' }, { at: at + 4, x, pose: 'stand' }); sounds.push({ at, kind: 'lift', k: i }); }
    if (top) keys.push({ at: T - 4, x, pose: 'low' }, { at: T, x: to, pose: n === 4 ? 'astride' : 'up', down: n === 4 ? -0.8 : -0.98 }, { at: end, x: to, pose: 'low' });
    else keys.push({ at: T - 8, x: (x + to) / 2, pose: 'pass' }, { at: T - 6, x: to, pose: 'stand' }, { at: T - 2, x: to, pose: 'hold' }, { at: end, x: to, pose: 'stand' });
    if (!i) sounds.push({ at: 0, kind: 'hum', raw: true, steps: PASS }, { at: T, kind: 'chord', k: n, shake: 0.5 }, { at: end + 2, kind: 'run', steps: 10 });
    return { drop, land, keys, sounds, to, away: Math.sign(to) || (dice() < 0.5 ? -1 : 1) };
  });
  for (const m of men) m.leave = end + 2 + men.filter((o) => o.away === m.away && Math.abs(o.to) > Math.abs(m.to)).length;
  return men;
}

// ---------- В воздухе ----------

/** Перед самой верхней пластиной: люди и самолёт. Пластины одного вида снаружи: точка (u, v) на глубине z это u * (1 - z / far). */
const FRONT = DEPTH / 2 + 0.15, SKY = DEPTH / 2 + 0.2, SLOPE = -0.12;

/** Дорога самолёта слева направо над местом посадки, из-за края экрана за край. */
export function path(hang, lens, { first }) {
  const { far } = hang.body, at = (x, y) => { const { o, d } = hang.ray(x, y, lens), k = (SKY - o[2]) / d[2], z = 1 - SKY / far; return [(o[0] + d[0] * k) / z, (o[1] + d[1] * k) / z]; };
  const [l] = at(0, lens.H / 2), [r, mid] = at(lens.W, lens.H / 2), top = at(lens.W / 2, lens.H * 0.15)[1];
  return { x: first.x, y: Math.max(first.y + TALL * 3.2, Math.min(first.y + 0.4, Math.max(top, mid))), half: Math.max(first.x - l, r - first.x) + 0.24 };
}
const over = (p, t) => { const k = (t - PASS / 2) / (PASS / 2); return [p.x + k * p.half, p.y + k * SLOPE * Math.min(0.5, p.half)]; };

/** Стойка в воздухе. stand: где он будет стоять. Кончается точно в ней. side: насколько в стороне от середины самолёта выпал. */
export function float(way, drop, t, stand, far, side = 0) {
  const z1 = stand.foot[2], k1 = 1 - z1 / far, flat = (v) => v.map((m) => m / k1), [x0, y0] = over(way, drop), near = smooth((t - 0.55) / 0.25), last = smooth((t - 0.8) / 0.2), a = Math.min(1, t / 0.8);
  const U1 = flat(stand.U), T1 = flat(stand.T), end = [stand.foot[0] / k1, stand.foot[1] / k1], hover = end.map((v, i) => v + U1[i] * 0.3);
  const x = mix(x0 + side, hover[0], smooth(a)) + 0.008 * Math.sin(t * 14) * (1 - a), y = mix(y0 - TALL * 0.7, hover[1], a), z = mix(FRONT, z1, last), k = 1 - z / far;
  const turn = (from, to) => unit(from.map((v, i) => mix(v, to[i], near))).map((v) => v * mix(TALL, Math.hypot(...to), near) * k);
  return { foot: [mix(x, end[0], last) * k, mix(y, end[1], last) * k, z], T: turn([1, 0, 0], T1), U: turn([0, 1, 0], U1), N: stand.N };
}

/** Парашют: полукруг над поднятыми руками. open: 0 сложен в полосу. */
export function chute(out, { foot, T, U, N }, rgb, open, size) {
  const ring = Array.from({ length: 13 }, (_, i) => [0.5 * size * Math.cos((i * Math.PI) / 12), 1.03 * size + 0.5 * size * open * Math.sin((i * Math.PI) / 12)]);
  out.shape(ring.map(([x, y]) => foot.map((m, i) => m + T[i] * x + U[i] * y - N[i] * 0.002)), N, rgb, ring, 30);
}

/** Самолёт из эскиза, зеркально: там он смотрит влево, а летит вправо. [x0, y0, x1, y1, ширина, цвет]. */
const PLANE = [
  [-0.16, -0.35, 0.16, 0.55, 0.55, ochre], [0.64, 0.06, 0.86, 0.64, 0.5, black], [-0.71, -0.33, -0.53, 0.13, 0.34, black], [1.11, 0.49, 1.29, 0.95, 0.2, ochre],
  [-0.27, -0.58, 0.67, -0.92, 0.09, red], [-0.23, -0.8, 0.33, -1, 0.06, red], [-1.04, 0.24, -0.86, 0.76, 0.08, blue], [-1.16, 0.19, -1.04, 0.51, 0.06, blue],
].map(([x0, y0, x1, y1, ...rest]) => [-x0, y0, -x1, y1, ...rest]);
const SCALE = 0.35 / 2.5;
export function plane(out, p, t, far, left) {
  if (t <= 0 || t >= PASS) return;
  // Если повернулись и край стал виден: вырастает и убывает, а не выскакивает.
  const k = 1 - SKY / far, size = SCALE * k * left * smooth(t / 4) * smooth((PASS - t) / 4);
  if (size <= 0) return;
  PLANE.forEach(([x0, y0, x1, y1, wide, rgb], i) => {
    // Строй не жёсткий: задние чуть отстают и догоняют.
    const x = (x0 + x1) / 2, late = (1.3 - x) * 0.35 * (1 + 0.6 * Math.sin(t * 0.4 + i * 1.7)), [u, v] = over(p, t - late), c = [u * k, v * k, SKY + i * 0.0006];
    out.bar((a, b) => [c[0] + a * size, c[1] + b * size, c[2]], [0, 0, 1], [x0, y0, x1, y1], wide, rgb, 100 + i);
  });
}
