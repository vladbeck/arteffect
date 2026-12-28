import {
  BoxGeometry, Color, ExtrudeGeometry, Group, Mesh, ShaderMaterial, Shape, Vector3,
  Matrix4, Ray, type BufferGeometry, type Camera, type IUniform,
} from 'three';
import { CFG } from '../config';
import { clamp, dirFrom, ease, lerp, smoothstep } from '../util';
import { apart, solid, type Solid } from './clear';
import { NOISE } from './glsl';

type U = Record<string, IUniform>;

interface Part {
  mesh: Mesh;
  u: { color: IUniform<Color>; fill: IUniform<number>; glow: IUniform<number>; dim: IUniform<number> };
  y: number;
  radius: number;
  phase: number;
  roll: number;
  depth: number;
  out: number;
  /** Очертание в плоскости детали. */
  shape: Vector3[];
  /** Размах от центра: по нему считаем, где коснулись. */
  half: number;
  /** Отклонение от касания: назад, вокруг X, вокруг Y. И скорости. */
  bend: [number, number, number];
  speed: [number, number, number];
  /** Куда пружина тянет, пока палец на детали. */
  rest: [number, number, number];
  shake: number;
  dark: number;
}

export type Point = [number, number];
export interface Hit {
  piece: number;
  /** Где коснулись: от -1 до 1 вправо и вверх. */
  x: number;
  y: number;
  /** То же вдоль самой детали, 0..1: выбирает ноту. */
  along: number;
}

/** Во сколько раз начальная скорость пружины больше её размаха. */
const kickOf = (rate: number, damp: number) => {
  if (Math.abs(damp - 1) < 0.01) return rate * Math.E;
  const r = Math.sqrt(Math.abs(damp * damp - 1));
  return rate * Math.exp((damp / r) * (damp < 1 ? Math.acos(damp) : Math.acosh(damp)));
};
const inside = (poly: Point[], x: number, y: number) => {
  let odd = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i];
    const [bx, by] = poly[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) odd = !odd;
  }
  return odd;
};
/** Расширяет выпуклое очертание во все стороны. */
export const grow = (poly: Point[], pad: number): Point[] => {
  if (pad <= 0) return poly;
  const n = poly.length;
  const area = poly.reduce((s, [x, y], i) => s + x * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * y, 0);
  const normal = (i: number): Point => {
    const [ax, ay] = poly[i % n];
    const [bx, by] = poly[(i + 1) % n];
    const l = (Math.hypot(bx - ax, by - ay) || 1) * Math.sign(area || 1);
    return [(by - ay) / l, (ax - bx) / l];
  };
  return poly.map(([x, y], i) => {
    const a = normal(i + n - 1);
    const b = normal(i);
    // На острых углах не даём вершине улететь далеко.
    const k = pad / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]);
    return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k];
  });
};
/** Наименьшая ширина выпуклого очертания. */
export const thickness = (poly: Point[]) => {
  let least = Infinity;
  poly.forEach(([ax, ay], i) => {
    const [bx, by] = poly[(i + 1) % poly.length];
    const l = Math.hypot(bx - ax, by - ay);
    if (l > 0.5) least = Math.min(least, Math.max(...poly.map(([x, y]) => Math.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / l)));
  });
  return least;
};

const polygon = (pts: [number, number][]) => {
  const s = new Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
};
const slab = (s: Shape, depth = THICK) =>
  new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 48 }).translate(0, 0, -depth / 2);

/** Толщина пластины и зазор, ближе которого детали не сходятся. */
const THICK = 0.5;
const GAP = 0.08;

/** Наклонная ось и четыре плоские детали вокруг неё. */
export class Monument {
  readonly group = new Group();
  readonly parts: Part[] = [];
  /** 0 невидим, 1 проявлен. */
  reveal = 0;
  /** Скорость вращения: 1 в начале, 0 после последнего цвета. */
  spin = 1;
  /** Какая деталь ждёт: 0..3, или -1. */
  waiting = -1;
  /** 0 целый, 1 всё сложилось в чёрный квадрат. */
  fold = 0;

