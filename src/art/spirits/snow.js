// Снег: погода на весь арт. Падает, ложится на рёбра, двое сгребают его в сугроб, малыш прыгает, всё тает.
// Замысел: docs/scenes/SCENES.md, этап 5. Рост взрослого = 1, шаги в шестнадцатых от начала снегопада.
import { PAPER, PIGMENTS } from '../compose.js';
import { DEPTH } from '../space.js';
import { BODY, LEGS, gait, halves, legs } from './cast.js';
import { frameOf } from './draw.js';
import { TALL, alike } from './edges.js';
import { smooth } from './flight.js';

const { red, black, blue, lemon, ochre } = PIGMENTS, RAD = Math.PI / 180, BAR = 16;
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** Весь снегопад, когда ложится, выходят, сгребают, прыжок, тает. */
export const END = 12 * BAR, OUT = 72, LEAP = 160;
const LAY = 32, FULL = 80, PUSH = 80, MET = 144, MELT = 176;
/** Хлопьев не больше, сколько падают, докуда рождаются. Полоса снега, наклон ребра, под которым она держится. */
const MANY = 64, LIFE = 64, LAST = 112, DEEP = 0.15, STEEP = 35 * RAD, CHUNKS = 14;
/** Дворникам: сколько ростов ребра надо и сколько они осилят. Лопата впереди, полширины сугроба и его высота. */
const LEAST = 3, MOST = 9, REACH = 0.62, HEAP = 0.45, TALLEST = 0.42;
const WHITE = [204, 199, 188];
/** Своё случайное число у каждого хлопья. */
const luck = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return v - Math.floor(v); };

const ARMS = { arml: [-0.1, 0.74, 0.1, 0.5], armr: [0.1, 0.74, 0.27, 0.56] };
const UP = { ...ARMS, shaft: [0.27, -0.02, 0.27, 0.84], blade: [0.27, 0.74, 0.27, 0.98] };
const DIG = { left: [-0.1, 0.32, 0.1, 0.72], right: [0.03, 0.27, 0.23, 0.67], head: [0.24, 0.82], arml: [0.08, 0.66, 0.3, 0.42], armr: [0.2, 0.62, 0.38, 0.34], shaft: [0.1, 0.58, 0.5, 0.16], blade: [0.44, 0.1, 0.64, 0.1] };
const man = (title, a, b, head, colors) => ({
  title, walk: [0.4, 1.12], colors,
  parts: [...legs(black), { name: 'shaft', wide: 0.035, color: black, at: 0.4 }, ...halves(a, b), { name: 'head', round: 0.1, color: head, at: 0.9 }, { name: 'arml', wide: 0.08, color: a, like: 'left' }, { name: 'armr', wide: 0.08, color: b, like: 'right' }, { name: 'blade', wide: 0.22, color: red, at: 0.1, keep: true }],
  poses: { ...gait('', { ...BODY, ...UP }), dig: { ...DIG, back: [-0.05, 0.32, -0.3, -0.03], front: [0.05, 0.32, 0.12, -0.03] }, draw: { ...LEGS, ...DIG, back: [-0.05, 0.32, -0.12, -0.03], front: [0.05, 0.32, 0.08, -0.03] } },
});
export const SWEEPERS = [man('дворник', blue, lemon, PAPER, [blue, lemon, PAPER, black]), man('дворник', PAPER, red, ochre, [PAPER, red, ochre, black])];

