// Трактор, сеялка, комбайн: плоские пластинки слоями над полем, одна тень, борозды и бугорки.
import { PAPER, PIGMENTS } from '../compose.js';
import { SUN } from '../view3d.js';
import { clip, frameOf } from './draw.js';
import { TALL, alike } from './edges.js';
import { REAP, where } from './field.js';

const { black, ochre, red, blue, green } = PIGMENTS;
/** Высоты в ширинах арта: нижний слой, шаг, толщина пластинки, валик, встряска. */
export const LOW = 0.007, STEP = 0.005, THICK = 0.002, HOP = 0.003, GROUND = 0.0004, SHADE = 0.4;
const RIDGE = 0.002;
/** Высота машины вместе с запасом: ниже неё верхняя пластина не опускается. */
export const ROOF = LOW + 3 * STEP + THICK + 0.002;
const ROWS = 4, TOOTH = 22, RISE = 0.35, PLOUGH = 0.72, R = 0.0066;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Едет по +x, длина 1. Контуры из docs/machines/machines.json. */
const part = (kind, layer, ...list) => list.map((v) => ({ kind, layer, poly: Array.isArray(v[0]) ? v : rect(...v) }));
const CAR = [
  ...part('wheel', 0, [-0.38, 0.22, -0.02, 0.38], [-0.38, -0.38, -0.02, -0.22], [0.26, 0.19, 0.46, 0.29], [0.26, -0.29, 0.46, -0.19], [-0.58, -0.025, -0.34, 0.025]),
  ...part('hood', 1, [-0.26, -0.13, 0.5, 0.13]), ...part('trim', 2, [0.38, -0.13, 0.46, 0.13]), ...part('cab', 2, [-0.31, -0.18, -0.01, 0.18]), ...part('trim', 3, [-0.21, -0.12, -0.11, 0.12]),
];
const PARTS = {
  tractor: [...CAR, ...part('wheel', 0, ...[[-0.6, -0.36], [-0.64, -0.12], [-0.68, 0.12], [-0.72, 0.36]].map(([x, y]) => [[x, y + 0.07], [x - 0.22, y], [x, y - 0.07]])), ...part('wheel', 1, [[-0.736, -0.415], [-0.668, -0.429], [-0.504, 0.415], [-0.572, 0.429]])],
  seeder: [...CAR, ...part('bar', 1, [-0.74, -0.46, -0.54, 0.46]), ...part('box', 2, ...[-0.34, -0.17, 0, 0.17, 0.34].map((y) => [-0.69, y - 0.045, -0.59, y + 0.045]))],
  harvester: [
    ...part('wheel', 0, [-0.05, 0.23, 0.25, 0.37], [-0.05, -0.37, 0.25, -0.23], [-0.5, 0.17, -0.34, 0.27], [-0.5, -0.27, -0.34, -0.17]), ...part('hood', 0, [0.38, -0.49, 0.62, 0.49]),
    ...part('reel', 1, ...[0, 1, 2, 3].map((i) => [0.4 + i * 0.05, -0.46, 0.418 + i * 0.05, 0.46])), ...part('body', 1, [-0.5, -0.23, 0.22, 0.23]), ...part('cab', 2, [0.02, -0.17, 0.22, 0.17]), ...part('trim', 2, [-0.44, -0.15, -0.28, 0.15], [[-0.133, 0.187], [-0.065, 0.204], [-0.147, 0.533], [-0.215, 0.516]]),
  ],
};
const BOX = PARTS.seeder.findIndex((p) => p.kind === 'box');
/** Окошко ныряет к полю в миг, когда кладёт бугорок. */
const dip = ({ dots }, pos, n) => Math.max(0, ...dots.filter((d) => d.box === n && pos >= d.t - 0.5 && pos < d.t + 3).map((d) => (pos < d.t ? (pos - d.t + 0.5) * 2 : 1 - (pos - d.t) / 3))) * 0.009;
/** Соседние цвета не повторяются. Слился с пластиной: следующий из набора. */
const PAINT = { wheel: [black, red, PAPER], hood: [ochre, red, blue], cab: [PAPER, ochre], bar: [blue, red, ochre], body: [green, blue, red] }, FIXED = { trim: black, reel: black, box: PAPER };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (p, a, k) => [p[0] + a[0] * k, p[1] + a[1] * k, p[2] + a[2] * k];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;

