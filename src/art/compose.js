// Фото -> супрематическая картина. Перенос reference.py по смыслу, без библиотек.
// Случайности нет: один и тот же кадр всегда даёт одну и ту же картину.
//
// compose({ width, height, data }) -> { aspect, shapes }
// shapes: до 15 фигур в постоянном порядке, N элементов это первые N.
// Координаты от центра поля. Единица S: корень из площади поля. Угол в градусах, ось y вниз.

export const PIGMENTS = {
  black: [18, 17, 16], navy: [22, 32, 72], blue: [38, 86, 190], red: [178, 30, 28],
  maroon: [112, 34, 32], ochre: [222, 160, 20], lemon: [246, 206, 72], pink: [236, 190, 204],
  green: [28, 104, 62], sage: [112, 146, 118], grey: [168, 174, 176], brown: [134, 84, 34],
};
/** Тёплый белый, общий со страницей о супрематизме. */
export const PAPER = [239, 236, 228];

const NAMES = Object.keys(PIGMENTS);
const MAX = 15;
const SIDE = 260; // рабочий размер: корень из площади кадра в точках
const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod = (a, n) => ((a % n) + n) % n;
const half = (a) => mod(a + 90, 180) - 90;

// ---------- Цвет ----------

const LINEAR = Float32Array.from({ length: 256 }, (_, i) => {
  const v = i / 255;
  return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92;
});
const labF = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);

