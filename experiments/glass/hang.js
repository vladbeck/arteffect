// Арт в мире, который держит ритм. Всё от Hang из игры, добавлены стеклянные пластины и металлические стержни за фигурами.
// Нота: пластина арта бьёт вглубь, следом качается её стекло, и комната под ним изгибается. Сама комната стоит на месте.
import { AWAY, Hang as Base, lookAt, mul, spin, turn } from '../../src/art/hang.js';
import { DEPTH, apart } from '../../src/art/space.js';

export { lookAt };
/** long, wide: во сколько раз стекло больше фигуры вдоль и поперёк; thick: толщина; tilt: наклон от удара, радианы; slide: сдвиг вдоль оси; rate, damp: пружина. */
const KINDS = {
  rect: { long: 1.7, wide: 1.7, thick: 0.075, tilt: 0.2, slide: 0.03, rate: 8, damp: 0.42 },
  circle: { long: 1.6, wide: 1.6, thick: 0.08, tilt: 0.22, slide: 0.02, rate: 7, damp: 0.4 },
  tri: { long: 1.9, wide: 1.9, thick: 0.06, tilt: 0.3, slide: 0.03, rate: 12, damp: 0.24 },
  strip: { long: 2.2, wide: 2.3, thick: 0.06, tilt: 0.42, slide: 0.06, rate: 20, damp: 0.34 },
  line: { long: 3.4, wide: 1, thick: 0, tilt: 0.16, slide: 0.13, rate: 28, damp: 0.4 },
};
KINDS.half = KINDS.circle;
const BEVEL = 0.02, ROD = 0.011, SIDES = 10;
/** Сначала бьёт пластина арта, стекло отвечает следом. */
const AFTER = 0.045;
/** Фигура молчит дольше: стекло растворяется. */
const REST = 3.2;
/** Насколько стёкла разнесены от середины и как глубоко лежат друг за другом. */
const OUT = 1.35, GAP = 0.17, LAYERS = 4;
/** Прозрачное стекло без цвета фигуры: ?clear, для сравнения. */
const TINT = new URLSearchParams(location.search).has('clear') ? 0 : 1;
const back = ([w, x, y, z]) => [w, -x, -y, -z];
const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((n) => n / l); };