/** Рёбра, где снег лежит: ровные и не круче 35 градусов. */
export function ledges(body) {
  return body.plates.filter((q) => q.form !== 'circle').flatMap((plate) => plate.poly.flatMap(([ax, ay], i, all) => {
    const [bx, by] = all[(i + 1) % all.length], long = Math.hypot(bx - ax, by - ay), up = Math.atan2(ax - bx, by - ay);
    // У полукруга прямая только одна.
    if (plate.form === 'half' && all.some(([x, y], k) => Math.hypot(all[(k + 1) % all.length][0] - x, all[(k + 1) % all.length][1] - y) > long + 1e-9)) return [];
    return long < TALL * 0.6 || Math.abs(up - Math.PI / 2) > STEEP ? [] : [{ plate, ax, ay, bx, by, long, up, rgb: alike(PAPER, plate.color) ? WHITE : PAPER }];
  }));
}
/** Где чистить: самый длинный свободный участок одного ребра. from, to: вдоль края, L: ростов. */
export function lane(edge) {
  let best = null;
  if (edge.plate.form === 'circle') return null;
  for (const side of edge.sides) {
    if (side.long < LEAST * TALL || Math.abs(side.up - Math.PI / 2) > STEEP) continue;
    const n = Math.floor(side.long / (TALL * 0.1));
    for (let i = 1, from = -1; i <= n; i++) {
      const s = side.from + (i / n) * side.long, ok = i < n && edge.free(edge.point(s), edge.walk);
      if (ok) { if (from < 0) from = s; const L = (s - from) / TALL; if (L >= LEAST && L > (best?.L ?? 0)) best = { edge, side, from, to: s, L }; } else from = -1;
    }
  }
  if (!best) return null;
  if (best.L > MOST) { const mid = (best.from + best.to) / 2; best.from = mid - (MOST / 2) * TALL; best.to = mid + (MOST / 2) * TALL; best.L = MOST; }
  return { ...best, mid: (best.from + best.to) / 2 };
}
/** Кто где. x: ростов от середины участка, у каждого со своей стороны. */
export function sweeping(L) {
  const start = L / 2 - 0.05, stop = Math.min(start, HEAP + REACH + 0.08), step = (start - stop) / 8, sweep = [{ at: OUT - 1, x: start, pose: 'stand', in: 0 }, { at: OUT, x: start, pose: 'stand', in: 1 }, { at: OUT + 2, x: start, pose: 'stand' }, { at: OUT + 5, x: start, pose: 'draw' }], sounds = [];
  for (let i = 0; i < 8; i++) { sweep.push({ at: PUSH + i * 8, x: start - step * (i + 1), pose: 'dig' }, { at: PUSH + i * 8 + 5, x: start - step * (i + 1), pose: 'draw' }); sounds.push({ at: PUSH + i * 8, kind: 'shovel', k: i % 2 }); }
  sweep.push({ at: MET, x: stop, pose: 'stand' });
  const far = Math.min(L / 2 - 0.05, 2.1), near = Math.min(far, 0.75), kid = [{ at: LEAP - 15, x: far, pose: 'stand', in: 0 }, { at: LEAP - 14, x: far, pose: 'stand', in: 1 }, { at: LEAP - 12, x: far, pose: 'stand' }];
  for (let i = 0; i < 6; i++) kid.push({ at: LEAP - 10 + i, x: mix(far, near, (i + 1) / 6), pose: i % 2 ? 'run2' : 'run1' });
  kid.push({ at: LEAP - 4, x: 0, pose: 'up', arc: 4 }, { at: LEAP, x: 0, pose: 'sit' }, { at: LEAP + 8, x: 0, pose: 'wave' }, { at: MELT - 2, x: 0, pose: 'stand' }, { at: MELT + 6, x: 0, pose: 'stand', in: 1 }, { at: MELT + 8, x: 0, pose: 'stand', in: 0 });
  sounds.push({ at: LEAP, kind: 'flop' });
  return { sweep, kid, sounds, start, stop, leave: MELT - 4 };
}

const add = (p, a, k) => p.map((m, i) => m + a[i] * k);
export class Snow {
  /** Идёт: { start, pos, lane, work, lead, flee }. */
  run = null;
  #ledges = []; #drops = []; #sent = 0;

