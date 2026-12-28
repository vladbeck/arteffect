// Картина как объект в пространстве: слои, пределы, движение, вершины. Без экрана и камеры, поэтому проверяется отдельно.
// Единица: ширина картины. x вправо, y вверх, z к зрителю.

export const DEPTH = 0.45;
const GAP = 0.006, PUFF = 0.06, SPIN = 0.015, DRIFT = 0.006, STEEP = (14 * Math.PI) / 180, SPEED = 1.6, STEP = 1 / 120;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
/** Плавный предел: какой бы ни была сумма толчков, за L значение не выйдет. */
const soft = (v, L) => L * Math.tanh(v / L);

/** Разделены ли выпуклые контуры с запасом. */
export function apart(A, B, margin) {
  for (const P of [A, B]) for (let i = 0; i < P.length; i++) {
    const [ax, ay] = P[i], [bx, by] = P[(i + 1) % P.length], l = Math.hypot(bx - ax, by - ay);
    if (l < 1e-9) continue;
    const nx = (by - ay) / l, ny = (ax - bx) / l;
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
    for (const [x, y] of A) { const v = x * nx + y * ny; a0 = Math.min(a0, v); a1 = Math.max(a1, v); }
    for (const [x, y] of B) { const v = x * nx + y * ny; b0 = Math.min(b0, v); b1 = Math.max(b1, v); }
    if (b0 - a1 > margin || a0 - b1 > margin) return true;
  }
  return false;
}

export class Sculpture {
  time = 0;
  #gusts = [];

