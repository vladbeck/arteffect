// Матовые пластины с мягкой тенью друг на друге, на прозрачном холсте. WebGL без библиотек. В шейдерах только ASCII.

const VERT = `
attribute vec3 aPos; attribute vec3 aNor; attribute vec3 aCol;
uniform mat4 uBody; uniform mat4 uProj; uniform mat3 uTurn; uniform float uLit; uniform mediump float uDark;
varying vec3 vCol;
void main() {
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
const SUN = [-0.28, 0.53, 0.8], DARK = 0.42;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const FRAG = `
precision mediump float;
varying vec3 vCol; uniform mediump float uDark;
void main() { gl_FragColor = uDark > 0.5 ? vec4(0.0, 0.0, 0.0, vCol.r) : vec4(min(vCol, 1.0), 1.0); }`;

export class View3d {
  #gl; #at = {}; #buf; #data = new Float32Array(0); #lost = false;

  /** Бросает ошибку, если WebGL нет. */
  constructor(canvas) {
    this.canvas = canvas;
    this.#gl = canvas.getContext('webgl', { alpha: true, antialias: true, stencil: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!this.#gl) throw new Error('no webgl');
    this.#setup();
    // iPhone может забрать контекст, пока страница в фоне.
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.#lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.#setup(); this.#lost = false; });
  }

  #setup() {
    const g = this.#gl, p = g.createProgram();
    for (const [type, text] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]]) {
      const s = g.createShader(type);
      g.shaderSource(s, text); g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(s));
      g.attachShader(p, s);
    }
    g.linkProgram(p); g.useProgram(p);
    this.#buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, this.#buf);
    ['aPos', 'aNor', 'aCol'].forEach((n, i) => { const a = g.getAttribLocation(p, n); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 3, g.FLOAT, false, 36, i * 12); });
    for (const n of ['uBody', 'uProj', 'uTurn', 'uLit', 'uDark']) this.#at[n] = g.getUniformLocation(p, n);
    g.enable(g.DEPTH_TEST);
    g.clearColor(0, 0, 0, 0);
  }

  size(w, h) { if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; } }
  clear() { const g = this.#gl; if (!this.#lost) g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT | g.STENCIL_BUFFER_BIT); }

  /** plates из Sculpture.place(). Матрицы по столбцам. */
  draw(plates, { body, proj, turn, lit }) {
    if (this.#lost) return;
    const g = this.#gl, total = plates.reduce((s, p) => s + p.poly.length, 0);
    // Пластины, их лица ещё раз и тени: каждая на каждой под ней, с запасом.
    const need = (total * 15 + total * 9 * plates.length) * 9;
    if (this.#data.length < need) this.#data = new Float32Array(need);
    const d = this.#data;
    let n = 0;
    const put = (v, m, c) => { d[n++] = v[0]; d[n++] = v[1]; d[n++] = v[2]; d[n++] = m[0]; d[n++] = m[1]; d[n++] = m[2]; d[n++] = c[0]; d[n++] = c[1]; d[n++] = c[2]; };
    for (const p of plates) {
      const col = p.rgb.map((v) => v / 255), { front: F, back: B, normal: N } = p, M = N.map((v) => -v), L = F.length;
      for (let i = 1; i < L - 1; i++) { put(F[0], N, col); put(F[i], N, col); put(F[i + 1], N, col); put(B[0], M, col); put(B[i + 1], M, col); put(B[i], M, col); }
      for (let i = 0; i < L; i++) {
        const a = F[i], b = F[(i + 1) % L], e = B[i], f = B[(i + 1) % L], q = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        // Бок смотрит наружу: ребро на нормаль пластины.
        const s = [q[1] * N[2] - q[2] * N[1], q[2] * N[0] - q[0] * N[2], q[0] * N[1] - q[1] * N[0]], l = Math.hypot(...s) || 1, m = [s[0] / l, s[1] / l, s[2] / l];
        put(a, m, col); put(e, m, col); put(b, m, col); put(b, m, col); put(e, m, col); put(f, m, col);
      }
    }
    const solid = n / 9, falls = [];
    // Свет стоит на месте, поэтому в осях объекта он поворачивается навстречу.
    const sun = [0, 3, 6].map((k) => turn[k] * SUN[0] + turn[k + 1] * SUN[1] + turn[k + 2] * SUN[2]);
    for (const p of plates) {
      const face = n / 9;
      for (let i = 1; i < p.front.length - 1; i++) { put(p.front[0], p.normal, sun); put(p.front[i], p.normal, sun); put(p.front[i + 1], p.normal, sun); }
      const from = n / 9;
      for (const q of plates) if (q.layer > p.layer) this.#shadow(q, p, sun, put);
      if (n / 9 > from) falls.push([face, from - face, from, n / 9 - from]);
    }
    g.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.clear();
    g.uniformMatrix4fv(this.#at.uBody, false, body); g.uniformMatrix4fv(this.#at.uProj, false, proj);
    g.uniformMatrix3fv(this.#at.uTurn, false, turn); g.uniform1f(this.#at.uLit, lit);
    g.bufferData(g.ARRAY_BUFFER, d.subarray(0, n), g.DYNAMIC_DRAW);
    g.uniform1f(this.#at.uDark, 0);
    g.drawArrays(g.TRIANGLES, 0, solid);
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
