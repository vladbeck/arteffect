// Воздушный змей: малыш разбегается, змей ловит ветер и качается на нитке. Потом он смотал его и унёс, или нитка лопнула.
// Замысел: docs/scenes/SCENES.md, этап 4. Рост взрослого = 1, шаги в шестнадцатых. Небо считается от руки малыша: вверх это вверх картины.
import { PAPER, PIGMENTS } from '../compose.js';
import { apart } from '../space.js';
import { CHILD } from './child.js';
import { TALL } from './edges.js';
import { HALF, fly, smooth } from './flight.js';

const { red, black } = PIGMENTS, RAD = Math.PI / 180, LEVEL = 37 * RAD;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** Полстороны змея, хвостик, до какой длины отпущена нитка, под каким углом. */
const SIDE = 0.24, TAIL = 0.1, LONG = 2.4, HIGH = 52, LOW = 150, SHORT = 0.8, BITS = 12;
/** Порывы, и докуда малыша тянет. */
const GUSTS = [48, 64], PULL = 0.15, RUN = 0.35;
/** Конец: с этого шага. Лопнула: столько летит вдаль и когда следующий гость может лететь на нём. */
export const TURN = 80, AWAY = 82, FAR = 18;
const WIND = [[80, 1.8, 56], [84, 1.25, 60], [88, 0.75, 64], [92, 0.3, 70]];

const { poses } = CHILD, brace = { ...poses.up, smock: [-0.14, 0.14, 0.14, 0.14, -0.08, 0.5], head: [-0.09, 0.49], pack: [-0.33, 0.31, -0.16, 0.33], back: [-0.03, 0.17, -0.1, -0.03], front: [0.03, 0.17, 0.2, -0.03], arml: [-0.08, 0.34, 0.12, 0.5], armr: [0, 0.34, 0.2, 0.54] };
/** Проход шире и выше: под мышкой у него змей. */
export const KITER = {
  ...CHILD, title: 'малыш со змеем', walk: [0.5, 0.86], need: 1.45, ahead: RUN + PULL, back: 0.3, work: [-0.3, 0.3, 0.04, 0.7], prop: sky,
  poses: { ...poses, brace, wind: { ...poses.up, arml: [-0.02, 0.35, 0.16, 0.36], armr: [0.04, 0.35, 0.2, 0.44] }, pass: poses.run2, stride: poses.run1, corner: poses.stand },
};

const hand = (p) => [p.x + Math.cos(p.up) * 0.58 * TALL, p.y + Math.sin(p.up) * 0.58 * TALL];
const spot = ([x, y], dir, long, deg) => [x + dir * Math.cos(deg * RAD) * long * TALL, y + Math.sin(deg * RAD) * long * TALL];
/** Свободно ли небо: змей с запасом на качку и вся нитка. */
function open(edge, from, dir, long, deg) {
  const [x, y] = from, [u, v] = spot(from, dir, long, deg), r = 0.42 * TALL, l = Math.hypot(u - x, v - y) || 1, nx = ((y - v) / l) * 0.06 * TALL, ny = ((u - x) / l) * 0.06 * TALL;
  const ring = Array.from({ length: 8 }, (_, i) => [u + r * Math.cos((i * Math.PI) / 4), v + r * Math.sin((i * Math.PI) / 4)]), line = [[x + nx, y + ny], [u + nx, v + ny], [u - nx, v - ny], [x - nx, y - ny]];
  return edge.walls.every((w) => apart(ring, w.poly, w.room) && apart(line, w.poly, w.room));
}

/** Места: ровное ребро, впереди наискосок пусто. back: сколько ещё позади, чтобы разбежаться. */
export function skies(edge) {
  const out = [];
  for (const p of edge.places()) {
    // Рядом уже есть такое же: поиск дороги долгий.
    if (Math.abs(p.first.up - Math.PI / 2) > LEVEL || out.some((o) => o.way === p.way && Math.abs(o.s - p.s) < TALL * 0.6)) continue;
    // Против часовой по верхнему ребру это влево.
    const dir = -p.way, end = edge.at(p.s + p.way * RUN * TALL), h = hand(end);
    if (![0, 0.25, 0.5, 0.75, 1].every((t) => open(edge, h, dir, mix(SHORT, LONG, t), mix(LOW, HIGH, t))) || ![HIGH - 16, HIGH + 9].every((a) => open(edge, h, dir, LONG + 0.1, a)) || !open(edge, h, dir, 0.3, 70)) continue;
    const road = edge.route(p.first, -p.way, 7), k = road.findIndex((v) => v.corner), clear = [p.first];
    for (const v of k < 0 ? road : road.slice(0, k)) { if (!open(edge, hand(v), dir, SHORT, LOW)) break; clear.push(v); }
    if (!open(edge, hand(p.first), dir, SHORT, LOW)) continue;
    const from = clear.findLast((v) => edge.hidden(v)) ?? clear.at(-1);
    out.push({ ...p, dir, back: Math.abs(from.s - p.first.s) / TALL });
  }
  return out;
}
/** Где змей в миг, когда лопнула нитка. Середина, как место посадки квадрата. */
export function torn(edge, place) { const [x, y] = spot(hand(edge.at(place.s + place.way * RUN * TALL)), place.dir, LONG, HIGH); return { x, y: y - HALF, up: Math.PI / 2 }; }

