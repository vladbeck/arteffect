// Что появляется вокруг дела и исчезает: трава, искры, вода. Шаги визита в v.pos, left: 1 всё на месте, 0 никого уже нет.
import { PAPER, PIGMENTS } from '../compose.js';
import { SIX } from '../score.js';
import { GRASS, RYE, SHEAF } from './cast.js';
import { clip, frameOf, stance } from './draw.js';
import { TALL, alike } from './edges.js';

const SNAP = 0.08;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const add = (p, a, k) => p.map((m, i) => m + a[i] * k);

export function grass(v, f, out, left) {
  v.blades.forEach((g, i) => {
    const up = clamp(((v.pos - g.grow) * SIX) / SNAP, 0, 1) * left;
    if (up <= 0) return;
    const st = stance(f, v.edge.at(v.s + v.way * g.x * TALL)), place = (x, y) => st.foot.map((m, k) => m - st.T[k] * v.way * x + st.U[k] * y - st.N[k] * 0.002), after = v.pos - g.cut;
    if (after < 0) out.bar(place, st.N, [0, -0.03, 0.02 * up, GRASS.tall * up], GRASS.wide, v.plate.rgb, 70 + i);
    // Срезанная ложится и уходит в ребро.
    else if (after < 6) { const sink = smooth((after - 2) / 4) * 0.07, t = smooth((after * SIX) / SNAP); out.bar(place, st.N, [0, 0.01 - sink, 0.18 * t + 0.02, mix(GRASS.tall, 0.03, t) - sink], GRASS.wide, v.plate.rgb, 70 + i); }
  });
}

/** Рожь: растёт, срезана и в руке, вязанка у ног, в руках, позади. Уходит в ребро, пояс последним. */
export function rye(v, f, out, left) {
  if (left <= 0) return;
  const { rgb } = v.plate, belt = alike(PIGMENTS.red, v.plate.color) ? PAPER : PIGMENTS.red, snap = (at) => smooth(((v.pos - at) * SIX) / SNAP), { foot, T, U, N } = v.stand;
  // На ребре: стоит на своём месте. В руках: движется вместе с ней.
  const ground = (x, deep) => { const st = stance(f, v.edge.at(v.s + v.way * x * TALL)); return (a, b) => st.foot.map((m, k) => m - st.T[k] * v.way * a + st.U[k] * b + st.N[k] * deep); };
  const hands = ([x, y], deep) => (a, b) => foot.map((m, k) => m - T[k] * v.way * (x + a) + U[k] * (y + b) + N[k] * deep);
  v.stalks.forEach((g, i) => {
    const up = clamp(((v.pos - g.grow) * SIX) / SNAP, 0, 1) * left, cut = snap(g.cut);
    if (up <= 0 || v.pos >= g.cut + 4) return;
    const spot = ground(g.x, 0.0005), lean = 0.02 + 0.03 * cut, place = (a, b) => spot(a, b + 0.05 * cut), top = RYE.tall * up, [long, wide] = RYE.ear;
    out.bar(place, N, [0, cut ? 0 : -0.03, lean * up, top], RYE.wide, rgb, 70 + i);
    out.bar((a, b) => place(a, b).map((m, k) => m + N[k] * 0.0003), N, [lean * up, top - long * up, lean * up + 0.03, top], wide, rgb, 80 + i);
  });
  v.sheaves.forEach((s, i) => {
    if (v.pos < s.tie) return;
    const sink = smooth((v.pos - s.gone) / 3), late = smooth((v.pos - s.gone - 2) / 2);
    if (late >= 1) return;
    const deep = 0.0042, tie = ground(s.x + SHEAF.tie[0], deep), hold = hands(SHEAF.lift, deep), set = ground(s.x + SHEAF.set[0], 0.0012), a = snap(s.lift), b = snap(s.set);
    // Вздрагивает, когда она приседает и встаёт.
    const shy = Math.sin(v.crouch * Math.PI) * 0.12;
    const at = (x, y) => { x += shy * y; const p = tie(x, y), q = hold(x, y), r = set(x, y); return p.map((m, k) => mix(mix(m, q[k], a), r[k], b) + N[k] * 0.0035 * Math.sin(Math.PI * b)); };
    const w = SHEAF.wide / 2, h = SHEAF.tall * left, n = 0.055, mid = h * 0.37, down = sink * (h + 0.06), put = (pts, z) => out.shape(pts.map(([x, y]) => at(x, y - down)), N, rgb, pts, z);
    if (sink < 1) {
      put([[-w, -0.02], [w, -0.02], [n, mid], [-n, mid]], 85 + i);
      put([[-n, mid], [n, mid], [0, h * 0.92]], 85 + i); put([[-n, mid], [0, h * 0.92], [-w, h]], 85 + i); put([[n, mid], [w, h], [0, h * 0.92]], 85 + i);
    }
    out.bar((x, y) => at(x, y).map((m, k) => m + N[k] * 0.0004), N, [-0.075, mid - late * (mid + 0.06), 0.075, mid - late * (mid + 0.06)], 0.05 * left, belt, 88 + i);
  });
}