function toLab(r, g, b) {
  const R = LINEAR[r], G = LINEAR[g], B = LINEAR[b];
  const x = labF((0.412453 * R + 0.35758 * G + 0.180423 * B) / 0.95047);
  const y = labF(0.212671 * R + 0.71516 * G + 0.072169 * B);
  const z = labF((0.019334 * R + 0.119193 * G + 0.950227 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const PIG_LAB = NAMES.map((n) => toLab(...PIGMENTS[n]));

/** Цвет камеры усиливается и притягивается к ближайшему пигменту, повторы дороже. */
function pigment([L, a, b], used) {
  const gain = Math.hypot(a, b) > 9 ? 1.55 : 1;
  let best = 0, min = Infinity;
  PIG_LAB.forEach((p, i) => {
    let d = Math.hypot((p[0] - L) * 0.5, (p[1] - a * gain) * 1.25, (p[2] - b * gain) * 1.25);
    if (NAMES[i] === 'brown') d += 10;
    if (NAMES[i] === 'grey') d += 4;
    d += (i === 0 ? 5 : 11) * (used[i] ?? 0);
    if (d < min) { min = d; best = i; }
  });
  used[best] = (used[best] ?? 0) + 1;
  return NAMES[best];
}

/** Главный цвет окна, 0–255: самое большое пятно близких оттенков, как есть, без палитры.
 * data: RGBA квадрата, прозрачное не считается. Центр весит больше краёв. Пусто: null. */
export function mainColor(data, side) {
  const px = [], bins = new Map();
  for (let i = 0; i < side * side; i++) {
    const alpha = data[i * 4 + 3];
    if (alpha < 128) continue;
    const rgb = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]], [L, a, b] = toLab(...rgb);
    const r2 = (((i % side) + 0.5) / side - 0.5) ** 2 + ((Math.floor(i / side) + 0.5) / side - 0.5) ** 2;
    // Тень на том же предмете меняет светлоту, поэтому она весит вдвое меньше оттенка.
    const p = { rgb, at: [L * 0.5, a, b], w: Math.exp(-r2 * 5) };
    px.push(p);
    const key = p.at.map((v) => Math.round(v / 8)).join();
    const bin = bins.get(key) ?? { w: 0, at: [0, 0, 0] };
    bin.w += p.w; p.at.forEach((v, k) => { bin.at[k] += v * p.w; });
    bins.set(key, bin);
  }
  if (!px.length) return null;
  /** Вес и середина точек не дальше reach от at. */
  const around = (at, reach) => {
    let w = 0; const mid = [0, 0, 0], rgb = [0, 0, 0];
    for (const p of px) {
      if (Math.hypot(p.at[0] - at[0], p.at[1] - at[1], p.at[2] - at[2]) > reach) continue;
      w += p.w;
      for (let k = 0; k < 3; k++) { mid[k] += p.at[k] * p.w; rgb[k] += p.rgb[k] * p.w; }
    }
    return { w, at: w ? mid.map((v) => v / w) : at, rgb: rgb.map((v) => Math.round(v / w)) };
  };
  // Начинаем с самых полных клеток и сползаем к середине пятна.
  const tops = [...bins.values()].sort((p, q) => q.w - p.w).slice(0, 6).map((b) => {
    let spot = around(b.at.map((v) => v / b.w), 14);
    for (let k = 0; k < 4; k++) spot = around(spot.at, 14);
    return spot;
  });
  const top = tops.reduce((p, q) => (q.w > p.w ? q : p));
  return around(top.at, 9).w ? around(top.at, 9).rgb : top.rgb;
}

/** Обратно в цвет экрана: таким фигура вырастает из предмета. */
function toRgb([L, a, b]) {
  const y = (L + 16) / 116, inv = (t) => (t > 0.206893 ? t ** 3 : (t - 16 / 116) / 7.787);
  const X = inv(y + a / 500) * 0.95047, Y = inv(y), Z = inv(y - b / 200) * 1.08883;
  return [3.240479 * X - 1.53715 * Y - 0.498535 * Z, -0.969256 * X + 1.875992 * Y + 0.041556 * Z, 0.055648 * X - 0.204043 * Y + 1.057311 * Z]
    .map((v) => Math.round(255 * clamp(v > 0.0031308 ? 1.055 * v ** (1 / 2.4) - 0.055 : 12.92 * v, 0, 1)));
}

// ---------- Подготовка кадра ----------

/** Уменьшение усреднением по площади. */
function shrink({ width, height, data }) {
  const k = SIDE / Math.sqrt(width * height);
  const W = Math.round(width * k), H = Math.round(height * k);
  const tmp = new Float32Array(W * height * 3), out = new Uint8ClampedArray(W * H * 3);
  const pass = (n, m, put) => {
    for (let i = 0; i < m; i++) {
      const a = (i * n) / m, b = Math.max(((i + 1) * n) / m, a + 1e-6);
      for (let j = Math.floor(a); j < Math.min(n, Math.ceil(b)); j++) put(i, j, (Math.min(b, j + 1) - Math.max(a, j)) / (b - a));
    }
  };
  pass(width, W, (i, j, w) => {
    for (let y = 0; y < height; y++) for (let c = 0; c < 3; c++) tmp[(y * W + i) * 3 + c] += data[(y * width + j) * 4 + c] * w;
  });
  const acc = new Float32Array(W * H * 3);
  pass(height, H, (i, j, w) => {
    for (let x = 0; x < W * 3; x++) acc[i * W * 3 + x] += tmp[j * W * 3 + x] * w;
  });
  out.set(acc);
  return { W, H, rgb: out };
}

/** Сглаживание, которое не размывает края. */
function bilateral(src, W, H) {
  const R = 4, col = Float32Array.from({ length: 766 }, (_, i) => Math.exp(-(i * i) / (2 * 28 * 28)));
  const off = [];
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + y * y <= R * R) off.push([x, y, Math.exp(-(x * x + y * y) / (2 * 81))]);
  const n = off.length, P = W + 2 * R, pad = new Uint8Array(P * (H + 2 * R) * 3);
  const mirror = (i, m) => (i < 0 ? -i : i >= m ? 2 * m - 2 - i : i);
  for (let y = 0; y < H + 2 * R; y++) for (let x = 0; x < P; x++) {
    const s = (mirror(y - R, H) * W + mirror(x - R, W)) * 3, d = (y * P + x) * 3;
    pad[d] = src[s]; pad[d + 1] = src[s + 1]; pad[d + 2] = src[s + 2];
  }
  const step = Int32Array.from(off, ([x, y]) => (y * P + x) * 3), sw = Float32Array.from(off, (o) => o[2]);
  const out = new Uint8ClampedArray(src.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = ((y + R) * P + x + R) * 3, r = pad[p], g = pad[p + 1], b = pad[p + 2];
    let sr = 0, sg = 0, sb = 0, s = 0;
    for (let i = 0; i < n; i++) {
      const q = p + step[i], qr = pad[q], qg = pad[q + 1], qb = pad[q + 2];
      const w = sw[i] * col[Math.abs(qr - r) + Math.abs(qg - g) + Math.abs(qb - b)];
      sr += qr * w; sg += qg * w; sb += qb * w; s += w;
    }
    const d = (y * W + x) * 3;
    out[d] = sr / s; out[d + 1] = sg / s; out[d + 2] = sb / s;
  }
  return out;
}

// ---------- Области ----------

/** Разметка связных кусков. same(p, q): можно ли пройти из p в q. */
function label(W, H, inside, same, eight) {
  const lab = new Int32Array(W * H).fill(-1), sizes = [], stack = new Int32Array(W * H);
  for (let s = 0; s < W * H; s++) {
    if (lab[s] >= 0 || !inside(s)) continue;
    let top = 0, n = 0;
    stack[top++] = s; lab[s] = sizes.length;
    while (top) {
      const p = stack[--top], x = p % W, y = (p / W) | 0;
      n++;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dy) || (!eight && dx && dy)) continue;
        const X = x + dx, Y = y + dy, q = Y * W + X;
        if (X < 0 || Y < 0 || X >= W || Y >= H || lab[q] >= 0 || !inside(q) || !same(p, q)) continue;
        lab[q] = sizes.length; stack[top++] = q;
      }
    }
    sizes.push(n);
  }
  return { lab, sizes };
}

