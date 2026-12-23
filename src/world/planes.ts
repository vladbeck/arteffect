import { Color, Group, Mesh, ShaderMaterial, Shape, ShapeGeometry, type BufferGeometry } from 'three';
import { CFG } from '../config';
import type { Eye } from '../input/camera';
import { clamp, visibleRect, wrapDeg } from '../util';
import { rgbToHsv } from '../vision';
import { INSIDE } from './square';

type RGB = [number, number, number];
export type Kind = 'rect' | 'triangle' | 'half';
/** Плоскость. Место и размер в долях стороны квадрата той же площади, что и поле. Начало в центре. */
export interface Plane {
  kind: Kind;
  /** 0..3 цвета игрока, дальше чёрный и серый. */
  color: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
}

const C = CFG.planes;
const BLACK = 4;
const GREY = 5;
const WHITE = 6;
const INK: RGB = [0.075, 0.07, 0.066];
const ASH: RGB = [0.55, 0.535, 0.505];
/** Площадь в долях поля и вытянутость: одна крупная, две средние, остальные малые и полосы. */
const RANKS: [number, number][] = [
  [0.085, 1.5], [0.05, 3.4], [0.036, 1.15], [0.026, 6.5], [0.02, 1.7], [0.014, 9], [0.013, 1.3],
  [0.011, 5], [0.008, 11], [0.007, 1.1], [0.007, 4], [0.0055, 8], [0.0045, 1.2], [0.0045, 6],
];
/** Чем заполнять, если картинка дала мало. */
const FILL = [BLACK, 2, GREY, 0, 1, 3, BLACK, GREY, 2, BLACK, 0, GREY, BLACK];

const chance = (n: number) => {
  const x = Math.sin(n * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};

interface Blob {
  color: number;
  cells: number[];
}

/** Сводит точки кадра к палитре. Светлое и тёмное считаются относительно самой сцены. */
function classify(rgb: Float32Array, found: RGB[]) {
  const n = rgb.length / 3;
  const lum = Array.from({ length: n }, (_, i) => rgb[i * 3] * 0.299 + rgb[i * 3 + 1] * 0.587 + rgb[i * 3 + 2] * 0.114);
  const sorted = lum.slice().sort((a, b) => a - b);
  const lo = sorted[Math.floor(n * 0.06)];
  const span = sorted[Math.floor(n * 0.94)] - lo;
  const hues = found.map((c) => rgbToHsv(...c)[0]);
  return lum.map((l, i) => {
    const [h, s, v] = rgbToHsv(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);
    if (s > C.minSat && s * v > C.minChroma) {
      const off = hues.map((x) => Math.abs(wrapDeg(h - x)));
      const best = off.indexOf(Math.min(...off));
      if (off[best] < C.hueReach) return best;
    }
    if (span < C.minSpan) return WHITE;
    const k = (l - lo) / span;
    return k < 0.2 ? BLACK : k < 0.46 ? GREY : WHITE;
  });
}

/** Соседние точки одного цвета. */
function blobsOf(kinds: number[]): Blob[] {
  const { cols, rows } = C;
  const done = new Uint8Array(kinds.length);
  const out: Blob[] = [];
  for (let i = 0; i < kinds.length; i++) {
    if (done[i] || kinds[i] === WHITE) continue;
    const cells = [i];
    done[i] = 1;
    for (let k = 0; k < cells.length; k++) {
      const x = cells[k] % cols;
      const y = Math.floor(cells[k] / cols);
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
        const j = ny * cols + nx;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || done[j] || kinds[j] !== kinds[i]) continue;
        done[j] = 1;
        cells.push(j);
      }
    }
    if (cells.length >= (kinds[i] < BLACK ? 2 : 3)) out.push({ color: kinds[i], cells });
  }
  // Слишком крупные области делим, иначе из целого дома выйдет одна плоскость.
  while (out.length < 8) {
    out.sort((a, b) => b.cells.length - a.cells.length);
    const big = out[0];
    if (!big || big.cells.length < 44) break;
    const xs = big.cells.map((c) => c % cols);
    const ys = big.cells.map((c) => Math.floor(c / cols));
    const wide = (Math.max(...xs) - Math.min(...xs)) / cols > (Math.max(...ys) - Math.min(...ys)) / rows;
    const key = wide ? (c: number) => c % cols : (c: number) => Math.floor(c / cols);
    const cells = big.cells.slice().sort((a, b) => key(a) - key(b));
    const at = Math.round(cells.length * 0.6);
    out.splice(0, 1, { color: big.color, cells: cells.slice(0, at) }, { color: big.color, cells: cells.slice(at) });
  }
  return out;
}

