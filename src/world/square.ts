import {
  CircleGeometry, Color, Group, Mesh, PlaneGeometry, ShaderMaterial, Shape, ShapeGeometry, Vector3,
  type BufferGeometry,
} from 'three';
import { CFG } from '../config';
import { degToRad, dirFrom, smoothstep } from '../util';
import { NOISE } from './glsl';
import { CUT, INSIDE } from './memory';

/** Чёрный квадрат. Вырезает трафарет, сквозь который видно прошлое. */
export class Square {
  readonly group = new Group();
  readonly dir = new Vector3();
  yaw = 0;
  /** 0 чёрный, 1 прозрачный. */
  open = 0;
  /** 1 полный размер, 0 точка. */
  size = 1;
  alpha = 0;
  private readonly cut: Mesh;
  private readonly lid: Mesh;
  private readonly u = {
    open: { value: 0 }, alpha: { value: 0 }, time: { value: 0 }, px: { value: 2 }, edge: { value: 1 },
  };

  constructor() {
    const geo = new PlaneGeometry(1, 1);
    this.cut = new Mesh(geo, new ShaderMaterial({
      ...CUT,
      colorWrite: false, depthTest: false, depthWrite: false, transparent: true,
      vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }',
    }));
    this.cut.renderOrder = 20;
    this.lid = new Mesh(geo, new ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, uniforms: this.u,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float open, alpha, time, px, edge;
${NOISE}
void main() {
  vec2 d = min(vUv, 1.0 - vUv);
  vec2 s = smoothstep(vec2(0.0), vec2(0.2), d + (fbm(vUv * 5.0) - 0.5) * 0.06);
  float rim = 1.0 - s.x * s.y;
  float thin = smoothstep(0.0, 1.0, open * 1.7 - fbm(vUv * 3.0) * 0.7);
  float a = max(1.0 - thin, rim * rim * 0.42 * edge);
  vec3 c = vec3(0.012) + grain(time, px) * 0.014;
  gl_FragColor = vec4(c, a * alpha);
}`,
    }));
    this.lid.renderOrder = 50;
    this.group.add(this.cut, this.lid);
    this.group.visible = false;
  }

  place(yaw: number, elevation: number) {
    this.yaw = yaw;
    dirFrom(yaw, elevation, this.dir);
    this.group.position.copy(this.dir).multiplyScalar(CFG.square.distance);
    this.group.lookAt(0, 0, 0);
  }

  update(time: number, px: number, hFov: number) {
    const deg = Math.min(CFG.square.sizeDeg, hFov * 0.88);
    const s = 2 * CFG.square.distance * Math.tan(degToRad(deg / 2));
    this.group.scale.setScalar(Math.max(s * this.size, 0.0001));
    this.cut.visible = this.open > 0;
    this.u.open.value = this.open;
    this.u.alpha.value = this.alpha;
    this.u.time.value = time;
    this.u.px.value = px;
    this.u.edge.value = smoothstep(this.size, 0.1, 0.6);
  }
}

/** Тот, кто стоит в прошлом. Рисуется только внутри квадрата. */
export class Figure {
  readonly group = new Group();
  pose = 0;
  private readonly head: Mesh;
  private readonly bar: Mesh;
  private readonly body = new Group();
  private readonly u = {
    color: { value: new Color(0.085, 0.078, 0.068) }, time: { value: 0 }, px: { value: 2 }, ground: { value: 0 },
  };

  constructor() {
    const mat = new ShaderMaterial({
      ...INSIDE,
      transparent: true, depthTest: false, depthWrite: false, uniforms: this.u,
      vertexShader: 'varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: /* glsl */ `
precision highp float;
varying float vY;
uniform vec3 color;
uniform float time, px, ground;
${NOISE}
void main() {
  float a = 0.95 * smoothstep(ground - 0.2, ground + 4.5, vY);
  gl_FragColor = vec4(color + grain(time, px) * 0.08, a);
}`,
    });
    const add = (g: BufferGeometry, to: Group, order: number) => {
      const m = new Mesh(g, mat);
      m.renderOrder = 40 + order;
      to.add(m);
      return m;
    };
    // Не человек, а то, что занимает его место: клин, косое плечо, планка и полукруг.
    const wedge = new Shape();
    wedge.moveTo(-0.32, 0);
    wedge.lineTo(0.5, 0);
    wedge.lineTo(1.25, 14.1);
    wedge.lineTo(-1.35, 15.3);
    wedge.closePath();
    add(new ShapeGeometry(wedge), this.body, 0);
    const slat = new Shape();
    slat.moveTo(-0.2, 0);
    slat.lineTo(0.2, 0);
    slat.lineTo(0.14, -9.6);
    slat.lineTo(-0.1, -9.6);
    slat.closePath();
    this.bar = add(new ShapeGeometry(slat), this.body, 0.1);
    this.bar.position.set(1.85, 13.6, 0);
    this.head = add(new CircleGeometry(0.92, 40, 0, Math.PI), this.body, 0.2);
    this.group.add(this.body);
    this.group.visible = false;
  }

  /** Четыре стойки. Разница между ними небольшая. */
  setPose(n: number, squareYaw: number) {
    this.pose = n;
    const poses = [
      { yaw: -4.2, scale: 1, lean: 0, bar: 0.03, head: [-0.1, 15.75, 0.12], turn: 1 },
      { yaw: 3.4, scale: 1.02, lean: 0.02, bar: 0.06, head: [0.25, 15.7, -0.5], turn: -1 },
      { yaw: 0.6, scale: 1.14, lean: -0.03, bar: -0.05, head: [-0.7, 15.9, 0.85], turn: 1 },
      { yaw: -1.2, scale: 1.3, lean: 0, bar: 0.17, head: [0.1, 15.85, 0], turn: 1 },
    ];
    const p = poses[Math.min(n, poses.length - 1)];
    const yaw = squareYaw + p.yaw;
    dirFrom(yaw, 0, this.group.position).multiplyScalar(80);
    this.group.position.y = -3.6;
    this.u.ground.value = -3.6;
    this.group.rotation.y = degToRad(-yaw);
    this.group.scale.setScalar(p.scale);
    this.body.scale.x = p.turn;
    this.bar.rotation.z = p.bar;
    this.head.position.set(p.head[0], p.head[1], 0);
    this.head.rotation.z = p.head[2];
    this.body.rotation.z = p.lean;
  }

  update(time: number, px: number) {
    this.u.time.value = time;
    this.u.px.value = px;
  }
}