/** Мелкие ровные клетки, которые держатся краёв (SLIC). */
function superpixels(lab, W, H) {
  const count = 320, tight = 7, step = Math.sqrt((W * H) / count);
  const nx = Math.round(W / step), ny = Math.round(H / step), cs = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = Math.floor(((i + 0.5) * W) / nx), y = Math.floor(((j + 0.5) * H) / ny), p = (y * W + x) * 3;
    cs.push([lab[p], lab[p + 1], lab[p + 2], x, y]);
  }
  const own = new Int32Array(W * H), dist = new Float32Array(W * H), sp = (tight / step) ** 2, R = Math.ceil(step * 1.5);
  for (let it = 0; it < 8; it++) {
    dist.fill(Infinity);
    cs.forEach(([l, a, b, cx, cy], k) => {
      const x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(W - 1, Math.ceil(cx + R));
      for (let y = Math.max(0, Math.floor(cy - R)); y <= Math.min(H - 1, Math.ceil(cy + R)); y++) for (let x = x0; x <= x1; x++) {
        const i = y * W + x, p = i * 3;
        const d = (lab[p] - l) ** 2 + (lab[p + 1] - a) ** 2 + (lab[p + 2] - b) ** 2 + ((x - cx) ** 2 + (y - cy) ** 2) * sp;
        if (d < dist[i]) { dist[i] = d; own[i] = k; }
      }
    });
    const sum = cs.map(() => [0, 0, 0, 0, 0, 0]);
    for (let i = 0; i < W * H; i++) {
      const s = sum[own[i]];
      s[0] += lab[i * 3]; s[1] += lab[i * 3 + 1]; s[2] += lab[i * 3 + 2]; s[3] += i % W; s[4] += (i / W) | 0; s[5]++;
    }
    sum.forEach((s, k) => { if (s[5]) cs[k] = s.slice(0, 5).map((v) => v / s[5]); });
  }
  // Обрывки клеток отдать соседу.
  const { lab: part, sizes } = label(W, H, () => true, (p, q) => own[p] === own[q], false);
  const to = sizes.map((_, i) => i), min = (step * step) / 2;
  for (let i = 0; i < W * H; i++) {
    const c = part[i];
    if (sizes[c] >= min || to[c] !== c) continue;
    const near = i % W ? part[i - 1] : i >= W ? part[i - W] : -1;
    if (near >= 0 && near !== c) to[c] = near;
  }
  const root = (c) => { for (let n = 0; to[c] !== c && n < sizes.length; n++) c = to[c]; return c; };
  const ids = new Map(), out = new Int32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const r = root(part[i]);
    if (!ids.has(r)) ids.set(r, ids.size);
    out[i] = ids.get(r);
  }
  return { cell: out, n: ids.size };
}

/** Соседние клетки сливаются, начиная с самых похожих. Снимки дерева на уровнях levels. */
function mergeTree(lab, W, H, levels) {
  const { cell, n } = superpixels(lab, W, H);
  const A = new Float64Array(n), C = Array.from({ length: n }, () => [0, 0, 0]), nb = Array.from({ length: n }, () => new Set());
  for (let i = 0; i < W * H; i++) {
    const c = cell[i];
    A[c]++;
    for (let k = 0; k < 3; k++) C[c][k] += lab[i * 3 + k];
    if (i % W && cell[i - 1] !== c) { nb[c].add(cell[i - 1]); nb[cell[i - 1]].add(c); }
    if (i >= W && cell[i - W] !== c) { nb[c].add(cell[i - W]); nb[cell[i - W]].add(c); }
  }
  C.forEach((c, i) => { for (let k = 0; k < 3; k++) c[k] /= A[i]; });
  const cost = (i, j) => ((A[i] * A[j]) / (A[i] + A[j])) ** 0.62
    * (((C[i][0] - C[j][0]) * 0.6) ** 2 + ((C[i][1] - C[j][1]) * 1.35) ** 2 + ((C[i][2] - C[j][2]) * 1.35) ** 2);
  const edges = new Map(), key = (i, j) => (i < j ? i * n + j : j * n + i);
  nb.forEach((s, i) => s.forEach((j) => { if (j > i) edges.set(key(i, j), cost(i, j)); }));
  const of = Int32Array.from({ length: n }, (_, i) => i), cuts = {};
  let alive = n;
  const low = Math.min(...levels);
  while (alive > low && edges.size) {
    let min = Infinity, at = -1;
    edges.forEach((d, k) => { if (d < min) { min = d; at = k; } });
    const i = Math.floor(at / n), j = at % n;
    for (let k = 0; k < 3; k++) C[i][k] = (C[i][k] * A[i] + C[j][k] * A[j]) / (A[i] + A[j]);
    A[i] += A[j];
    nb[j].forEach((k) => { edges.delete(key(j, k)); nb[k].delete(j); if (k !== i) { nb[k].add(i); nb[i].add(k); } });
    nb[i].forEach((k) => edges.set(key(i, k), cost(i, k)));
    for (let k = 0; k < n; k++) if (of[k] === j) of[k] = i;
    alive--;
    if (levels.includes(alive)) {
      const map = new Int32Array(W * H);
      for (let p = 0; p < W * H; p++) map[p] = of[cell[p]];
      cuts[alive] = { map, colors: new Map([...new Set(of)].map((k) => [k, C[k].slice()])) };
    }
  }
  return cuts;
}

