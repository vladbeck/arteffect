import {
  BoxGeometry, Color, ExtrudeGeometry, Group, Mesh, ShaderMaterial, Shape, Vector3,
  type BufferGeometry, type IUniform,
} from 'three';
import { CFG } from '../config';
import { clamp, dirFrom, ease, lerp, smoothstep } from '../util';
import { NOISE } from './glsl';

type U = Record<string, IUniform>;

interface Part {
  mesh: Mesh;
  u: { color: IUniform<Color>; fill: IUniform<number>; glow: IUniform<number> };
  y: number;
  radius: number;
  phase: number;
  roll: number;
  depth: number;
  out: number;
}

const polygon = (pts: [number, number][]) => {
  const s = new Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
};
const slab = (s: Shape, depth = 0.5) =>
  new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 48 }).translate(0, 0, -depth / 2);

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
  private readonly tilt = new Group();
  private readonly axis: Mesh;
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
    this.axis = this.make(new BoxGeometry(0.34, 41, 0.34)).mesh;
    this.tilt.add(this.axis);

    this.part(slab(polygon([[-6.6, -4.6], [6.9, -3.3], [-1.6, 7.6]])), 8.6, 1.7, 0.4, 0.1, -0.6);
    this.part(slab(polygon([[-7.6, -2.9], [7.6, -2.9], [7.6, 2.9], [-7.6, 2.9]])), -0.4, 1.5, 2.6, 0.5, 0.9);
    this.part(slab(polygon([[-1.05, -7.6], [1.05, -7.6], [1.05, 7.6], [-1.05, 7.6]])), -5.6, 4.4, 4.4, 0.72, 2.4);
    const half = new Shape();
    half.absarc(0, 0, 5.1, 0, Math.PI, false);
    half.closePath();
    this.part(slab(half), -13.2, 1.3, 5.6, 0.62, -1.2);
  }

  private make(geo: BufferGeometry, shade = 0) {
    const u = {
      color: { value: new Color(1, 1, 1) },
      fill: { value: 0 },
      glow: { value: 0 },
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
uniform float shade, fill, glow, reveal, time, px, low, high, grit, fold;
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

  private part(geo: BufferGeometry, y: number, radius: number, phase: number, roll: number, depth: number) {
    // Каждая деталь чуть другого серого, иначе они сливаются.
    const { mesh, u } = this.make(geo, [0.02, -0.09, 0.13, -0.17][this.parts.length]);
    this.tilt.add(mesh);
    this.parts.push({ mesh, u, y, radius, phase, roll, depth, out: 0 });
  }

  place(yaw: number, elevation: number) {
    dirFrom(yaw, elevation, this.group.position).multiplyScalar(CFG.object.distance);
    this.group.rotation.set(0, (-yaw * Math.PI) / 180, 0);
  }

  reset() {
    this.reveal = this.fold = 0;
    this.spin = 1;
    this.waiting = -1;
    for (const p of this.parts) p.u.fill.value = p.out = 0;
  }

  paint(i: number, rgb: [number, number, number]) {
    this.parts[i].u.color.value.setRGB(...rgb);
  }
  setFill(i: number, k: number) {
    this.parts[i].u.fill.value = k;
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

  update(dt: number, time: number, px: number, noise: number) {
    const s = this.shared;
    s.time.value = time;
    s.px.value = px;
    s.grit.value = noise;
    s.reveal.value = this.reveal;
    s.fold.value = smoothstep(this.fold, 0, 0.6);
    this.group.visible = this.reveal > 0.002 && this.fold < 0.999;
    this.angle += dt * 0.17 * this.spin;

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
        (Math.sin(a) * r + p.depth + p.out * 4) * (1 - gather),
      );
      // Пластины качаются вокруг оси, но не встают к зрителю ребром.
      p.mesh.rotation.set(0.1 * Math.sin(a * 0.7), 0.72 * Math.sin(a), p.roll * (1 - gather) + 0.36 * gather);
      p.mesh.scale.setScalar(lerp(1, 0.45, gather));
      p.u.glow.value = p.out * (0.6 + 0.4 * Math.sin(time * 1.7));
    });
  }
}
