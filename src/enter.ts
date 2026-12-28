import { CFG } from './config';
import { clamp, lerp, smoothstep } from './util';
import { NOISE, WAVE } from './world/glsl';

/** Секунды: волна по квадрату, рост на весь экран. FADE: темнота тает, мс. */
const RIPPLE = 0.8;
const GROW = 1.2;
const FADE = 2200;
/** Сетка квадрата: по ней идёт волна. */
const CELLS = 40;

const VERT = /* glsl */ `
attribute vec2 spot;
uniform vec2 poke, mid, field;
uniform float age, force, side;
varying float vWave;
void main() {
  vec2 q = spot;
${WAVE}
  vec2 at = (mid + vec2(q.x, -q.y) * side) / field * 2.0 - 1.0;
  gl_Position = vec4(at.x, -at.y, 0.0, 1.0);
}`;
const FRAG = /* glsl */ `
precision highp float;
varying float vWave;
uniform float time, px;
${NOISE}
void main() {
  gl_FragColor = vec4(vec3(0.043, 0.039, 0.039) + grain(time, px) * 0.014 + max(vWave, 0.0) * 0.16, 1.0);
}`;

type Draw = (v: { x: number; y: number; side: number; age: number; force: number; poke: number[] }) => void;

/** Холст с чёрным квадратом поверх страницы. Создаётся заранее: сборка шейдера не должна задержать отклик. */
let ready: { canvas: HTMLCanvasElement; gl: WebGLRenderingContext; draw: Draw } | null = null;

export function prepareEnter() {
  if (ready) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'wave';
  const gl = canvas.getContext('webgl', { antialias: true });
  if (!gl) return;
  const prog = gl.createProgram()!;
  for (const [type, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, text);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const grid: number[] = [];
  const at = (i: number) => i / CELLS - 0.5;
  for (let i = 0; i < CELLS; i++)
    for (let j = 0; j < CELLS; j++)
      grid.push(at(i), at(j), at(i + 1), at(j), at(i), at(j + 1), at(i + 1), at(j), at(i + 1), at(j + 1), at(i), at(j + 1));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW);
  const spot = gl.getAttribLocation(prog, 'spot');
  gl.enableVertexAttribArray(spot);
  gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(prog, name);
  const [poke, mid, field, age, force, side, time, px] = ['poke', 'mid', 'field', 'age', 'force', 'side', 'time', 'px'].map(u);
  const draw: Draw = (v) => {
    const k = Math.min(devicePixelRatio, CFG.maxPixelRatio);
    const [w, h] = [Math.round(innerWidth * k), Math.round(innerHeight * k)];
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(poke, v.poke[0], v.poke[1]);
    gl.uniform2f(mid, v.x, v.y);
    gl.uniform2f(field, innerWidth, innerHeight);
    gl.uniform1f(age, v.age);
    gl.uniform1f(force, v.force);
    gl.uniform1f(side, v.side);
    gl.uniform1f(time, v.age);
    gl.uniform1f(px, k);
    gl.drawArrays(gl.TRIANGLES, 0, grid.length / 2);
  };
  ready = { canvas, gl, draw };
}

/** Квадрат отходит от пальца назад. Та же пружина, что у квадрата во вступлении. */
function spring() {
  let bend = 0;
  let speed = CFG.square.push * Math.E * 7;
  return (dt: number) => {
    for (let i = 0; i < 3; i++) {
      speed += (-49 * bend - 14 * speed) * (dt / 3);
      bend += speed * (dt / 3);
    }
    return bend;
  };
}

/** Волна, которая идёт сейчас: новая её сменяет. */
let calm = () => {};

/** Волна по квадрату на странице, сам он остаётся на месте. Страница под ним может ехать. */
export function ripple(square: SVGElement, poke: number[]) {
  calm();
  prepareEnter();
  const wave = ready;
  if (!wave) return;
  const push = spring();
  let t = 0;
  let last = performance.now();
  let id = 0;
  const draw = (dt: number) => {
    t += dt;
    const r = square.getBoundingClientRect();
    const side = r.width * (1 - push(dt));
    wave.draw({ x: r.left + r.width / 2, y: r.top + r.height / 2, side, age: t, poke, force: 1 - smoothstep(t, RIPPLE * 0.6, RIPPLE * 1.5) });
  };
  const frame = (now: number) => {
    draw(Math.min(Math.max(now - last, 0) / 1000, 0.05));
    last = now;
    if (t < RIPPLE * 1.5) id = requestAnimationFrame(frame);
    else calm();
  };
  calm = () => {
    cancelAnimationFrame(id);
    wave.canvas.remove();
    square.style.visibility = '';
    calm = () => {};
  };
  draw(0);
  document.body.append(wave.canvas);
  square.style.visibility = 'hidden';
  id = requestAnimationFrame(frame);
}

/**
 * Касание чёрного квадрата, как первое во вступлении: волна от пальца, квадрат отходит назад.
 * Затем он вырастает на весь экран, в полной темноте меняются сцены, и темнота тает.
 * from: где квадрат сейчас, нет: растёт из центра без волны. poke: место пальца, от -0,5 до 0,5.
 * dark: экран весь чёрный, вернуть false, если дальше идти нельзя.
 */
export function enter(from: DOMRect | null, poke: number[], dark: () => boolean) {
  const base = from?.width || 2;
  const x0 = from ? from.left + base / 2 : innerWidth / 2;
  const y0 = from ? from.top + base / 2 : innerHeight / 2;
  const wait = from ? RIPPLE : 0;
  calm();
  prepareEnter();
  const wave = ready;
  ready = null;
  // Без WebGL квадрат растёт простым чёрным блоком, волны нет.
  const night = document.createElement('div');
  night.className = 'grow';
  document.body.append(wave ? wave.canvas : night);

  let bend = 0;
  const push = from ? spring() : () => 0;
  let t = 0;
  let last = performance.now();
  const draw = () => {
    const k = clamp((t - wait) / GROW, 0, 1);
    const grow = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
    // Запас: панель Safari может спрятаться, пока квадрат растёт.
    const side = lerp(base * (1 - bend), Math.max(innerWidth, innerHeight) * 1.4, grow);
    const x = lerp(x0, innerWidth / 2, grow);
    const y = lerp(y0, innerHeight / 2, grow);
    if (wave) wave.draw({ x, y, side, age: t, poke, force: from ? 1 - smoothstep(k, 0.4, 1) : 0 });
    else Object.assign(night.style, { left: `${x - side / 2}px`, top: `${y - side / 2}px`, width: `${side}px`, height: `${side}px` });
  };
  const frame = (now: number) => {
    const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
    last = now;
    t += dt;
    bend = push(dt);
    if (t < wait + GROW) {
      draw();
      requestAnimationFrame(frame);
    } else finish();
  };
  const finish = () => {
    night.removeAttribute('style');
    night.classList.add('full');
    document.body.append(night);
    wave?.canvas.remove();
    wave?.gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (!dark()) return night.remove();
    // Первый кадр новой сцены рисуется ещё под темнотой.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        night.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: 'ease-in-out', fill: 'forwards' }).onfinish = () => night.remove();
      }),
    );
  };
  draw();
  requestAnimationFrame(frame);
}
