// Картина как объект в пространстве: слои, пределы, движение, вершины. Без экрана и камеры, поэтому проверяется отдельно.
// Единица: ширина картины. x вправо, y вверх, z к зрителю.

export const DEPTH = 0.45;
const GAP = 0.006, PUFF = 0.06, SPIN = 0.015, DRIFT = 0.006, STEEP = (14 * Math.PI) / 180, SPEED = 1.6, STEP = 1 / 120, LEAN = 0.5, AIR = 0.004, TOOTH = 22, OVER = 1.25;
/** Чёрный квадрат: тот же чёрный, что на странице о супрематизме. */
export const INK = [11, 10, 10];
/** Нажатие, характеры из игры. push: как далеко уходит, turn: поворот, rate: быстрота, damp: вязкость (меньше 1 качается), shake: дрожь, dim: темнеет. */
const TOUCH = {
  tri: { push: 0.16, turn: 0.42, rate: 6, damp: 0.42, shake: 0, dim: 0 },
  rect: { push: 0.14, turn: 0.24, rate: 3.6, damp: 1.7, shake: 0, dim: 0 },
  strip: { push: 0.12, turn: 0.3, rate: 11, damp: 1.5, shake: 0.06, dim: 0 },
  circle: { push: 0.04, turn: 0.07, rate: 3, damp: 1.4, shake: 0, dim: 0.5 },
};
TOUCH.line = TOUCH.strip; TOUCH.half = TOUCH.circle;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
export const out = (t) => 1 - (1 - t) ** 3;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
/** Прилетает с лёгким перелётом. */
export const back = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;
/** Во сколько раз начальная скорость пружины больше её размаха. */
const kickOf = (rate, damp) => { const r = Math.sqrt(Math.abs(damp * damp - 1)); return rate * Math.exp((damp / r) * (damp < 1 ? Math.acos(damp) : Math.acosh(damp))); };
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

/** Насколько наклон на угол a в любую сторону выносит край за прежний контур: сжатие к оси сдвигает косые концы. */
function spill(poly, c, a) {
  let far = 0;
  for (let n = 0; n < 24; n++) {
    const nx = Math.cos((n * Math.PI) / 24), ny = Math.sin((n * Math.PI) / 24);
    for (const [x, y] of poly) {
      const d = ((x - c[0]) * nx + (y - c[1]) * ny) * (1 - Math.cos(a)), px = x - nx * d, py = y - ny * d;
      poly.forEach(([ax, ay], i) => { const [bx, by] = poly[(i + 1) % poly.length], l = Math.hypot(bx - ax, by - ay) || 1; far = Math.max(far, ((px - ax) * (by - ay) - (py - ay) * (bx - ax)) / l); });
    }
  }
  return far * 1.1;
}

export class Sculpture {
  time = 0;
  #waves = [];