/** Кто где. q: сколько ростов прошёл, lost: нитка лопнула. */
export function flying(back, lost) {
  const D = RUN + back, kid = [{ at: 0, q: 0, pose: 'stand', in: 0 }, { at: 2, q: 0, pose: 'stand', in: 1 }, { at: 3, q: 0, pose: 'stand' }], sounds = [];
  for (let i = 0; i < 12; i++) { kid.push({ at: 4 + i, q: (D * (i + 1)) / 12, pose: i % 2 ? 'run2' : 'run1' }); if (i % 2 === 0) sounds.push({ at: 4 + i, kind: 'patter', k: [0, 2, 1][(i / 2) % 3] }); }
  kid.push({ at: 16, q: D, pose: 'up' });
  const hum = (at, k, steps) => sounds.push({ at, kind: 'soar', k, steps });
  // Высота тона идёт за змеем. На порыве ступенью выше.
  for (let i = 0; i < 4; i++) hum(16 + i * 4, i, 4);
  for (let at = 32; at < TURN; at += 8) hum(at, GUSTS.includes(at) ? 5 : 4, 8);
  for (const at of GUSTS) kid.push({ at, q: D + PULL, pose: 'brace' }, { at: at + 6, q: D, pose: 'up' });
  if (lost) {
    sounds.push({ at: TURN, kind: 'snap' }, { at: TURN + 1, kind: 'away', k: 4, steps: 12 });
    kid.push({ at: 100, q: D, pose: 'stand' });
  } else {
    WIND.forEach(([at], i) => { kid.push({ at, q: D, pose: 'wind' }, { at: at + 2, q: D, pose: 'up' }); hum(at, 3 - i, 3); });
    kid.push({ at: 96, q: D, pose: 'stand' });
  }
  return { kid, sounds, leave: lost ? 104 : 98 };
}