  private angle = 0.6;
  private waves: { wait: number; piece: number; x: number; y: number }[] = [];
  private readonly v = new Vector3();
  private readonly ray = new Ray();
  private readonly tilt = new Group();
  private readonly rod: Solid;
  private readonly axis: Mesh;
  private readonly axisFill: IUniform<number>;
  private readonly shared = {
    time: { value: 0 },
    px: { value: 2 },
    reveal: { value: 0 },
    base: { value: new Color(0.6, 0.6, 0.6) },
    haze: { value: new Color(0.6, 0.6, 0.6) },
    grit: { value: 0 },
    fold: { value: 0 },
  };

  constructor() {
    this.group.add(this.tilt);
    this.tilt.rotation.z = -0.36;
    const axis = this.make(new BoxGeometry(0.34, 41, 0.34));
    axis.u.color.value.setRGB(0.015, 0.015, 0.015);
    this.axis = axis.mesh;
    this.axisFill = axis.u.fill;
    this.tilt.add(this.axis);
    const s = 0.17 + GAP;
    this.rod = solid([{ x: -s, y: -20.5 }, { x: s, y: -20.5 }, { x: s, y: 20.5 }, { x: -s, y: 20.5 }], s, new Matrix4());

    // Последнее число: глубина. Подобрана так, чтобы детали не проходили друг сквозь друга и сквозь ось
    // при любом повороте, в том числе когда одна из них выдвинута. Проверяет tests/touch.spec.ts.
    const plate = (pts: [number, number][], ...rest: [number, number, number, number, number]) => this.part(slab(polygon(pts)), pts, ...rest);
    plate([[-6.6, -4.6], [6.9, -3.3], [-1.6, 7.6]], 8.6, 1.7, 0.4, 0.1, 6.1);
    plate([[-7.6, -2.9], [7.6, -2.9], [7.6, 2.9], [-7.6, 2.9]], -0.4, 1.5, 2.6, 0.5, -5.5);
    plate([[-1.05, -7.6], [1.05, -7.6], [1.05, 7.6], [-1.05, 7.6]], -5.6, 4.4, 4.4, 0.72, 8.9);
    const half = new Shape();
    half.absarc(0, 0, 5.1, 0, Math.PI, false);
    half.closePath();
    const arc = Array.from({ length: 13 }, (_, i): Point => [5.1 * Math.cos((i * Math.PI) / 12), 5.1 * Math.sin((i * Math.PI) / 12)]);
    this.part(slab(half), arc, -13.2, 1.3, 5.6, 0.62, -5.3);
  }