/** Искры: каждая шестнадцатая, летят вперёд и уменьшаются до нуля. */
export function sparks(v, f, out, left) {
  const st = stance(f, v.keys[v.work].stop);
  for (const { at, n } of v.sparks) {
    const t = (v.pos - at) / 3.5;
    if (t <= 0 || t >= 1 || left <= 0) continue;
    const high = 0.5 + 0.35 * ((n * 0.618) % 1), x = 0.64 + 0.5 * t, y = 0.52 + high * t - 0.75 * t * t, r = 0.05 * (1 - t) * left;
    const place = (a, b) => st.foot.map((m, k) => m - st.T[k] * v.way * (x + a) + st.U[k] * (y + b) + st.N[k] * 0.003), a = n + t * 2, c = Math.cos(a) * r, s = Math.sin(a) * r;
    out.shape([[c, s], [-s, c], [-c, -s], [s, -c]].map(([p, q]) => place(p, q)), st.N, v.hero.colors[n % 3 ? 0 : 2], [[0, 0], [1, 0], [1, 1], [0, 1]], 90);
  }
}

/** Вода цвета пластины from, но на тон светлее или темнее: так, чтобы её было видно и на пластине to, и в белом ведре. */
export function tint(from, to) {
  const far = (a) => Math.min(...[to, PAPER].map((b) => Math.hypot(...a.map((v, i) => v - b[i])))), light = from.map((v) => mix(v, 255, 0.35)), dark = from.map((v) => v * 0.6);
  return far(light) > far(dark) ? light : dark;
}

/** Капля из ведра и пятно на нижней пластине. */
export function water(v, f, out, left) {
  const { plate, x, y } = v.place.fall, g = frameOf(plate), end = add(g.at(x, y), g.N, g.thick / 2 + 0.0014), ring = Array.from({ length: 16 }, (_, k) => [Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)]);
  for (const { at, n } of v.drops) {
    const t = (v.pos - at) / 8;
    if (t <= 0 || left <= 0) continue;
    if (t < 1) {
      const key = v.keys.findLast((k) => k.at <= at + 1), st = stance(f, key.stop), from = st.foot.map((m, k) => m - st.T[k] * v.way * 0.45 + st.U[k] * 0.12 + st.N[k] * 0.003), fall = t * t;
      const mid = from.map((m, k) => mix(m, end[k], k === 1 ? fall : t)), r = 0.085 * TALL * left;
      out.shape(ring.map(([a, b]) => [mid[0] + a * r, mid[1] + b * r, mid[2]]), f.N, v.water, ring, 95 + n);
      continue;
    }
    const size = smooth((v.pos - at - 8) / 1.5) * (1 - smooth((v.pos - at - 14) / 26)) * 0.5 * TALL * left;
    if (size <= 0) continue;
    const spot = clip(ring.map(([a, b]) => [x + a * size, y + b * size, 0]), plate.poly);
    if (spot.length > 2) out.shape(spot.map(([a, b]) => add(g.at(a, b), g.N, g.thick / 2 + 0.0014 + n * 0.0003)), g.N, v.water, spot.map(([a, b]) => [(a - x) / TALL, (b - y) / TALL]), 95 + n);
  }
}