// ---------- Геометрия ----------

function hull(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const chain = (list) => {
    const h = [];
    for (const p of list) { while (h.length > 1 && cross(h.at(-2), h.at(-1), p) <= 0) h.pop(); h.push(p); }
    h.pop();
    return h;
  };
  return pts.length < 3 ? pts : [...chain(pts), ...chain([...pts].reverse())];
}
const polyArea = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;

function minRect(h) {
  let best = { area: Infinity };
  h.forEach((p, i) => {
    const q = h[(i + 1) % h.length], t = Math.atan2(q[1] - p[1], q[0] - p[0]), c = Math.cos(t), s = Math.sin(t);
    let a = Infinity, b = -Infinity, d = Infinity, e = -Infinity;
    for (const [x, y] of h) { const u = x * c + y * s, v = y * c - x * s; a = Math.min(a, u); b = Math.max(b, u); d = Math.min(d, v); e = Math.max(e, v); }
    const area = (b - a) * (e - d);
    if (area < best.area - 1e-9) { const u = (a + b) / 2, v = (d + e) / 2; best = { area, w: b - a, h: e - d, a: t / RAD, x: u * c - v * s, y: u * s + v * c }; }
  });
  if (best.w < best.h) best = { ...best, w: best.h, h: best.w, a: best.a + 90 };
  return best;
}

/** Радиус наименьшей окружности вокруг точек. */
function minCircle(h) {
  const inC = (c, p) => c && Math.hypot(p[0] - c[0], p[1] - c[1]) <= c[2] + 1e-7;
  const two = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2];
  const three = (a, b, c) => {
    const bx = b[0] - a[0], by = b[1] - a[1], cx = c[0] - a[0], cy = c[1] - a[1], d = 2 * (bx * cy - by * cx);
    if (Math.abs(d) < 1e-9) return two(a, b);
    const B = bx * bx + by * by, C = cx * cx + cy * cy, x = (cy * B - by * C) / d, y = (bx * C - cx * B) / d;
    return [a[0] + x, a[1] + y, Math.hypot(x, y)];
  };
  let c = null;
  h.forEach((p, i) => {
    if (inC(c, p)) return;
    c = [p[0], p[1], 0];
    for (let j = 0; j < i; j++) if (!inC(c, h[j])) { c = two(p, h[j]); for (let k = 0; k < j; k++) if (!inC(c, h[k])) c = three(p, h[j], h[k]); }
  });
  return c[2];
}

/** Площадь наименьшего треугольника вокруг фигуры: стороны идут вдоль сторон оболочки. */
function minTriangle(h) {
  const L = h.map((p, i) => { const q = h[(i + 1) % h.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { l, n: [(q[1] - p[1]) / l, (p[0] - q[0]) / l], p }; })
    .sort((a, b) => b.l - a.l).slice(0, 26).map(({ n, p }) => [...n, n[0] * p[0] + n[1] * p[1]]);
  const meet = (a, b) => { const d = a[0] * b[1] - a[1] * b[0]; return [(a[2] * b[1] - b[2] * a[1]) / d, (a[0] * b[2] - b[0] * a[2]) / d]; };
  let min = Infinity;
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
    const s = [L[i][0] * L[j][1] - L[i][1] * L[j][0], L[j][0] * L[k][1] - L[j][1] * L[k][0], L[k][0] * L[i][1] - L[k][1] * L[i][0]];
    if (!(s.every((v) => v > 0.03) || s.every((v) => v < -0.03))) continue; // стороны должны замыкаться вокруг фигуры
    min = Math.min(min, polyArea([meet(L[i], L[j]), meet(L[j], L[k]), meet(L[k], L[i])]));
  }
  return min;
}

