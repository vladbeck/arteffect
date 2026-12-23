import {
  AlwaysStencilFunc, EqualStencilFunc, Group, KeepStencilOp, Mesh, PlaneGeometry, Quaternion, Ray, ReplaceStencilOp,
  ShaderMaterial, Vector2, Vector3, type PerspectiveCamera,
} from 'three';
import { CFG } from '../config';
import { clamp, degToRad, dirFrom, forwardOf, lerp } from '../util';
import { NOISE } from './glsl';
import type { Point } from './monument';

/** Настройки трафарета: плоскости видны только внутри поля. */
export const INSIDE = {
  stencilWrite: true,
  stencilRef: 1,
  stencilFunc: EqualStencilFunc,
  stencilFail: KeepStencilOp,
  stencilZFail: KeepStencilOp,
  stencilZPass: KeepStencilOp,
} as const;
const CUT = {
  stencilWrite: true,
  stencilRef: 1,
  stencilFunc: AlwaysStencilFunc,
  stencilZPass: ReplaceStencilOp,
} as const;

/** Волна по квадрату, как по тяжёлой воде. */
const VERT = /* glsl */ `
uniform vec2 poke;
uniform float age, force;
varying vec2 vPos;
varying float vWave;
void main() {
  vec3 q = position;
  vec2 d = q.xy - poke;
  float far = length(d);
  float front = age * 1.5;
  vWave = sin((far - front) * 15.0) * exp(-far * 1.1 - age * 1.5) * smoothstep(front + 0.02, front - 0.22, far) * force;
  q.xy += d / max(far, 0.001) * vWave * 0.035;
  vPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
}`;

/** Чёрный квадрат и белое поле, которое из него раскрывается. */
export class Square {
  readonly group = new Group();
  readonly dir = new Vector3();
  /** 0 чёрный, 1 белый. */
  open = 0;
  /** 1 полный размер, 0 пиксель. */
  size = 1;
  alpha = 0;
  /** Дыхание: добавка к размеру. */
  breath = 0;
  /** 0 поле в квадрате, 1 поле на весь экран. */
  world = 0;
  /** 0 висит на своём месте, 1 стоит в центре экрана. */
  lock = 0;
  /** Поле есть только до полёта. Потом остаётся один чёрный квадрат. */
  field = true;
  /** Сторона чёрного квадрата среди плоскостей, в долях поля. */
  readonly core = CFG.square.core;
  /** Размер поля в единицах мира. */
  readonly box = new Vector2(1, 1);

  private readonly cut: Mesh;
  private readonly ground: Mesh;
  private readonly lid: Mesh;
  private readonly home = new Quaternion();
  private readonly ray = new Ray();
  private readonly v = new Vector3();
  private bend = 0;
  private speed = 0;
  private readonly u = {
    open: { value: 0 }, alpha: { value: 0 }, time: { value: 0 }, px: { value: 2 },
    poke: { value: new Vector2() }, age: { value: 9 }, force: { value: 0 },
  };

