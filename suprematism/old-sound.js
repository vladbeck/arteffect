// Звучание: такт, голоса, пространство, общий выход. Тембры и такт из игры.
import { Metal } from './metal.js';
import { BAR, BARS, SIX, makeScore } from './old-score.js';

const LOOKAHEAD = 0.1, LEVEL = 1.7, HEADROOM = 0.82, MOST = 32;
const VOICES = {
  bass: { level: 0.2, pan: 0, room: 0.03, echo: 0 },
  arp: { level: 0.3, pan: 0.25, room: 0.16, echo: 0.3 },
  rhythm: { level: 0.34, pan: -0.25, room: 0.08, echo: 0.1 },
  chord: { level: 0.062, pan: 0, room: 0.3, echo: 0 },
  melody: { level: 0.17, pan: -0.1, room: 0.32, echo: 0.35 },
};
const DRUM = { low: [150, 1.6, 0.16, 4.2], snap: [1700, 1.1, 0.12, 0.85], hat: [8200, 0.9, 0.05, 0.9], tick: [4300, 7, 0.03, 2.2] };
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

export class Sound {
  /** Откуда брать фигуры. Спрашивается в начале каждого такта, поэтому правка слышна со следующего. */
  figures = () => [];
  onPlay = null;
  /** Тактов в петле. */
  bars = BARS;
  /** Ноты, которые ещё не прозвучали: по ним вздрагивают фигуры. */
  #cues = [];
  #plan = []; #live = []; #next = 0; #anchor = 0; #on = false; #seed = 7; #score = { gain: 1 };

  /** Создавать прямо в нажатии. offline: запись для проверки. */
  constructor(offline) {
    this.ctx = offline ?? this.#open();
    this.#build();
    this.metal = new Metal(this.ctx, this.touch, this.white);
    if (!offline) setInterval(() => this.tick(), 25);
  }

