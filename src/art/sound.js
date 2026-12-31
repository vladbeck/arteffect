// Звучание: корень из обертонов, пульс, голоса фигур, пространство. Каркас и тембры из игры.
import { Metal } from './metal.js';
import { BAR, DRONE, SIX, makeBar, makeForm, metalPitch, ownNote } from './score.js';

const LOOKAHEAD = 0.12, LEVEL = 1.43, HEADROOM = 0.76, MOST = 44, HOT = 8;
const VOICES = {
  bass: { level: 0.15, pan: 0, room: 0.03, echo: 0 },
  arp: { level: 0.58, pan: 0.28, room: 0.14, echo: 0.34 },
  rhythm: { level: 0.42, pan: -0.28, room: 0.08, echo: 0.18 },
  chord: { level: 0.36, pan: 0.08, room: 0.2, echo: 0.2 },
  melody: { level: 0.56, pan: -0.16, room: 0.24, echo: 0.4 },
};
const DRUM = { low: [150, 1.6, 0.16, 4.2], snap: [1700, 1.1, 0.12, 0.85], hat: [8200, 0.9, 0.05, 0.9], tick: [4300, 7, 0.03, 2.2] };
const mix = (a, b, t) => a + (b - a) * t;

export class Sound {
  /** Откуда брать фигуры. Спрашивается в начале каждого такта, поэтому правка слышна со следующего. */
  figures = () => [];
  /** Время для ролика, секунды. null: часы звуковой карты. */
  clock = null;
  onPlay = null; onBar = null;
  form = null; now = null;
  #cues = []; #beats = []; #live = []; #next = 0; #anchor = 0; #on = false; #seed = 7; #hot = new Map(); #drone = [];

  /** ctx общий со вступлением. live: false для записи в файл. */
  constructor(ctx, live = false) {
    this.ctx = ctx;
    this.#build();
    this.metal = new Metal(this.ctx, this.touch, this.white);
    this.metal.time = () => this.#time;
    if (live) setInterval(() => this.tick(), 25);
  }