/**
 * Кадр 16×28 в композицию. От картинки берутся место, цвет и направление плоскостей, размер ограничен композицией.
 * aspect: ширина поля к высоте. seed: сторона взгляда, чтобы и однотонная сцена менялась при повороте.
 * hole: радиус чёрного квадрата в центре.
 */
export function compose(rgb: Float32Array, found: RGB[], aspect: number, seed: number, hole = 0): Plane[] {
  const { cols, rows } = C;
  const ax = Math.sqrt(aspect);
  const ay = 1 / ax;
  const cos = Math.cos(C.tilt);
  const sin = Math.sin(C.tilt);
  const out: Plane[] = [];
  const limit = (p: Plane) => {
    p.x = clamp(p.x, -ax * 0.41, ax * 0.41);
    p.y = clamp(p.y, -ay * 0.41, ay * 0.41);
  };
  const add = (color: number, x: number, y: number, tall: boolean, share: number) => {
    const [area, long] = RANKS[out.length];
    const a = area * clamp(share / area, 0.6, 1);
    const w = Math.sqrt(a * long);
    const h = Math.sqrt(a / long);
    const p: Plane = { kind: 'rect', color, x, y, w: tall ? h : w, h: tall ? w : h, rot: C.tilt };
    // Изредка другая форма: первая жёлтая и первая зелёная, кроме самой крупной и полос.
    const first = !out.some((o) => o.color === color);
    if (first && long < 3 && out.length && (color === 0 || color === 3)) {
      p.kind = color === 0 ? 'triangle' : 'half';
      const side = Math.sqrt(a * 2);
      p.w = side;
      p.h = color === 0 ? side : side / 2;
    }
    limit(p);
    out.push(p);
  };

  const used = [0, 0, 0, 0, 0, 0];
  // Повтор цвета весит меньше: крупные плоскости должны быть разными.
  const weight = (b: Blob) => b.cells.length * (b.color < BLACK ? 2.4 : 1) * 0.3 ** used[b.color];
  const blobs = blobsOf(classify(rgb, found));
  while (blobs.length && out.length < C.fromImage) {
    const b = blobs.reduce((p, q) => (weight(q) > weight(p) ? q : p));
    blobs.splice(blobs.indexOf(b), 1);
    if (used[b.color] >= (b.color < BLACK ? 2 : 3)) continue;
    used[b.color]++;
    let mx = 0;
    let my = 0;
    for (const c of b.cells) {
      mx += ((c % cols) + 0.5) / cols - 0.5;
      my += 0.5 - (Math.floor(c / cols) + 0.5) / rows;
    }
    mx = (mx / b.cells.length) * ax;
    my = (my / b.cells.length) * ay;
    let vx = 0;
    let vy = 0;
    for (const c of b.cells) {
      vx += ((((c % cols) + 0.5) / cols - 0.5) * ax - mx) ** 2;
      vy += ((0.5 - (Math.floor(c / cols) + 0.5) / rows) * ay - my) ** 2;
    }
    add(b.color, mx * cos - my * sin, mx * sin + my * cos, vy > vx, b.cells.length / (cols * rows));
  }

  // Недостающее: сначала цвета, которых нет, потом до нужного числа. Место: где пусто и где не хватает веса.
  const missing = [2, 0, 1, 3, BLACK, GREY].filter((c) => !used[c]);
  const count = Math.max(C.count, Math.min(C.most, out.length + missing.length));
  const order = [...missing, ...FILL.filter((_, i) => i >= out.length)];
  for (let k = 0; out.length < count && k < order.length; k++) {
    let best = -Infinity;
    let at = [0, 0];
    const heavy = out.reduce((s, p) => [s[0] + p.x * p.w * p.h, s[1] + p.y * p.w * p.h], [0, 0]);
    for (let i = 0; i < 35; i++) {
      const x = (((i % 5) + 0.5 + (chance(seed * 7 + i) - 0.5) * 0.9) / 5 - 0.5) * ax * 0.86;
      const y = ((Math.floor(i / 5) + 0.5 + (chance(seed * 13 + i + 50) - 0.5) * 0.9) / 7 - 0.5) * ay * 0.86;
      const near = Math.min(0.42, Math.hypot(x, y) - hole + 0.1, ...out.map((p) => Math.hypot(x - p.x, y - p.y) - (p.w + p.h) / 5));
      const score = near - (heavy[0] * x + heavy[1] * y) * 9 + chance(seed + i * 3 + k) * 0.05;
      if (score > best) [best, at] = [score, [x, y]];
    }
    add(order[k], at[0], at[1], chance(seed * 3 + k * 5) > 0.5, 1);
  }

  // Плоскости могут заходить друг на друга, но не слипаться.
  for (let n = 0; n < 24; n++) {
    for (let i = 0; i < out.length; i++) {
      const p = out[i];
      const reach = (o: Plane) => Math.sqrt(o.w * o.h) / 2 + Math.max(o.w, o.h) / 6;
      if (hole) {
        const d = Math.hypot(p.x, p.y) || 1e-3;
        const want = hole + reach(p) * 0.8;
        if (d < want) {
          p.x *= 1 + ((want - d) / d) * 0.5;
          p.y *= 1 + ((want - d) / d) * 0.5;
        }
      }
      for (let j = 0; j < i; j++) {
        const o = out[j];
        const dx = p.x - o.x || 1e-3;
        const dy = p.y - o.y || 1e-3;
        const d = Math.hypot(dx, dy);
        const gap = (reach(p) + reach(o)) * 0.95 - d;
        if (gap <= 0) continue;
        const share = (o.w * o.h) / (o.w * o.h + p.w * p.h);
        p.x += (dx / d) * gap * 0.4 * share;
        p.y += (dy / d) * gap * 0.4 * share;
        o.x -= (dx / d) * gap * 0.4 * (1 - share);
        o.y -= (dy / d) * gap * 0.4 * (1 - share);
      }
      limit(p);
    }
  }
  return out;
}

