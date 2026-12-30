// Плотники и мост. Рост = 1. q: вдоль ребра к пропасти, 0 на углу пластины, дальше неё больше нуля.
import { PAPER, PIGMENTS } from '../compose.js';
import { SIX } from '../score.js';
import { apart } from '../space.js';
import { stance } from './draw.js';
import { TALL, inside, nearest } from './edges.js';
import { smooth } from './flight.js';
import { FALL, ROOM } from './squad.js';

const { red, ochre, black, blue, lemon, green } = PIGMENTS;
const mix = (a, b, t) => a + (b - a) * t;
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);

const RAD = Math.PI / 180, LEVEL = 35 * RAD, STEEP = 45 * RAD, REST = 50 * RAD, LAP = 0.35;
/** Где они стоят: с молотком, двое с полосой. REAR: задний конец полосы, пока её несут. Она длиннее моста на MORE. */
const SPOT = [-0.45, -1, -1.6], REAR = -1.9, MORE = 0.3, PACE = 0.3;

/** Насколько мост гнётся: короткий меньше. */
const flex = (size) => Math.min(1, size / 3.5);

/** Места для моста от пластины edge: { edge, s: угол, dir: 1 мост вправо, other: вторая пластина, a, b: опоры в плоских координатах, size: длина, back: на сколько шагов отойдут }. */
export function bridges(edge) {
  const { plate, body } = edge, out = [];
  for (const c of edge.corners) for (const dir of [1, -1]) {
    // Вправо от человека это против хода края.
    const at = (q) => edge.at(c.s - dir * q * TALL), from = at(-0.3), t = [Math.sin(from.up) * dir, -Math.cos(from.up) * dir], n = [Math.cos(from.up), Math.sin(from.up)];
    if (Math.abs(nearest(from.up - Math.PI / 2)) > LEVEL) continue;
    let ok = true;
    for (let q = SPOT[2]; ok && q <= -0.3; q += 0.2) { const p = at(q); ok = Math.abs(nearest(p.up - from.up)) < 0.02 && edge.free(p, ROOM); }
    if (!ok) continue;
    const o = edge.at(c.s), put = (q, y) => [o.x + (t[0] * q + n[0] * y) * TALL, o.y + (t[1] * q + n[1] * y) * TALL], inner = put(-LAP, 0), tip = put(-0.04, 0);
    let best = null;
    for (const other of body.plates) {
      if (other === plate || Math.abs(other.layer - plate.layer) > 2) continue;
      const P = other.poly;
      P.forEach(([x0, y0], i) => {
        const [x1, y1] = P[(i + 1) % P.length], long = Math.hypot(x1 - x0, y1 - y0), up = Math.atan2(x0 - x1, y1 - y0);
        if (long < 1e-6 || Math.abs(nearest(up - Math.PI / 2)) > REST) return;
        for (let d = Math.min(long / 2, TALL * 0.1); d < long; d += TALL * 0.15) {
          const b = [x0 + ((x1 - x0) * d) / long, y0 + ((y1 - y0) * d) / long];
          // Идёт ниже своего ребра: опирается на самый угол, иначе прошёл бы сквозь пластину.
          const a = (b[0] - o.x) * n[0] + (b[1] - o.y) * n[1] < 0 ? tip : inner, v = [b[0] - a[0], b[1] - a[1]], size = Math.hypot(...v) / TALL;
          if (size < 1.6 || size > 4.6 || v[0] * dir <= 0 || Math.abs(Math.atan2(v[1], Math.abs(v[0]))) > STEEP || (best && size >= best.size)) continue;
          const e = [v[0] / size, v[1] / size], m = [-e[1] * dir, e[0] * dir], on = (q, y) => [a[0] + e[0] * q + m[0] * y, a[1] + e[1] * q + m[1] * y];
          // Конец лежит на пластине, а не проходит сквозь неё, и под серединой пусто, даже когда мост прогнулся, а пластину прижали.
          if (inside(P, ...on(size - 0.4, 0.06)) || inside(P, ...on(size + 0.25, 0.09)) || !inside(P, ...on(size, -0.15))) continue;
          let clear = true;
          for (let q = 0.5; clear && q < size - 0.3; q += 0.2) { const dip = q < 0.8 ? 0 : (1 - (2 * q / size - 1) ** 2) * (0.05 + 0.21 * flex(size)); clear = !inside(P, ...on(q, -dip), q > 0.6 && q < size - 0.6 ? -0.004 : 0) && !inside(edge.poly, ...on(q, 0.03 - dip)); }
          const band = [on(0, -0.25), on(size + 0.35, -0.25), on(size + 0.35, 1.75), on(0, 1.75)];
          const turn = (p) => (dir > 0 ? p : [...p].reverse()), near = (q) => q.layer >= Math.min(plate.layer, other.layer);
          if (!clear || !body.plates.every((q) => q === plate || q === other || !near(q) || apart(turn(band), q.poly, 0.012))) continue;
          // Полоса над головой: у ребра, на полпути к мосту и пока отходят.
          const lift = (from, low) => turn([put(from, low), put(from + size + MORE, low), put(from + size + MORE, 1.3), put(from, 1.3)]), open = (p) => body.plates.every((q) => q === plate || !(near(q) || q.layer >= plate.layer) || apart(p, q.poly, 0.012));
          if (!open(lift(REAR, 0.35)) || !open(lift((REAR - LAP) / 2, 0.55))) continue;
          let back = 0;
          const stand = (k) => SPOT.every((q) => { const p = at(q - k * PACE); return Math.abs(nearest(p.up - from.up)) < 0.02 && edge.free(p, edge.walk); }) && open(lift(REAR - k * PACE, 0.95));
          for (let k = 1; k <= 5 && stand(k); k++) back = k;
          best = { edge, s: c.s, dir, other, a, b, size, back, first: at(-1), rooms: [turn(band), lift(REAR, 0.35), lift(REAR - back * PACE, 0.95), turn([put(SPOT[2] - 0.52, 0.04), put(0, 0.04), put(0, 2.1), put(SPOT[2] - 0.52, 2.1)])] };
        }
      });
    }
    if (best) out.push(best);
  }
  return out;
}