const add = (p, a, k) => p.map((m, i) => m + a[i] * k), blend = (a, b, t) => a.map((m, i) => mix(m, b[i], t));
/** Змей, хвост и нитка. */
function sky(v, f, out, left) {
  const { kite, stand, shown } = v, { pos } = v;
  if (!shown || pos < 0 || left <= 0) return;
  const { p, joints } = shown, { dir, lost, ray, far } = kite, T = add([0, 0, 0], stand.T, p.face), lift = f.thick / 2 + 0.006;
  // К руке ближе к зрителю, чем сам малыш.
  const palm = ([x, y]) => add(add(add(stand.foot, T, x + v.lean * p.face * y), stand.U, y), stand.N, 0.004);
  const grip = blend(palm(joints.arml.slice(2)), palm(joints.armr.slice(2)), 0.7), at = (from, x, y, n = 0) => add(add(add(from, f.X, x * TALL), f.Y, y * TALL), f.N, n);
  // Под мышкой до разбега и в конце.
  const hold = pos < 8 ? 1 - smooth((pos - 4) / 4) : lost ? 0 : smooth((pos - 94) / 2), live = v.raw;
  let long = mix(SHORT, LONG, smooth((pos - 16) / 16)), deg = mix(LOW, HIGH, smooth((pos - 16) / 16));
  if (!lost) for (const [step, l, a] of WIND) if (pos >= step) { const t = smooth((pos - step) / 2); long = mix(long, l, t); deg = mix(deg, a, t); }
  // Ветер: та же пластина, на которой он стоит, и своя медленная качка.
  const gust = GUSTS.reduce((s, g) => Math.max(s, smooth((pos - g) / 1.5) * (1 - smooth((pos - g - 4) / 4))), 0), loose = clamp((long - 0.3) / LONG, 0, 1);
  const sway = Math.sin(live * 0.31) * 0.7 + Math.sin(live * 0.17 + 1) * 0.5 + clamp((v.plate.ty ?? 0) * 6, -0.4, 0.4);
  deg += (sway * 5 - gust * 9) * loose; long += gust * 0.1;
  const air = at(grip, (dir * Math.cos(deg * RAD) * long), Math.sin(deg * RAD) * long, lift);
  const under = add(add(add(stand.foot, T, -0.2), stand.U, 0.5), stand.N, -0.003);
  let mid = blend(air, under, hold), half = SIDE * TALL * left, turn = dir * (-20 + sway * 7 * loose + gust * 12) * RAD;
  let n = f.N, wide = 1;
  if (hold > 0.5) { wide = Math.cos((p.side * Math.PI) / 2); half *= 1 - p.melt; if (p.down > 1.2) half = 0; }
  const cut = lost && pos >= TURN;
  if (cut) {
    // Рвануло вверх, потом летит точкой: это уже тот самый белый квадрат.
    const t = clamp(1 - (pos - AWAY) / FAR, 0, 1), jerk = smooth((pos - TURN) / 2);
    mid = at(mid, 0, 0.12 * jerk);
    if (pos > AWAY) { const go = fly(ray, t, mid); mid = go.at; half = HALF * left * go.size * mix(1, (SIDE * TALL) / HALF, smooth((t - 0.45) / 0.55)); if (t <= 0) half = 0; }
    turn += dir * smooth((pos - TURN) / FAR) * 40 * RAD;
  }
  const c = Math.cos(turn), s = Math.sin(turn), axis = (x, y) => f.X.map((m, k) => (m * x + f.Y[k] * y) / 1), A = axis(c * wide, s * wide), B = axis(-s, c);
  const block = (m, r, a, rgb, id, w = 1) => { const u = axis(Math.cos(a) * w, Math.sin(a) * w), q = axis(-Math.sin(a), Math.cos(a)), pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; out.shape(pts.map(([x, y]) => add(add(m, u, x * r), q, y * r)), n, rgb, pts.map(([x, y]) => [(x * r) / TALL, (y * r) / TALL]), id); };
  if (half > 0.0004) block(mid, half, turn, PAPER, 111, wide);
  // Хвост: от нижнего угла, запаздывает за змеем. Отпал: опускается и сходит.
  const fall = cut ? (pos - TURN) / 18 : 0, foot = cut ? at(blend(air, under, hold), 0, 0.12 * Math.min(1, fall * 9)) : mid, tuck = 1 - hold;
  if (fall < 1 && tuck > 0.05) for (let i = 0; i < 3; i++) {
    const lag = Math.sin(live * 0.31 - 0.7 * (i + 1)) * 0.06 * (i + 1), d = SIDE * 1.3 + 0.17 * (i + 0.4), run = pos < 24 ? 1 - smooth((pos - 16) / 8) : 0;
    const x = -dir * (0.35 + run * 0.3) * d + lag, y = -d * (0.9 - run * 0.35) - fall * fall * (1.1 + i * 0.25), r = (TAIL / 2) * TALL * left * tuck * (1 - smooth((fall - 0.6) / 0.4));
    if (r > 0.0003) block(at(foot, x * tuck, y * tuck, 0.0006 + i * 0.0002), r, turn + 0.5 * i + lag * 4 + fall * 2, red, 112 + i);
  }
  // Нитка: в покое провисает, на порыве и рывке натянута.
  if (hold > 0.95 || p.down > 0.1) return;
  const bend = at([0, 0, 0], 0, -1), rope = (from, to, sag, shut) => {
    const pt = (t) => add(blend(from, to, t), bend, sag * 4 * t * (1 - t) * (shut ?? 1));
    let a = pt(0);
    for (let i = 1; i <= BITS; i++) {
      const b = pt(i / BITS), dx = b.map((m, k) => m - a[k]), l = Math.hypot(...dx) || 1, side = [dx[1] * f.N[2] - dx[2] * f.N[1], dx[2] * f.N[0] - dx[0] * f.N[2], dx[0] * f.N[1] - dx[1] * f.N[0]].map((m) => (m / l) * 0.013 * TALL * left);
      out.shape([add(a, side, 1), add(b, side, 1), add(b, side, -1), add(a, side, -1)], f.N, kite.rgb ?? black, [[0, 0], [l / TALL, 0], [l / TALL, 0.026], [0, 0.026]], 116);
      a = b;
    }
  };
  if (!cut) return rope(grip, add(mid, f.N, -0.0008), (0.22 * long * (1 - gust * 0.85) * (pos < 16 ? 0.7 : 1)) * (1 - hold));
  // Обрывок падает и висит из руки, пока он не опустит руки.
  const drop = smooth((pos - TURN) / 6), a = mix(HIGH, -58, drop) * RAD, l = mix(1.5, 0.85, drop) * (1 - smooth((pos - 98) / 3));
  if (l > 0.03) rope(grip, at(grip, dir * Math.cos(a) * l, Math.sin(a) * l, lift * 0.6), -0.28 * drop * l);
}