/** Четыре фигуры в равновесии. */
const FOUR: Plane[] = [
  { kind: 'triangle', color: 0, x: 0.16, y: 0.24, w: 0.36, h: 0.34, rot: -0.12 },
  { kind: 'rect', color: 1, x: 0.05, y: -0.06, w: 0.52, h: 0.18, rot: 0.09 },
  { kind: 'rect', color: 2, x: -0.24, y: -0.02, w: 0.07, h: 0.6, rot: 0.3 },
  { kind: 'half', color: 3, x: 0.12, y: -0.3, w: 0.34, h: 0.17, rot: 0.27 },
];

const shapeOf = (pts: [number, number][]) => {
  const s = new Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return new ShapeGeometry(s);
};
const halfDisc = new Shape();
halfDisc.absellipse(0, -0.5, 0.5, 1, 0, Math.PI, false, 0);
halfDisc.closePath();
const GEO: Record<Kind, BufferGeometry> = {
  rect: shapeOf([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]),
  triangle: shapeOf([[-0.5, -0.45], [0.5, -0.35], [-0.12, 0.5]]),
  half: new ShapeGeometry(halfDisc, 40),
};

const KEYS = ['x', 'y', 'w', 'h', 'rot'] as const;
type Pose = Record<(typeof KEYS)[number], number>;
interface Slot {
  mesh: Mesh;
  tint: Color;
  kind: Kind;
  color: number;
  now: Pose;
  speed: Pose;
  to: Pose;
  dying: boolean;
}
const poseOf = (p: Pose): Pose => ({ x: p.x, y: p.y, w: p.w, h: p.h, rot: p.rot });