// ---------- Кто они ----------

const TORSO = { left: [-0.08, 0.34, -0.08, 0.8], right: [0.08, 0.34, 0.08, 0.8], head: [0, 0.9], roll: [0, 0.42, 0, 0.72] };
const FEET = { back: [-0.05, 0.36, -0.1, -0.03], front: [0.05, 0.36, 0.1, -0.03] };
const arms = (x0, y0, x1, y1) => ({ arml: [-0.12, 0.72, x0, y0], armr: [0.12, 0.72, x1, y1] });
const gait = (name, body) => ({ [`${name}pass`]: { ...body, back: [-0.05, 0.36, -0.03, -0.03], front: [0.05, 0.36, 0.04, -0.03] }, [`${name}stride`]: { ...body, back: [-0.04, 0.36, -0.18, -0.01], front: [0.04, 0.36, 0.18, -0.01] } });
const LOW = { back: [-0.05, 0.2, -0.13, -0.03], front: [0.05, 0.2, 0.13, -0.03], left: [-0.08, 0.18, -0.08, 0.64], right: [0.08, 0.18, 0.08, 0.64], head: [0, 0.74], roll: [0, 0.26, 0, 0.56], arml: [-0.12, 0.56, -0.24, 0.3], armr: [0.12, 0.56, 0.28, 0.36] };
const crew = (a, b, legs, head, hammer) => {
  const calm = { ...TORSO, ...(hammer ? { ...arms(-0.24, 0.45, 0.3, 0.6), handle: [0.3, 0.52, 0.3, 0.92], iron: [0.2, 0.94, 0.42, 0.94] } : arms(-0.26, 0.46, 0.26, 0.46)) }, over = { ...TORSO, ...arms(-0.12, 1.06, 0.12, 1.06) };
  const held = hammer ? { handle: [0.28, 0.32, 0.28, 0.7], iron: [0.18, 0.72, 0.4, 0.72] } : {};
  return {
    title: 'плотник', walk: [0.36, 1.05], colors: [red, ochre, green, PAPER, lemon, black, blue],
    parts: [{ name: 'roll', wide: 0.08, color: a, like: 'left' }, { name: 'back', wide: 0.1, color: legs, at: 0.2 }, { name: 'front', wide: 0.1, color: legs, like: 'back' }, { name: 'left', wide: 0.16, color: a, at: 0.57 }, { name: 'right', wide: 0.16, color: b, at: 0.57, unlike: 'left' }, { name: 'arml', wide: 0.07, color: a, like: 'left' }, ...(hammer ? [{ name: 'handle', wide: 0.04, color: black, at: 0.6, ahead: 0.3 }, { name: 'iron', wide: 0.12, color: black, like: 'handle' }] : []), { name: 'armr', wide: 0.07, color: hammer ? a : b, like: hammer ? 'left' : 'right' }, { name: 'head', round: 0.1, color: head, at: 0.9 }],
    poses: {
      stand: { ...FEET, ...calm }, hang: { ...FEET, ...calm }, fold: { ...FEET, ...calm, roll: [-0.45, 1.06, 0.45, 1.06] }, low: { ...LOW, ...held }, leap: { ...FEET, ...TORSO, ...arms(-0.34, 0.95, 0.34, 0.95), ...(hammer ? { handle: [0.34, 0.86, 0.34, 1.24], iron: [0.24, 1.26, 0.46, 1.26] } : {}) }, ...gait('', calm),
      over: { ...FEET, ...over }, push: { ...FEET, ...TORSO, ...arms(0.1, 0.85, 0.36, 0.8) }, ...gait('over ', over),
      raise: { ...FEET, ...calm, arml: [-0.12, 0.72, -0.24, 0.45], armr: [0.12, 0.72, 0.12, 0.98], handle: [0.1, 0.92, -0.14, 1.22], iron: [-0.24, 1.15, -0.06, 1.3] },
      hit: { ...FEET, ...TORSO, right: [0.12, 0.34, 0.16, 0.79], left: [-0.04, 0.35, 0, 0.8], head: [0.1, 0.89], arml: [-0.06, 0.7, -0.2, 0.46], armr: [0.16, 0.7, 0.3, 0.46], handle: [0.26, 0.46, 0.42, 0.18], iron: [0.32, 0.12, 0.54, 0.2] },
    },
  };
};
/** С молотком, передний и задний с полосой. */
export const CREW = [crew(ochre, red, blue, PAPER, true), crew(green, PAPER, blue, ochre), crew(lemon, black, blue, PAPER)];