  /**
   * plates: [{ id, poly, rgb }] снизу вверх, в единицах картины, y вниз.
   * reach(width, high): расстояние до зрителя в ширинах картины.
   */
  constructor(plates, reach) {
    const xs = plates.flatMap((p) => p.poly.map((q) => q[0])), ys = plates.flatMap((p) => p.poly.map((q) => q[1]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0;
    /** Ширина в единицах картины, её середина и высота в ширинах. */
    this.width = w; this.center = [(x0 + x1) / 2, (y0 + y1) / 2]; this.high = (y1 - y0) / w;
    this.far = reach(w, this.high);
    this.plates = plates.map(({ id, poly, rgb }) => {
      let q = poly.map(([x, y]) => [(x - this.center[0]) / w, (this.center[1] - y) / w]);
      const [a, b] = [q[0], q.at(-1)];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) q.pop(); // круг замкнут повтором первой точки
      const area = q.reduce((s, p, i) => { const n = q[(i + 1) % q.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) / 2;
      if (area < 0) q = q.reverse(); // против часовой стрелки, если смотреть спереди
      const c = [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];
      return { id, rgb, poly: q, c, size: Math.abs(area), layer: 0, tx: 0, ty: 0, vtx: 0, vty: 0, z: 0, vz: 0, ox: 0, oy: 0, spin: 0, puff: 0, vpuff: 0, side: 1, front: [], back: [] };
    });
    this.big = this.plates.reduce((b, p) => (p.size > b.size ? p : b));
    this.#stack();
  }

  /** Раскладка по слоям. Номер слоя только растёт, поэтому подбор всегда заканчивается. */
  #stack() {
    const P = this.plates;
    for (let n = 1; ; ) {
      const slot = DEPTH / n, thick = Math.min(0.012, slot * 0.25);
      this.count = n; this.slot = slot; this.thick = thick;
      for (const p of P) {
        p.depth = DEPTH / 2 - slot * (n - 1 - p.layer + 0.5); // 0 внизу, у стены; последний слой ближе к зрителю
        // Итоговый размер: задняя грань, она чуть больше передней.
        const k = 1 - (p.depth - thick / 2) / this.far;
        p.final = p.poly.map(([x, y]) => [x * k, y * k]);
        p.r = Math.max(...p.poly.map(([x, y]) => Math.hypot(x - p.c[0], y - p.c[1]))) * k + thick;
        // По толщине: сдвиг и наклон вместе помещаются в 94% слоя.
        const room = slot * 0.47 - thick / 2;
        p.lift = room * 0.3;
        p.steep = Math.min(STEEP, Math.asin(Math.min(1, (room * 0.7) / (p.r * (1 + PUFF)))));
        // По плоскости: насколько край уходит от своего места при самом сильном движении.
        p.margin = p.r * (PUFF + SPIN + 1 - Math.cos(p.steep)) + DRIFT + (thick / 2) * Math.sin(p.steep);
        p.weight = clamp((p.r - 0.06) / 0.34, 0, 1);
      }
      const next = P.map((p, i) => {
        let layer = p.layer;
        for (let j = 0; j < i; j++) if (P[j].layer >= layer && !apart(p.final, P[j].final, p.margin + P[j].margin + GAP)) layer = P[j].layer + 1;
        return layer;
      });
      if (next.every((v, i) => v === P[i].layer)) return;
      next.forEach((v, i) => { P[i].layer = v; });
      n = Math.max(...next) + 1;
    }
  }

  /** Звучит нота: тот же вздох, что на картине, и лёгкое вздрагивание. */
  sing(id, vel) {
    const p = this.plates.find((q) => q.id === id);
    if (!p) return;
    p.vpuff += 0.9 * vel;
    p.side = -p.side;
    p.vtx += p.steep * 1.6 * vel * p.side; p.vty += p.steep * 1.1 * vel; p.vz += p.lift * 5 * vel;
  }

  /** Порыв от пальца в точке картины. Расходится волной, соседям достаётся меньше. */
  gust(x, y, id = -1) { this.#gusts.push({ x, y, id, at: this.time, met: new Set() }); }

  step(dt, breath = 0) {
    for (let left = Math.min(dt, 0.1); left > 1e-6; left -= STEP) this.#tick(Math.min(left, STEP), breath);
  }

  #tick(dt, breath) {
    const t = (this.time += dt), way = 0.4 + 0.6 * Math.sin(t * 0.05), dx = Math.cos(way), dy = Math.sin(way), force = 0.65 + 0.35 * Math.sin(t * 0.21 + 1);
    this.#gusts = this.#gusts.filter((g) => t - g.at < 1.5);
    for (const p of this.plates) {
      const [x, y] = p.c, w = p.weight;
      const phase = (x * dx + y * dy) * 2.6 - t * 1.1, main = force * Math.sin(phase), fine = force * Math.sin(phase * 1.7 - t * 0.5 + x * 3);
      const ease = mix(1, 0.6, w), om = mix(6, 1.5, w), damp = 2 * mix(0.35, 0.9, w) * om;
      const goal = p.steep * 0.85 * ease;
      p.vtx += (om * om * (-dy * main * goal + 0.35 * dx * fine * goal - p.tx) - damp * p.vtx) * dt; p.tx += p.vtx * dt;
      p.vty += (om * om * (dx * main * goal + 0.35 * dy * fine * goal - p.ty) - damp * p.vty) * dt; p.ty += p.vty * dt;
      p.vz += (om * om * (fine * 0.7 * p.lift * ease - p.z) - damp * p.vz) * dt; p.z += p.vz * dt;
      // Скольжение и поворот в плоскости: чуть-чуть, вслед за волной.
      p.ox = DRIFT * 0.7 * ease * main * dx; p.oy = DRIFT * 0.7 * ease * main * dy; p.spin = SPIN * 0.8 * ease * fine;
      // Та же пружина, что у фигуры на картине.
      p.vpuff += (-520 * p.puff - 20 * p.vpuff) * dt; p.puff += p.vpuff * dt;
      p.breath = p === this.big ? 0.022 * breath : 0;
      for (const g of this.#gusts) {
        if (g.met.has(p)) continue;
        const own = p.id === g.id, away = own ? 0 : Math.hypot(x - g.x, y - g.y);
        if (t - g.at < away / SPEED) continue;
        g.met.add(p);
        // Край, на который дунули, уходит вглубь. Соседей волна толкает с ближней стороны.
        let px = own ? g.x - x : g.x - x, py = own ? g.y - y : g.y - y;
        const l = Math.hypot(px, py), power = (own ? 1 : 0.7 * Math.exp(-((away / 0.4) ** 2))) * mix(1, 0.7, w), hit = p.steep * om * 2.4 * power * (own ? clamp(l / (p.r * 0.5), 0.25, 1) : 1);
        px /= l || 1; py /= l || 1;
        p.vtx += -py * hit; p.vty += px * hit; p.vz -= p.lift * om * 2 * power;
      }
    }
  }

  /** Положение вершин сейчас. far: расстояние до зрителя, spread: насколько разошлись слои, 0–1. */
  place(far = this.far, spread = 1, live = 1) {
    const h = (this.thick / 2) * spread;
    for (const p of this.plates) {
      const zc = p.depth * spread, kc = 1 - zc / far, cx = p.c[0] * kc, cy = p.c[1] * kc, m = spread * live;
      const tilt = Math.hypot(p.tx, p.ty), a = soft(tilt, p.steep) * m, ux = tilt > 1e-9 ? p.tx / tilt : 1, uy = tilt > 1e-9 ? p.ty / tilt : 0;
      const c = Math.cos(a), s = Math.sin(a), grow = 1 + soft(p.puff + (p.breath ?? 0), PUFF) * live, cs = Math.cos(p.spin * live), sn = Math.sin(p.spin * live);
      const X = cx + p.ox * live, Y = cy + p.oy * live, Z = zc + soft(p.z, p.lift) * m;
      // Поворот вокруг оси (ux, uy, 0), лежащей в пластине.
      const rot = (x, y, z) => { const d = (ux * x + uy * y) * (1 - c); return [x * c + uy * z * s + ux * d + X, y * c - ux * z * s + uy * d + Y, z * c + (ux * y - uy * x) * s + Z]; };
      p.normal = [uy * s, -ux * s, c];
      for (const [list, z] of [[p.front, h], [p.back, -h]]) {
        // Каждая грань увеличена по своей глубине: спереди боков не видно, контур точно на месте.
        const k = 1 - (zc + z) / far;
        p.poly.forEach(([x, y], i) => { const lx = (x * k - cx) * grow, ly = (y * k - cy) * grow; list[i] = rot(lx * cs - ly * sn, lx * sn + ly * cs, z); });
      }
    }
    return this.plates;
  }
}