/** Плоскости внутри квадрата или на весь экран. */
export class Planes {
  readonly group = new Group();
  /** Сколько миллисекунд занял последний разбор кадра. */
  cost = 0;
  /** Последняя композиция. */
  layout: Plane[] = [];
  private slots: Slot[] = [];
  private colors: Color[] = [];
  private found: RGB[] = [];
  private grid: Float32Array | null = null;
  private drawn: Float32Array | null = null;
  private wait = 0;
  private seed = 0;
  private readonly half = pad(128, 128);
  private readonly small = pad(C.cols, C.rows);

  constructor() {
    this.group.visible = false;
  }

  /** Цвета четырёх деталей. */
  palette(found: RGB[]) {
    this.found = found;
    this.colors = [...found, INK, ASH].map((c) => new Color(...c));
  }

  /** Смотрит на мир. fresh: первая композиция, from: откуда приходят плоскости (1 со своих мест, меньше из центра). */
  look(eye: Eye, screen: number, aspect: number, yaw: number, dt: number, hole = 0, fresh = false, from = 1) {
    this.wait -= dt;
    if (!fresh && this.wait > 0) return;
    this.wait = 1 / C.hz;
    const t = performance.now();
    this.read(eye, screen, fresh);
    const turned = Math.abs(wrapDeg(yaw - this.seed * C.seedDeg)) > C.seedDeg * 0.7;
    if (fresh || turned || this.changed()) {
      if (fresh || turned) this.seed = Math.round(yaw / C.seedDeg);
      this.drawn = this.grid!.slice();
      this.layout = compose(this.grid!, this.found, aspect, this.seed, hole);
      this.assign(this.layout, from);
    }
    this.cost = performance.now() - t;
  }

  /** Плоскости стекаются в четыре фигуры. */
  four() {
    this.layout = FOUR;
    this.assign(FOUR, 1, true);
  }
  /** Всё сходится в центр. */
  gather() {
    for (const s of this.slots) {
      s.to = { ...s.to, x: 0, y: 0, w: 0, h: 0 };
      s.dying = true;
    }
  }
  clear() {
    for (const s of this.slots) this.drop(s);
    this.slots = [];
    this.layout = [];
    this.grid = this.drawn = null;
    this.group.visible = false;
  }

  private read(eye: Eye, screen: number, fresh: boolean) {
    const r = visibleRect(eye.width, eye.height, screen);
    // В два шага: Safari при сильном уменьшении берёт отдельные точки.
    this.half.drawImage(eye.image, r.x, r.y, r.w, r.h, 0, 0, 128, 128);
    this.small.drawImage(this.half.canvas, 0, 0, 128, 128, 0, 0, C.cols, C.rows);
    const d = this.small.getImageData(0, 0, C.cols, C.rows).data;
    const g = (this.grid ??= new Float32Array(C.cols * C.rows * 3));
    const k = fresh ? 1 : 0.6;
    for (let i = 0; i < C.cols * C.rows; i++) for (let c = 0; c < 3; c++) g[i * 3 + c] += (d[i * 4 + c] / 255 - g[i * 3 + c]) * k;
  }
  /** Шум камеры композицию не трогает. */
  private changed() {
    if (!this.drawn) return true;
    let sum = 0;
    for (let i = 0; i < this.grid!.length; i++) sum += Math.abs(this.grid![i] - this.drawn[i]);
    return sum / this.grid!.length > C.stir;
  }

