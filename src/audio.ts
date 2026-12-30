import { CFG } from './config';
import { Metal } from './metal';
import { Music, type MusicState } from './music';
import { clamp, lerp } from './util';

export interface SoundState {
  /** -1 слева, 1 справа. */
  pan: number;
  /** 0 спиной к объекту, 1 смотрим точно на него. */
  facing: number;
  hum: number;
  /** На сколько полутонов поднят гул. */
  lift: number;
  /** Шум эфира: 1, пока объект не найден, потом 0. */
  noise: number;
  /** 0 обычный звук, 1 под водой. */
  under: number;
  /** Ход темноты 0..1 или -1, если массы рядом нет. */
  mass: number;
  music: MusicState;
}

/** Гул стоит на ре: частоты и доли обертонов. */
const HUM = [[36.71, 0.5], [37.04, 0.42], [73.5, 0.34], [110.3, 0.2], [147, 0.13], [220.4, 0.07]];
const BELL = [[587.33, 0.5], [588.1, 0.5], [880, 0.28], [881.3, 0.28]];
/** Как часто будить планировщик, мс. Время нот от этого не зависит. */
const WAKE = 25;
/** Часы звука стоят дольше: перезапустить. Как часто пробовать снова, мс. */
const STUCK = 700, RETRY = 1500;

/** Весь звук синтезируется здесь, внешних файлов нет. */
export class Sound {
  readonly ctx: BaseAudioContext;
  readonly music: Music;
  /** Звуки касаний: со стороны объекта, мимо голосов музыки. */
  readonly metal: Metal;
  private n!: ReturnType<Sound['build']>;
  private readonly voices: GainNode;
  /** Музыка в зале: отдельно от звуков касаний, чтобы гасла вместе с голосами. */
  private readonly hall: GainNode;
  private gone = false;
  private wait = 0;
  private t = 0;
  private timer = 0;
  /** Часы звука: стояли ли они, сколько миллисекунд и сколько раз их перезапускали. */
  private clock = { at: -1, moved: 0, tried: 0, stuck: 0, restarts: 0 };

  /** Создавать прямо в обработчике нажатия. С offline: запись в файл, без живого звука. */
  constructor(offline?: OfflineAudioContext) {
    this.ctx = offline ?? this.open();
    this.n = this.build();
    const { under, send, place, master } = this.n;
    this.voices = this.ctx.createGain();
    this.voices.gain.value = CFG.music.level;
    this.voices.connect(under);
    this.hall = this.ctx.createGain();
    this.hall.connect(send);
    this.music = new Music(this.ctx, { dry: this.voices, room: this.hall, place, deep: master }, this.n.white);
    this.metal = new Metal(this.ctx, place, this.n.white);
    if (!offline) this.timer = window.setInterval(() => this.music.tick(), WAKE);
  }