  /** lane: где чистят, или null: тогда снег просто идёт, лежит и тает. */
  begin(start, body, spot, work, dice) {
    this.run = { start, pos: -1, hold: 0, lane: spot, work, lead: null, flee: 0, fled: false, body };
    this.#ledges = ledges(body); this.#sent = 0; this.#drops = [];
    // Редкие хлопья видно до самого ребра. На доле не больше двух, после прыжка доля тишины.
    if (this.#ledges.length) for (let at = 22; at < MET; at += dice() < 0.4 ? 2 : 4) { const e = this.#ledges[Math.floor(dice() * this.#ledges.length)]; this.#drops.push({ at, e, t: 0.1 + dice() * 0.8, k: Math.floor(dice() * 5), z: dice() }); }
  }
  flee() { if (this.run) this.run.fled = true; }
  drop() { this.run = null; }
  /** play(kind, step, k): звук на шаг. */
  step(dt, now, play) {
    const v = this.run;
    if (!v) return;
    if (v.fled) { if ((v.flee += dt / 0.3) >= 1) this.run = null; return; }
    // Дворника держат пальцем: ждёт и снег.
    if (v.lead && !v.lead.fled && v.lead.raw >= 0 && v.lead.pos < v.lead.end) v.hold = Math.max(0, now - v.start - v.lead.pos);
    v.pos = now - v.start - v.hold;
    while (this.#drops[this.#sent] && this.#drops[this.#sent].at - v.pos <= 1.4) { const d = this.#drops[this.#sent++]; play('flake', v.start + v.hold + d.at, d.k); }
    if (v.pos >= END) this.run = null;
  }

  draw(out) {
    const v = this.run;
    if (!v || v.pos < 0) return;
    const { pos, body } = v, left = 1 - v.flee, melt = left * (1 - smooth((pos - MELT) / 14)), deep = smooth((pos - LAY) / (FULL - LAY)) * melt;
    this.#fall(out, pos, body, left * (1 - smooth((pos - 150) / 22)));
    if (deep > 0.02) for (const e of this.#ledges) this.#band(out, e, deep, v, pos);
    if (v.lane && pos >= PUSH - 4) this.#heap(out, v, pos, melt);
  }
  #flake(out, at, r, a, id) {
    const c = Math.cos(a) * r, s = Math.sin(a) * r, N = [0, 0, 1], pts = [[-c + s, -s - c], [c + s, s - c], [c - s, s + c], [-c - s, -s + c]].map(([x, y]) => [at[0] + x, at[1] + y, at[2]]), low = pts.reduce((b, p, i) => (p[1] < pts[b][1] ? i : b), 0);
    // Тонкая тень по нижнему краю: белое видно и на светлом.
    for (const k of [low, (low + 3) % 4]) { const p = pts[k], q = pts[(k + 1) % 4], d = r * 0.42, o = [p, q, [q[0], q[1] - d, q[2]], [p[0], p[1] - d, p[2]]]; for (const i of [0, 1, 2, 0, 2, 3]) out.dim([o[i][0], o[i][1], o[i][2] - 0.0004], N, i < 2 ? 0.34 : 0); }
    out.shape(pts, N, PAPER, [[0, 0], [r / TALL, 0], [r / TALL, r / TALL], [0, r / TALL]], id);
  }
  /** Хлопья перед артом и за ним, в сами пластины не попадают. */
  #fall(out, pos, body, left) {
    if (left <= 0) return;
    const wind = Math.sin(body.time * 0.21 + 1), top = body.high / 2 + 0.16, tall = body.high + 0.32;
    for (let i = 0; i < MANY; i++) {
      const shift = luck(i) * LIFE, turn = Math.floor((pos + shift) / LIFE), born = turn * LIFE - shift, t = (pos - born) / LIFE;
      if (born < 0 || born > LAST || luck(i, turn + 1) > 0.18 + smooth(born / 34)) continue;
      const back = i % 5 < 2, z = (DEPTH / 2 + 0.07 + 0.2 * luck(i, 9)) * (back ? -1 : 1), k = 1 - z / body.far, size = mix(0.004, 0.0075, luck(i, 3)) * left * smooth(t * 12) * smooth((1 - t) * 12);
      const x = (luck(i, turn * 7 + 2) - 0.5) * 1.15 + 0.12 * (t - 0.5) + 0.035 * wind + 0.02 * Math.sin(pos * 0.09 + i), y = top - tall * t;
      if (size > 0.0004) this.#flake(out, [x * k, y * k, z], size * k, luck(i, 5) * 6 + pos * 0.035 * (i % 2 ? 1 : -1), 120 + (i % 6));
    }
    for (const d of this.#drops) {
      const t = (pos - d.at + 14) / 14;
      if (t <= 0 || t >= 1) continue;
      // До самого ребра летит перед артом, у ребра уходит на его глубину.
      const { e } = d, f = frameOf(e.plate), end = f.at(mix(e.ax, e.bx, d.t), mix(e.ay, e.by, d.t)), front = DEPTH / 2 + 0.05, r = 0.005 * left * smooth(t * 5), go = smooth((t - 0.8) / 0.2);
      this.#flake(out, [end[0] + 0.02 * (1 - t) * Math.sin(pos * 0.2), end[1] + r + (1 - t) * 0.26, mix(front, end[2], go)], r, d.z * 6 + pos * 0.05 * (1 - go), 126);
    }
  }
  /** Полоса вдоль куска ребра. from, to: путь от его начала, high(u): толщина в ростах. */
  #strip(out, e, from, to, high, bits, id, ahead = 0.0006) {
    if (to - from < 0.002) return;
    const f = frameOf(e.plate), c = (e.bx - e.ax) / e.long, s = (e.by - e.ay) / e.long, h = f.thick / 2 + ahead, point = (u, y, z) => add(f.at(e.ax + c * u + s * y, e.ay + s * u - c * y), f.N, z);
    // Наружу от пластины: вправо по ходу края.
    const N = f.X.map((m, k) => m * s - f.Y[k] * c), nl = Math.hypot(...N) || 1, up = N.map((m) => m / nl);
    let a = from, ha = high(from) * TALL;
    for (let i = 1; i <= bits; i++) {
      const b = mix(from, to, i / bits), hb = high(b) * TALL, m = (u, y) => [(u - from) / TALL, y / TALL];
      out.shape([point(a, -0.0004, h), point(a, ha, h), point(b, hb, h), point(b, -0.0004, h)], f.N, e.rgb, [m(a, 0), m(a, ha), m(b, hb), m(b, 0)], id);
      out.shape([point(a, ha, h), point(a, ha, -h), point(b, hb, -h), point(b, hb, h)], up, e.rgb, [m(a, 0), m(a, 1), m(b, 1), m(b, 0)], id);
      a = b; ha = hb;
    }
  }
  /** Чистый кусок этого ребра сейчас: [от, до] или null. */
  #swept(e, v, pos) {
    const { lane, work } = v;
    if (!lane || lane.edge.plate !== e.plate || Math.hypot(lane.side.ax - e.ax, lane.side.ay - e.ay) > 1e-6 || pos < PUSH - 4) return null;
    return [lane.from - lane.side.from, lane.to - lane.side.from];
  }
  #band(out, e, deep, v, pos) {
    const gap = this.#swept(e, v, pos), taper = TALL * 0.2, at = (from, to) => (u) => DEEP * deep * smooth((u - from) / taper) * smooth((to - u) / taper) * (0.78 + 0.22 * Math.sin(u * 90 + e.ax * 40));
    const lay = (from, to) => this.#strip(out, e, from, to, at(from, to), Math.max(4, Math.min(24, Math.ceil((to - from) / (TALL * 0.7)))), 127);
    if (!gap) return lay(0, e.long);
    if (gap[0] > taper) lay(0, gap[0]); if (e.long - gap[1] > taper) lay(gap[1], e.long);
  }
  /** Снег между лопатами: короче и выше, под конец сугроб. Малыш прыгнул: разлетелся. */
  #heap(out, v, pos, melt) {
    const { lane, work } = v, { side } = lane, e = { ...side, plate: lane.edge.plate, rgb: alike(PAPER, lane.edge.plate.color) ? WHITE : PAPER }, mid = lane.mid - side.from, n = clamp((pos - PUSH) / 8, 0, 8), i = Math.floor(n), done = Math.min(8, i + smooth(((n - i) * 8 * 0.139) / 0.08));
    // Сколько ещё между ними и насколько оно выросло.
    const ahead = (d) => Math.max(HEAP, mix(work.start, work.stop, d / 8) - REACH + 0.06), half = done < 1 ? mix(lane.L / 2, ahead(1), done) : ahead(done), k = clamp((lane.L / 2 - half) / (lane.L / 2 - HEAP), 0, 1), high = mix(DEEP, TALLEST, k ** 1.4);
    const burst = smooth((pos - LEAP) / 1.5), wide = mix(half, 0.8, burst), h = mix(high, 0.13, burst) * melt, slope = mix(0.12, 0.26, k);
    if (h > 0.01) this.#strip(out, e, mid - wide * TALL, mid + wide * TALL, (u) => h * clamp((wide - Math.abs(u - mid) / TALL) / slope, 0, 1) * (k < 0.9 ? 0.85 + 0.15 * Math.sin(u * 90 + e.ax * 40) : 1), k > 0.6 ? 16 : Math.min(24, Math.ceil(wide * 5)), 128, 0.001);
    const t = (pos - LEAP) / 11;
    if (t <= 0 || t >= 1) return;
    const f = frameOf(e.plate), c = (e.bx - e.ax) / e.long, s = (e.by - e.ay) / e.long, x = e.ax + c * mid, y = e.ay + s * mid;
    for (let n = 0; n < CHUNKS; n++) {
      const a = ((n + 0.5) / CHUNKS - 0.5) * 2, go = a * mix(0.7, 1.35, luck(n, 1)), jump = mix(0.7, 1.25, luck(n, 2)) * (1 - a * a * 0.4), r = mix(0.035, 0.07, luck(n, 3)) * TALL * (1 - smooth((t - 0.7) / 0.3));
      const p = add(f.at(x + go * t * TALL, y + (0.2 + jump * 4 * t * (1 - t)) * TALL), f.N, f.thick / 2 + 0.004 + 0.0005 * n);
      if (r > 0.0003) this.#flake(out, p, r, n + t * 5 * (n % 2 ? 1 : -1), 129);
    }
  }
}