/** Контур внутрь на d. */
function inset(poly, d) {
  const L = poly.length, edge = poly.map((a, i) => { const b = poly[(i + 1) % L], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; });
  return poly.map((v, i) => { const a = edge[(i + L - 1) % L], b = edge[i], k = d / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [v[0] - (a[0] + b[0]) * k, v[1] - (a[1] + b[1]) * k]; });
}
/** Толстая пластина вокруг начала: [место, нормаль, [толща, край, металл]]. Середина чуть выпуклая: мир под ней гнётся плавно. */
function slab(poly, thick, round) {
  const L = poly.length, around = poly.reduce((s, a, i) => s + Math.hypot(poly[(i + 1) % L][0] - a[0], poly[(i + 1) % L][1] - a[1]), 0);
  const slim = Math.abs(poly.reduce((s, a, i) => { const b = poly[(i + 1) % L]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / around, bevel = Math.min(BEVEL, slim * 0.35), band = Math.min(thick * 0.75, slim * 0.6);
  const far = Math.max(...poly.map((p) => Math.hypot(...p))), h = thick / 2, mesh = [], one = inset(poly, bevel), two = inset(poly, bevel + band);
  const dome = ([x, y], k) => norm([(x / far) * k, (y / far) * k, 1]), put = (v, z, n, m) => mesh.push([[v[0], v[1], z], n, m]);
  for (let i = 0; i < L; i++) {
    const j = (i + 1) % L, x = poly[j][0] - poly[i][0], y = poly[j][1] - poly[i][1], l = Math.hypot(x, y) || 1, flat = [y / l, -x / l, 0];
    // У круга бок гладкий, у остальных гранёный.
    const out = (k) => (round ? norm([poly[k][0], poly[k][1], 0]) : flat), cant = (k) => norm([out(k)[0], out(k)[1], 0.95]);
    const quad = (A, za, B, zb, na, nb, m, w = m) => { put(A[i], za, na(i), m); put(B[i], zb, nb(i), w); put(A[j], za, na(j), m); put(A[j], za, na(j), m); put(B[i], zb, nb(i), w); put(B[j], zb, nb(j), w); };
    quad(poly, h - bevel, poly, -h, out, out, [1.5, 0.25, 0]);
    quad(one, h, poly, h - bevel, cant, cant, [0.95, 1, 0]);
    quad(two, h, one, h, (k) => dome(two[k], 0.3), (k) => dome(one[k], 0.42), [0.8, 0, 0], [1, 0, 0]);
    put([0, 0], h, [0, 0, 1], [0.38, 0, 0]); put(two[i], h, dome(two[i], 0.3), [0.44, 0, 0]); put(two[j], h, dome(two[j], 0.3), [0.44, 0, 0]);
  }
  return mesh;
}
/** Стержень вдоль (ux, uy). */
function rod(half, r, [ux, uy]) {
  const mesh = [], at = (k) => { const a = (k / SIDES) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); return [-uy * c, ux * c, s]; };
  for (let k = 0; k < SIDES; k++) {
    const a = at(k), b = at(k + 1), p = (n, e) => [ux * e * half + n[0] * r, uy * e * half + n[1] * r, n[2] * r], put = (n, e) => mesh.push([p(n, e), n, [0, 0, 1]]);
    put(a, -1); put(b, -1); put(a, 1); put(a, 1); put(b, -1); put(b, 1);
    for (const e of [-1, 1]) for (const v of e > 0 ? [[0, 0, 0], a, b] : [[0, 0, 0], b, a]) mesh.push([[ux * e * half + v[0] * r, uy * e * half + v[1] * r, v[2] * r], [ux * e, uy * e, 0], [0, 0, 1]]);
  }
  // Обход граней проверяем по нормали: от него зависит, что видно.
  for (let i = 0; i < mesh.length; i += 3) {
    const [A, B, C] = [mesh[i], mesh[i + 1], mesh[i + 2]], u = B[0].map((v, k) => v - A[0][k]), w = C[0].map((v, k) => v - A[0][k]);
    const c = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = [0, 1, 2].reduce((s, k) => s + c[k] * (A[1][k] + B[1][k] + C[1][k]), 0);
    if (m < 0) [mesh[i + 1], mesh[i + 2]] = [C, B];
  }
  return mesh;
}

export class Hang extends Base {
  cuts = []; #queue = []; #landed = new Set(); #now = 0;

  constructor(...all) {
    super(...all);
    const { plates, big, far: eye } = this.body;
    // Ось арта: длинная сторона главной фигуры, иначе самой длинной полосы.
    const long = plates.filter((p) => p.long).sort((a, b) => b.long.reach - a.long.reach)[0];
    let axis = long ? [long.long.x, long.long.y] : [0.94, 0.34], far = 0;
    if (big.poly.length < 12) big.poly.forEach((a, i) => { const b = big.poly[(i + 1) % big.poly.length], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); if (l > far) { far = l; axis = [x / l, y / l]; } });
    this.axis = axis;
    const line = (p) => (p.form === 'line' ? 1 : 0);
    // Крупные стёкла дальше, мелкие ближе, стержни перед ними. Перекрылись: разные слои.
    const list = [...plates].sort((a, b) => line(a) - line(b) || b.size - a.size).map((p, i) => {
      const k = KINDS[p.form], [ux, uy] = p.long ? [p.long.x, p.long.y] : axis, [cx, cy] = p.c;
      const shape = p.poly.map(([x, y]) => { const a = ((x - cx) * ux + (y - cy) * uy) * k.long, b = (-(x - cx) * uy + (y - cy) * ux) * k.wide; return [a * ux - b * uy, a * uy + b * ux]; });
      return { id: p.id, p, k, shape, u: [ux, uy], at: [cx * OUT, cy * OUT], side: i % 2 ? 1 : -1, tilt: 0, vt: 0, slide: 0, vs: 0, open: 0, last: -9, goal: 0, blow: 0, layer: 0 };
    });
    const seen = (c) => c.shape.map(([x, y]) => [x + c.at[0], y + c.at[1]]);
    list.forEach((c, i) => { for (const o of list.slice(0, i)) if (!apart(seen(c), seen(o), 0.05)) c.layer = Math.max(c.layer, o.layer + 1); c.layer = Math.min(LAYERS - 1, c.layer); });
    for (const c of list) {
      // Всё лежит за задней стенкой арта. На экране ровно задуманный размер.
      c.z = -DEPTH / 2 - 0.14 - GAP * (LAYERS - 1 - c.layer);
      const deep = 1 - c.z / eye, big2 = c.shape.map(([x, y]) => [x * deep, y * deep]);
      c.mid = [c.at[0] * deep, c.at[1] * deep, c.z]; c.span = Math.max(...big2.map((v) => Math.hypot(...v)));
      c.mesh = c.p.form === 'line' ? rod(c.span, ROD * deep, c.u) : slab(big2, c.k.thick, c.p.form === 'circle');
    }
    this.cuts = list.sort((a, b) => a.layer - b.layer);
    const press = this.body.press.bind(this.body);
    this.body.press = (id, x, y) => { press(id, x, y); this.hit(id, 1); };
  }

  sing(id, vel) {
    super.sing(id, vel);
    if (this.stage !== 'hang' || this.fold > 0) return;
    const p = this.body.plates.find((q) => q.id === id);
    if (p) p.speed[0] += p.touch.push * p.touch.rate * 1.7 * vel;
    this.hit(id, vel);
  }
  hit(id, vel) { if (vel > 0.04) this.#queue.push({ id, vel: Math.min(1, vel), at: this.#now + AFTER }); }

  step(dt, breath, eye) {
    super.step(dt, breath, eye);
    this.#now += dt;
    if (this.stage === 'bloom' || this.stage === 'hang') for (const p of this.body.plates) if (p.fly >= 1 && !this.#landed.has(p)) { this.#landed.add(p); this.hit(p.id, 0.8); }
    for (const h of this.#queue) if (h.at <= this.#now) {
      const c = this.cuts.find((x) => x.id === h.id), k = c.k, force = (0.45 + 0.55 * h.vel) * k.rate * 1.5;
      c.side = -c.side;
      c.vt = c.vt * 0.3 + c.side * k.tilt * force; c.vs = c.vs * 0.3 + c.side * k.slide * force;
      c.last = this.#now; c.goal = Math.max(c.goal, 0.4 + 0.6 * h.vel);
    }
    this.#queue = this.#queue.filter((h) => h.at > this.#now);
    for (const c of this.cuts) {
      const on = this.#now - c.last < REST;
      c.open += ((on ? 1 : 0) - c.open) * (1 - Math.exp(-dt / (on ? 0.12 : 0.7)));
      // Вверх за полсотни миллисекунд, а не в один кадр: это удар, но не вспышка.
      c.goal *= Math.exp(-dt / 0.3); c.blow += (c.goal - c.blow) * (1 - Math.exp(-dt / 0.045));
      const { rate, damp } = c.k;
      for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 1 / 240) {
        const s = Math.min(left, 1 / 240);
        c.vt += (-rate * rate * c.tilt - 2 * damp * rate * c.vt) * s; c.tilt += c.vt * s;
        c.vs += (-rate * rate * c.slide - 2 * damp * rate * c.vs) * s; c.slide += c.vs * s;
      }
    }
  }

  pose(eye, lens) {
    super.pose(eye, lens);
    const bare = this.stage === 'hang' || this.stage === 'bloom' ? 1 - this.white : 0;
    this.view.glass = null;
    if (bare <= 0.01) return this;
    // Стёкла висят спокойнее арта: без его поворота и дыхания, только едва покачиваются.
    const q = mul(back(eye), lookAt(this.yaw, this.pitch)), at = turn(q, [0, 0, -AWAY]), R = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(q, v));
    const list = this.cuts.filter((c) => c.open > 0.01 && c.last > 0).map((c, i) => {
      const [ux, uy] = c.u, t = this.#now, lazy = 0.05 * Math.sin(t * 0.55 + i * 1.7), grow = 0.92 + 0.08 * c.open;
      // Полоса качается вокруг своей длинной оси, остальные ещё и поперёк. Стержень кивает концами.
      const roll = c.p.form === 'line' ? 0 : c.tilt + lazy, nod = c.p.form === 'line' ? c.tilt : c.p.form === 'strip' ? 0 : c.tilt * 0.45 + lazy * 0.6;
      const w = mul(spin(2, Math.atan2(uy, ux)), mul(spin(1, nod), mul(spin(0, roll), spin(2, -Math.atan2(uy, ux)))));
      const [a, b, d] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => turn(w, v)), go = (v) => [0, 1, 2].map((n) => a[n] * v[0] + b[n] * v[1] + d[n] * v[2]);
      const mid = [c.mid[0] + ux * c.slide, c.mid[1] + uy * c.slide, c.mid[2] - Math.abs(c.tilt) * 0.12];
      return { layer: c.layer, open: c.open * bare, blow: c.blow, age: Math.min(9, t - c.last), mid, span: c.span, rgb: c.p.color.map((v) => v / 255), mesh: c.mesh.map(([v, n, m]) => { const p = go(v); return [[p[0] * grow + mid[0], p[1] * grow + mid[1], p[2] + mid[2]], go(n), m]; }) };
    });
    this.view.glass = { list, tint: TINT, far: this.body.far, spin: R.flat(), body: [...R[0].map((n) => n * this.wide), 0, ...R[1].map((n) => n * this.wide), 0, ...R[2].map((n) => n * this.wide), 0, ...at, 1] };
    return this;
  }
}