  private make(geo: BufferGeometry, shade = 0) {
    const u = {
      color: { value: new Color(1, 1, 1) },
      fill: { value: 0 },
      glow: { value: 0 },
      dim: { value: 0 },
    };
    geo.computeBoundingBox();
    const b = geo.boundingBox!;
    const mat = new ShaderMaterial({
      transparent: true,
      uniforms: { ...(this.shared as U), ...u, shade: { value: shade }, low: { value: b.min.y }, high: { value: b.max.y } },
      vertexShader: /* glsl */ `
varying vec3 vP, vN;
varying float vH;
void main() {
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vH = w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
      fragmentShader: /* glsl */ `
precision highp float;
varying vec3 vP, vN;
varying float vH;
uniform vec3 color, base, haze;
uniform float shade, fill, glow, dim, reveal, time, px, low, high, grit, fold;
${NOISE}
void main() {
  float tooth = noise(vP.xy * vec2(1.1, 16.0)) * 0.6 + fbm(vP.xy * 2.6) * 0.8;
  float lit = 0.9 + 0.16 * dot(vN, normalize(vec3(-0.35, 0.8, 0.2)));
  vec3 bare = base * (0.93 + shade + tooth * 0.09);
  vec3 paint = color * (0.9 + tooth * 0.13);
  float k = (vP.y - low) / (high - low);
  float edge = k + (fbm(vP.xy * 0.9) - 0.5) * 0.35;
  float wet = 1.0 - smoothstep(fill * 1.5 - 0.27, fill * 1.5 - 0.2, edge);
  vec3 c = mix(bare, paint, wet) * lit;
  c *= 1.0 + glow * 0.1;
  c *= 1.0 - dim;
  float air = 0.14 + 0.24 * (1.0 - smoothstep(-6.0, 26.0, vH));
  c = mix(c, haze, air * (1.0 - 0.45 * wet));
  c = mix(c, vec3(0.015), fold);
  c += grain(time, px) * (0.03 + grit * 0.06);
  float veil = fbm(vP.xy * 0.45 + 11.0 + time * 0.05);
  float a = smoothstep(veil - 0.3, veil + 0.35, reveal * 1.75 - 0.4) * reveal;
  if (a < 0.004) discard;
  gl_FragColor = vec4(c, a);
}`,
    });
    const mesh = new Mesh(geo, mat);
    mesh.renderOrder = 10;
    return { mesh, u };
  }

  private part(geo: BufferGeometry, pts: Point[], y: number, radius: number, phase: number, roll: number, depth: number) {
    // Каждая деталь чуть другого серого, иначе они сливаются.
    const { mesh, u } = this.make(geo, [0.02, -0.09, 0.13, -0.17][this.parts.length]);
    this.tilt.add(mesh);
    this.parts.push({
      mesh, u, y, radius, phase, roll, depth, out: 0,
      shape: pts.map(([a, b]) => new Vector3(a, b, 0)),
      half: Math.max(...pts.map(([a, b]) => Math.hypot(a, b))),
      bend: [0, 0, 0], speed: [0, 0, 0], rest: [0, 0, 0], shake: 0, dark: 0,
    });
  }

  place(yaw: number, elevation: number) {
    dirFrom(yaw, elevation, this.group.position).multiplyScalar(CFG.object.distance);
    this.group.rotation.set(0, (-yaw * Math.PI) / 180, 0);
  }

  reset() {
    this.reveal = this.fold = this.ink = 0;
    this.spin = 1;
    this.waiting = -1;
    this.waves = [];
    for (const p of this.parts) {
      p.u.fill.value = p.out = p.shake = p.dark = 0;
      p.bend = [0, 0, 0];
      p.speed = [0, 0, 0];
      p.rest = [0, 0, 0];
    }
  }

  paint(i: number, rgb: [number, number, number]) {
    this.parts[i].u.color.value.setRGB(...rgb);
  }
  setFill(i: number, k: number) {
    this.parts[i].u.fill.value = k;
  }

  /** Ось: 0 бесцветная, 1 чёрная. */
  get ink() {
    return this.axisFill.value;
  }
  set ink(k: number) {
    this.axisFill.value = k;
  }

  /** Тон бесцветных деталей подстраивается под место: всегда чуть отличается от фона. */
  setTone(avg: [number, number, number], dt: number) {
    const l = avg[0] * 0.299 + avg[1] * 0.587 + avg[2] * 0.114;
    const s = this.shared;
    const tone = clamp(l > 0.55 ? l - 0.13 : l + 0.26, 0.26, 0.8);
    const k = ease(dt, 2.5);
    s.base.value.lerp(new Color(tone, tone * 0.995, tone * 0.975), k);
    s.haze.value.lerp(new Color(avg[0] * 0.8 + 0.08, avg[1] * 0.8 + 0.085, avg[2] * 0.8 + 0.1), k);
  }

  piecePosition(i: number, out: Vector3) {
    return this.parts[i].mesh.getWorldPosition(out);
  }

  // ---------- касание ----------

  /** Очертание детали на экране, не уже минимума. null: её не видно. */
  area(i: number, cam: Camera, w: number, h: number, pad = 0): Point[] | null {
    const p = this.parts[i];
    const out: Point[] = [];
    for (const s of p.shape) {
      const v = this.v.copy(s).applyMatrix4(p.mesh.matrixWorld).project(cam);
      if (v.z > 1) return null;
      out.push([(v.x * 0.5 + 0.5) * w, (0.5 - v.y * 0.5) * h]);
    }
    return grow(out, Math.max(0, (CFG.touch.minSize - thickness(out)) / 2) + pad);
  }
  covers(i: number, x: number, y: number, cam: Camera, w: number, h: number, pad = 0) {
    const a = this.area(i, cam, w, h, pad);
    return !!a && inside(a, x, y);
  }

  /** Какая деталь под пальцем. Из нескольких берём ближнюю. */
  hit(x: number, y: number, cam: Camera, w: number, h: number): Hit | null {
    let best = -1;
    let near = Infinity;
    this.parts.forEach((p, i) => {
      if (!this.covers(i, x, y, cam, w, h)) return;
      const far = this.v.setFromMatrixPosition(p.mesh.matrixWorld).distanceTo(this.ray.origin.setFromMatrixPosition(cam.matrixWorld));
      if (far < near) [best, near] = [i, far];
    });
    return best < 0 ? null : this.where(best, x, y, cam, w, h);
  }

  /** Место касания на детали. */
  where(piece: number, x: number, y: number, cam: Camera, w: number, h: number): Hit {
    const p = this.parts[piece];
    const { ray, v } = this;
    ray.origin.setFromMatrixPosition(cam.matrixWorld);
    ray.direction.set((x / w) * 2 - 1, 1 - (y / h) * 2, 0.5).unproject(cam).sub(ray.origin).normalize();
    ray.applyMatrix4(p.mesh.matrixWorld.clone().invert());
    ray.at(Math.abs(ray.direction.z) > 1e-4 ? -ray.origin.z / ray.direction.z : 0, v);
    const xs = p.shape.map((s) => s.x);
    const ys = p.shape.map((s) => s.y);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const lx = clamp(v.x, x0, x1);
    const ly = clamp(v.y, y0, y1);
    // Треугольник и узкий прямоугольник играют снизу вверх, остальные слева направо.
    const along = piece % 2 ? (lx - x0) / (x1 - x0) : (ly - y0) / (y1 - y0);
    const c = Math.cos(p.roll);
    const s = Math.sin(p.roll);
    return { piece, x: (lx * c - ly * s) / p.half, y: (lx * s + ly * c) / p.half, along };
  }

  /** Толчок: деталь уходит от пальца, к соседям идёт волна. */
  push(hit: Hit) {
    this.kick(hit.piece, hit.x, hit.y, 1);
    const from = this.parts[hit.piece].mesh.position;
    this.parts.forEach((p, i) => {
      if (i === hit.piece) return;
      const d = p.mesh.position.distanceTo(from);
      const dx = (p.mesh.position.x - from.x) / d;
      const dy = (p.mesh.position.y - from.y) / d;
      // Волна приходит с края, обращённого к соседу.
      this.waves.push({ wait: d / CFG.touch.waveSpeed, piece: i, x: -dx, y: -dy });
    });
  }
  /** Палец остаётся на детали: она стоит отодвинутой. null: отпустили. */
  lean(piece: number, hit: Hit | null) {
    const c = CFG.touch.pieces[piece];
    const k = CFG.touch.lean;
    this.parts[piece].rest = hit ? [c.push * k, -hit.y * c.turn * k, hit.x * c.turn * k] : [0, 0, 0];
  }

  private kick(i: number, x: number, y: number, force: number) {
    const p = this.parts[i];
    const c = CFG.touch.pieces[i];
    const v = kickOf(c.rate, c.damp) * force;
    const to = [c.push * v, -y * c.turn * v, x * c.turn * v];
    const reach = [c.push, c.turn, c.turn];
    to.forEach((s, k) => {
      // Чем дальше деталь уже отошла, тем слабее толчок: сколько ни стучи, она не уйдёт из-под пальца.
      const room = clamp(1 - (Math.sign(s) * p.bend[k]) / (reach[k] * 1.2), 0.1, 1);
      // Слабая волна не гасит сильный толчок.
      p.speed[k] = force < 1 ? p.speed[k] + s * room : s * room;
    });
    p.shake = Math.max(p.shake, c.shake * force);
    p.dark = Math.max(p.dark, force);
  }

  private settle(dt: number) {
    for (const w of this.waves) if ((w.wait -= dt) <= 0) this.kick(w.piece, w.x, w.y, CFG.touch.wave);
    this.waves = this.waves.filter((w) => w.wait > 0);
    // Мелкие шаги: пружина не взрывается при просадке кадров.
    const n = Math.max(1, Math.ceil(dt / 0.008));
    const h = dt / n;
    this.parts.forEach((p, i) => {
      const { rate, damp } = CFG.touch.pieces[i];
      for (let s = 0; s < n; s++)
        for (let k = 0; k < 3; k++) {
          p.speed[k] += (rate * rate * (p.rest[k] - p.bend[k]) - 2 * damp * rate * p.speed[k]) * h;
          p.bend[k] += p.speed[k] * h;
        }
      const floor = p.rest[0] > 0 ? CFG.touch.lean : 0;
      p.shake *= Math.exp(-dt / 0.28);
      p.dark = Math.max(floor, p.dark * Math.exp(-dt / 0.9));
    });
  }

  /** Отклонение от касания: поверх обычного хода, при складывании в квадрат (free < 1) сходит на нет. */
  private yieldTo(time: number, free: number) {
    const bent = this.parts.filter((p) => Math.abs(p.bend[0]) > 0.01 || Math.abs(p.bend[1]) + Math.abs(p.bend[2]) + p.shake > 0.001);
    if (!bent.length) return;
    const body = (p: Part) => {
      p.mesh.updateMatrix();
      return solid(p.shape, THICK / 2 + GAP, p.mesh.matrix);
    };
    const bodies = this.parts.map(body);
    for (const p of bent) {
      const m = p.mesh;
      const [z, x, y, r] = [m.position.z, m.rotation.x, m.rotation.y, m.rotation.z];
      const go = (k: number) => {
        m.position.z = z - p.bend[0] * k;
        m.rotation.set(x + p.bend[1] * k, y + (p.bend[2] + p.shake * Math.sin(time * 71)) * k, r + p.shake * Math.sin(time * 83) * k);
      };
      const i = this.parts.indexOf(p);
      const clear = (k: number) => {
        go(k);
        const b = body(p);
        return apart(b, this.rod) && bodies.every((o, j) => j === i || apart(b, o));
      };
      // Сколько хода есть до соседа, в долях нужного. Дальше четырёх сосед не мешает.
      let room = 4;
      if (free === 1) {
        let [low, high] = [0, 0];
        // До единицы шаг мелкий, чтобы не перескочить тонкую ось.
        for (const k of [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.5, 2, 3, 4]) {
          if (!clear(k)) {
            high = k;
            break;
          }
          low = k;
        }
        for (let n = 0; high && n < 6; n++) {
          const mid = (low + high) / 2;
          if (clear(mid)) low = mid;
          else high = mid;
        }
        if (high) room = low;
      }
      // Упирается мягко и никогда не доходит до конца.
      go(free * room * Math.tanh(1 / Math.max(room, 1e-3)));
      bodies[i] = body(p);
    }
  }

  update(dt: number, time: number, px: number, noise: number) {
    const s = this.shared;
    s.time.value = time;
    s.px.value = px;
    s.grit.value = noise;
    s.reveal.value = this.reveal;
    s.fold.value = smoothstep(this.fold, 0, 0.6);
    this.group.visible = this.reveal > 0.002 && this.fold < 0.999;
    this.angle += dt * 0.17 * this.spin;
    this.settle(dt);

    const gather = smoothstep(this.fold, 0, 1);
    this.axis.scale.y = Math.max(0.001, 1 - gather);
    this.parts.forEach((p, i) => {
      p.out += ((i === this.waiting ? 1 : 0) - p.out) * ease(dt, 1.4);
      const a = this.angle + p.phase;
      const breath = Math.sin(time * 0.9) * 0.25 * p.out;
      const r = (p.radius + p.out * (3.1 + breath)) * (1 - gather);
      p.mesh.position.set(
        Math.cos(a) * r + p.out * 1.2 * (1 - gather),
        lerp(p.y, 0, gather),
        // Ждущая деталь отходит от остальных в свою сторону от оси.
        (Math.sin(a) * r + p.depth + p.out * 4 * Math.sign(p.depth)) * (1 - gather),
      );
      // Пластины качаются вокруг оси, но не встают к зрителю ребром.
      p.mesh.rotation.set(0.1 * Math.sin(a * 0.7), 0.72 * Math.sin(a), p.roll * (1 - gather) + 0.36 * gather);
      p.mesh.scale.setScalar(lerp(1, 0.45, gather));
      p.u.dim.value = p.dark * CFG.touch.pieces[i].dim * (1 - gather);
      p.u.glow.value = p.out * (0.6 + 0.4 * Math.sin(time * 1.7));
    });
    if (gather < 1) this.yieldTo(time, 1 - gather);
  }
}
