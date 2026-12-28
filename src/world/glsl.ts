/** Внутри шейдеров только ASCII: Safari может отвергнуть кириллицу даже в комментариях. */
export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export const NOISE = /* glsl */ `
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.13 + 7.1) * 0.3 + noise(p * 4.31 + 3.7) * 0.15; }
float grain(float t, float px) {
  vec2 c = floor(gl_FragCoord.xy / px);
  float f = floor(t * 14.0);
  return hash(c + vec2(f * 17.0 - floor(f * 17.0 / 911.0) * 911.0, f * 31.0 - floor(f * 31.0 / 773.0) * 773.0)) - 0.5;
}
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }`;

/** Волна по чёрному квадрату, как по тяжёлой воде. q: точка квадрата. Нужны uniform poke, age, force и varying vWave. */
export const WAVE = /* glsl */ `
  vec2 d = q.xy - poke;
  float far = length(d);
  float front = age * 1.5;
  vWave = sin((far - front) * 15.0) * exp(-far * 1.1 - age * 1.5) * smoothstep(front + 0.02, front - 0.22, far) * force;
  q.xy += d / max(far, 0.001) * vWave * 0.035;`;