  /**
   * plates: [{ id, form, poly, rgb, a }] снизу вверх, в единицах картины, y вниз.
   * reach(width, high): расстояние до зрителя в ширинах картины.
   */
  constructor(plates, reach) {
    const xs = plates.flatMap((p) => p.poly.map((q) => q[0])), ys = plates.flatMap((p) => p.poly.map((q) => q[1]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0;
    /** Ширина в единицах картины, её середина и высота в ширинах. */
    this.width = w; this.center = [(x0 + x1) / 2, (y0 + y1) / 2]; this.high = (y1 - y0) / w;
    this.far = reach(w, this.high);
    this.plates = plates.map((v) => ({ ...this.#cut(v), fly: 1, bend: [0, 0, 0], speed: [0, 0, 0], rest: [0, 0, 0], shake: 0, dark: 0, layer: 0, tx: 0, ty: 0, vtx: 0, vty: 0, z: 0, vz: 0, ox: 0, oy: 0, spin: 0, puff: 0, vpuff: 0, side: 1, front: [], back: [] }));
    this.big = this.plates.reduce((b, p) => (p.size > b.size ? p : b));
    this.#stack();
    /** Общий порядок по глубине: по слою, внутри слоя как на картине. */
    this.ranked = [...this.plates].sort((a, b) => a.layer - b.layer);
  }

  /** Контур картины в осях объекта. Ширина и середина те, что были при раскрытии: от правки остальное не сдвигается. */
  #cut({ id, form, poly, rgb, a: slope = 0 }) {
    let q = poly.map(([x, y]) => [(x - this.center[0]) / this.width, (this.center[1] - y) / this.width]);
    const [a, b] = [q[0], q.at(-1)];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) q.pop(); // круг замкнут повтором первой точки
    const area = q.reduce((s, p, i) => { const n = q[(i + 1) % q.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0) / 2;
    if (area < 0) q = q.reverse(); // против часовой стрелки, если смотреть спереди
    const c = [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];
    // Длинная ось тонких фигур, от центра картины наружу.
    let long = null;
    if (form === 'strip' || form === 'line') {
      const e = q.map((v, n) => [q[(n + 1) % q.length][0] - v[0], q[(n + 1) % q.length][1] - v[1]]).sort((u, v) => Math.hypot(...v) - Math.hypot(...u))[0], l = Math.hypot(...e), s = e[0] * c[0] + e[1] * c[1] < 0 ? -1 : 1;
      long = { x: (e[0] / l) * s, y: (e[1] / l) * s, reach: l / 2 };
    }
    // Рисунок краски лежит на пластине и движется вместе с ней. Ось y здесь вверх, поэтому угол обратный.
    const cs = Math.cos((slope * Math.PI) / 180), sn = -Math.sin((slope * Math.PI) / 180);
    const mark = q.map(([x, y]) => [((x - c[0]) * cs + (y - c[1]) * sn) * TOOTH, ((y - c[1]) * cs - (x - c[0]) * sn) * TOOTH, id + 1]);
    return { id, form, long, mark, touch: TOUCH[form], color: rgb, rgb, twirl: c[0] < 0 ? 1.2 : -1.2, poly: q, c, size: Math.abs(area) };
  }

  /** Правка: пластины по порядку картины, накрывшие друг друга и так стоят в нём. Дальше у каждой свой слой, и двигать можно любую. */
  loosen() { this.ranked = [...this.plates]; }
  /** Новый контур одной пластины, пока все разведены по слоям. */
  mould(v) {
    const p = this.plates.find((q) => q.id === v.id), k = 1 - (p.depth - this.thick / 2) / this.far;
    Object.assign(p, this.#cut(v), { front: [], back: [] });
    p.r = Math.max(...p.poly.map(([x, y]) => Math.hypot(x - p.c[0], y - p.c[1]))) * k + this.thick;
  }
  /** Правка закончена: общие слои заново. */
  restack() {
    for (const p of this.plates) p.layer = 0;
    this.#stack();
    this.big = this.plates.reduce((b, p) => (p.size > b.size ? p : b));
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
        const most = p.steep + p.touch.turn * OVER + p.touch.shake;
        p.margin = p.r * (PUFF + SPIN) + spill(p.final, p.c, most) + DRIFT + thick * Math.sin(most);
        p.weight = clamp((p.r - 0.06) / 0.34, 0, 1);
      }
      const next = P.map((p, i) => {
        let layer = p.layer;
        for (let j = 0; j < i; j++) if (P[j].layer >= layer && !apart(p.final, P[j].final, p.margin + P[j].margin + GAP)) layer = P[j].layer + 1;
        return layer;
      });
      if (next.every((v, i) => v === P[i].layer)) {
        // Кто под кем лежит. Остальные разделены в плоскости при любом нажатии.
        P.forEach((p, i) => { p.under = P.filter((q, j) => j < i && q.layer < p.layer && !apart(p.final, q.final, p.margin + q.margin + GAP)); });
        return;
      }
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

  /** Нажатие в точке объекта: пластина уходит от пальца. Волна идёт к соседям, но не к тем, кто под ней или над ней. */
  press(id, x, y) {
    const p = this.plates.find((q) => q.id === id);
    this.#kick(p, (x - p.c[0]) / p.r, (y - p.c[1]) / p.r, 1);
    for (const q of this.plates) {
      if (q === p || p.under.includes(q) || q.under.includes(p)) continue;
      const dx = q.c[0] - p.c[0], dy = q.c[1] - p.c[1], d = Math.hypot(dx, dy) || 1;
      // Волна приходит с края, обращённого к соседу.
      this.#waves.push({ wait: d / SPEED, p: q, x: -dx / d, y: -dy / d });
    }
  }
  /** Палец остаётся на пластине: она стоит отжатой. */
  hold(id, x, y) {
    const p = this.plates.find((q) => q.id === id), t = p.touch, k = LEAN, nx = clamp((x - p.c[0]) / p.r, -1, 1), ny = clamp((y - p.c[1]) / p.r, -1, 1);
    p.rest = [t.push * k, -ny * t.turn * k, nx * t.turn * k];
  }
  release(id) { const p = this.plates.find((q) => q.id === id); if (p) p.rest = [0, 0, 0]; }

  #kick(p, x, y, force) {
    const t = p.touch, v = kickOf(t.rate, t.damp) * force, reach = [t.push, t.turn, t.turn];
    x = clamp(x, -1, 1); y = clamp(y, -1, 1);
    [t.push * v, -y * t.turn * v, x * t.turn * v].forEach((to, k) => {
      // Чем дальше пластина уже отошла, тем слабее толчок. Слабая волна не гасит сильный.
      const room = clamp(1 - (Math.sign(to) * p.bend[k]) / (reach[k] * 1.2), 0.1, 1);
      p.speed[k] = force < 1 ? p.speed[k] + to * room : to * room;
    });
    p.shake = Math.max(p.shake, t.shake * force);
    p.dark = Math.max(p.dark, force);
  }

  step(dt, breath = 0) {
    for (let left = Math.min(dt, 0.1); left > 1e-6; left -= STEP) this.#tick(Math.min(left, STEP), breath);
  }

  #tick(dt, breath) {
    const t = (this.time += dt), way = 0.4 + 0.6 * Math.sin(t * 0.05), dx = Math.cos(way), dy = Math.sin(way), force = 0.65 + 0.35 * Math.sin(t * 0.21 + 1);
    for (const w of this.#waves) if ((w.wait -= dt) <= 0) this.#kick(w.p, w.x, w.y, 0.2);
    this.#waves = this.#waves.filter((w) => w.wait > 0);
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
      for (let k = 0; k < 3; k++) {
        const { rate, damp: thick } = p.touch;
        p.speed[k] += (rate * rate * (p.rest[k] - p.bend[k]) - 2 * thick * rate * p.speed[k]) * dt; p.bend[k] += p.speed[k] * dt;
      }
      p.shake *= Math.exp(-dt / 0.28);
      p.dark = Math.max(p.rest[0] > 0 ? LEAN : 0, p.dark * Math.exp(-dt / 0.9));
    }
  }

  /**
   * Положение вершин сейчас. live: сила ветра 0–1.
   * settle: 0 у каждой пластины свой отдельный слой (раскрытие), 1 общие слои.
   * p.fly: 0 внутри квадрата, 1 на месте.
   */
  place(live = 1, settle = 1) {
    const N = this.plates.length, own = DEPTH / N, half = mix(own, this.slot, settle) * 0.47, h = this.thick / 2, order = this.ranked;
    // Снизу вверх: нижняя уже на месте, и верхняя знает, докуда ей можно.
    order.forEach((p, i) => {
      const zc = mix(DEPTH / 2 - own * (N - 1 - i + 0.5), p.depth, settle), t = p.touch, room = half - h, top = zc + half;
      p.grow = 1 + soft(p.puff + (p.breath ?? 0), PUFF);
      const reach = (p.r * p.grow * (1 - zc / this.far)) / (1 - p.depth / this.far), limit = (v) => Math.asin(Math.min(1, v / reach));
      // Дно: верх пластины под ней. Пока не все сели, у каждой только свой слой.
      let floor = zc - half;
      if (settle > 0) floor = p.under.length ? Math.min(floor, Math.max(...p.under.map((q) => q.top)) + Math.min(AIR, this.slot * 0.06)) : -Infinity;
      // roof: по нижней едет машина, на неё пластину не опустить даже в своём слое.
      for (const q of p.under) if (q.roof) floor = Math.max(floor, q.top + q.roof);
      // Ветер и ноты остаются внутри слоя, нажатие берёт то, что осталось до дна.
      const wind = Math.hypot(p.tx, p.ty), steep = Math.min(p.steep, limit((room * 0.7 * p.grow) / (1 + PUFF))), a = wind > 1e-9 ? (soft(wind, steep) * live) / wind : 0;
      const px = p.bend[1], py = p.bend[2] + p.shake * Math.sin(this.time * 71), push = Math.hypot(px, py);
      // Под ней едет машина: наклон не больше, чем помещается над крышей.
      const tall = Math.min(Math.max(0.35 * (top - floor), room * 0.7 + h), p.under.some((q) => q.roof) ? Math.max(h, (top - floor) / 2) : Infinity);
      const most = Math.min(t.turn * OVER + t.shake, limit(tall - h) - wind * a), b = push > 1e-9 && most > 1e-6 ? soft(push, most) / push : 0;
      p.lean = [p.tx * a + px * b, p.ty * a + py * b];
      p.angle = Math.hypot(...p.lean);
      const edge = reach * Math.sin(p.angle) + h, rest = clamp(zc + soft(p.z, Math.min(p.lift, room * 0.3)) * live, floor + edge, top - edge);
      const way = p.bend[0] > 0 ? Math.min(t.push * 1.4, rest - edge - floor) : top - edge - rest;
      p.at = rest - (way > 1e-6 ? soft(p.bend[0], way) : 0);
      p.top = p.at + edge;
    });
    order.forEach((p, i) => {
      const zc = mix(DEPTH / 2 - own * (N - 1 - i + 0.5), p.depth, settle), kc = 1 - zc / this.far, cx = p.c[0] * kc, cy = p.c[1] * kc;
      const a = p.angle, ux = a > 1e-9 ? p.lean[0] / a : 1, uy = a > 1e-9 ? p.lean[1] / a : 0, c = Math.cos(a), s = Math.sin(a);
      // Полёт из квадрата. Длинные не летят, а прочерчиваются от ближнего к центру конца.
      const e = back(p.fly), size = p.long ? 1 : 0.2 + 0.8 * e, len = p.long ? out(p.fly) : 1, turn = p.spin * live + (p.long ? 0 : (1 - e) * p.twirl);
      const cs = Math.cos(turn), sn = Math.sin(turn), slide = p.long ? -(1 - len) * p.long.reach * kc : 0, k0 = p.long ? 1 : e;
      const X = cx * k0 + p.ox * live + (p.long ? p.long.x * slide : 0), Y = cy * k0 + p.oy * live + (p.long ? p.long.y * slide : 0), Z = p.at;
      // Поворот вокруг оси (ux, uy, 0), лежащей в пластине.
      const rot = (x, y, z) => { const d = (ux * x + uy * y) * (1 - c); return [x * c + uy * z * s + ux * d + X, y * c - ux * z * s + uy * d + Y, z * c + (ux * y - uy * x) * s + Z]; };
      p.normal = [uy * s, -ux * s, c];
      for (const [list, z] of [[p.front, h], [p.back, -h]]) {
        // Каждая грань увеличена по своей глубине: спереди боков не видно, контур точно на месте.
        const k = 1 - (zc + z) / this.far;
        p.poly.forEach(([x, y], n) => {
          let lx = (x * k - cx) * p.grow * size, ly = (y * k - cy) * p.grow * size;
          if (len < 1) { const along = (lx * p.long.x + ly * p.long.y) * (len - 1); lx += p.long.x * along; ly += p.long.y * along; }
          list[n] = rot(lx * cs - ly * sn, lx * sn + ly * cs, z);
        });
      }
      const ink = smooth(p.fly * 1.4), dim = 1 - p.touch.dim * p.dark;
      p.rgb = p.color.map((v, n) => mix(INK[n], v, ink) * dim);
    });
    return this.plates.filter((p) => p.fly > 0);
  }
}
