// Звучание: корень из обертонов, пульс, голоса фигур, пространство. Каркас и тембры из игры.
import { Metal } from './metal.js';
import { BAR, DRONE, SIX, makeBar, makeForm, metalPitch, ownNote } from './score.js';

const LOOKAHEAD = 0.12, LEVEL = 2, HEADROOM = 0.82, MOST = 44, HOT = 8;
const VOICES = {
  bass: { level: 0.12, pan: 0, room: 0.05, echo: 0 },
  arp: { level: 0.34, pan: 0.28, room: 0.22, echo: 0.4 },
  rhythm: { level: 0.34, pan: -0.28, room: 0.12, echo: 0.25 },
  chord: { level: 0.12, pan: 0, room: 0.4, echo: 0 },
  melody: { level: 0.27, pan: -0.12, room: 0.4, echo: 0.45 },
};
const DRUM = { low: [150, 1.6, 0.16, 4.2], snap: [1700, 1.1, 0.12, 0.85], hat: [8200, 0.9, 0.05, 0.9], tick: [4300, 7, 0.03, 2.2] };
const mix = (a, b, t) => a + (b - a) * t;

export class Sound {
  /** Откуда брать фигуры. Спрашивается в начале каждого такта, поэтому правка слышна со следующего. */
  figures = () => [];
  onPlay = null; onBar = null;
  form = null; now = null;
  #cues = []; #beats = []; #live = []; #next = 0; #anchor = 0; #on = false; #seed = 7; #hot = new Map(); #drone = [];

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
    // out: включение и конец. duck: приседает под пульсом. tone: общий свет, открывается на пути.
    this.out = this.#gain(0, master);
    this.kick = this.#gain(0.26, this.out);
    this.duck = this.#gain(1, this.out);
    this.tone = this.#low(900, 0.4, this.duck);
    this.wetOut = this.#gain(0, room);
    this.wet = this.#gain(1, this.wetOut);
    const echo = c.createDelay(1), dull = this.#low(2600, 0.5, this.tone);
    echo.delayTime.value = SIX * 3;
    echo.connect(dull);
    this.feedback = this.#gain(0.34, echo);
    dull.connect(this.feedback); dull.connect(this.wet);
    this.bus = {};
    for (const [name, v] of Object.entries(VOICES)) {
      const p = c.createStereoPanner();
      p.pan.value = v.pan;
      p.connect(this.tone); p.connect(this.#gain(v.room, this.wet)); p.connect(this.#gain(v.echo, echo));
      this.bus[name] = this.#gain(v.level, p);
    }
    this.droneOut = this.#gain(0, this.duck, this.#gain(0.35, this.wet));
    this.droneTone = this.#low(300, 0.5, this.droneOut);
  }

  // ---------- корень ----------