export function paint(plate, machine) {
  const got = { ...FIXED }, used = [];
  for (const kind of new Set(PARTS[machine].map((p) => p.kind))) if (PAINT[kind]) used.push((got[kind] = PAINT[kind].find((c) => !alike(c, plate.color) && !used.includes(c)) ?? PAINT[kind][0]));
  return got;
}

/** Солнце в плоскости пластины: куда уходит тень с высоты 1. */
export function fall(f, turn) {
  const sun = [0, 3, 6].map((k) => dot(turn.slice(k, k + 3), SUN)), down = dot(f.N, sun);
  if (down < 0.1) return null;
  const v = sun.map((m, i) => (m - f.N[i] * down) / -down), d = f.X[0] * f.Y[1] - f.Y[0] * f.X[1];
  return { sun, down, x: (v[0] * f.Y[1] - v[1] * f.Y[0]) / d, y: (v[1] * f.X[0] - v[0] * f.X[1]) / d };
}

/** work: план полос, pos: шаг, до нуля поднимается поле, hop: 1 прижат к полю, show: 1 на месте, 0 сложился, trace: сколько осталось от следа. */
export function drawMachine(out, { work, pos, hop, show, trace, colors, turn }) {
  const { field, unit } = work, { plate } = field, f = frameOf(plate), light = fall(f, turn), P = plate.poly;
  const point = (x, y, h) => add(f.at(x, y), f.N, f.thick / 2 + h);
  if (trace > 0) { furrows(out, work, pos, trace, f, light, point); if (work.dots) bumps(out, work, pos, trace, f, light, point); }
  if (show <= 0 || pos < 0 || pos >= work.end) return null;
  const at = where(work, pos), c = Math.cos(at.turn) * unit, s = Math.sin(at.turn) * unit, drop = hop * HOP;
  // Сначала всё, что видно: остальное за краем.
  const spin = (3 - (Math.floor(pos) % 4)) * 0.0125, parts = PARTS[work.kind].map((p, i) => ({ ...p, i, h: Math.max(0, LOW + p.layer * STEP - drop - (p.kind === 'box' ? dip(work, pos, i - BOX) : 0)) * show + GROUND, cut: p.poly.map(([a, y]) => { const x = p.kind === 'reel' ? a + spin : a; return field.at(at.u + x * c - y * s, at.w + x * s + y * c); }) }));
  if (light && out.sheet < 1) shadow(out, parts, light, P, point, f.N, SHADE * show * (1 - out.sheet));
  let seen = 0;
  for (const p of parts) {
    const flat = clip(p.cut, P);
    if (flat.length < 3) continue;
    seen++;
    out.sheer = show;
    slab(out, flat, p.h, f, point, colors[p.kind], 100 + p.i);
    out.sheer = 1;
  }
  return { ...at, seen, high: LOW + (work.kind === 'harvester' ? 2 : 3) * STEP + THICK - drop };
}

/** Тонкая пластинка на высоте h: лицо и торцы. Третье и четвёртое число точки: её место в рисунке краски. */
export function slab(out, flat, h, f, point, rgb, id) {
  const top = flat.map(([x, y]) => point(x, y, h + THICK)), low = flat.map(([x, y]) => point(x, y, h)), marks = flat.map(([x, y, u, v]) => (u === undefined ? [x / TALL, y / TALL] : [u, v]));
  out.shape(top, f.N, rgb, marks, id);
  for (let i = 0; i < flat.length; i++) {
    const j = (i + 1) % flat.length, dx = flat[j][0] - flat[i][0], dy = flat[j][1] - flat[i][1], l = Math.hypot(dx, dy);
    if (l < 1e-6) continue;
    out.shape([low[i], low[j], top[j], top[i]], f.X.map((m, k) => (m * dy - f.Y[k] * dx) / l), rgb, [marks[i], marks[j], marks[j], marks[i]], id);
  }
}

