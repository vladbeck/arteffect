import {
  CanvasTexture, EqualStencilFunc, Group, KeepStencilOp, LinearFilter, Mesh, PlaneGeometry,
  Quaternion, ReplaceStencilOp, ShaderMaterial, AlwaysStencilFunc, Vector3, type WebGLRenderer,
} from 'three';
import { CFG } from '../config';
import type { Eye } from '../input/camera';
import { degToRad, forwardOf, pitchOf, radToDeg, yawOf } from '../util';
import { FULLSCREEN_VERT, NOISE } from './glsl';

interface Frame {
  canvas: HTMLCanvasElement;
  q: Quaternion;
  dir: Vector3;
}

/** Настройки трафарета: рисовать только внутри квадрата. */
export const INSIDE = {
  stencilWrite: true,
  stencilRef: 1,
  stencilFunc: EqualStencilFunc,
  stencilFail: KeepStencilOp,
  stencilZFail: KeepStencilOp,
  stencilZPass: KeepStencilOp,
} as const;
export const CUT = {
  stencilWrite: true,
  stencilRef: 1,
  stencilFunc: AlwaysStencilFunc,
  stencilZPass: ReplaceStencilOp,
} as const;

/** Память места: кадры с направлениями. Живут только в этой вкладке. */
export class Memory {
  readonly frames: Frame[] = [];
  readonly group = new Group();
  private readonly shared = { time: { value: 0 }, px: { value: 2 } };
  private queue: Mesh[] = [];

  constructor() {
    this.group.visible = false;
  }

  /** Сохраняет кадр, если в эту сторону ещё не смотрели. */
  offer(eye: Eye, q: Quaternion, speed: number, force = false): boolean {
    const c = CFG.calibration;
    if (this.frames.length >= c.maxFrames) return false;
    if (!force && speed > c.maxSpeed) return false;
    const dir = forwardOf(q);
    if (this.nearest(dir).angle < c.stepDeg) return false;
    const canvas = document.createElement('canvas');
    canvas.width = c.frameWidth;
    canvas.height = Math.round((c.frameWidth * eye.height) / eye.width);
    const g = canvas.getContext('2d')!;
    g.imageSmoothingQuality = 'high';
    g.drawImage(eye.image, 0, 0, canvas.width, canvas.height);
    this.frames.push({ canvas, q: q.clone(), dir });
    return true;
  }

  nearest(dir: Vector3) {
    let best: Frame | null = null;
    let angle = Infinity;
    for (const f of this.frames) {
      const a = radToDeg(f.dir.angleTo(dir));
      if (a < angle) {
        angle = a;
        best = f;
      }
    }
    return { frame: best, angle };
  }

  /** Сколько кадров смотрит в эту сторону. */
  coverage(yaw: number, within: number) {
    return this.frames.filter((f) => Math.abs(((yawOf(f.dir) - yaw + 540) % 360) - 180) < within).length;
  }

  /** Где повесить квадрат: у объекта, а если там нет снимков, то у ближайшего снимка. */
  bestSpot(yaw: number, elevation: number, dir: Vector3) {
    const { frame, angle } = this.nearest(dir);
    if (!frame || angle < 17) return { yaw, elevation };
    return { yaw: yawOf(frame.dir), elevation: Math.max(-4, Math.min(16, pitchOf(frame.dir))) };
  }

  /** Расставляет снимки вокруг игрока в тех же направлениях. */
  build(around: Vector3) {
    this.clearPanels();
    const backing = new Mesh(new PlaneGeometry(2, 2), this.material(null));
    backing.frustumCulled = false;
    backing.renderOrder = 21;
    this.group.add(backing);

    const radius = 90;
    const near = this.frames
      .map((f) => ({ f, a: radToDeg(f.dir.angleTo(around)) }))
      .filter((x) => x.a < 60)
      .sort((a, b) => b.a - a.a);
    near.forEach(({ f }, i) => {
      const h = 2 * radius * Math.tan(degToRad(CFG.fov / 2));
      const tex = new CanvasTexture(f.canvas);
      tex.generateMipmaps = false;
      tex.minFilter = tex.magFilter = LinearFilter;
      const m = new Mesh(new PlaneGeometry((h * f.canvas.width) / f.canvas.height, h), this.material(tex));
      m.quaternion.copy(f.q);
      m.position.copy(f.dir).multiplyScalar(radius);
      m.renderOrder = 22 + i * 0.1;
      this.group.add(m);
      this.queue.push(m);
    });
  }

  /** По одному снимку за кадр отправляет в видеопамять, чтобы не было рывка. */
  upload(renderer: WebGLRenderer) {
    const m = this.queue.pop();
    if (m) renderer.initTexture((m.material as ShaderMaterial).uniforms.map.value);
  }

  private material(map: CanvasTexture | null) {
    return new ShaderMaterial({
      ...INSIDE,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { ...this.shared, map: { value: map } },
      vertexShader: map
        ? `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
        : FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float time, px;
${map ? 'uniform sampler2D map;' : ''}
${NOISE}
void main() {
  float g = grain(time, px);
  ${
    map
      ? `
  vec3 c = texture2D(map, vUv).rgb;
  float l = luma(c);
  c = mix(vec3(l), c, 0.34);
  c = c * vec3(0.86, 0.8, 0.68) * 0.8 + vec3(0.03, 0.028, 0.024);
  c += g * 0.1;
  vec2 e = smoothstep(vec2(0.0), vec2(0.2, 0.12), vUv) * smoothstep(vec2(0.0), vec2(0.2, 0.12), 1.0 - vUv);
  gl_FragColor = vec4(c, e.x * e.y);`
      : `gl_FragColor = vec4(vec3(0.05, 0.047, 0.042) + g * 0.07, 1.0);`
  }
}`,
    });
  }

  update(time: number, px: number) {
    this.shared.time.value = time;
    this.shared.px.value = px;
  }

  private clearPanels() {
    this.queue = [];
    for (const m of [...this.group.children] as Mesh[]) {
      const mat = m.material as ShaderMaterial;
      (mat.uniforms.map.value as CanvasTexture | null)?.dispose();
      mat.dispose();
      m.geometry.dispose();
      this.group.remove(m);
    }
  }

  clear() {
    this.clearPanels();
    this.group.visible = false;
    for (const f of this.frames) f.canvas.width = f.canvas.height = 0;
    this.frames.length = 0;
  }
}