  get #time() { return this.clock ?? this.ctx.currentTime; }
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
    const ir = c.createBuffer(2, c.sampleRate * 1.5, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < d.length; i++) { const k = i / d.length; lp += (Math.random() * 2 - 1 - lp) * (0.5 - 0.44 * k); d[i] = lp * (1 - k) ** 2.6; }
    }
    const room = c.createConvolver();
    room.buffer = ir; room.connect(master);
    this.touch = this.#gain(1, master, this.#gain(0.5, room));
    // out: включение и конец. duck: приседает под пульсом. tone: общий свет, открывается на пути.
    // back: выключатель музыки в меню. Касания и жители идут мимо него.
    this.back = [master, room].map((to) => this.#gain(1, to));
    this.out = this.#gain(0, this.back[0]);
    this.kick = this.#gain(0.21, this.out);
    this.duck = this.#gain(1, this.out);
    this.tone = this.#low(3000, 0.4, this.duck);
    this.wetOut = this.#gain(0, this.back[1]);
    this.wet = this.#gain(1, this.wetOut);
    const echo = c.createDelay(1), dull = this.#low(5200, 0.5, this.tone);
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
  /** Часы для спиритов: сейчас, слышимый шаг и когда звучит целый шаг, со свингом. */
  get time() { return this.#time; }
  /** Насколько слышимое отстаёт от часов звуковой карты, секунды. У беспроводных наушников бывает четверть секунды. */
  get late() { return this.ctx.outputLatency || 0; }
  get step() { return (this.#time - (this.ctx.outputLatency || 0) - this.#anchor) / SIX; }
  when(step) { return this.timeOf(step) + (step % 2 ? (this.form?.swing ?? 0) * SIX : 0); }

  /** bar и form: для ролика, с середины пути того же арта. */
  start(bar = 0, form = makeForm(this.figures()), lead = 0.12) {
    const now = this.#time;
    this.form = form;
    this.#anchor = now + lead - bar * BAR * SIX;
    this.#next = bar * BAR; this.#cues = []; this.#beats = []; this.#hot.clear(); this.now = null; this.#on = true;
    for (const g of [this.out, this.wetOut]) g.gain.setTargetAtTime(LEVEL, now, 0.4);
  }
  stop() {
    const now = this.#time;
    this.#on = false; this.#cues = []; this.#beats = [];
    for (const l of this.#live) if (l.from > now) l.src.forEach((s) => { try { s.stop(now); } catch { /* уже */ } });
    for (const g of [this.out, this.wetOut]) g.gain.setTargetAtTime(0, now, 0.25);
    for (const d of this.#drone) for (const o of d.o) o.stop(now + 2);
    this.#drone = [];
  }
  /** Музыка уходит вместе с квадратом. Ноты ещё идут, остановит её stop. */
  /** Музыку выключили в меню. Касания и жители остаются, такт идёт дальше. */
  get muted() { return this.#muted; }
  set muted(on) { this.#muted = on; for (const g of this.back) g.gain.setTargetAtTime(on ? 0 : 1, this.#time, 0.12); }
  #muted = false;
  leave() { for (const g of [this.out, this.wetOut]) g.gain.setTargetAtTime(0, this.#time, 0.6); }
  /** После ладони музыка идёт дальше полным кругом: теперь картину разглядывают. */
  calm() {}

  /** Вызывать часто. Время нот от точности вызова не зависит. */
  tick() {
    if (!this.#on) return;
    const now = this.#time;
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
      for (const k of b.ticks) if (k.step === i) this.#play({ id: -1, channel: 'rhythm', drum: k.drum, vel: k.vel, len: 1, bright: 1 }, t + late, n, 1);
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
    set(this.droneOut.gain, mix(0.055, 0.022, e)); set(this.droneTone.frequency, mix(420, 1800, e) * mix(0.75, 1.5, c.light));
    set(this.tone.frequency, mix(2200, 3400, c.light) * mix(3, 5, c.light) ** Math.min(1, e * 1.2));
    set(this.wet.gain, mix(1, 0.6, c.light)); set(this.feedback.gain, mix(0.18, 0.42, b.sparse));
    this.onBar?.(b);
  }

  /** Фигуры коснулись: на несколько тактов она выходит вперёд. */
  spot(id) { if (this.now) this.#hot.set(id, this.now.bar + 1 + HOT); }

  /** Новая фигура вступает своей нотой сразу, на ближайшей шестнадцатой. */
  enter(id) {
    if (!this.#on || !this.now) return;
    this.spot(id);
    const h = ownNote(this.form, this.figures(), id), now = this.#time;
    if (!h) return;
    const n = Math.ceil((now + 0.01 - this.#anchor) / SIX);
    this.#play(h, this.timeOf(n), n, 1);
  }

  /** Чьи ноты прозвучали к этому мигу: [{ id, vel }]. */
  heard() {
    const now = this.#time - (this.ctx.outputLatency || 0), out = this.#cues.filter((c) => c.t <= now);
    if (out.length) this.#cues = this.#cues.filter((c) => c.t > now);
    return out.filter((c) => now - c.t < 0.2);
  }
  /** Дыхание пульса от 0 до 1, для самой большой фигуры. */
  breath() {
    const now = this.#time - (this.ctx.outputLatency || 0);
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
    if (this.#live.length >= (h.id < 0 ? MOST - 12 : MOST)) return; // тихая сетка уступает фигурам
    const soft = this.now.c.round, vel = h.vel * gain, sec = h.len * SIX, g = this.#gain(0, this.bus[h.channel]), a = g.gain;
    a.setValueAtTime(0, t);
    let end, src;
    // Удар нажатия всегда точный. Круглые картины звучат чище и дольше звенят, угловатые суше.
    const pluck = (up, time) => { end = t + up + time; a.linearRampToValueAtTime(vel, t + up); a.exponentialRampToValueAtTime(0.0001, end); };
    /** Призвук из того же ряда, который быстро гаснет: от него блеск. */
    const shine = (ratio, level, time) => {
      if (h.hz * ratio > 9000) return [];
      const k = this.#gain(0, g);
      k.gain.setValueAtTime(level, t); k.gain.exponentialRampToValueAtTime(0.0001, t + time);
      return [this.#osc('sine', h.hz * ratio, t, t + time + 0.01, k)];
    };
    const edge = 0.6 + 0.7 * this.now.c.contrast;
    if (h.channel === 'bass') {
      pluck(0.004, sec + mix(0.09, 0.16, soft));
      const f = this.#low(300, 2.2, g);
      f.frequency.setValueAtTime(mix(2300, 1500, soft) * h.bright, t); f.frequency.exponentialRampToValueAtTime(240, t + mix(0.1, 0.17, soft));
      src = [this.#osc(soft > 0.6 ? 'triangle' : 'square', h.hz, t, end + 0.01, f)];
    } else if (h.channel === 'arp') {
      pluck(0.002, sec + mix(0.1, 0.24, soft));
      const o = this.#osc('sine', h.hz, t, end + 0.01, g), m = this.#gain(0, o.frequency), peak = h.hz * 2 * (0.5 + 1.5 * this.now.c.contrast);
      // Частоту качает свой же обертон: чистый электронный щипок.
      m.gain.setValueAtTime(peak, t); m.gain.exponentialRampToValueAtTime(peak * 0.02, t + 0.12);
      src = [o, this.#osc('sine', h.hz * 2, t, end + 0.01, m), ...shine(4, 0.2 * edge, 0.07)];
    } else if (h.channel === 'melody') {
      // Стекло: чистый тон и два быстро гаснущих призвука.
      pluck(0.002, sec + mix(0.3, 0.55, soft));
      src = [this.#osc('sine', h.hz, t, end + 0.01, g), ...shine(3, 0.32 * edge, 0.22), ...shine(6, 0.16 * edge, 0.08)];
    } else if (h.channel === 'chord') {
      pluck(0.003, sec + mix(0.16, 0.32, soft));
      // Второй голос тоже из ряда: квинта над чётным обертоном, октава над нечётным.
      const top = Math.round(h.hz / this.now.root) % 2 ? 2 : 1.5;
      src = [this.#osc('triangle', h.hz, t, end + 0.01, g), this.#osc('triangle', h.hz * top, t, end + 0.01, this.#gain(0.7, g)), ...shine(4, 0.22 * edge, 0.12)];
    } else {
      const [f, q, time, level] = DRUM[h.drum], s = this.ctx.createBufferSource(), b = this.ctx.createBiquadFilter();
      end = t + time;
      b.type = 'bandpass'; b.Q.value = q; b.frequency.value = f * (h.drum === 'low' ? 1 : h.bright ** 0.4);
      a.linearRampToValueAtTime(vel * level, t + 0.0015); a.exponentialRampToValueAtTime(0.0001, end);
      s.buffer = this.white; s.connect(b).connect(g); s.start(t, this.#random() * 5, time + 0.02);
      src = [s];
    }
    this.#live.push({ from: t, to: end, src });
    if (h.id >= 0) this.#cues.push({ id: h.id, vel: Math.min(1, h.vel), t });
    this.onPlay?.({ ...h, t, step });
  }
}