/** Одна тень на всех: каждая следующая часть чуть ниже, поэтому поверх уже тёмного второй раз не ложится. */
export function shadow(out, parts, light, P, point, N, dark) {
  let deep = 0;
  const lay = (pts) => {
    const cut = clip(pts, P), h = GROUND + RIDGE + 0.0012 - deep * 0.000015;
    for (let i = 1; i < cut.length - 1; i++) for (const k of [0, i, i + 1]) out.dim(point(cut[k][0], cut[k][1], h), N, cut[k][2]);
  };
  const cast = parts.map((p) => ({ soft: 0.0025 + p.h * 0.16, pts: p.cut.map(([x, y]) => [x + light.x * p.h, y + light.y * p.h]) }));
  for (const { pts } of cast) { lay(pts.map((v) => [...v, dark])); deep++; }
  for (const { pts, soft } of cast) {
    const n = pts.length, side = pts.map(([x, y], i) => { const [a, b] = pts[(i + 1) % n], l = Math.hypot(a - x, b - y) || 1; return [(b - y) / l, -(a - x) / l]; });
    const rim = pts.map(([x, y], i) => { const a = side[(i + n - 1) % n], b = side[i], k = soft / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k, 0]; });
    pts.forEach((v, i) => { const j = (i + 1) % n; lay([[...v, dark], rim[i], rim[j], [...pts[j], dark]]); });
    deep++;
  }
}

export const tone = (color) => { const dark = color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11 < 78; return { dark, pale: color.map((v) => mix(v, 255, dark ? 0.5 : 0.65)) }; };

/** Где на полосе сейчас валики: [от, до, высота в начале, в конце]. */
function rows({ kind, unit }, v, i, pos, now) {
  const start = v.dir > 0 ? v.l : v.r, end = v.dir > 0 ? v.r : v.l, past = (a, b) => (a - b) * v.dir > 0, at = mix(v.from, v.to, (pos - v.at) / v.run);
  if (kind === 'seeder') return [[start, end, 1, 1]];
  // Впереди жатки ещё борозды, позади гладко.
  if (kind === 'harvester') { const cut = at + v.dir * REAP * unit; return i > now || pos < 0 || past(start, cut) ? [[start, end, 1, 1]] : i < now || !past(end, cut) ? [] : [[cut, end, 1, 1]]; }
  if (i > now || pos < v.at) return [];
  const going = i === now && pos < v.at + v.run, tip = going ? at - v.dir * PLOUGH * unit : end + v.dir * unit;
  // Сразу за плугом валик поднимается.
  const full = tip - v.dir * RISE * unit, stop = past(full, end) ? end : full, last = past(tip, end) ? end : tip, high = (u) => clamp(Math.abs(tip - u) / (RISE * unit), 0, 1);
  if (!past(last, start)) return [];
  return past(stop, start) ? [[start, stop, 1, 1], ...(past(last, stop) ? [[stop, last, 1, high(last)]] : [])] : [[start, last, high(start), high(last)]];
}

/** Сколько от ряда уже поднялось: волна поперёк поля за такт до машины. w: место ряда. */
function rise(work, pos, w) {
  if (work.kind === 'tractor' || pos >= 0) return 1;
  const a = Math.min(...work.lanes.map((v) => v.a)), b = Math.max(...work.lanes.map((v) => v.b)), h = (w - a) / (b - a), t = clamp((pos + 16 - 10 * (work.lanes[0].a > a ? 1 - h : h)) / 5, 0, 1);
  return t * t * (3 - 2 * t);
}

/** Кольцо от бугорка по полю, не дальше края пластины. */
function ripple(out, d, age, force, rgb, f, point, P) {
  const far = R * (1.2 + 4.2 * (1 - (1 - age) ** 2)), thin = R * 0.55, a = force * (1 - age), h = GROUND + RIDGE + 0.0001;
  for (let i = 0; i < 16; i++) {
    const [c, s, x, y] = [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8), Math.cos(((i + 1) * Math.PI) / 8), Math.sin(((i + 1) * Math.PI) / 8)], at = (p, q, r) => [d.x + p * r, d.y + q * r];
    const cut = clip([at(c, s, far - thin), at(c, s, far), at(x, y, far), at(x, y, far - thin)], P);
    for (let k = 1; k < cut.length - 1; k++) for (const [u, v] of [cut[0], cut[k], cut[k + 1]]) out.wash(point(u, v, h), f.N, rgb, [u * TOOTH, v * TOOTH], a);
  }
}