  #open() {
    // Иначе iPhone с выключенным звонком молчит.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* старый Safari */ }
    const ctx = new AudioContext({ latencyHint: 'interactive' });
    const wake = () => { if (document.visibilityState === 'visible' && ctx.state !== 'running') void ctx.resume(); };
    void ctx.resume();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void ctx.suspend(); else wake(); });
    document.addEventListener('pointerdown', wake);
    document.addEventListener('touchend', wake);
    return ctx;
  }

  #gain(v, ...to) { const g = this.ctx.createGain(); g.gain.value = v; to.forEach((n) => g.connect(n)); return g; }
  #low(f, q, to) { const b = this.ctx.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }

  #build() {
    const c = this.ctx, len = c.sampleRate * 6;
    this.white = c.createBuffer(1, len, c.sampleRate);
    const w = this.white.getChannelData(0);
    for (let i = 0; i < len; i++) w[i] = Math.random() * 2 - 1;
    const limit = c.createDynamicsCompressor();
    limit.threshold.value = -12; limit.ratio.value = 8;
    limit.connect(this.#gain(HEADROOM, c.destination));
    const master = this.#gain(0.9, limit);
    // Пространство: затухающий шум вместо записанного зала.
    const ir = c.createBuffer(2, c.sampleRate * 3.2, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += (Math.random() * 2 - 1 - lp) * (0.5 - 0.44 * k); d[i] = lp * (1 - k) ** 2.6; }
    }
    const room = c.createConvolver();
    room.buffer = ir; room.connect(master);
    this.touch = this.#gain(1, master, this.#gain(0.5, room));
    // Музыка: общий тон глохнет после ладони, общая сила плавно включается.
    this.tone = this.#low(18000, 0.5, master);
    this.wet = this.#gain(0, room);
    this.dry = this.#gain(0, this.tone);
    const echo = c.createDelay(1), dull = this.#low(2400, 0.7, this.dry);
    echo.delayTime.value = SIX * 3;
    echo.connect(dull);
    dull.connect(this.#gain(0.34, echo)); dull.connect(this.wet);
    this.bus = {};
    for (const [name, v] of Object.entries(VOICES)) {
      const p = c.createStereoPanner();
      p.pan.value = v.pan;
      p.connect(this.dry); p.connect(this.#gain(v.room, this.wet)); p.connect(this.#gain(v.echo, echo));
      this.bus[name] = this.#gain(v.level, p);
    }
  }

  // ---------- ход ----------

  get playing() { return this.#on; }
  get major() { return !!this.#score.major; }
  timeOf(step) { return this.#anchor + step * SIX; }

  start() {
    this.#anchor = this.ctx.currentTime + 0.12;
    this.#next = 0; this.#plan = []; this.#cues = []; this.#on = true;
    this.calm(false);
  }
  stop() {
    const now = this.ctx.currentTime;
    this.#on = false; this.#cues = [];
    for (const l of this.#live) if (l.from > now) l.src.forEach((s) => { try { s.stop(now); } catch { /* уже */ } });
    for (const g of [this.dry, this.wet]) g.gain.setTargetAtTime(0, now, 0.25);
  }
  /** После ладони петля остаётся тихим фоном. */
  calm(on) {
    const now = this.ctx.currentTime;
    for (const g of [this.dry, this.wet]) g.gain.setTargetAtTime(LEVEL * (on ? 0.5 : 1), now, on ? 1 : 0.05);
    this.tone.frequency.setTargetAtTime(on ? 1800 : 18000, now, on ? 1 : 0.05);
  }

  /** Вызывать часто. Время нот от точности вызова не зависит. */
  tick() {
    if (!this.#on) return;
    const now = this.ctx.currentTime;
    // Вернулись после паузы: петля продолжает с начала такта, пропущенное не догоняет.
    if (this.timeOf(this.#next) < now - 0.3) {
      const bar = Math.ceil(this.#next / BAR) * BAR;
      this.#anchor = now + 0.06 - bar * SIX; this.#next = bar;
    }
    while (this.timeOf(this.#next) < now + LOOKAHEAD) {
      const n = this.#next++, t = this.timeOf(n);
      if (n % BAR === 0) this.#bar(n / BAR);
      if (t < now) continue;
      for (const h of this.#plan) if (h.step % BAR === n % BAR) this.#play(h, t, n);
    }
    this.#live = this.#live.filter((l) => l.to > now);
  }

  #bar(bar) {
    this.#score = makeScore(this.figures(), Math.floor(bar / this.bars), this.bars);
    this.metal.major = this.#score.major;
    this.#plan = this.#score.notes.filter((h) => Math.floor(h.step / BAR) === bar % this.bars);
  }

  /** Новая фигура вступает своей нотой сразу, на ближайшей шестнадцатой. */
  enter(id) {
    if (!this.#on) return;
    const h = makeScore(this.figures(), 0, this.bars).notes.find((n) => n.id === id && !n.again), now = this.ctx.currentTime;
    if (!h) return;
    const n = Math.ceil((now + 0.01 - this.#anchor) / SIX);
    this.#play({ ...h, len: Math.min(h.len, 6) }, this.timeOf(n), n);
  }

  /** Чьи ноты прозвучали к этому мигу: [{ id, vel }]. */
  heard() {
    const now = this.ctx.currentTime - (this.ctx.outputLatency || 0), out = this.#cues.filter((c) => c.t <= now);
    if (out.length) this.#cues = this.#cues.filter((c) => c.t > now);
    return out.filter((c) => now - c.t < 0.2);
  }

  // ---------- голоса ----------

  #random() { this.#seed = (this.#seed * 16807) % 2147483647; return this.#seed / 2147483647; }
  #osc(type, f, t, end, to) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(t); o.stop(end); return o; }

  #play(h, t, step) {
    if (this.#live.length >= MOST) return;
    const vel = h.vel * this.#score.gain, sec = h.len * SIX, g = this.#gain(0, this.bus[h.channel]), a = g.gain;
    a.setValueAtTime(0, t);
    let end, src;
    if (h.channel === 'bass') {
      const hold = t + sec * 0.92;
      end = hold + 0.16;
      a.linearRampToValueAtTime(vel, t + 0.014); a.exponentialRampToValueAtTime(vel * 0.55, hold); a.exponentialRampToValueAtTime(0.0001, end);
      const f = this.#low(300, 1.2, g);
      f.frequency.setValueAtTime(760 * h.bright, t); f.frequency.exponentialRampToValueAtTime(300 * h.bright, t + 0.35);
      src = [this.#osc('square', hz(h.notes[0]), t, end + 0.01, f)];
    } else if (h.channel === 'arp') {
      end = t + 0.35 + sec;
      a.linearRampToValueAtTime(vel, t + 0.006); a.exponentialRampToValueAtTime(0.0001, end);
      src = [this.#osc('triangle', hz(h.notes[0]) * 2 ** (((this.#random() - 0.5) * 7) / 1200), t, end + 0.01, this.#low(2400 * h.bright, 0.5, g))];
    } else if (h.channel === 'melody') {
      // Чистая нота с тихой октавой: стекло, а не свисток.
      end = t + 0.5 + sec;
      a.linearRampToValueAtTime(vel, t + 0.02); a.exponentialRampToValueAtTime(vel * 0.45, t + 0.02 + sec * 0.6); a.exponentialRampToValueAtTime(0.0001, end);
      src = [this.#osc('sine', hz(h.notes[0]), t, end + 0.01, g), this.#osc('sine', hz(h.notes[0]) * 2.001, t, end + 0.01, this.#gain(0.16 * h.bright, g))];
    } else if (h.channel === 'chord') {
      const up = 0.35, hold = t + Math.max(up + 0.05, sec);
      end = hold + 1.5;
      a.linearRampToValueAtTime(vel, t + up); a.linearRampToValueAtTime(vel * 0.8, hold); a.exponentialRampToValueAtTime(0.0001, end);
      const soft = this.#low(1500 * h.bright, 0.4, g);
      src = h.notes.flatMap((n) => [this.#osc('sine', hz(n), t, end + 0.01, g), this.#osc('triangle', hz(n) * 1.0022, t, end + 0.01, soft)]);
    } else {
      const [f, q, time, level] = DRUM[h.drum], s = this.ctx.createBufferSource(), b = this.ctx.createBiquadFilter();
      end = t + time;
      b.type = 'bandpass'; b.Q.value = q; b.frequency.value = f * (h.drum === 'low' ? 1 : h.bright ** 0.4);
      a.linearRampToValueAtTime(vel * level, t + 0.0015); a.exponentialRampToValueAtTime(0.0001, end);
      s.buffer = this.white; s.connect(b).connect(g); s.start(t, this.#random() * 5, time + 0.02);
      src = [s];
    }
    this.#live.push({ from: t, to: end, src });
    this.#cues.push({ id: h.id, vel: h.vel, t });
    this.onPlay?.({ t, step, ...h });
  }
}