/** Шаги. men: { drop, land, keys: { at, q, u: доля моста, pose, down } }, beam: { at, long: за сколько, to: air, over, bridge, from, y, size }, jumps. */
export function labour({ dir, size, back }) {
  const lead = dir > 0 ? 16 : 12, pair = dir > 0 ? 12 : 16, land = pair + FALL, full = size + MORE;
  const n = Math.max(2, Math.ceil(size / 2 / PACE)), on = 86, jump = Math.ceil((on + 2 * n + 4) / 8) * 8, away = jump + 12, home = away + 2 * n, end = Math.ceil((home + 2) / 4) * 4, leave = end + 6;
  const first = lead + FALL, hammer = [{ at: first, pose: 'fold' }, { at: first + 2, pose: 'stand' }, { at: 52, pose: 'low' }, { at: 57, pose: 'stand' }];
  for (const at of [64, 72, 80]) hammer.push({ at: at - 4, pose: 'raise' }, { at, pose: 'hit' });
  hammer.push({ at: 84, pose: 'stand' });
  const half = (i) => (0.5 * i) / n, foot = (i) => (i === n ? 'stand' : i % 2 ? 'stride' : 'pass');
  for (let i = 1; i <= n; i++) hammer.push({ at: on + 2 * i, u: half(i), pose: foot(i) });
  for (const at of [jump, jump + 8]) hammer.push({ at: at - 4, u: 0.5, pose: 'low' }, { at: at - 2, u: 0.5, pose: 'leap', down: -0.35 }, { at, u: 0.5, pose: 'low' }, { at: at + 1, u: 0.5, pose: 'stand' });
  for (let i = 1; i <= n; i++) hammer.push({ at: away + 2 * i, ...(i < n ? { u: half(n - i) } : {}), pose: foot(i) });
  const pairs = () => [{ at: land, pose: 'fold' }, { at: land + 2, pose: 'stand' }, { at: 40, pose: 'over' }, { at: 52, pose: 'push' }, { at: 57, pose: 'stand' }, { at: end, pose: 'push' }, { at: end + 4, pose: 'over' }];
  const men = [[lead, hammer, ''], [pair, pairs(), 'over '], [pair, pairs(), 'over ']].map(([drop, keys, name], i) => {
    for (const k of keys) k.q = SPOT[i];
    for (let k = 1; k <= back; k++) keys.push({ at: leave + 2 * k, q: SPOT[i] - k * PACE, pose: `${name}${k % 2 ? 'stride' : 'pass'}` });
    const last = SPOT[i] - back * PACE, at = leave + 2 * back + 2;
    keys.push({ at, q: last, pose: `${name}pass`, hide: 1 }, { at: at + 2, q: last, pose: `${name}pass`, hide: 2 });
    return { drop, land: drop + FALL, keys, end: at + 3 };
  });
  const sunk = leave + 2 * back + 2, rear = REAR - back * PACE, beam = [{ at: -99, to: 'air', y: 0.45, from: REAR, size: full }, { at: land, to: 'over', y: 0.45, from: REAR, size: full }, { at: 40, to: 'over', y: 1.1, from: REAR, size: full }, { at: 52, long: 4, to: 'bridge', size: full }, { at: end, long: 4, to: 'over', y: 1.1, from: REAR, size: full }];
  for (let k = 1; k <= back; k++) beam.push({ at: leave + 2 * k, to: 'over', y: 1.1, from: REAR - k * PACE, size: full });
  // Прячут: полоса убирается к рукам и уходит вместе с ними.
  beam.push({ at: sunk, to: 'over', y: 0.6, from: rear + 0.15, size: 0.9, back: 1 }, { at: sunk + 2, to: 'over', y: -0.2, from: rear + 0.55, size: 0, back: 1 });
  const sounds = [{ at: 0, kind: 'hum', raw: true, steps: 32 }, { at: 56, kind: 'wood', shake: 0.3, other: true }, ...[64, 72, 80].map((at) => ({ at, kind: 'wood', shake: 0.3 })), ...[jump, jump + 8].flatMap((at) => [{ at, kind: 'string', shake: 0.5 }, { at, shake: 0.4, other: true, kind: 'none', sent: true }])];
  return { men, beam, jumps: [jump, jump + 8], sounds };
}
/** Где на ребре стоит человек: путь вдоль края. */
export const along = ({ s, dir }, q) => s - dir * q * TALL;