  #hum(root, set, tense, when) {
    if (!this.#drone.length) DRONE[0].forEach((_, i) => {
      const g = this.#gain(0, this.droneTone), sway = this.#gain(0, g.gain), lfo = this.ctx.createOscillator();
      const o = [0, 1].map(() => { const x = this.ctx.createOscillator(); x.type = i < 3 ? 'triangle' : 'sine'; x.connect(g); x.start(when); return x; });
      lfo.frequency.value = 0.041 + 0.023 * i; lfo.connect(sway); lfo.start(when);
      this.#drone.push({ o, g, sway, fresh: true });
    });
    this.#drone.forEach((d, i) => {
      const p = DRONE[set][i], level = [0.1, 0.26, 0.26, 0.26, 0.16, 0.12][i];
      d.o.forEach((o, k) => {
        if (d.fresh) o.frequency.setValueAtTime(root * p, when); else o.frequency.setTargetAtTime(root * p, when, 0.9);
        // Напряжение слышно как биения: две чуть разные частоты.
        o.detune.setTargetAtTime((k ? 1 : -1) * mix(1, 9, tense), when, 0.5);
      });
      d.g.gain.setTargetAtTime(level * 0.6, when, 1); d.sway.gain.setTargetAtTime(level * 0.35, when, 1);
      d.fresh = false;
    });
  }

  // ---------- ход ----------

  get playing() { return this.#on; }
  timeOf(step) { return this.#anchor + step * SIX; }

  start() {
    const now = this.ctx.currentTime;
    this.form = makeForm(this.figures());
    this.#anchor = now + 0.12;
    this.#next = 0; this.#cues = []; this.#beats = []; this.#hot.clear(); this.now = null; this.#on = true;
    for (const g of [this.out, this.wetOut]) g.gain.setTargetAtTime(LEVEL, now, 0.4);
  }
  stop() {
    const now = this.ctx.currentTime;
    this.#on = false; this.#cues = []; this.#beats = [];
    for (const l of this.#live) if (l.from > now) l.src.forEach((s) => { try { s.stop(now); } catch { /* уже */ } });
    for (const g of [this.out, this.wetOut]) g.gain.setTargetAtTime(0, now, 0.25);
    for (const d of this.#drone) for (const o of d.o) o.stop(now + 2);
    this.#drone = [];
  }
  /** После ладони музыка идёт дальше полным кругом: теперь картину разглядывают. */
  calm() {}

  /** Вызывать часто. Время нот от точности вызова не зависит. */
  tick() {
    if (!this.#on) return;
    const now = this.ctx.currentTime;
    // Вернулись после паузы: продолжаем с начала такта, пропущенное не догоняем.
    if (this.timeOf(this.#next) < now - 0.3) {
      const bar = Math.ceil(this.#next / BAR) * BAR;
      this.#anchor = now + 0.06 - bar * SIX; this.#next = bar;
    }
    while (this.timeOf(this.#next) < now + LOOKAHEAD) {
      const n = this.#next++, i = n % BAR, t = this.timeOf(n);
      if (i === 0) this.#bar(n / BAR, t);
      if (t < now) continue;
      const b = this.now, late = i % 2 ? this.form.swing * SIX : 0;
      for (const p of b.pulse) if (p.step === i) this.#beat(t, p.vel, b);
      for (const k of b.ticks) if (k.step === i) this.#play({ id: -1, channel: 'rhythm', drum: 'hat', vel: k.vel, len: 1, bright: 1 }, t + late, n, 1);
      for (const h of b.notes) if (h.step === i) this.#play(h, t + late, n, b.gain);
    }
    this.#live = this.#live.filter((l) => l.to > now);
  }

  #bar(bar, t) {
    for (const [id, until] of this.#hot) if (bar >= until) this.#hot.delete(id);
    const b = makeBar(this.form, this.figures(), bar, new Set(this.#hot.keys())), { c, way: { e } } = b, was = this.now;
    // Корень меняется только на границе восьми тактов: это событие, а не дрожь.
    if (was && bar % 8 && b.root !== was.root) { const k = was.root / b.root; b.root = was.root; for (const h of b.notes) h.hz *= k; }
    b.bar = bar;
    this.now = b;
    this.metal.tune = (from, k) => (metalPitch(c, from, k) * b.root) / b.trueRoot;
    if (!was || was.root !== b.root || was.set !== b.set || Math.abs(was.c.contrast - c.contrast) > 0.05) this.#hum(b.root, b.set, c.contrast, t);
    const set = (p, v, tau = 1.1) => p.setTargetAtTime(v, t, tau);
    set(this.droneOut.gain, mix(0.1, 0.075, e)); set(this.droneTone.frequency, mix(420, 1800, e) * mix(0.75, 1.5, c.light));
    set(this.tone.frequency, 700 * (mix(5, 16, c.light) ** Math.min(1, e * 1.1)));
    set(this.wet.gain, mix(1.35, 0.65, c.light)); set(this.feedback.gain, mix(0.2, 0.55, b.sparse));
    this.onBar?.(b);
  }

  /** Фигуры коснулись: на несколько тактов она выходит вперёд. */
  spot(id) { if (this.now) this.#hot.set(id, this.now.bar + 1 + HOT); }

  /** Новая фигура вступает своей нотой сразу, на ближайшей шестнадцатой. */
  enter(id) {
    if (!this.#on || !this.now) return;
    this.spot(id);
    const h = ownNote(this.form, this.figures(), id), now = this.ctx.currentTime;
    if (!h) return;
    const n = Math.ceil((now + 0.01 - this.#anchor) / SIX);
    this.#play(h, this.timeOf(n), n, 1);
  }

  /** Чьи ноты прозвучали к этому мигу: [{ id, vel }]. */
  heard() {
    const now = this.ctx.currentTime - (this.ctx.outputLatency || 0), out = this.#cues.filter((c) => c.t <= now);
    if (out.length) this.#cues = this.#cues.filter((c) => c.t > now);
    return out.filter((c) => now - c.t < 0.2);
  }
  /** Дыхание пульса от 0 до 1, для самой большой фигуры. */
  breath() {
    const now = this.ctx.currentTime - (this.ctx.outputLatency || 0);
    while (this.#beats.length > 1 && this.#beats[1].t <= now) this.#beats.shift();
    const b = this.#beats[0], d = b ? now - b.t : -1;
    return d < 0 ? 0 : b.vel * Math.min(1, d / 0.05) * Math.exp(-d / 0.3);
  }

  // ---------- голоса ----------

  #random() { this.#seed = (this.#seed * 16807) % 2147483647; return this.#seed / 2147483647; }
  #osc(type, f, t, end, to) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(t); o.stop(end); return o; }

  /** Ближе к сердцу, чем к клубной бочке. */
  #beat(t, vel, b) {
    const g = this.#gain(0, this.kick), low = b.root * 2, time = mix(0.24, 0.55, b.heavy), end = t + time;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, end);
    const o = this.#osc('sine', low, t, end + 0.01, g);
    o.frequency.setValueAtTime(low * mix(2.6, 1.7, b.heavy), t); o.frequency.exponentialRampToValueAtTime(low, t + 0.07);
    // Верхний призвук: на динамике телефона самого низа не слышно.
    const k = this.#gain(0, this.kick);
    k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(vel * 0.6, t + 0.006); k.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    this.#osc('triangle', b.root * 6, t, t + 0.14, this.#low(900, 0.5, k));
    const d = this.duck.gain;
    d.setTargetAtTime(1 - mix(0.22, 0.42, b.heavy) * vel, t, 0.012); d.setTargetAtTime(1, t + 0.07, mix(0.1, 0.2, b.heavy));
    this.#beats.push({ t, vel });
    this.onPlay?.({ t, channel: 'pulse', id: -1, hz: low, vel });
  }

  #play(h, t, step, gain) {
    if (this.#live.length >= MOST) return;
    const soft = this.now.c.round, vel = h.vel * gain, sec = h.len * SIX, g = this.#gain(0, this.bus[h.channel]), a = g.gain;
    a.setValueAtTime(0, t);
    let end, src;
    if (h.channel === 'bass') {
      const up = mix(0.01, 0.09, soft), hold = t + Math.max(up + 0.03, sec * 0.92);
      end = hold + mix(0.12, 0.4, soft);
      a.linearRampToValueAtTime(vel, t + up); a.exponentialRampToValueAtTime(vel * 0.55, hold); a.exponentialRampToValueAtTime(0.0001, end);
      const f = this.#low(300, 1.2, g);
      f.frequency.setValueAtTime(mix(860, 480, soft) * h.bright, t); f.frequency.exponentialRampToValueAtTime(280 * h.bright, t + 0.35);
      src = [this.#osc('square', h.hz, t, end + 0.01, f)];
    } else if (h.channel === 'arp') {
      const up = mix(0.004, 0.06, soft);
      end = t + up + mix(0.16, 0.6, soft) + sec;
      a.linearRampToValueAtTime(vel, t + up); a.exponentialRampToValueAtTime(0.0001, end);
      const o = this.#osc('triangle', h.hz * 2 ** (((this.#random() - 0.5) * 5) / 1200), t, end + 0.01, this.#low(2600 * h.bright, 0.5, g));
      src = [o];
      // Пёстрая картина звонче: частоту качает её же обертон, поэтому звук остаётся в ряду.
      const ring = this.now.c.contrast * 1.9;
      if (ring > 0.15) {
        const m = this.#gain(0, o.frequency), peak = h.hz * 2 * ring;
        m.gain.setValueAtTime(peak, t); m.gain.exponentialRampToValueAtTime(peak * 0.03, t + 0.28);
        src.push(this.#osc('sine', h.hz * 2, t, end + 0.01, m));
      }
    } else if (h.channel === 'melody') {
      // Чистая нота с тихой октавой: стекло, а не свисток.
      const up = mix(0.008, 0.08, soft);
      end = t + up + 0.45 + sec;
      a.linearRampToValueAtTime(vel, t + up); a.exponentialRampToValueAtTime(vel * 0.4, t + up + sec * 0.6); a.exponentialRampToValueAtTime(0.0001, end);
      src = [this.#osc('sine', h.hz, t, end + 0.01, g), this.#osc('sine', h.hz * 2.001, t, end + 0.01, this.#gain(0.16 * h.bright, g))];
    } else if (h.channel === 'chord') {
      const up = mix(0.25, 0.9, soft), hold = t + Math.max(up + 0.05, sec);
      end = hold + 1.6;
      a.linearRampToValueAtTime(vel, t + up); a.linearRampToValueAtTime(vel * 0.8, hold); a.exponentialRampToValueAtTime(0.0001, end);
      const veil = this.#low(1500 * h.bright, 0.4, g);
      // Второй голос тоже из ряда: квинта над чётным обертоном, октава над нечётным.
      src = [1, Math.round(h.hz / this.now.root) % 2 ? 2 : 1.5].flatMap((k) => [this.#osc('sine', h.hz * k, t, end + 0.01, g), this.#osc('triangle', h.hz * k * 1.0022, t, end + 0.01, veil)]);
    } else {
      const [f, q, time, level] = DRUM[h.drum], s = this.ctx.createBufferSource(), b = this.ctx.createBiquadFilter();
      end = t + time;
      b.type = 'bandpass'; b.Q.value = q; b.frequency.value = f * (h.drum === 'low' ? 1 : h.bright ** 0.4);
      a.linearRampToValueAtTime(vel * level, t + mix(0.0015, 0.006, soft)); a.exponentialRampToValueAtTime(0.0001, end);
      s.buffer = this.white; s.connect(b).connect(g); s.start(t, this.#random() * 5, time + 0.02);
      src = [s];
    }
    this.#live.push({ from: t, to: end, src });
    if (h.id >= 0) this.#cues.push({ id: h.id, vel: Math.min(1, h.vel), t });
    this.onPlay?.({ ...h, t, step });
  }
}
