import { Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector3, Vector4, type Texture } from 'three';
import type { Eye } from '../input/camera';
import { CFG } from '../config';
import { visibleRect } from '../util';
import { FULLSCREEN_VERT, NOISE } from './glsl';

/** Изображение камеры на весь экран: искажение воздуха, вытекание цвета, холод, зерно. */
export class Backdrop {
  readonly mesh: Mesh;
  readonly u = {
    map: { value: null as Texture | null },
    crop: { value: new Vector4(0, 0, 1, 1) },
    aspect: { value: 1 },
    time: { value: 0 },
    px: { value: 2 },
    /** Где на экране объект (в высотах экрана от центра). */
    spot: { value: new Vector2() },
    spotSize: { value: 0.3 },
    haze: { value: 0 },
    /** 0 обычный цвет, 1 цвет вытек. */
    drain: { value: 0 },
    drainPull: { value: 0 },
    drainDir: { value: new Vector2(0, 1) },
    hue: { value: new Vector2(0, 1) },
    cool: { value: 0 },
    grit: { value: 0 },
    /** Рябь от касаний: место (как у spot) и возраст 0..1. */
    taps: { value: [0, 1, 2].map(() => new Vector3(0, 0, 1)) },
    force: { value: CFG.touch.ripple.force },
  };
  private turn = 0;

  constructor() {
    const mat = new ShaderMaterial({
      uniforms: this.u,
      depthTest: false,
      depthWrite: false,
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D map;
uniform vec4 crop;
uniform vec2 spot, hue, drainDir;
uniform vec3 taps[3];
uniform float force;
uniform float aspect, time, px, spotSize, haze, drain, drainPull, cool, grit;
${NOISE}
vec3 eye(vec2 p) { return texture2D(map, crop.xy + clamp(p, 0.001, 0.999) * crop.zw).rgb; }
float inHue(vec3 c) {
  float mx = max(c.r, max(c.g, c.b)), d = mx - min(c.r, min(c.g, c.b));
  if (d < 0.02) return 0.0;
  float h = mx == c.r ? (c.g - c.b) / d : mx == c.g ? (c.b - c.r) / d + 2.0 : (c.r - c.g) / d + 4.0;
  h = fract(h / 6.0);
  float mid = hue.x, half_ = hue.y;
  float dist = abs(fract(h - mid + 0.5) - 0.5);
  return (1.0 - smoothstep(half_, half_ + 0.045, dist)) * smoothstep(0.1, 0.25, d / mx);
}
void main() {
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 uv = vUv;
  if (haze > 0.001) {
    vec2 d = (p - spot) / spotSize;
    float m = haze * exp(-dot(d, d) * 1.6);
    vec2 n = vec2(fbm(p * 9.0 + vec2(0.0, -time * 0.35)), fbm(p * 9.0 + vec2(31.0, -time * 0.3))) - 0.5;
    uv += n * m * 0.045 / vec2(aspect, 1.0);
  }
  for (int i = 0; i < 3; i++) {
    float age = taps[i].z;
    if (age >= 1.0) continue;
    vec2 d = p - taps[i].xy;
    float len = length(d);
    float w = (len - age * 0.3) / 0.045;
    uv += d / max(len, 0.001) * sin(w * 2.2) * exp(-w * w) * (1.0 - age) * (1.0 - age) * force / vec2(aspect, 1.0);
  }
  vec3 c = eye(uv);
  if (drain > 0.001) {
    float reach = smoothstep(0.0, 0.35, drain * 1.5 - length(p));
    float own = inHue(c);
    float grey = luma(c);
    vec3 rest = mix(c, vec3(grey), own * reach);
    vec3 flow = vec3(0.0);
    for (int i = 1; i <= 7; i++) {
      float k = (float(i) - hash(gl_FragCoord.xy + float(i) * 7.0 + fract(time) * 91.0)) / 7.0;
      vec2 o = drainDir * k * drainPull * 0.5;
      o += (fbm(p * 7.0 + k * 3.0) - 0.5) * 0.05 * k;
      vec3 s = eye(uv - o / vec2(aspect, 1.0));
      flow += (s - luma(s)) * inHue(s) * (1.0 - k * 0.7);
    }
    c = rest + flow * 0.2 * reach * (1.0 - smoothstep(0.35, 1.0, drainPull));
  }
  float g = luma(c);
  c = mix(c, vec3(g) * vec3(0.88, 0.99, 1.08), cool * 0.5);
  c = mix(c, c * vec3(0.9, 0.98, 1.06), cool);
  c = (c - 0.5) * (1.0 - cool * 0.08) + 0.5;
  float shade = smoothstep(0.42, 0.0, vUv.y) * 0.62 + smoothstep(0.84, 1.0, vUv.y) * 0.5;
  c *= 1.0 - shade;
  c *= 1.0 - 0.22 * smoothstep(0.25, 0.75, length(p));
  c += grain(time, px) * (0.035 + grit * 0.075);
  gl_FragColor = vec4(c, 1.0);
}`,
    });
    this.mesh = new Mesh(new PlaneGeometry(2, 2), mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 0;
  }

  /** Рябь в точке экрана (доли ширины и высоты). */
  ripple(x: number, y: number) {
    this.u.taps.value[this.turn++ % 3].set((x - 0.5) * this.u.aspect.value, 0.5 - y, 0.04);
  }
  age(dt: number) {
    for (const t of this.u.taps.value) t.z = Math.min(1, t.z + dt / CFG.touch.ripple.time);
  }

  fit(eye: Eye, aspect: number) {
    const r = visibleRect(eye.width, eye.height, aspect);
    this.u.crop.value.set(r.x / eye.width, r.y / eye.height, r.w / eye.width, r.h / eye.height);
    this.u.aspect.value = aspect;
    this.u.map.value = eye.texture;
    return r.h / eye.height;
  }

  setHue([lo, hi]: [number, number]) {
    const width = (hi - lo + 360) % 360;
    this.u.hue.value.set((((lo + width / 2) % 360) + 360) / 360 % 1, width / 720);
  }
}