/** Самый большой кусок маски -> простая фигура. */
function geometry(mask, W, H) {
  const { lab, sizes } = label(W, H, (p) => mask[p], () => true, true);
  const big = sizes.indexOf(Math.max(...sizes)), rows = new Map();
  // Дырки входят в фигуру: ободок чашки это круг, а не кольцо.
  const holes = label(W, H, (p) => lab[p] !== big, () => true, false), open = new Set();
  for (let x = 0; x < W; x++) open.add(holes.lab[x]).add(holes.lab[(H - 1) * W + x]);
  for (let y = 0; y < H; y++) open.add(holes.lab[y * W]).add(holes.lab[y * W + W - 1]);
  open.delete(-1);
  const solid = (p) => lab[p] === big || !open.has(holes.lab[p]);
  let area = 0, rim = 0, mx = 0, my = 0;
  for (let p = 0; p < W * H; p++) if (solid(p)) {
    const x = p % W, y = (p / W) | 0, r = rows.get(y);
    area++; mx += x; my += y;
    if (!x || !y || x === W - 1 || y === H - 1 || !solid(p - 1) || !solid(p + 1) || !solid(p - W) || !solid(p + W)) rim++;
    if (r) r[1] = x; else rows.set(y, [x, x]);
  }
  const h = hull([...rows].flatMap(([y, [a, b]]) => (a === b ? [[a, y]] : [[a, y], [b, y]])));
  if (h.length < 3) return { k: 'rect', x: mx / area, y: my / area, w: 4, h: 3, a: 0 };
  const full = polyArea(h), inner = area - rim / 2 - 1, a = Math.max(inner > 0.72 * full ? full : inner, 16), r = minRect(h);
  const w = Math.max(r.w, 4), t = Math.max(r.h, 3), R = minCircle(h), fill = Math.min(1, a / (w * t)), ratio = w / t;
  // Куда смещена масса поперёк длинной стороны: туда смотрит плоская сторона полукруга или треугольника.
  const down = -(mx / area - r.x) * Math.sin(r.a * RAD) + (my / area - r.y) * Math.cos(r.a * RAD) >= 0;
  let k = 'rect';
  if (a / (Math.PI * R * R) > 0.7 && ratio < 1.3 && fill < 0.87) k = 'circle';
  else if (fill > 0.74 && fill < 0.84 && ratio > 1.6 && ratio < 2.4 && Math.abs(-(mx / area - r.x) * Math.sin(r.a * RAD) + (my / area - r.y) * Math.cos(r.a * RAD)) > t * 0.05) k = 'half';
  else if (fill < 0.68 && a / minTriangle(h) > 0.72) k = 'tri';
  const s = Math.sqrt(Math.min(1, fill / 0.95));
  return { k, x: r.x, y: r.y, w: w * s, h: t * s, a: half(r.a), flip: !down };
}

// ---------- Что в кадре главное ----------

/** Четыре обычных цвета края кадра: это фон. */
function borderColors(lab, W, H) {
  const px = [];
  const add = (x, y) => { const p = (y * W + x) * 3; px.push([lab[p], lab[p + 1], lab[p + 2]]); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (y < 7) add(x, y); if (x < 7) add(x, y); if (x >= W - 7) add(x, y); }
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  // Начало: самый средний цвет, потом каждый раз самый далёкий от выбранных.
  const mean = [0, 1, 2].map((k) => px.reduce((s, p) => s + p[k], 0) / px.length);
  let cs = [mean];
  while (cs.length < 4) cs.push(px.reduce((b, p) => { const d = Math.min(...cs.map((c) => d2(c, p))); return d > b.d ? { d, p } : b; }, { d: -1 }).p);
  let n = [];
  for (let it = 0; it < 25; it++) {
    const s = cs.map(() => [0, 0, 0, 0]);
    for (const p of px) { let b = 0, m = Infinity; for (let i = 0; i < 4; i++) { const d = d2(cs[i], p); if (d < m) { m = d; b = i; } } s[b][0] += p[0]; s[b][1] += p[1]; s[b][2] += p[2]; s[b][3]++; }
    cs = s.map((v, i) => (v[3] ? [v[0] / v[3], v[1] / v[3], v[2] / v[3]] : cs[i]));
    n = s.map((v) => v[3] / px.length);
  }
  return cs.map((c, i) => ({ c, extra: n[i] > 0.12 ? 0 : 25 }));
}

function blur(src, W, H, sigma) {
  const R = Math.ceil(sigma * 4), g = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * sigma * sigma)));
  const sum = g.reduce((a, b) => a + b), mir = (i, m) => (i < 0 ? -i : i >= m ? 2 * m - 2 - i : i);
  const pass = (s, along) => {
    const o = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let v = 0;
      for (let i = -R; i <= R; i++) v += g[i + R] * (along ? s[y * W + mir(x + i, W)] : s[mir(y + i, H) * W + x]);
      o[y * W + x] = v / sum;
    }
    return o;
  };
  return pass(pass(src, true), false);
}

/** Насколько точка отличается от фона и близка к центру. Около 1: главное. */
function saliency(lab, W, H) {
  const bg = borderColors(lab, W, H), s = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const x = (i % W) / W - 0.5, y = ((i / W) | 0) / H - 0.5, p = i * 3;
    const d = Math.min(...bg.map(({ c, extra }) => Math.hypot((lab[p] - c[0]) * 0.8, (lab[p + 1] - c[1]) * 1.2, (lab[p + 2] - c[2]) * 1.2) + extra));
    s[i] = d * Math.exp(-(x * x + (y * 0.85) ** 2) * 4.2);
  }
  const out = blur(s, W, H, 3), top = Float32Array.from(out).sort()[Math.floor((out.length - 1) * 0.99)] || 1;
  return out.map((v) => v / top);
}

