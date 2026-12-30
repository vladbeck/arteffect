// Мир с маревом и матовые крашеные пластины с мягкой тенью друг на друге. WebGL без библиотек. В шейдерах только ASCII.

const VERT = `
attribute vec3 aPos; attribute vec3 aNor; attribute vec3 aCol; attribute vec3 aMark;
uniform mat4 uBody; uniform mat4 uProj; uniform mat3 uTurn; uniform float uLit; uniform mediump float uDark;
varying vec3 vCol; varying vec3 vMark;
void main() {
  vMark = aMark;
  vec3 n = uTurn * aNor, p = uTurn * aPos;
  vec3 l = normalize(vec3(-0.9, 1.7, 2.6) - p);
  float wrap = (dot(n, l) + 0.45) / 1.45;
  float rest = (0.80 + 0.45) / 1.45;
  float sky = 0.5 + 0.5 * n.y;
  float shade = 0.36 + 0.60 * max(wrap, 0.0) / rest + 0.08 * sky;
  vCol = aCol * mix(mix(1.0, shade, uLit), uLit, uDark);
  gl_Position = uProj * (uBody * vec4(aPos, 1.0));
}`;
/** Откуда свет: слева сверху, со стороны зрителя. */
export const SUN = [-0.28, 0.53, 0.8], DARK = 0.42;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Шум, кисть и зерно из игры. */
const NOISE = `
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
}`;

const FRAG = `
precision highp float;
varying vec3 vCol; varying vec3 vMark;
uniform mediump float uDark; uniform float uTime; uniform float uPx;
${NOISE}
void main() {
  if (uDark > 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, vCol.r); return; }
  // vMark.z is the plate number, 0 is the black square: almost smooth, as in the game
  vec2 p = vMark.xy + vMark.z * vec2(17.0, 29.0);
  float own = step(0.5, vMark.z);
  float tooth = noise(p * vec2(1.1, 16.0)) * 0.6 + fbm(p * 2.6) * 0.8;
  vec3 c = vCol * mix(1.0, 0.9 + tooth * 0.13, own);
  c += grain(uTime, uPx) * mix(0.018, 0.09, own);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

/** Спириты: та же краска. vMark.z меньше нуля: мягкая тень, её сила в цвете. От -2 до -3: прозрачная краска, сила в дробной части. */
const SPIRIT_FRAG = `
precision highp float;
varying vec3 vCol; varying vec3 vMark;
uniform float uTime; uniform float uPx;
${NOISE}
void main() {
  if (vMark.z < -1.5) {
    float rub = noise(vMark.xy * vec2(1.1, 16.0)) * 0.6 + fbm(vMark.xy * 2.6) * 0.8, a = -2.0 - vMark.z;
    a *= mix(0.55 + rub * 0.65, 1.0, a);
    gl_FragColor = vec4(clamp(vCol, 0.0, 1.0) * a, a);
    return;
  }
  if (vMark.z < 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, vCol.r); return; }
  vec2 p = vMark.xy + vMark.z * vec2(17.0, 29.0);
  float tooth = noise(p * vec2(1.1, 16.0)) * 0.6 + fbm(p * 2.6) * 0.8;
  vec3 c = vCol * (0.9 + tooth * 0.13) + grain(uTime, uPx) * 0.09;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