  /** Каждая новая плоскость продолжает ближайшую прежнюю той же формы. */
  private assign(next: Plane[], from: number, merge = false) {
    const free = new Set(this.slots.filter((s) => !s.dying));
    const pairs = next.flatMap((p) =>
      [...free].filter((s) => s.kind === p.kind).map((s) => ({ p, s, cost: Math.hypot(s.to.x - p.x, s.to.y - p.y) + (s.color === p.color ? 0 : 0.5) })),
    );
    const left = new Set(next);
    for (const { p, s } of pairs.sort((a, b) => a.cost - b.cost)) {
      if (!left.has(p) || !free.has(s)) continue;
      left.delete(p);
      free.delete(s);
      s.to = poseOf(p);
      s.color = p.color;
    }
    for (const s of free) {
      s.dying = true;
      s.to = { ...s.to, w: 0, h: 0 };
      if (!merge) continue;
      const own = next.find((p) => p.color === s.color) ?? next.reduce((a, b) => (Math.hypot(a.x - s.to.x, a.y - s.to.y) < Math.hypot(b.x - s.to.x, b.y - s.to.y) ? a : b));
      s.to.x = own.x;
      s.to.y = own.y;
    }
    for (const p of left) this.slots.push(this.make(p, from));
    // Крупные ниже, малые сверху. Уходящие под всеми.
    next.forEach((p, i) => {
      const s = this.slots.find((o) => !o.dying && o.to.x === p.x && o.to.y === p.y && o.kind === p.kind);
      if (s) s.mesh.renderOrder = 23 + i * 0.1;
    });
    for (const s of this.slots) if (s.dying) s.mesh.renderOrder = 22;
  }

  private make(p: Plane, from: number): Slot {
    const tint = this.colors[p.color].clone();
    const mesh = new Mesh(
      GEO[p.kind],
      new ShaderMaterial({
        ...INSIDE,
        transparent: true, depthTest: false, depthWrite: false,
        uniforms: { tint: { value: tint } },
        vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'precision highp float; uniform vec3 tint; void main() { gl_FragColor = vec4(tint, 1.0); }',
      }),
    );
    this.group.add(mesh);
    const now = { ...poseOf(p), x: p.x * from, y: p.y * from, w: 0, h: 0 };
    return { mesh, tint, kind: p.kind, color: p.color, now, speed: { x: 0, y: 0, w: 0, h: 0, rot: 0 }, to: poseOf(p), dying: false };
  }
  private drop(s: Slot) {
    this.group.remove(s.mesh);
    (s.mesh.material as ShaderMaterial).dispose();
  }

  /** unit: сторона квадрата, равного полю по площади. */
  update(dt: number, unit: number, time: number) {
    if (!this.group.visible) return;
    // Пружина без качания: почти на месте через C.ease секунд.
    const rate = 5.8 / C.ease;
    const n = Math.max(1, Math.ceil(dt / 0.02));
    const h = dt / n;
    this.slots = this.slots.filter((s, i) => {
      for (let k = 0; k < n; k++)
        for (const a of KEYS) {
          s.speed[a] += (rate * rate * (s.to[a] - s.now[a]) - 2 * rate * s.speed[a]) * h;
          s.now[a] += s.speed[a] * h;
        }
      if (s.dying && Math.max(s.now.w, s.now.h) < 0.004) {
        this.drop(s);
        return false;
      }
      s.tint.lerp(this.colors[s.color], 1 - Math.exp(-dt * 5));
      const { x, y, w, h: tall, rot } = s.now;
      // Едва заметный ход: плоскости висят, а не приклеены.
      s.mesh.position.set((x + Math.sin(time * 0.5 + i * 1.7) * 0.003) * unit, (y + Math.cos(time * 0.43 + i * 2.3) * 0.003) * unit, 0);
      s.mesh.scale.set(Math.max(w, 1e-4) * unit, Math.max(tall, 1e-4) * unit, 1);
      s.mesh.rotation.z = rot;
      return true;
    });
  }
}

function pad(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.imageSmoothingQuality = 'high';
  return g;
}