function otsu(v) {
  const h = new Float64Array(256);
  for (const x of v) h[Math.floor(clamp(x, 0, 1) * 255)]++;
  const total = h.reduce((s, c, i) => s + c * i, 0);
  let n = 0, sum = 0, best = -1, t = 0;
  for (let i = 0; i < 256; i++) {
    n += h[i]; sum += h[i] * i;
    const m = v.length - n;
    if (!n || !m) continue;
    const d = n * m * (sum / n - (total - sum) / m) ** 2;
    if (d > best) { best = d; t = i; }
  }
  return t / 255;
}

/** Закрыть щели: расширить на r и сжать обратно. */
function close(mask, W, H, r) {
  const run = (src, grow) => {
    const pass = (s, along) => {
      const o = new Uint8Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let v = grow ? 0 : 1;
        for (let i = -r; i <= r; i++) {
          const X = along ? x + i : x, Y = along ? y : y + i;
          if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
          if (s[Y * W + X] === (grow ? 1 : 0)) { v = grow ? 1 : 0; break; }
        }
        o[y * W + x] = v;
      }
      return o;
    };
    return pass(pass(src, true), false);
  };
  return run(run(mask, true), false);
}

// ---------- Тонкие линии ----------

/** Сильные прямые края: контуры по Кэнни, потом голосование за прямые. */
function edgeLines(rgb, W, H, minLen, gap) {
  const g = new Float32Array(W * H), gx = new Float32Array(W * H), gy = new Float32Array(W * H), mag = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = Math.round(0.299 * rgb[i * 3] + 0.587 * rgb[i * 3 + 1] + 0.114 * rgb[i * 3 + 2]);
  const at = (x, y) => g[clamp(y, 0, H - 1) * W + clamp(x, 0, W - 1)];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    gx[i] = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1);
    gy[i] = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1);
    mag[i] = Math.abs(gx[i]) + Math.abs(gy[i]);
  }
  const edge = new Uint8Array(W * H), stack = [];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    if (mag[i] <= 40) continue;
    const t = Math.abs(gy[i]) / (Math.abs(gx[i]) + 1e-6);
    const s = t < 0.4142 ? 1 : t > 2.4142 ? W : gx[i] * gy[i] > 0 ? W + 1 : W - 1;
    if (mag[i] > mag[i - s] && mag[i] >= mag[i + s]) { edge[i] = 1; if (mag[i] > 110) { edge[i] = 2; stack.push(i); } }
  }
  while (stack.length) { const i = stack.pop(); for (const d of [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1]) if (edge[i + d] === 1) { edge[i + d] = 2; stack.push(i + d); } }

  const T = 180, cos = [], sin = [], D = Math.ceil(Math.hypot(W, H)), acc = new Int32Array(T * (2 * D + 1)), row = 2 * D + 1;
  for (let t = 0; t < T; t++) { cos.push(Math.cos(t * RAD)); sin.push(Math.sin(t * RAD)); }
  const vote = (i, v) => { const x = i % W, y = (i / W) | 0; for (let t = 0; t < T; t++) acc[t * row + Math.round(x * cos[t] + y * sin[t]) + D] += v; };
  for (let i = 0; i < W * H; i++) if (edge[i] === 2) vote(i, 1);
  const found = [];
  for (let n = 0; n < 60; n++) {
    let max = 0, best = 0;
    for (let i = 0; i < acc.length; i++) if (acc[i] > max) { max = acc[i]; best = i; }
    if (max < 26) break;
    const t = (best / row) | 0, rho = (best % row) - D;
    // Пройти вдоль прямой и взять самый длинный отрезок без больших разрывов.
    let run = null, top = null;
    for (let s = -D; s <= D; s++) {
      const x = rho * cos[t] - s * sin[t], y = rho * sin[t] + s * cos[t];
      let hit = -1;
      for (const o of [0, -1, 1]) { const X = Math.round(x + o * cos[t]), Y = Math.round(y + o * sin[t]), i = Y * W + X; if (X >= 0 && Y >= 0 && X < W && Y < H && edge[i] === 2) { hit = i; break; } }
      if (hit < 0) continue;
      if (!run || s - run.b > gap) run = { a: s, b: s, px: [] };
      run.b = s; run.px.push(hit);
      if (!top || run.b - run.a > top.b - top.a) top = run;
    }
    if (!top) { acc[best] = 0; continue; }
    for (const i of new Set(top.px)) { edge[i] = 0; vote(i, -1); }
    acc[best] = 0;
    if (top.b - top.a < minLen) continue;
    const m = (top.a + top.b) / 2;
    found.push({ x: rho * cos[t] - m * sin[t], y: rho * sin[t] + m * cos[t], len: top.b - top.a, a: half(t + 90) });
  }
  return found;
}

