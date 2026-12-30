// Поезд: где ему ехать по лицу пластины, рельсы, паровоз с вагонами и дым. Замысел: docs/machines/MACHINES.md, раздел 4.
// Путь идёт по u, поперёк него w. Время в шестнадцатых, ноль: паровоз выходит из-за края пластины.
import { PAPER, PIGMENTS } from '../compose.js';
import { clip, frameOf } from './draw.js';
import { TALL, alike, inside } from './edges.js';
import { GROUND, HOP, LOW, SHADE, STEP, THICK, fall, shadow, slab, tone } from './machines.js';

const { black, ochre, red, blue } = PIGMENTS, BAR = 16, TOOTH = 22;
/** В ширинах арта: длинная сторона, короткая, половина полосы под поезд, единица поезда, сколько за такт. */
const LONG = 0.4, SHORT = 0.07, ARCH = 0.045, UNIT = 0.085, PACE = 0.4, SEEN = 0.6, GRID = 40;
/** Рельсы бегут три доли, поезд выходит на первую. Ушёл весь: рельсы сходят за две доли. */
export const LEAD = 16;
const RAILS = 12, CLOSE = 8, HIGH = LOW + 2 * STEP + THICK + 0.003;
/** Паровоз длиной 1,26, вагоны через единицу. Контуры из docs/machines/machines.json. */
const NOSE = 0.7, FIRST = -1.06, HALF = 0.46, STACK = 0.34, PUFF = 11, FAT = 0.27;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const arc = (x, y, r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const a = mix(from, to, i / n) * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
const LOCO = [['frame', 0, rect(-0.56, -0.13, 0.56, 0.13)], ['boiler', 1, rect(-0.23, -0.17, 0.53, 0.17)], ['nose', 1, arc(0.53, 0, 0.17, -0.5, 0.5, 8)], ['nose', 1, rect(-0.53, -0.21, -0.23, 0.21)], ['belt', 2, rect(-0.07, -0.17, -0.01, 0.17)], ['roof', 2, rect(-0.48, -0.21, -0.28, 0.21)], ['roof', 2, arc(STACK, 0, 0.075, 0, 1.8, 9)]];
const WAGON = [['frame', 0, rect(-0.4, -0.12, 0.4, 0.12)], ['body', 1, rect(-HALF, -0.19, HALF, 0.19)], ['stripe', 2, rect(-HALF, -0.06, HALF, 0.06)]];

/** Пути, лучший первым: длинная пластина, оба конца открыты, видно не меньше 60%. Под верхними пластинами поезд проезжает. */
export function rails(body) {
  const out = [];
  for (const plate of body.plates) {
    const P = plate.poly;
    if (P.length !== 4 || !['rect', 'strip'].includes(plate.form)) continue;
    const side = (i) => [P[(i + 1) % 4][0] - P[i][0], P[(i + 1) % 4][1] - P[i][1]], i = Math.hypot(...side(0)) >= Math.hypot(...side(1)) ? 0 : 1, [dx, dy] = side(i), long = Math.hypot(dx, dy), wide = Math.hypot(...side(i + 1));
    if (long < LONG || wide < SHORT || long < wide * 1.8) continue;
    const c = dx / long, s = dy / long, u0 = P[i][0] * c + P[i][1] * s, w0 = P[i][1] * c - P[i][0] * s, R = Math.min(ARCH, wide / 2), over = body.plates.filter((q) => q.layer > plate.layer);
    const free = (u, w) => { const x = u * c - w * s, y = u * s + w * c; return !over.some((q) => inside(q.poly, x, y)); };
    let best = null;
    const rows = Math.max(1, Math.round((wide - 2 * R) / 0.02));
    for (let k = 0; k <= rows; k++) {
      const w = w0 + mix(R, wide - R, k / rows);
      // Оба конца на виду.
      if (![u0 + R, u0 + long - R].every((u, e) => [-0.95, 0, 0.95].every((v) => free(u, w + v * R)) && free(u + (e ? 0.95 : -0.95) * R, w))) continue;
      const seen = Array.from({ length: GRID }, (_, n) => +free(u0 + ((n + 0.5) / GRID) * long, w)).reduce((a, b) => a + b) / GRID, rank = seen - Math.abs(k / rows - 0.5) * 0.15;
      if (seen >= SEEN && (!best || rank > best.rank)) best = { w, seen, rank };
    }
    if (best) out.push({ plate, c, s, u0, u1: u0 + long, w: best.w, R, seen: best.seen, over, dots: Array.from({ length: 11 }, (_, n) => { const u = u0 + (n / 10) * long; return [u * c - best.w * s, u * s + best.w * c]; }), rank: best.seen + long });
  }
  return out.sort((a, b) => b.rank - a.rank);
}

/** Один проезд: в какую сторону, сколько вагонов, как быстро. */
export function trip(rail, dice) {
  const { plate, R, over } = rail, back = dice() < 0.5, k = back ? -1 : 1, c = rail.c * k, s = rail.s * k, u0 = back ? -rail.u1 : rail.u0, u1 = back ? -rail.u0 : rail.u1, w = rail.w * k;
  // Всё обрывается у краёв пластины.
  const unit = Math.min(UNIT, R * 1.9), n = 4 + Math.floor(dice() * 3), from = u0, to = u1, tail = FIRST - (n - 1) - HALF, way = to - from + (NOSE - tail) * unit, run = clamp(Math.ceil(way / PACE), 3, 4) * BAR;
  const at = (u, w) => [u * c - w * s, u * s + w * c], pan = (u) => clamp(at(u, w)[0] * 1.6, -0.8, 0.8), speed = way / run;
  return { kind: 'train', plate, R, over, u0, u1, w, from, to, unit, n, tail, run, speed, end: run + CLOSE, at, up: c < 0 ? -1 : 1, pan: (pos) => pan(clamp(from + speed * pos + ((tail - NOSE) / 2) * unit, from, to)) };
}

/** Слился с пластиной: следующий цвет. Из вагонов такой цвет уходит совсем. */
export function dress(plate) {
  const pick = (...list) => list.find((v) => !alike(v, plate.color)) ?? list[0], sets = [[red, PAPER], [ochre, black], [blue, PAPER]].filter(([v]) => !alike(v, plate.color));
  return { rail: tone(plate.color), frame: pick(black, ochre), boiler: pick(black, blue), nose: pick(red, ochre), belt: pick(ochre, PAPER), roof: pick(PAPER, ochre), smoke: PAPER, wagons: sets.length ? sets : [[red, PAPER]] };
}

/** hop: 1 прижат к пластине, show: 1 на месте, 0 сложился и сошёл. */
export function drawTrain(out, { work, pos, hop, show, colors, turn }) {
  const { plate, at, u0, u1, w, R, from, to, unit, run, speed, n } = work, f = frameOf(plate), light = fall(f, turn), P = plate.poly;
  const point = (x, y, h) => f.at(x, y).map((v, k) => v + f.N[k] * (f.thick / 2 + h));
  const deep = Math.max(1, u1 - u0) * 4, lane = clip([at(from, w - deep), at(to, w - deep), at(to, w + deep), at(from, w + deep)], P), head = from - NOSE * unit + speed * pos, drop = hop * HOP;
  const parts = [];
  track(out, work, pos, colors.rail, show * clamp(1 - (pos - run) / (CLOSE * 0.6), 0, 1), lane, f, point);
  if (pos >= 0 && pos < run) for (let i = 0; i <= n; i++) {
    const mid = head + (i ? FIRST - (i - 1) : 0) * unit, set = i ? colors.wagons[(i - 1) % colors.wagons.length] : null;
    if (mid - NOSE * unit > to || mid + NOSE * unit < from) continue;
    for (const [kind, layer, poly] of i ? WAGON : LOCO) {
      const cut = clip(poly.map(([x, y]) => [...at(mid + x * unit, w + y * unit), (x * unit) / TALL, (y * unit) / TALL + i * 0.9]), lane);
      if (cut.length > 2) parts.push({ cut, h: Math.max(0, LOW + layer * STEP - drop) * show + GROUND, rgb: set && kind !== 'frame' ? set[kind === 'body' ? 0 : 1] : colors[kind], id: 100 + layer, sheer: show, shade: i ? kind === 'body' : kind === 'boiler' || kind === 'nose' });
    }
  }
  const dark = parts.filter((p) => p.shade);
  if (light && dark.length && out.sheet < 1) shadow(out, dark, light, P, point, f.N, SHADE * show * (1 - out.sheet));
  for (const p of parts) { out.sheer = p.sheer; slab(out, p.cut, p.h, f, point, p.rgb, p.id); }
  puffs(out, work, pos, colors.smoke, show, f, point);
  out.sheer = 1;
}

/** Рельсы и шпалы: краска пластины темнее или светлее. Бегут от края до края и лежат, пока поезд не уйдёт весь, потом сходят. Исчезали вслед за вагонами: казалось, что поезд увозит их с собой. */
function track(out, { at, w, from, to, unit, run }, pos, { dark, pale }, show, lane, f, point) {
  if (pos < -RAILS || show <= 0) return;
  const far = mix(from, to, pos < 0 ? Math.floor(pos + RAILS + 1) / RAILS : 1), rgb = dark ? pale : [0, 0, 0], step = unit * 0.19;
  const lay = (u, v, a, b, h, force) => { const cut = clip([at(u, a), at(v, a), at(v, b), at(u, b)], lane); for (let i = 1; i < cut.length - 1; i++) for (const [x, y] of [cut[0], cut[i], cut[i + 1]]) out.wash(point(x, y, h), f.N, rgb, [x * TOOTH, y * TOOTH], force * show); };
  for (let u = from; u < far; u += step) lay(u, u + step * 0.4, w - 0.27 * unit, w + 0.27 * unit, GROUND + 0.0002, dark ? 0.45 : 0.24);
  for (const side of [-1, 1]) lay(from, far, w + (side * 0.17 - 0.018) * unit, w + (side * 0.17 + 0.018) * unit, GROUND + 0.0008, dark ? 0.85 : 0.58);
}

/** Дым: на каждую долю белый диск. Отстаёт, поднимается к зрителю, растёт и сжимается до нуля. Под верхней пластиной его нет. */
export function smoke({ at, w, from, to, unit, speed, run, R, over, up }, pos) {
  const out = [];
  for (let t = Math.max(0, Math.ceil((pos - PUFF) / 4) * 4); t <= pos && t < run; t += 4) {
    const born = from + (STACK - NOSE) * unit + speed * t, age = (pos - t) / PUFF;
    if (born < from + R / 2 || born > to - R / 2 || age >= 1) continue;
    const [x, y] = at(born + speed * (pos - t) * 0.25, w + up * age * 0.62 * unit), big = FAT * unit * (age < 0.6 ? mix(0.3, 1, smooth(age / 0.6)) : 1 - smooth((age - 0.6) / 0.4));
    // Не ближе к верхней пластине, чем до её края.
    const gap = Math.min(...over.map((q) => (inside(q.poly, x, y) ? 0 : Math.min(...q.poly.map(([ax, ay], i) => { const [bx, by] = q.poly[(i + 1) % q.poly.length], k = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1), 0, 1); return Math.hypot(x - ax - (bx - ax) * k, y - ay - (by - ay) * k); })))), 1);
    out.push({ x, y, r: Math.min(big, gap), h: HIGH + 0.004 + age * 0.03, t });
  }
  return out;
}
function puffs(out, work, pos, rgb, show, f, point) {
  if (pos < 0) return;
  out.sheer = show;
  for (const p of smoke(work, pos)) if (p.r > 0.002) slab(out, arc(0, 0, p.r, 0, 1.8, 9).map(([x, y]) => [p.x + x, p.y + y, x / TALL, y / TALL]), p.h * show + GROUND, f, point, rgb, 106 + ((p.t / 4) % 4));
}