// ---------- Мост ----------

/**
 * Полоса сейчас: { a, b концы, U вверх, N, sag прогиб, back }, в осях объекта. f и g: рамки двух пластин, air: стойка заднего в воздухе,
 * load: стоит ли на ней человек. Ближний конец закреплён, дальний скользит: пластины движутся, а длина нет.
 */
export function span({ place, beam, jumps, hold }, pos, f, g, air, load) {
  const { edge, dir, a, b, size } = place, i = Math.max(0, beam.findLastIndex((k) => k.at <= pos)), to = beam[i], from = beam[i - 1] ?? to;
  const base = edge.at(along(place, -1)), ends = (k) => {
    if (k.to === 'bridge') {
      const st = stance(f, base), A = f.at(...a).map((v, n) => v + st.U[n] * 0.05), B = g.at(...b).map((v, n) => v + st.U[n] * 0.05), v = B.map((m, n) => m - A[n]), l = Math.hypot(...v);
      hold.long ??= l;
      const e = v.map((m) => m / l), one = hold.long / size;
      return [A.map((m, n) => m - e[n] * 0.1 * one), A.map((m, n) => m + e[n] * (size + MORE - 0.1) * one)];
    }
    // Пластину продавили: длинный конец не уходит назад, там может быть нижняя.
    const st = k.to === 'air' && air ? air : stance(f, { ...base, back: k.back ?? 0 }), zero = k.to === 'air' && air ? SPOT[2] : -1, tip = (q, n) => { const v = st.T[n] * dir * (q - zero); return n === 2 ? Math.max(0, v) : v; }, put = (q) => st.foot.map((m, n) => m + tip(q, n) + st.U[n] * k.y + st.N[n] * (k.back ? 0 : 0.008));
    return [put(k.from), put(k.from + k.size)];
  };
  const t = smooth((pos - to.at) / (to.long ?? 0.08 / SIX)), [p0, p1] = ends(from), [q0, q1] = ends(to), A = p0.map((m, n) => mix(m, q0[n], t)), B = p1.map((m, n) => mix(m, q1[n], t));
  const v = B.map((m, n) => m - A[n]), l = Math.hypot(...v) || 1, e = v.map((m) => m / l), rest = to.to === 'air' && air ? air : stance(f, base), long = Math.hypot(...rest.U), k = dot(rest.U, e), U0 = rest.U.map((m, n) => m - e[n] * k), h = Math.hypot(...U0) || 1;
  const kick = jumps.reduce((s, at) => s + (pos >= at ? 0.16 * Math.exp((at - pos) * 0.45) * Math.cos((pos - at) * 1.5) : 0), 0);
  return { a: A, b: B, U: U0.map((m) => (m / h) * long), T: e.map((m) => m * dir * long), N: f.N, sag: to.to === 'bridge' ? (0.05 * load + kick) * flex(size) : 0, long: l / long, back: Math.max(from.back ?? 0, to.back ?? 0), over: to.to === 'over' && to.y > 1 };
}
/** Стойка на мосту. u: доля его длины между опорами. */
export function onto(s, u, down) {
  const w = (0.1 + u * (s.long - MORE)) / s.long, bend = 4 * w * (1 - w) * s.sag;
  return { foot: s.a.map((m, n) => mix(m, s.b[n], w) + s.U[n] * (0.05 - bend - down)), T: s.T, U: s.U, N: s.N };
}
/** left: 1 вся, 0 втянулась в свой закреплённый конец. */
export function drawBeam(out, s, left) {
  if (left <= 0.01 || s.long < 0.02) return;
  const at = (w) => s.a.map((m, n) => mix(m, s.b[n], w * left) - s.U[n] * 4 * w * (1 - w) * s.sag), n = s.sag ? 8 : 1;
  for (let i = 0; i < n; i++) {
    const p = at(i / n), q = at((i + 1) / n), x0 = (i / n) * s.long, x1 = ((i + 1) / n) * s.long, put = (v, y) => v.map((m, k) => m + s.U[k] * y);
    out.shape([put(p, -0.05), put(q, -0.05), put(q, 0.05), put(p, 0.05)], s.N, red, [[x0, 0], [x1, 0], [x1, 0.1], [x0, 0.1]], 110);
  }
}