// ---------- Картина ----------

/** Углы фигуры в координатах поля. Нужны и рисованию, и расчёту полей. */
export function outline(o) {
  const { w, h } = o, r = Math.sqrt((w * h) / Math.PI), arc = (n, end, f) => Array.from({ length: n }, (_, i) => f((i / (n - 1)) * end));
  let p;
  if (o.k === 'circle') p = arc(90, 2 * Math.PI, (t) => [r * Math.cos(t), r * Math.sin(t)]);
  else if (o.k === 'half') p = arc(60, Math.PI, (t) => [r * 1.41 * Math.cos(t), -r * 1.41 * Math.sin(t) + r * 0.55]);
  else if (o.k === 'tri') p = [[-w * 0.6, h * 0.5], [w * 0.6, h * 0.42], [w * 0.08, -h * 0.8]];
  else if (o.k === 'right') p = [[-w / 3, h / 3], [(w * 2) / 3, h / 3], [-w / 3, (-h * 2) / 3]]; // прямой угол, середина в центре тяжести
  else p = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const a = (o.a + (o.flip && (o.k === 'half' || o.k === 'tri') ? 180 : 0)) * RAD, c = Math.cos(a), s = Math.sin(a);
  return p.map(([x, y]) => [x * c - y * s + o.x, x * s + y * c + o.y]);
}

function pick(rgb, W, H) {
  let f = rgb;
  for (let i = 0; i < 4; i++) f = bilateral(f, W, H);
  const N = W * H, S = Math.sqrt(N), lab = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) lab.set(toLab(f[i * 3], f[i * 3 + 1], f[i * 3 + 2]), i * 3);
  const sal = saliency(lab, W, H), out = [];

  // Главный предмет целиком.
  const level = Math.max(0.3, otsu(sal)), { lab: part, sizes } = label(W, H, (p) => sal[p] > level, () => true, true);
  sizes.map((n, i) => ({ n, i })).sort((a, b) => b.n - a.n).slice(0, 2).forEach(({ n, i }) => {
    if (n <= 0.012 * N) return;
    const own = Uint8Array.from(part, (v) => (v === i ? 1 : 0)), px = [[], [], []];
    for (let p = 0; p < N; p++) if (own[p]) for (let k = 0; k < 3; k++) px[k].push(lab[p * 3 + k]);
    const mask = close(own, W, H, 4);
    out.push({ ...geometry(mask, W, H), lab: px.map((v) => v.sort((a, b) => a - b)[v.length >> 1]), mass: true, mask });
  });

  // Детали: области с трёх уровней дерева.
  const cuts = mergeTree(lab, W, H, [12, 24, 38]), cand = [];
  for (const { map, colors } of [12, 24, 38].map((l) => cuts[l]).filter(Boolean)) for (const [i, c] of colors) {
    const mask = new Uint8Array(N);
    let n = 0, sum = 0;
    for (let p = 0; p < N; p++) if (map[p] === i) { mask[p] = 1; n++; sum += sal[p]; }
    const part = n / N;
    if (part <= 0.0009 || part >= 0.22) continue;
    const near = out.length ? Math.min(...out.map((o) => Math.hypot(c[0] - o.lab[0], c[1] - o.lab[1], c[2] - o.lab[2]))) : 30;
    cand.push({ mask, lab: c, s: ((sum / n) * part ** 0.28 * (12 + near)) / 40 });
  }
  cand.sort((a, b) => b.s - a.s);
  const overlap = (a, b) => { let i = 0, u = 0; for (let p = 0; p < N; p++) { i += a[p] & b[p]; u += a[p] | b[p]; } return i / u; };
  for (const g of cand) {
    if (out.length >= MAX - 3) break;
    if (out.every((o) => overlap(g.mask, o.mask) < 0.45)) out.push({ ...geometry(g.mask, W, H), ...g });
  }

  // Линии: три самых длинных края возле главного, не рядом друг с другом.
  const lines = [];
  edgeLines(f, W, H, S * 0.17, 7)
    .map((l) => ({ ...l, p: clamp(Math.floor(l.y), 0, H - 1) * W + clamp(Math.floor(l.x), 0, W - 1) }))
    .map((l) => ({ ...l, s: l.len * sal[l.p] }))
    .sort((a, b) => b.s - a.s)
    .forEach((l) => {
      if (lines.length < 3 && lines.every((p) => Math.hypot(l.x - p.x, l.y - p.y) > S * 0.12))
        lines.push({ k: 'line', x: l.x, y: l.y, w: Math.min(l.len * 1.15, S * 0.5), h: S * 0.011, a: l.a, lab: [...lab.subarray(l.p * 3, l.p * 3 + 3)] });
    });
  return { rest: out, lines };
}