/** Мир за объектом: кадр камеры, марево, кольца ряби, зерно, тающий белый лист. */
const RINGS = 8;
const WORLD_VERT = `
attribute vec3 aPos;
varying vec2 vUv;
void main() { vUv = aPos.xy * 0.5 + 0.5; gl_Position = vec4(aPos.xy, 0.0, 1.0); }`;
const WORLD_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uMap;
uniform vec4 uCrop; uniform vec4 uRing[${RINGS}]; uniform vec3 uPaper; uniform vec2 uSpot; uniform vec2 uShift;
uniform float uWide[${RINGS}]; uniform float uAspect; uniform float uTime; uniform float uPx; uniform float uReach; uniform float uHaze; uniform float uWhite; uniform float uGrain; uniform vec3 uHole;
${NOISE}
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0), uv = vUv, unit = vec2(uAspect, 1.0);
  if (uHaze > 0.001) {
    vec2 d = (p - uSpot) / uReach;
    float m = uHaze * exp(-dot(d, d) * 1.6);
    vec2 n = vec2(fbm(p * 9.0 + vec2(0.0, -uTime * 0.35)), fbm(p * 9.0 + vec2(31.0, -uTime * 0.3))) - 0.5;
    uv += n * m * 0.045 / unit;
  }
  for (int i = 0; i < ${RINGS}; i++) {
    if (uRing[i].w <= 0.0) continue;
    vec2 d = p - uRing[i].xy;
    float len = length(d), w = (len - uRing[i].z) / uWide[i];
    uv += d / max(len, 0.001) * sin(w * 2.2) * exp(-w * w) * uRing[i].w / unit;
  }
  // beyond the edge the picture goes on as a reflection
  uv = 1.0 - abs(mod(uv + uShift, 2.0) - 1.0);
  vec3 c = texture2D(uMap, uCrop.xy + clamp(vec2(uv.x, 1.0 - uv.y), 0.001, 0.999) * uCrop.zw).rgb;
  // edges are darkened exactly as in the intro
  float shade = smoothstep(0.42, 0.0, vUv.y) * 0.62 + smoothstep(0.84, 1.0, vUv.y) * 0.5;
  c *= (1.0 - shade) * (1.0 - 0.22 * smoothstep(0.25, 0.75, length(p)));
  // a square window in the dark: half sides and canvas height
  vec2 rim = clamp((uHole.xy - abs(p)) * uHole.z + 0.5, 0.0, 1.0);
  c = mix(vec3(0.043, 0.039, 0.039), c, rim.x * rim.y);
  c = mix(c, uPaper, uWhite);
  c += grain(uTime, uPx) * uGrain;
  gl_FragColor = vec4(c, 1.0);
}`;

const ONE = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], PLAIN = { body: ONE, proj: ONE, turn: [1, 0, 0, 0, 1, 0, 0, 0, 1], lit: 0 };

export class View3d {
  #gl; #at = {}; #air = {}; #soul = {}; #spirits; #plates; #world; #buf; #data = new Float32Array(0); #lost = false;
  #eye = null; #image = null; #fresh = true; #calls = false;

  /** Бросает ошибку, если WebGL нет. */
  constructor(canvas) {
    this.canvas = canvas;
    this.#gl = canvas.getContext('webgl', { alpha: false, antialias: true, stencil: true, powerPreference: 'high-performance' });
    if (!this.#gl) throw new Error('no webgl');
    this.#setup();
    // iPhone может забрать контекст, пока страница в фоне.
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.#lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.#setup(); this.#lost = false; });
  }

  #program(vert, frag, names) {
    const g = this.#gl, p = g.createProgram(), at = {};
    for (const [type, text] of [[g.VERTEX_SHADER, vert], [g.FRAGMENT_SHADER, frag]]) {
      const s = g.createShader(type);
      g.shaderSource(s, text); g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(s));
      g.attachShader(p, s);
    }
    ['aPos', 'aNor', 'aCol', 'aMark'].forEach((n, i) => g.bindAttribLocation(p, i, n));
    g.linkProgram(p);
    for (const n of names) at[n] = g.getUniformLocation(p, n);
    return [p, at];
  }

  #setup() {
    const g = this.#gl;
    [this.#plates, this.#at] = this.#program(VERT, FRAG, ['uBody', 'uProj', 'uTurn', 'uLit', 'uDark', 'uTime', 'uPx']);
    [this.#spirits, this.#soul] = this.#program(VERT, SPIRIT_FRAG, ['uBody', 'uProj', 'uTurn', 'uLit', 'uDark', 'uTime', 'uPx']);
    [this.#world, this.#air] = this.#program(WORLD_VERT, WORLD_FRAG, ['uMap', 'uCrop', 'uRing', 'uWide', 'uPaper', 'uSpot', 'uShift', 'uAspect', 'uTime', 'uPx', 'uReach', 'uHaze', 'uWhite', 'uGrain', 'uHole']);
    this.#buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, this.#buf);
    for (let i = 0; i < 4; i++) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 3, g.FLOAT, false, 48, i * 12); }
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
    g.enable(g.DEPTH_TEST);
    g.clearColor(0, 0, 0, 1);
    this.#fresh = true;
  }

  /** Откуда мир: видео камеры или фото. */
  look(eye) {
    if (this.#eye === eye) return;
    this.#eye = eye; this.#fresh = true; this.#image = eye.image;
    if (eye.still) {
      // Большое фото телефону и компьютеру ни к чему.
      const k = Math.min(1, 2048 / Math.max(eye.w, eye.h)), c = document.createElement('canvas');
      c.width = Math.round(eye.w * k); c.height = Math.round(eye.h * k);
      c.getContext('2d').drawImage(eye.image, 0, 0, c.width, c.height);
      this.#image = c;
    } else if (eye.image.requestVideoFrameCallback) {
      this.#calls = true;
      const next = () => { this.#fresh = true; if (this.#eye === eye) eye.image.requestVideoFrameCallback(next); };
      eye.image.requestVideoFrameCallback(next);
    }
  }

  /** Кадр берётся, только когда камера дала новый. */
  #frame() {
    const g = this.#gl, eye = this.#eye;
    if (!eye.still && eye.image.readyState < 2) return;
    if (!this.#fresh && (eye.still || this.#calls)) return;
    g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, this.#image);
    this.#fresh = false;
  }

  size(w, h) { if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; } }
  clear() { const g = this.#gl; if (!this.#lost) g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT | g.STENCIL_BUFFER_BIT); }

  /**
   * plates из Sculpture.place(). Матрицы по столбцам.
   * world: { crop, shift, paper, white, grain, time, px, air }: кадр, взгляд мыши, белый лист, зерно, воздух из Hang.air().
   */
  draw(plates, { body, proj, turn, lit }, world) {
    if (this.#lost) return;
    const g = this.#gl, total = plates.reduce((s, p) => s + p.poly.length, 0);
    // Пластины, их лица ещё раз и тени: каждая на каждой под ней, с запасом.
    const need = (6 + total * 15 + total * 9 * plates.length) * 12;
    if (this.#data.length < need) this.#data = new Float32Array(need);
    const d = this.#data;
    let n = 0;
    const none = [0, 0, 0];
    const put = (v, m, c, k = none) => { d[n++] = v[0]; d[n++] = v[1]; d[n++] = v[2]; d[n++] = m[0]; d[n++] = m[1]; d[n++] = m[2]; d[n++] = c[0]; d[n++] = c[1]; d[n++] = c[2]; d[n++] = k[0]; d[n++] = k[1]; d[n++] = k[2]; };
    for (const v of [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, -1, 0], [1, 1, 0], [-1, 1, 0]]) put(v, none, none);
    for (const p of plates) {
      const col = p.rgb.map((v) => v / 255), { front: F, back: B, normal: N } = p, M = N.map((v) => -v), L = F.length, K = p.mark;
      for (let i = 1; i < L - 1; i++) { put(F[0], N, col, K[0]); put(F[i], N, col, K[i]); put(F[i + 1], N, col, K[i + 1]); put(B[0], M, col, K[0]); put(B[i + 1], M, col, K[i + 1]); put(B[i], M, col, K[i]); }
      for (let i = 0; i < L; i++) {
        const a = F[i], b = F[(i + 1) % L], e = B[i], f = B[(i + 1) % L], q = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        // Бок смотрит наружу: ребро на нормаль пластины.
        const s = [q[1] * N[2] - q[2] * N[1], q[2] * N[0] - q[0] * N[2], q[0] * N[1] - q[1] * N[0]], l = Math.hypot(...s) || 1, m = [s[0] / l, s[1] / l, s[2] / l];
        const u = K[i], w = K[(i + 1) % L];
        put(a, m, col, u); put(e, m, col, u); put(b, m, col, w); put(b, m, col, w); put(e, m, col, u); put(f, m, col, w);
      }
    }
    const solid = n / 12, falls = [];
    // Свет стоит на месте, поэтому в осях объекта он поворачивается навстречу.
    const sun = [0, 3, 6].map((k) => turn[k] * SUN[0] + turn[k + 1] * SUN[1] + turn[k + 2] * SUN[2]);
    for (const p of plates) {
      const face = n / 12;
      for (let i = 1; i < p.front.length - 1; i++) { put(p.front[0], p.normal, sun); put(p.front[i], p.normal, sun); put(p.front[i + 1], p.normal, sun); }
      const from = n / 12;
      for (const q of plates) if (q.layer > p.layer) this.#shadow(q, p, sun, put);
      if (n / 12 > from) falls.push([face, from - face, from, n / 12 - from]);
    }
    g.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.clear();
    g.bufferData(g.ARRAY_BUFFER, d.subarray(0, n), g.DYNAMIC_DRAW);
    this.#paintWorld(world);
    g.useProgram(this.#plates);
    g.uniform1f(this.#at.uTime, world.time); g.uniform1f(this.#at.uPx, world.px);
    g.uniformMatrix4fv(this.#at.uBody, false, body); g.uniformMatrix4fv(this.#at.uProj, false, proj);
    g.uniformMatrix3fv(this.#at.uTurn, false, turn); g.uniform1f(this.#at.uLit, lit);
    g.uniform1f(this.#at.uDark, 0);
    g.drawArrays(g.TRIANGLES, 6, solid - 6);
    if (!falls.length || lit <= 0) return;
    // Тень ложится только на видимую часть своей пластины: её отмечает трафарет.
    g.enable(g.STENCIL_TEST); g.depthMask(false); g.uniform1f(this.#at.uDark, 1);
    falls.forEach(([a, na, b, nb], i) => {
      g.colorMask(false, false, false, false); g.depthFunc(g.LEQUAL); g.stencilFunc(g.ALWAYS, i + 1, 255); g.stencilOp(g.KEEP, g.KEEP, g.REPLACE);
      g.drawArrays(g.TRIANGLES, a, na);
      g.colorMask(true, true, true, true); g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendFuncSeparate(g.ZERO, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE);
      g.stencilFunc(g.EQUAL, i + 1, 255); g.stencilOp(g.KEEP, g.KEEP, g.KEEP);
      g.drawArrays(g.TRIANGLES, b, nb);
      g.disable(g.BLEND); g.enable(g.DEPTH_TEST);
    });
    g.disable(g.STENCIL_TEST); g.depthMask(true); g.depthFunc(g.LESS);
  }

  /** Спириты поверх готовых пластин, с той же глубиной, одним вызовом. list: по 12 чисел на вершину, как у пластин. */
  spirits(list, { body, proj, turn, lit }, { time, px }) {
    if (this.#lost || !list.length) return;
    const g = this.#gl, at = this.#soul;
    g.useProgram(this.#spirits);
    g.uniform1f(at.uTime, time); g.uniform1f(at.uPx, px); g.uniform1f(at.uLit, lit); g.uniform1f(at.uDark, 0);
    g.uniformMatrix4fv(at.uBody, false, body); g.uniformMatrix4fv(at.uProj, false, proj); g.uniformMatrix3fv(at.uTurn, false, turn);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(list), g.DYNAMIC_DRAW);
    g.enable(g.BLEND); g.blendFuncSeparate(g.ONE, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE);
    g.drawArrays(g.TRIANGLES, 0, list.length / 12);
    g.disable(g.BLEND);
  }

  #paintWorld({ crop, shift, paper, white, grain, hole = [9, 9], time, px, air }) {
    const g = this.#gl, a = this.#air, rings = new Float32Array(RINGS * 4), wide = new Float32Array(RINGS).fill(1);
    air.rings.slice(-RINGS).forEach((r, i) => { rings.set([r.at[0], r.at[1], r.radius, r.force], i * 4); wide[i] = r.wide; });
    g.useProgram(this.#world);
    this.#frame();
    g.uniform1i(a.uMap, 0); g.uniform4fv(a.uCrop, crop); g.uniform4fv(a.uRing, rings); g.uniform1fv(a.uWide, wide);
    g.uniform3fv(a.uPaper, paper); g.uniform2fv(a.uSpot, air.spot); g.uniform2fv(a.uShift, shift);
    g.uniform1f(a.uAspect, this.canvas.width / this.canvas.height); g.uniform1f(a.uTime, time); g.uniform1f(a.uPx, px);
    g.uniform1f(a.uReach, air.reach); g.uniform1f(a.uHaze, air.haze); g.uniform1f(a.uWhite, white); g.uniform1f(a.uGrain, grain); g.uniform3f(a.uHole, hole[0], hole[1], this.canvas.height);
    g.disable(g.DEPTH_TEST);
    g.drawArrays(g.TRIANGLES, 0, 6);
    g.enable(g.DEPTH_TEST);
  }

  /** Только мир, без объекта. */
  world(world) { this.draw([], PLAIN, world); }

  /** Тень пластины q на лице p: контур, сдвинутый вдоль света, с мягкой каймой. */
  #shadow(q, p, sun, put) {
    const N = p.normal, down = dot(N, sun);
    if (down < 0.1) return;
    let far = 0;
    const at = q.front.map((v) => { const s = Math.max(0, dot(N, [v[0] - p.front[0][0], v[1] - p.front[0][1], v[2] - p.front[0][2]]) / down); far += s; return [v[0] - sun[0] * s, v[1] - sun[1] * s, v[2] - sun[2] * s]; });
    const L = at.length, edge = at.map((a, i) => { const b = at[(i + 1) % L], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l, l]; });
    const soft = Math.min(0.04, 0.003 + (far / L) * 0.16), round = edge.reduce((s, e) => s + e[2], 0);
    // Половина ширины фигуры: у тонкой линии тень бледнее, а кайма внутрь не выворачивается.
    const area = Math.abs(at.reduce((s, v, i) => { const b = at[(i + 1) % L]; return s + v[0] * b[1] - b[0] * v[1]; }, 0)) / 2, slim = area / (round || 1), inner = Math.min(soft, slim * 0.9), dark = DARK * Math.min(1, slim / soft + 0.15);
    const ring = (d) => at.map((v, i) => { const a = edge[(i + L - 1) % L], b = edge[i], k = d / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [v[0] + (a[0] + b[0]) * k, v[1] + (a[1] + b[1]) * k, v[2]]; });
    const I = ring(-inner), O = ring(soft), on = [dark, 0, 0], off = [0, 0, 0];
    for (let i = 1; i < L - 1; i++) { put(I[0], N, on); put(I[i], N, on); put(I[i + 1], N, on); }
    for (let i = 0; i < L; i++) { const j = (i + 1) % L; put(I[i], N, on); put(O[i], N, off); put(I[j], N, on); put(I[j], N, on); put(O[i], N, off); put(O[j], N, off); }
  }
}