/** Бугорки: краска пластины вдвое темнее, на тёмной светлее. Грани ловят свет. */
function bumps(out, work, pos, trace, f, light, point) {
  const { plate } = work.field, { dark, pale } = tone(plate.color), sun = light ? [light.x, light.y].map((v) => v / Math.hypot(light.x, light.y)) : [0, 0];
  for (const d of work.dots) {
    const sown = work.kind === 'seeder', after = pos - d.t, hop = sown && pos >= d.again ? Math.max(0, 1 - (pos - d.again) / 3) : 0;
    // Выскакивает крупнее и садится.
    const size = R * trace * (sown ? clamp(after * 2, 0, 1) * (1 + 0.55 * Math.max(0, 1 - Math.max(0, after - 0.5) / 2.5) + 0.45 * hop) : pos >= d.t ? 0 : rise(work, pos, d.w));
    if (sown) for (const [age, force] of [[after / 6, 0.56], [(pos - d.again) / 5, 0.42]]) if (age > 0 && age < 1) ripple(out, d, age, force * trace, dark ? pale : [0, 0, 0], f, point, work.field.plate.poly);
    if (size <= 0) continue;
    const base = GROUND + RIDGE + 0.0002 + hop * 0.002;
    for (let i = 0; i < 8; i++) {
      const [a, b, m] = [i, i + 1, i + 0.5].map((k) => (k * Math.PI) / 4), to = Math.cos(m) * sun[0] + Math.sin(m) * sun[1], force = clamp((dark ? 0.76 - to * 0.16 : 0.5 + to * 0.16), 0, 1);
      for (const [x, y, h] of [[0, 0, 0.0008], [Math.cos(a), Math.sin(a), 0], [Math.cos(b), Math.sin(b), 0]]) out.wash(point(d.x + x * size, d.y + y * size, base + h), f.N, dark ? pale : [0, 0, 0], [(d.x + x * size) * TOOTH, (d.y + y * size) * TOOTH], force);
    }
  }
}

/** Валики. Краска та же: один склон темнее, другой светлее, на тёмном только светлее. */
function furrows(out, work, pos, trace, f, light, point) {
  const { field, lanes, unit, wide } = work, { plate } = field, P = plate.poly, now = where(work, Math.min(pos, work.end));
  const W = f.X.map((m, k) => m * -field.s + f.Y[k] * field.c), shine = (n) => (light ? Math.max(0, dot(n, light.sun) + 0.45) / 1.45 : 1), base = shine(f.N);
  const { dark, pale } = tone(plate.color), row = wide / ROWS, tilt = Math.atan(RIDGE / (row / 2));
  // Какой склон к свету, пока арт висит прямо.
  const lit = Math.sign(-field.s * SUN[0] + field.c * SUN[1]) || 1;
  lanes.forEach((v, i) => {
    const spans = rows(work, v, i, pos, now.i);
    if (!spans.length) return;
    for (let k = 0; k < ROWS; k++) for (const side of [-1, 1]) {
      const n = f.N.map((m, q) => m * Math.cos(tilt) + W[q] * side * Math.sin(tilt)), lift = (shine(n) / (base || 1) - 1) * 1.3 + side * lit * 0.12 + (dark ? 0.2 : 0), up = trace * rise(work, pos, v.a + (k + 0.5) * row), a = clamp(Math.abs(lift), 0.03, 0.42) * up;
      if (up <= 0) continue;
      const foot = v.a + (k + (side > 0 ? 1 : 0)) * row, crest = v.a + (k + 0.5) * row;
      for (const [u, w, hu, hw] of spans) {
        const quad = [[u, foot, 0, hu], [w, foot, 0, hw], [w, crest, RIDGE, hw], [u, crest, RIDGE, hu]].map(([x, y, h, k]) => [...field.at(x, y), GROUND + h * k * up, x, y, k]);
        const cut = clip((w - u) * side > 0 ? quad : quad.reverse(), P);
        for (let q = 1; q < cut.length - 1; q++) for (const z of [cut[0], cut[q], cut[q + 1]]) out.wash(point(z[0], z[1], z[2]), f.N, lift > 0 ? pale : [0, 0, 0], [z[4] * TOOTH, z[3] * TOOTH], a * clamp(z[5] * 1.5, 0, 1));
      }
    }
  });
}