function arrange({ rest, lines }, W, H) {
  const S = Math.sqrt(W * H), order = [], left = [...lines];
  // Сначала масса, потом крупное, линия, мелкое.
  rest.forEach((o, i) => { order.push(o); if ((i === 3 || i === 7 || i === 10) && left.length) order.push(left.shift()); });
  order.push(...left);
  if (!order.length) return [];

  // Общая ось: куда вытянуто большинство.
  let re = 0, im = 0;
  for (const o of order) {
    const v = o.w * (Math.min(o.w / o.h, 8) - 1) * (o.mass ? 3 : 1);
    re += v * Math.cos(2 * o.a * RAD); im += v * Math.sin(2 * o.a * RAD);
  }
  const axis = Math.atan2(im, re) / RAD / 2, turn = Math.abs(mod(axis + 45, 90) - 45) < 16 ? 18 : 0;
  const c = Math.cos(turn * RAD), s = Math.sin(turn * RAD), used = {};
  const shapes = order.map((o, i) => {
    const x = (o.x - W / 2) / S, y = (o.y - H / 2) / S, line = o.k === 'line';
    let w = o.w / S, h = o.h / S, k;
    if (!line) {
      const cap = i < 4 ? [0.085, 0.05, 0.034, 0.026][i] : 0.017 * 0.93 ** (i - 4);
      k = Math.min(1, Math.sqrt(cap / (w * h))) * (i < 2 ? 1 : 0.9); w *= k; h *= k;
      k = Math.sqrt(Math.max(1, 0.0011 / (w * h))); w *= k; h *= k;
      if (w / h > 2.6) h *= 0.62;
    }
    return {
      k: o.k, x: x * c - y * s, y: x * s + y * c, w, h, flip: !!o.flip,
      a: o.a - (mod(o.a - axis + 45, 90) - 45) * 0.88 + turn,
      color: line ? ['black', 'maroon', 'black'][i % 3] : pigment(o.lab, used),
      // Откуда фигура взялась в кадре и какого цвета там: для перехода.
      from: { x, y, w: o.w / S, h: o.h / S, a: o.a, rgb: toRgb(o.lab) },
    };
  });

  // Раздвинуть, но не отрывать от своего места.
  const home = shapes.map((o) => [o.x, o.y]);
  for (let n = 0; n < 80; n++) shapes.forEach((p, i) => {
    for (let j = 0; j < i; j++) {
      const q = shapes[j];
      if (p.k === 'line' || q.k === 'line') continue;
      const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) + 1e-4, ap = p.w * p.h, aq = q.w * q.h;
      const g = (Math.sqrt(ap) + Math.sqrt(aq)) / 2 - d;
      if (g <= 0) continue;
      const k = aq / (ap + aq), m = (g / d) * 0.3;
      p.x += dx * m * k; p.y += dy * m * k; q.x -= dx * m * (1 - k); q.y -= dy * m * (1 - k);
    }
    p.x += (home[i][0] - p.x) * 0.06; p.y += (home[i][1] - p.y) * 0.06;
  });

  // Поставить в середину поля и подогнать размер.
  const sum = shapes.reduce((t, o) => t + o.w * o.h, 0);
  const cx = shapes.reduce((t, o) => t + o.x * o.w * o.h, 0) / sum, cy = shapes.reduce((t, o) => t + o.y * o.w * o.h, 0) / sum;
  const ex = Math.max(...shapes.map((o) => Math.abs(o.x - cx) + o.w * 0.42)), ey = Math.max(...shapes.map((o) => Math.abs(o.y - cy) + o.w * 0.42));
  const k = clamp(Math.min((0.46 * W) / S / ex, (0.46 * H) / S / ey), 0.7, 1.25);
  for (const o of shapes) { o.x = (o.x - cx) * k; o.y = (o.y - cy) * k; o.w *= k; o.h *= k; }
  return shapes;
}

export function compose(image) {
  const { W, H, rgb } = shrink(image);
  return { aspect: W / H, shapes: arrange(pick(rgb, W, H), W, H).slice(0, MAX) };
}

/** Порядок рисования: линии снизу, потом от больших к малым. */
export const layers = (shapes) => [...shapes].sort((a, b) => (a.k === 'line' ? 0 : 1) - (b.k === 'line' ? 0 : 1) || b.w * b.h - a.w * a.h);

export function draw(ctx, shapes, W, H) {
  const S = Math.sqrt(W * H), css = (c) => `rgb(${c.join()})`;
  ctx.fillStyle = css(PAPER);
  ctx.fillRect(0, 0, W, H);
  for (const o of layers(shapes)) {
    ctx.beginPath();
    for (const [x, y] of outline(o)) ctx.lineTo(x * S + W / 2, y * S + H / 2);
    ctx.fillStyle = css(PIGMENTS[o.color]);
    ctx.fill();
  }
}
