// Из поз в треугольники: человек, трава, белый квадрат и мягкая тень. Всё одним списком для View3d.spirits.
import { PAPER } from '../compose.js';
import { apart } from '../space.js';
import { SUN } from '../view3d.js';
import { TALL, inside } from './edges.js';

/** Чуть ближе к зрителю каждая следующая деталь: порядок как в списке. */
const LAYER = 0.0003, TOOTH = 22, SHADE = 0.34, FALL = TALL * 0.35;
/** Белое на белом листе: на тон темнее бумаги. */
const WHITE = [196, 191, 180];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (p, a, k, b = a, l = 0) => [p[0] + a[0] * k + b[0] * l, p[1] + a[1] * k + b[1] * l, p[2] + a[2] * k + b[2] * l];

/** Где пластина сейчас: плоские координаты -> середина её толщины в осях объекта. */
export function frameOf(p) {
  const Q = p.poly, mid = p.front.map((f, i) => f.map((v, k) => (v + p.back[i][k]) / 2)), [x0, y0] = Q[0];
  let best = 0, j = 1, k = 2;
  for (let a = 1; a < Q.length; a++) for (let b = a + 1; b < Q.length; b++) { const s = Math.abs((Q[a][0] - x0) * (Q[b][1] - y0) - (Q[b][0] - x0) * (Q[a][1] - y0)); if (s > best) { best = s; j = a; k = b; } if (Q.length > 8) b += 6; }
  const u = [Q[j][0] - x0, Q[j][1] - y0], v = [Q[k][0] - x0, Q[k][1] - y0], d = u[0] * v[1] - v[0] * u[1];
  const U = mid[j].map((m, i) => m - mid[0][i]), V = mid[k].map((m, i) => m - mid[0][i]);
  const X = U.map((m, i) => (m * v[1] - V[i] * u[1]) / d), Y = U.map((m, i) => (V[i] * u[0] - m * v[0]) / d);
  return { X, Y, N: p.normal, thick: Math.hypot(...p.front[0].map((m, i) => m - p.back[0][i])), at: (x, y) => add(mid[0], X, x - x0, Y, y - y0) };
}

/**
 * Стойка человека: ступни, вправо, вверх. down: насколько опустился, back: 1 за пластиной.
 * Назад от ребра не заваливается: там может быть нижняя пластина.
 */
export function stance(f, { x, y, up, down = 0, back = 0 }, size = 1) {
  const c = Math.cos(up) * TALL * size, s = Math.sin(up) * TALL * size, U = f.X.map((v, i) => v * c + f.Y[i] * s), T = f.X.map((v, i) => v * s - f.Y[i] * c);
  if (U[2] < 0) U[2] *= back;
  const foot = add(add(f.at(x, y), U, -down), f.N, -back * (f.thick / 2 + 0.004));
  return { foot, U, T, N: f.N };
}

