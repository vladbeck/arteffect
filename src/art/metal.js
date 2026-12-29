// Металл под пальцем: отдельно от музыки, без такта, но в её ладу. Скопировано из игры.
import { degree } from './degree.js';

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
/** from: нижняя из пяти ступеней; modes: доля частоты, сила, затухание; доли не целые, поэтому это металл. */
const ALLOYS = {
  // Тонкий звонкий прут.
  tri: { from: 10, modes: [[1, 1, 3.4], [2.76, 0.5, 2.4], [5.4, 0.22, 1.2], [8.93, 0.08, 0.5]], attack: 0.002, bloom: 0, sway: [1.7, 0.45, 1.6], sag: 14, shade: null, tap: [7000, 0.5], level: 0.17 },
  // Тяжёлый лист: разгорается и гудит.
  rect: { from: -5, modes: [[1, 0.8, 6], [1.52, 0.6, 5.4], [2.09, 0.8, 4.8], [2.63, 0.55, 3.8], [3.47, 0.5, 2.8], [4.71, 0.3, 1.8]], attack: 0.006, bloom: 0.22, sway: [0.6, 0.12, 3], sag: -45, shade: null, tap: [420, 1.6], level: 0.11 },
  // Зажатая полоса, резкая и короткая.
  strip: { from: 5, modes: [[1, 0.8, 0.75], [1.07, 0.5, 0.6], [2.83, 0.7, 0.45], [5.13, 0.4, 0.3]], attack: 0.001, bloom: 0, sway: [11.3, 0.95, 0.7], sag: 0, shade: null, tap: [3800, 1.2], level: 0.24 },
  // Толстый колокол, звук темнеет.
  circle: { from: -2, modes: [[1, 1, 2], [1.19, 0.45, 1.6], [2.01, 0.6, 1.5], [2.74, 0.45, 1.2], [4.22, 0.35, 0.9]], attack: 0.012, bloom: 0, sway: [0, 0, 1], sag: 0, shade: [4200, 260], tap: [900, 0.5], level: 0.14 },
};
ALLOYS.line = ALLOYS.strip;
ALLOYS.half = ALLOYS.circle;

/** У каждой фигуры звучит один удар: новый глушит прежний, как рука на металле. */
export class Metal {
  major = false;
  /** Своя настройка вместо пентатоники: (нижняя ступень, номер 0–4) -> герцы. */
  tune = null;
  onStrike = null;
  /** Часы: у ролика свои. */
  time = () => this.ctx.currentTime;
  #ringing = new Map(); #bowed = new Map();

  constructor(ctx, to, white) {
    this.ctx = ctx; this.white = white;
    this.out = ctx.createGain();
    this.out.connect(to);
  }

  /** f: { id, form, x, y }. Удар сразу, вместе с движением. */
  strike(f, force = 1) {
    const a = ALLOYS[f.form], t = this.time(), f0 = this.#pitch(a, f.y);
    this.#stop(this.#ringing.get(f.id), 0.012);
    const { ring, sum } = this.#make(a, f, t, false, force);
    a.modes.forEach(([ratio, level, decay], i) => {
      const g = this.#gain(0, sum), rise = a.attack + (a.bloom * i) / a.modes.length;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level, t + rise);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rise + decay);
      const o = this.#tone(f0 * ratio, g, ring, t, t + rise + decay + 0.02);
      if (a.sag) { o.detune.setValueAtTime(a.sag, t); o.detune.setTargetAtTime(0, t, 0.35); }
    });
    const [freq, power] = a.tap, n = this.ctx.createBufferSource(), hit = this.#gain(0, sum);
    hit.gain.setValueAtTime(0, t);
    hit.gain.linearRampToValueAtTime(power, t + 0.001);
    hit.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    n.buffer = this.white;
    n.connect(this.#filter('bandpass', freq, 1.2, hit));
    n.start(t, Math.random() * 5, 0.05);
    ring.src.push(n);
    this.#ringing.set(f.id, ring);
    this.onStrike?.(f, f0);
  }

  /** Фигуру тянут или держат: металл тихо поёт, будто по нему ведут смычком. */
  bow(f) {
    if (this.#bowed.has(f.id)) return;
    const a = ALLOYS[f.form], t = this.time(), { ring, sum } = this.#make(a, f, t, true, 1), f0 = this.#pitch(a, f.y);
    for (const [ratio, level] of a.modes.slice(0, 4)) for (const k of [1, 1.003]) {
      const g = this.#gain(0, sum);
      g.gain.setTargetAtTime(level * 0.2, t, 0.25);
      this.#tone(f0 * ratio * k, g, ring, t);
    }
    this.#bowed.set(f.id, ring);
  }
  release(id) { this.#stop(this.#bowed.get(id), 0.16); this.#bowed.delete(id); }

  /** Смахнули: удар и свист в ту сторону, куда улетела. */
  fling(f, side) {
    this.release(f.id);
    this.strike(f, 0.8);
    const t = this.time(), n = this.ctx.createBufferSource(), g = this.#gain(0, this.out), pan = this.ctx.createStereoPanner();
    g.disconnect(); g.connect(pan).connect(this.out);
    pan.pan.setValueAtTime(0, t); pan.pan.linearRampToValueAtTime(side * 0.9, t + 0.35);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    const b = this.#filter('bandpass', 900, 1.6, g);
    b.frequency.setValueAtTime(900, t); b.frequency.exponentialRampToValueAtTime(4200, t + 0.4);
    n.buffer = this.white; n.connect(b); n.start(t, Math.random() * 4, 0.5);
  }

  #pitch(a, y) { const k = Math.min(4, Math.max(0, Math.floor(y * 5))); return this.tune ? this.tune(a.from, k) : hz(degree(a.from + k, this.major)); }

  #make(a, f, t, bow, force) {
    const out = this.#gain(a.level * force, null), pan = this.ctx.createStereoPanner(), ring = { out, src: [] };
    pan.pan.value = Math.min(0.7, Math.max(-0.7, f.x * 1.4 - 0.7));
    out.connect(pan).connect(this.out);
    let sum = out;
    if (a.shade) {
      const [top, low] = a.shade, tone = this.#filter('lowpass', bow ? low * 2.5 : top, 0.5, sum);
      if (!bow) tone.frequency.setTargetAtTime(low, t, 0.3);
      sum = tone;
    }
    const [rate, depth, calm] = a.sway;
    if (depth) {
      const deep = bow ? depth * 0.5 : depth, body = this.#gain(1 - deep / 2, sum), shake = this.#gain(deep / 2, body.gain), lfo = this.ctx.createOscillator();
      if (!bow) {
        body.gain.setValueAtTime(1 - deep / 2, t); body.gain.linearRampToValueAtTime(1, t + calm);
        shake.gain.setValueAtTime(deep / 2, t); shake.gain.linearRampToValueAtTime(0, t + calm);
      }
      lfo.frequency.value = rate; lfo.connect(shake); lfo.start(t);
      if (!bow) lfo.stop(t + calm + 0.1);
      ring.src.push(lfo);
      sum = body;
    }
    return { ring, sum };
  }

  #stop(r, fade) {
    if (!r) return;
    const now = this.time();
    r.out.gain.setTargetAtTime(0, now, fade);
    for (const s of r.src) s.stop(now + fade * 8);
  }
  #gain(v, to) { const g = this.ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }
  #filter(type, f, q, to) { const b = this.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }
  #tone(f, to, ring, t, end) { const o = this.ctx.createOscillator(); o.frequency.value = Math.min(f, 15000); o.connect(to); o.start(t); if (end) o.stop(end); ring.src.push(o); return o; }
}