  private open() {
    // Иначе iPhone с выключенным звонком молчит.
    const nav = navigator as { audioSession?: { type: string } };
    try {
      if (nav.audioSession) nav.audioSession.type = 'playback';
    } catch {
      /* старый Safari */
    }
    const ctx = new AudioContext({ latencyHint: CFG.audioLatency });
    void ctx.resume();
    const wake = () => {
      if (document.visibilityState !== 'visible') return;
      if (this.clock.stuck > STUCK && ctx.state === 'running') this.restart(ctx);
      else void ctx.resume().catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      this.clock.moved = this.clock.tried = performance.now();
      this.clock.stuck = 0;
      if (document.visibilityState === 'hidden') void ctx.suspend().catch(() => {});
      else wake();
    });
    document.addEventListener('pointerdown', wake);
    document.addEventListener('touchend', wake);
    window.setInterval(() => this.watch(ctx), 250);
    // Вернулись на вкладку: музыка продолжает с начала такта.
    let away = false;
    ctx.addEventListener('statechange', () => {
      if (ctx.state !== 'running') away = true;
      else if (away) {
        away = false;
        this.music.restart();
      }
    });
    return ctx;
  }

  /**
   * iPhone после другого приложения иногда говорит «звук идёт», а часы стоят, или пропускает просьбу продолжить.
   * По этим часам идут музыка и жители арта, поэтому замерло бы всё.
   */
  private watch(ctx: AudioContext) {
    const c = this.clock, now = performance.now();
    if (document.visibilityState !== 'visible' || ctx.state === 'closed' || ctx.currentTime !== c.at) {
      c.at = ctx.currentTime;
      c.moved = now;
      c.stuck = 0;
      return;
    }
    c.stuck = now - c.moved;
    if (c.stuck < STUCK || now - c.tried < RETRY) return;
    this.restart(ctx);
  }
  private restart(ctx: AudioContext) {
    this.clock.tried = performance.now();
    this.clock.restarts++;
    // Просьбу продолжить зовём сразу: в касании она должна прозвучать до первого ожидания.
    if (ctx.state === 'running') void ctx.suspend().catch(() => {});
    void ctx.resume().catch(() => {});
  }
  /** Для показаний. */
  get health() {
    const { stuck, restarts } = this.clock;
    return `звук ${this.ctx.state}${stuck > STUCK ? `, часы стоят ${(stuck / 1000).toFixed(0)} с` : ''}${restarts ? `, перезапусков ${restarts}` : ''}`;
  }

  close() {
    clearInterval(this.timer);
    void (this.ctx as AudioContext).close();
  }

  private build() {
    const c = this.ctx;
    const gain = (v: number, to: AudioNode) => {
      const g = c.createGain();
      g.gain.value = v;
      g.connect(to);
      return g;
    };
    const filter = (type: BiquadFilterType, f: number, q: number, to: AudioNode) => {
      const b = c.createBiquadFilter();
      b.type = type;
      b.frequency.value = f;
      b.Q.value = q;
      b.connect(to);
      return b;
    };
    const osc = (type: OscillatorType, f: number, to: AudioNode) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = f;
      o.connect(to);
      o.start();
      return o;
    };
    const len = c.sampleRate * 6;
    const white = c.createBuffer(1, len, c.sampleRate);
    const brown = c.createBuffer(1, len, c.sampleRate);
    const w = white.getChannelData(0);
    const b = brown.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      w[i] = Math.random() * 2 - 1;
      last = last * 0.985 + w[i] * 0.09;
      b[i] = last;
    }
    const fade = 4000;
    for (const d of [w, b])
      for (let i = 0; i < fade; i++) d[len - fade + i] = d[len - fade + i] * (1 - i / fade) + d[i] * (i / fade);
    const loop = (buf: AudioBuffer, to: AudioNode) => {
      const s = c.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      s.loopStart = fade / c.sampleRate;
      s.connect(to);
      s.start(0, Math.random() * 5);
    };

    const limit = c.createDynamicsCompressor();
    limit.threshold.value = -12;
    limit.ratio.value = 8;
    const out = gain(CFG.music.headroom, c.destination);
    limit.connect(out);
    const master = gain(0, limit);
    master.gain.setTargetAtTime(0.9, c.currentTime + 0.1, 1.2);

    const under = filter('lowpass', 18000, 0.5, master);
    const world = gain(1, under);
    // Пространство: затухающий шум вместо записанного зала.
    const ir = c.createBuffer(2, c.sampleRate * 3.2, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < d.length; i++) {
        const k = i / d.length;
        lp += (Math.random() * 2 - 1 - lp) * lerp(0.5, 0.06, k);
        d[i] = lp * (1 - k) ** 2.6;
      }
    }
    const room = c.createConvolver();
    room.buffer = ir;
    const send = gain(0.5, room);
    room.connect(under);
    world.connect(send);

    const place = c.createStereoPanner();
    place.connect(world);

    const air = gain(0.05, world);
    loop(brown, filter('bandpass', 420, 0.4, air));

    const humGain = gain(0, place);
    const humTone = filter('lowpass', 120, 0.7, humGain);
    const humOsc = HUM.map(([f, v]) => osc('sine', f, gain(v, humTone)));
    const breath = gain(0, humGain);
    // Звон для динамика телефона: ре и ля, каждая нота чуть бьётся сама с собой.
    const bell = gain(0, place);
    for (const [f, v] of BELL) osc('sine', f, gain(v, bell));
    loop(brown, filter('bandpass', 170, 1.6, breath));

    // Масса в темноте идёт мимо «воды», прямо в уши.
    const around = c.createStereoPanner();
    around.connect(master);
    const mass = gain(0, around);
    const massTone = filter('lowpass', 150, 2.5, mass);
    const m1 = osc('sawtooth', 37, massTone);
    const m2 = osc('sawtooth', 55.6, gain(0.5, massTone));
    const scrape = gain(0, around);
    const scrapeTone = filter('bandpass', 240, 6, scrape);
    loop(brown, scrapeTone);

    return {
      master, under, world, send, place, air, humGain, humTone, humOsc, breath, bell,
      around, mass, massTone, m1, m2, scrape, scrapeTone, white, limit, out,
    };
  }

  update(s: SoundState, dt: number) {
    this.music.update(s.music, dt);
    const stage = this.music.override?.stage;
    // Стадия из отладки приносит и свою воду.
    if (stage) s = { ...s, under: stage === 'under' ? 1 : 0, mass: -1 };
    this.t += dt;
    this.wait -= dt;
    if (this.wait > 0) return;
    this.wait = 0.06;
    const n = this.n;
    const t = this.t;
    const now = this.ctx.currentTime;
    const set = (p: AudioParam, v: number, tau = 0.12) => p.setTargetAtTime(v, now, tau);

    set(n.place.pan, clamp(s.pan, -1, 1) * 0.92, 0.07);
    const sway = 0.85 + 0.15 * Math.sin(t * 0.7) * Math.sin(t * 0.31 + 1);
    const clean = s.facing * s.facing;
    set(n.humGain.gain, s.hum * lerp(0.16, 0.62, s.facing) * sway, s.hum ? 0.25 : 0.05);
    set(n.humTone.frequency, lerp(95, 620, clean), 0.2);
    for (const o of n.humOsc) set(o.detune, s.lift * 100, 0.7);
    // Мимо объекта гул грязный, прямо на него чистый.
    set(n.breath.gain, lerp(1.5, 0.12, clean) * s.noise, s.noise ? 0.2 : CFG.music.noiseFade);
    set(n.bell.gain, 0.05 * s.hum * s.facing ** 3 * s.noise, s.noise ? 0.2 : CFG.music.noiseFade);
    set(n.air.gain, 0.05 * s.noise, s.noise ? 0.5 : CFG.music.noiseFade);

    set(n.under.frequency, 18000 * (260 / 18000) ** s.under, 0.35);
    set(n.world.gain, 1 - s.under * 0.72, 0.4);
    const loud = this.music.stage === 'finale' || this.music.stage === 'leave' ? CFG.music.finale : 1;
    if (!this.gone) set(this.voices.gain, CFG.music.level * loud * (1 - s.under * 0.72), 0.4);

    const on = s.mass >= 0;
    const m = clamp(s.mass, 0, 1);
    // Масса проходит за спиной слева направо и чуть возвращается.
    set(n.around.pan, Math.sin(-1.4 + m * 4.1) * 0.95, 0.15);
    const near = Math.sin(Math.PI * clamp(m * 0.94 + 0.06, 0, 1)) ** 0.7;
    set(n.mass.gain, on ? 0.12 + 0.44 * near : 0, on ? 0.4 : 0.25);
    set(n.massTone.frequency, 90 + 260 * near, 0.3);
    set(n.m1.frequency, 37 - 5 * m + Math.sin(t * 2.1) * 0.7, 0.2);
    set(n.m2.frequency, 55.6 - 8 * m, 0.2);
    const creak = Math.max(0, Math.sin(t * 2.7) * Math.sin(t * 1.13 + 0.6));
    set(n.scrape.gain, on ? near * creak * 2.4 : 0, 0.12);
    set(n.scrapeTone.frequency, 170 + 210 * creak + 90 * m, 0.15);
  }

  private burst(freq: number, to: number, q: number, level: number, time: number, pan = 0) {
    const c = this.ctx;
    const now = c.currentTime;
    const s = c.createBufferSource();
    s.buffer = this.n.white;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, now);
    f.frequency.exponentialRampToValueAtTime(to, now + time);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(level, now + time * 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, now + time);
    const p = c.createStereoPanner();
    p.pan.value = clamp(pan, -1, 1);
    s.connect(f).connect(g).connect(p).connect(this.n.world);
    s.start(now, Math.random() * 3, time + 0.1);
  }

  private thud(freq: number, level: number, time: number) {
    const c = this.ctx;
    const now = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(freq * 1.6, now);
    o.frequency.exponentialRampToValueAtTime(freq, now + 0.25);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(level, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + time);
    o.connect(g).connect(this.n.world);
    o.start(now);
    o.stop(now + time + 0.1);
  }

  /** Тумблер визора. */
  power() {
    this.burst(1800, 700, 2, 0.12, 0.05);
    this.thud(54, 0.35, 1.6);
  }
  tick() {
    this.burst(3200, 2400, 4, 0.03, 0.03);
  }
  /** Сухой щелчок: ответ на действие без задержки. */
  click() {
    this.burst(4200, 3600, 5, 0.045, 0.025);
  }
  /** Задержка, о которой сообщает браузер, мс. */
  delay() {
    const c = this.ctx as AudioContext;
    return { base: (c.baseLatency ?? 0) * 1000, out: (c.outputLatency ?? 0) * 1000 };
  }
  drain(pan: number) {
    this.burst(2600, 160, 2.5, 0.34, 2.8, pan);
  }
  fill() {
    this.thud(47, 0.5, 3);
    this.burst(180, 900, 3, 0.16, 2.6);
  }
  /** Музыка вступления гаснет и больше не вернётся. Звуки касаний и журнала остаются. */
  farewell() {
    this.gone = true;
    for (const g of [this.voices, this.hall]) {
      g.gain.cancelScheduledValues(this.ctx.currentTime);
      g.gain.setTargetAtTime(0, this.ctx.currentTime, CFG.music.farewell);
    }
  }
  /** Квадрат сомкнулся. */
  pop() {
    this.thud(38, 0.55, 2.4);
  }

  /** Выход для отладки: средний уровень, пик и сжатие в децибелах. */
  private meter: AnalyserNode | null = null;
  /** Сколько раз выход доходил до предела. */
  overloads = 0;
  output() {
    if (!this.meter) {
      this.meter = this.ctx.createAnalyser();
      this.meter.fftSize = 8192;
      this.n.out.connect(this.meter);
    }
    const d = new Float32Array(8192);
    this.meter.getFloatTimeDomainData(d);
    let sum = 0;
    let peak = 0;
    for (const v of d) {
      sum += v * v;
      peak = Math.max(peak, Math.abs(v));
    }
    if (peak >= 0.98) this.overloads++;
    return { rms: Math.sqrt(sum / d.length), peak, squeeze: this.n.limit.reduction };
  }
  level() {
    return this.output().rms;
  }
}