export class Draw {
  list = [];
  /** 0 в мире, 1 на белом листе: своя бумага темнее, теней нет. */
  sheet = 0;
  /** Меньше 1: краска просвечивает, машина сходит. */
  sheer = 1;
  /** Пластина с бороздами: тень на ней лежит выше валиков. */
  field = null;
  clear() { this.list.length = 0; }
  #put(v, n, c, m) { if (c === PAPER && this.sheet) c = c.map((a, i) => a + (WHITE[i] - a) * this.sheet); this.list.push(v[0], v[1], v[2], n[0], n[1], n[2], c[0] / 255, c[1] / 255, c[2] / 255, m[0], m[1], m[2]); }
  /** Точка тени: сила a. */
  dim(v, n, a) { this.#put(v, n, [a * 255, 0, 0], [0, 0, -1]); }
  /** Точка прозрачной краски: сквозь неё видны и цвет пластины, и тени на ней. */
  wash(v, n, rgb, mark, a) { this.#put(v, n, rgb, [mark[0], mark[1], -2 - Math.min(1, a)]); }
  /** Выпуклый контур. marks: рисунок краски, id: своё место в нём. */
  shape(pts, n, rgb, marks, id) {
    for (let i = 1; i < pts.length - 1; i++) for (const k of [0, i, i + 1]) this.#put(pts[k], n, rgb, [marks[k][0] * TALL * TOOTH, marks[k][1] * TALL * TOOTH, this.sheer < 1 ? -2 - this.sheer : id]);
  }

  /** Полоса в осях стойки. place(x, y) -> точка. */
  bar(place, n, [x0, y0, x1, y1], wide, rgb, id) {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = ((y1 - y0) / l) * (wide / 2), ny = (-(x1 - x0) / l) * (wide / 2);
    const pts = [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]];
    this.shape(pts.map(([x, y]) => place(x, y)), n, rgb, [[0, 0], [l, 0], [l, wide], [0, wide]], id);
  }

  /** Человек. joints: детали позы, colors: цвет каждой, face: 1 смотрит вправо, lean: наклон. */
  person(stand, parts, joints, colors, face, lean) {
    parts.forEach((part, i) => {
      const lift = (i - parts.length / 2) * LAYER, j = joints[part.name];
      const place = (x, y) => add(add(stand.foot, stand.T, x * face + lean * Math.max(0, y), stand.U, y), stand.N, lift);
      if (part.tri) { const pts = [[j[0], j[1]], [j[2], j[3]], [j[4], j[5]]]; return this.shape(pts.map(([x, y]) => place(x, y)), stand.N, colors[i], pts, 40 + i); }
      if (!part.round) return this.bar(place, stand.N, j, part.wide, colors[i], 40 + i);
      const ring = Array.from({ length: 18 }, (_, k) => [part.round * Math.cos((k * Math.PI) / 9), part.round * Math.sin((k * Math.PI) / 9)]);
      this.shape(ring.map(([x, y]) => place(j[0] + x, j[1] + y)), stand.N, colors[i], ring, 40 + i);
    });
  }

  /** Человек боком: линия ростом с него. high: сколько её ещё над ребром, в ростах. */
  edgeOn(stand, rgb, high) { this.bar((x, y) => add(stand.foot, stand.T, x, stand.U, y), stand.N, [0, -0.03, 0, 1.05 * high], 0.06, rgb, 55); }

  /** Белый квадрат. mid: середина, U и T: половины сторон. */
  square(mid, U, T, n) {
    const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    this.shape(pts.map(([x, y]) => add(mid, T, x, U, y)), n, PAPER, pts, 60);
  }

  /** Одна мягкая тень на ближайшую пластину позади. plates: ниже этой, сверху вниз. */
  shadow(stand, plates, turn, force) {
    force *= 1 - this.sheet;
    if (force <= 0) return;
    const sun = [0, 3, 6].map((k) => dot(turn.slice(k, k + 3), SUN)), mid = add(stand.foot, stand.U, 0.5);
    for (const q of plates) {
      const f = frameOf(q), N = f.N, high = q === this.field ? 0.003 : 0.0015, top = add(q.front[0], N, high), down = dot(N, sun);
      if (down < 0.1) return;
      const gap = Math.max(0, dot(N, mid.map((m, i) => m - top[i])) / down);
      // Честная тень ушла бы вниз, за его же пластину. Сдвиг не больше трети роста: видно, что он стоит перед пластиной.
      const flat3 = sun.map((m, i) => m - N[i] * down), slide = Math.min(gap, FALL / (Math.hypot(...flat3) || 1));
      const drop = (v) => add(v, N, -dot(N, v.map((m, i) => m - top[i])), flat3, -slide);
      // В плоских координатах пластины: там её край это многоугольник.
      const d = f.X[0] * f.Y[1] - f.Y[0] * f.X[1], o = f.at(0, 0), flat = (v) => [((v[0] - o[0]) * f.Y[1] - (v[1] - o[1]) * f.Y[0]) / d, ((v[1] - o[1]) * f.X[0] - (v[0] - o[0]) * f.X[1]) / d];
      const soft = Math.min(0.04, 0.003 + gap * 0.16) / TALL, ring = (w, h) => Array.from({ length: 16 }, (_, k) => flat(drop(add(mid, stand.T, w * Math.cos((k * Math.PI) / 8), stand.U, h * Math.sin((k * Math.PI) / 8)))));
      const O = ring(0.16 + soft, 0.5 + soft), I = ring(Math.max(0.03, 0.16 - soft / 2), Math.max(0.2, 0.5 - soft / 2)), c = flat(drop(mid)), dark = force * SHADE * Math.min(1, 0.16 / soft + 0.3);
      if (apart(O, q.poly, 0)) continue;
      const lay = ([x, y, a]) => { const v = f.at(x, y); return this.#put(add(v, N, f.thick / 2 + high), N, [a * 255, 0, 0], [0, 0, -1]); };
      const tri = (...t) => { const cut = clip(t, q.poly); for (let i = 1; i < cut.length - 1; i++) { lay(cut[0]); lay(cut[i]); lay(cut[i + 1]); } };
      for (let i = 0; i < 16; i++) {
        const j = (i + 1) % 16;
        tri([...c, dark], [...I[i], dark], [...I[j], dark]);
        tri([...I[i], dark], [...O[i], 0], [...O[j], 0]); tri([...I[i], dark], [...O[j], 0], [...I[j], dark]);
      }
      return;
    }
  }
}

/** Отрезать всё за краем выпуклой пластины. Третье число точки меняется вдоль отрезка. */
export function clip(pts, P) {
  if (pts.every(([x, y]) => inside(P, x, y))) return pts;
  P.forEach(([ax, ay], i) => {
    const [bx, by] = P[(i + 1) % P.length], side = ([x, y]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax), next = [];
    pts.forEach((a, k) => {
      const b = pts[(k + 1) % pts.length], u = side(a), v = side(b);
      if (u >= 0) next.push(a);
      if (u >= 0 !== v >= 0) next.push(a.map((m, n) => m + ((b[n] - m) * u) / (u - v)));
    });
    pts = next;
  });
  return pts;
}