  constructor() {
    const geo = new PlaneGeometry(1, 1, 40, 40);
    const flags = { transparent: true, depthTest: false, depthWrite: false, uniforms: this.u, vertexShader: VERT };
    this.cut = new Mesh(geo, new ShaderMaterial({
      ...flags, ...CUT, colorWrite: false, fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }',
    }));
    this.cut.renderOrder = 20;
    const paint = (white: string) => new Mesh(geo, new ShaderMaterial({
      ...flags,
      fragmentShader: /* glsl */ `
precision highp float;
varying vec2 vPos;
varying float vWave;
uniform vec2 poke;
uniform float open, alpha, time, px;
${NOISE}
void main() {
  float lit = ${white};
  vec3 black = vec3(0.012) + grain(time, px) * 0.014 + max(vWave, 0.0) * 0.16;
  vec3 pale = vec3(0.945, 0.925, 0.88) - abs(vWave) * 0.08;
  gl_FragColor = vec4(mix(black, pale, lit), alpha);
}`,
    }));
    this.ground = paint('smoothstep(0.0, 0.45, open * 1.9 - length(vPos - poke))');
    this.ground.renderOrder = 21;
    this.lid = paint('0.0');
    this.lid.renderOrder = 50;
    this.group.add(this.cut, this.ground, this.lid);
    this.group.visible = false;
  }

  place(yaw: number, elevation: number) {
    dirFrom(yaw, elevation, this.dir);
    this.group.position.copy(this.dir);
    this.group.lookAt(0, 0, 0);
    this.home.copy(this.group.quaternion);
  }

  /** Возвращает квадрат в начало сцены. */
  reset() {
    this.open = this.alpha = this.breath = this.world = this.lock = this.bend = this.speed = 0;
    this.size = 1;
    this.field = true;
    this.u.age.value = 9;
    this.group.visible = true;
  }

  // ---------- касание ----------

  /** Куда на квадрате пришлось касание, от -0,5 до 0,5. null: мимо. */
  at(x: number, y: number, cam: PerspectiveCamera, w: number, h: number): Point | null {
    const { ray, v } = this;
    ray.origin.setFromMatrixPosition(cam.matrixWorld);
    ray.direction.set((x / w) * 2 - 1, 1 - (y / h) * 2, 0.5).unproject(cam).sub(ray.origin).normalize();
    ray.applyMatrix4(this.group.matrixWorld.clone().invert());
    if (ray.direction.z >= 0) return null;
    ray.at(-ray.origin.z / ray.direction.z, v);
    const lx = v.x / this.box.x;
    const ly = v.y / this.box.y;
    return Math.abs(lx) <= 0.5 && Math.abs(ly) <= 0.5 ? [lx, ly] : null;
  }
  /** Углы на экране. null: не видно. */
  area(cam: PerspectiveCamera, w: number, h: number): Point[] | null {
    const out: Point[] = [];
    for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) {
      const v = this.v.set(x * this.box.x, y * this.box.y, 0).applyMatrix4(this.group.matrixWorld).project(cam);
      if (v.z > 1) return null;
      out.push([(v.x * 0.5 + 0.5) * w, (0.5 - v.y * 0.5) * h]);
    }
    return out;
  }
  poke([x, y]: Point, force: number) {
    this.u.poke.value.set(x, y);
    this.u.age.value = 0;
    this.u.force.value = force;
    this.speed += CFG.square.push * force * Math.E * 7;
  }

  update(dt: number, time: number, px: number, cam: PerspectiveCamera, hFov: number, screenH: number) {
    if (!this.group.visible) return;
    const n = Math.max(1, Math.ceil(dt / 0.02));
    for (let i = 0; i < n; i++) {
      this.speed += (-49 * this.bend - 14 * this.speed) * (dt / n);
      this.bend += this.speed * (dt / n);
    }
    this.u.age.value += dt;

    const far = CFG.square.distance;
    const lock = clamp(Math.max(this.lock, this.world), 0, 1);
    this.group.quaternion.copy(this.home).slerp(cam.quaternion, lock);
    forwardOf(cam.quaternion, this.v);
    this.group.position.copy(this.dir).lerp(this.v, lock).normalize().multiplyScalar(far);

    const high = 2 * far * Math.tan(degToRad(cam.fov / 2));
    const deg = Math.min(CFG.square.sizeDeg, hFov * 0.88);
    const full = 2 * far * Math.tan(degToRad(deg / 2)) * (1 + this.breath) * (1 - this.bend);
    const side = Math.max(full * this.size, (high * CFG.square.pixel) / screenH);
    this.box.set(lerp(side, high * cam.aspect * 1.03, this.world), lerp(side, high * 1.03, this.world));
    this.cut.scale.set(this.box.x, this.box.y, 1);
    this.ground.scale.copy(this.cut.scale);
    this.cut.visible = this.ground.visible = this.field;
    // Среди плоскостей чёрный квадрат меньше.
    const small = this.core * Math.sqrt(high * high * cam.aspect);
    this.lid.scale.setScalar(lerp(side, small, this.world));
    this.lid.visible = this.world > 0 || !this.field;

    this.u.open.value = this.open;
    this.u.alpha.value = this.alpha;
    this.u.time.value = time;
    this.u.px.value = px;
  }
}
