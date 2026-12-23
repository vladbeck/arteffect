import { CFG } from './config';
import { answerOf, BAR, barOf, BLOCK, BLUE, DAWN, degree, GREEN, noteOfSector, pageBar, RED, RISE, STRINGS, toneOf, touchOf, YELLOW, type Drum, type Form, type Hit } from './score';
import { clamp } from './util';

export type Stage = 'off' | 'calib' | 'signal' | 'object' | 'color' | 'under' | 'hush' | 'finale' | 'leave' | 'dawn' | 'page';

export interface MusicState {
  stage: Stage;
  /** Сколько голосов уже вступило: 0..4. */
  colors: number;
  /** Который голос собирается или -1. */
  seek: number;
  /** Насколько заполнено кольцо. */
  fill: number;
  /** Телефон почти неподвижен. */
  still: boolean;
  /** Резкое движение. */
  jerk: boolean;
  /** Ход темноты 0..1. */
  slide: number;
  /** Насколько проявился объект 0..1. */
  reveal: number;
}

export const SILENT: MusicState = { stage: 'off', colors: 0, seek: -1, fill: 0, still: false, jerk: false, slide: 0, reveal: 0 };

/** Для теста и записи: что и на какое время поставлено. */
export interface Played {
  t: number;
  /** Когда поставлено. */
  asked: number;
  step: number;
  voice: string;
  notes: number[];
}

interface Live {
  from: number;
  to: number;
  src: AudioScheduledSourceNode[];
}

/** Струнная нота, которую ещё можно отпустить. */
interface Bow {
  midi: number;
  from: number;
  off: (t: number, fade: number) => void;
}

const M = CFG.music;
const NAMES = ['yellow', 'blue', 'red', 'green'];
/** Как звучат вступившие голоса, когда отдано n цветов: форма и сила. */
const MIX: Record<number, [Form, number][]> = {
  0: [],
  1: [['full', 0.9]],
  2: [['full', 0.75], ['full', 0.85]],
  3: [['full', 0.6], ['full', 0.8], ['full', 0.8]],
  4: [['thin', 0.5], ['full', 0.55], ['thin', 0.5], ['full', 0.9]],
};
/** В каком порядке голоса уходят в конце. */
const LEAVE = [RED, BLUE, YELLOW, GREEN];
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Единый такт, голоса фигур и стадии. */
export class Music {
  /** Сюда смотрит отладка: стадия вместо той, что просит игра. */
  override: MusicState | null = null;
  /** Включённые вручную голоса. Пусто: играет стадия. */
  readonly solo = new Set<number>();
  onPlay: ((p: Played) => void) | null = null;
  readonly six = 60 / M.tempo / 4;
  /** Начало отсчёта сетки. */
  anchor: number;

  private s: MusicState = SILENT;
  private next = 0;
  private plan: Hit[][] = [];
  private live: Live[] = [];
  private entered = 0;
  private turn = 0;
  private block = 0;
  private bar = 0;
  private finaleBar = -1;
  private leaveBar = -1;
  private gathered = 0;
  private form: Form | '' = '';
  private pulse = 0;
  private scatter = 0;
  private strikeAt = -1;
  private sector: number | null = null;
  private turnedAt = -1;
  private seed = 7;
  /** После возвращения такт повторяется, а не пропускается. */
  private resumed = false;
  /** Пора сыграть последнюю ноту. */
  private last = false;
  /** Ноты растущего аккорда и все звучащие струнные. */
  private rise: Bow[] = [];
  private bows: Bow[] = [];
  private dawnAt = -1;
  private page = -1;
  /** Ноты от касаний, шестнадцатая последней и та, что тянется под пальцем. */
  private touched: Live[] = [];
  private touchedAt = -1;
  private held: Bow | null = null;

  private readonly bus: GainNode[];
  private readonly free: GainNode;
  private readonly pulseOut: GainNode;
  private readonly sides: GainNode[];
  private readonly stringTone: BiquadFilterNode;
  private readonly deep: GainNode;
  private readonly slideTone: OscillatorNode;
  private readonly slideGain: GainNode;

  constructor(
    private readonly ctx: BaseAudioContext,
    out: { dry: AudioNode; room: AudioNode; place: AudioNode; deep: AudioNode },
    private readonly white: AudioBuffer,
  ) {
    const c = ctx;
    this.anchor = c.currentTime + 0.1;
    const gain = (v: number, ...to: AudioNode[]) => {
      const g = c.createGain();
      g.gain.value = v;
      for (const n of to) g.connect(n);
      return g;
    };
    // Одна задержка на всех, повторы с каждым разом глуше.
    const echo = c.createDelay(1);
    echo.delayTime.value = this.six * M.echoSteps;
    const tone = c.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    echo.connect(tone);
    tone.connect(gain(M.echoFeedback, echo));
    tone.connect(gain(1, out.dry, out.room));
    this.bus = M.voices.map((v) => {
      const p = c.createStereoPanner();
      p.pan.value = v.pan;
      p.connect(out.dry);
      p.connect(gain(v.room, out.room));
      p.connect(gain(v.echo, echo));
      return gain(v.level, p);
    });
    this.free = gain(M.free.level, out.dry);
    this.free.connect(gain(M.free.room, out.room));
    this.free.connect(gain(M.free.echo, echo));
    this.pulseOut = gain(M.pulse, out.place);
    // Струнные: тонкие снизу, фильтр общий, две пилы каждой ноты разведены по сторонам.
    const thin = c.createBiquadFilter();
    thin.type = 'highpass';
    thin.frequency.value = 170;
    thin.connect(out.dry);
    thin.connect(gain(M.strings.room, out.room));
    this.stringTone = c.createBiquadFilter();
    this.stringTone.type = 'lowpass';
    this.stringTone.Q.value = 0.8;
    this.stringTone.frequency.value = M.strings.dark;
    this.stringTone.connect(thin);
    this.sides = [-0.6, 0.6].map((pan) => {
      const p = c.createStereoPanner();
      p.pan.value = pan;
      p.connect(this.stringTone);
      return gain(M.strings.level, p);
    });
    this.deep = gain(1, out.deep);
    this.slideGain = gain(0, this.deep);
    this.slideTone = c.createOscillator();
    this.slideTone.frequency.value = hz(M.under.note);
    this.slideTone.connect(this.slideGain);
    this.slideTone.start();
  }

  private random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  timeOf(step: number) {
    return this.anchor + step * this.six;
  }
  get stage() {
    return this.s.stage;
  }

  // ---------- что просит игра ----------

  update(asked: MusicState, dt: number) {
    const s = this.override ?? asked;
    const was = this.s.stage;
    this.s = s;
    const now = this.ctx.currentTime;

    if (s.seek < 0 || s.stage !== 'color') this.gathered = 0;
    else this.gathered = Math.max(s.fill, this.gathered > 0.01 ? Math.max(M.keep, this.gathered - (dt * (1 - M.keep)) / (2 * BAR * this.six)) : 0);
    const form: Form | '' = this.gathered <= 0.02 ? '' : this.gathered < 0.36 ? 'one' : this.gathered < 0.68 ? 'two' : 'full';
    // Каждая новая ступень сразу слышна, даже если в рисунке сейчас пауза.
    if (form && form !== this.form && s.fill >= this.gathered && form !== 'full') this.answer(s.seek, form === 'two' ? 0.7 : 0.6);
    this.form = form;

    const wants = s.stage === 'signal' ? (s.still ? 1 : 0) : s.stage === 'object' ? 0.45 : 0;
    this.pulse += (wants - this.pulse) * (1 - Math.exp(-dt / (wants > this.pulse ? 1.6 : 0.5)));
    if (s.stage === 'signal' && s.jerk) {
      if (this.pulse > 0.2 && !this.scatter) this.scatter = 10;
      this.pulse = 0;
    }

    if (s.stage !== was) {
      if (s.stage === 'finale') {
        // До этого была тишина, поэтому сдвиг сетки не слышен.
        this.entered = 4;
        this.finaleBar = -1;
        this.restart();
      }
      if (s.stage !== 'leave') this.leaveBar = -1;
      if (s.stage !== 'color' && s.stage !== 'under' && s.stage !== 'finale' && s.stage !== 'leave') {
        this.plan = [];
        if (s.stage !== 'hush') this.entered = 0;
      }
      this.strings(was, s.stage);
      this.strikeAt = -1;
      if (s.stage !== 'signal') this.scatter = 0;
      if (s.stage === 'calib') this.sector = null;
    }
    const on = s.stage === 'under';
    if (!on && s.stage === was) return;
    this.slideGain.gain.setTargetAtTime(on ? M.under.tone : 0, now, on ? 0.9 : 0.12);
    this.slideTone.frequency.setTargetAtTime(hz(M.under.note - M.under.fall * clamp(s.slide, 0, 1)), now, 0.2);
  }

  /** Поворот во время калибровки. Щелчок сразу, нота по сетке. Возвращает, был ли щелчок. */
  turned(yaw: number) {
    if (this.s.stage !== 'calib') return false;
    if (this.sector === null) {
      this.sector = Math.round(yaw / 15);
      return false;
    }
    let off = yaw - this.sector * 15;
    off = ((((off + 180) % 360) + 360) % 360) - 180;
    // Запас, чтобы на границе нота не дрожала.
    if (Math.abs(off) < 15) return false;
    this.sector += Math.trunc(off / 15);
    const step = this.soon();
    if (step - this.turnedAt < 2 && step >= this.turnedAt) return true;
    this.turnedAt = step;
    this.pluck(this.timeOf(step), step, 'turn', noteOfSector(this.sector), 1, 1.5, this.free);
    return true;
  }

  /** Цвет взят: нота этого голоса на ближайшей шестнадцатой. */
  answer(voice: number, vel = 1) {
    const step = this.soon();
    this.play(voice, { step: 0, notes: answerOf(voice), drum: voice === RED ? 'snap' : undefined, len: 4, vel, bright: 1 }, step, this.timeOf(step), true);
  }

  // ---------- касания ----------

  /** Нота от касания: одна на шестнадцатую и не больше предела сразу. Лишние пропускаются. */
  touch(voice: number, along: number) {
    const step = this.soon();
    const now = this.ctx.currentTime;
    this.touched = this.touched.filter((l) => l.to > now);
    if (step <= this.touchedAt || this.touched.length >= CFG.touch.maxNotes) return false;
    this.touchedAt = step;
    const before = this.live.length;
    this.play(voice, touchOf(voice, along, CFG.touch.level), step, this.timeOf(step), true);
    this.touched.push(...this.live.slice(before));
    return this.live.length > before;
  }

  /** Тихая нота, пока палец на фигуре. */
  hold(voice: number, along: number) {
    this.release();
    if (this.full) return false;
    const c = this.ctx;
    const step = this.soon();
    const t = this.timeOf(step);
    const notes = toneOf(voice, along);
    const g = this.env(this.bus[voice]);
    g.gain.setTargetAtTime(CFG.touch.holdLevel[voice], t, 0.14);
    const src: AudioScheduledSourceNode[] = [];
    const tone = (type: OscillatorType, f: number, to: AudioNode) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = f;
      o.connect(to);
      o.start(t);
      src.push(o);
    };
    if (voice === RED) {
      // Узкий поёт шумом, сжатым почти до ноты.
      const s = c.createBufferSource();
      s.buffer = this.white;
      s.loop = true;
      const b = c.createBiquadFilter();
      b.type = 'bandpass';
      b.Q.value = 28;
      b.frequency.value = hz(notes[0]);
      s.connect(b).connect(g);
      s.start(t);
      src.push(s);
    } else if (voice === GREEN) for (const n of notes) for (const k of [1, 1.0022]) tone('sine', hz(n) * k, g);
    else tone(voice === BLUE ? 'square' : 'triangle', hz(notes[0]), this.low(voice === BLUE ? 420 : 1500, 0.6, g));
    const live: Live = { from: t, to: Infinity, src };
    this.note(live, step, `${NAMES[voice]} held`, notes);
    this.held = {
      midi: notes[0] ?? 0,
      from: t,
      off: (at, fade) => {
        const end = Math.max(at, t + 0.02);
        g.gain.setTargetAtTime(0, end, fade);
        for (const s of src) s.stop(end + fade * 8);
        live.to = end + fade * 8;
      },
    };
    return true;
  }
  release() {
    this.held?.off(this.ctx.currentTime, 0.18);
    this.held = null;
  }

  // ---------- струнные ----------

  private strings(was: Stage, stage: Stage) {
    const pair = `${was} ${stage}`;
    if (pair !== 'signal object' && pair !== 'dawn page') {
      for (const b of this.bows) b.off(this.ctx.currentTime, 0.3);
      this.bows = [];
      this.rise = [];
    }
    this.dawnAt = this.page = -1;
    const cut = this.stringTone.frequency;
    const step = this.soon();
    const t = this.timeOf(step);
    if (stage === 'object' || stage === 'page') {
      // Объект или страница появились: аккорд раскрывается целиком.
      for (const n of stage === 'object' ? RISE : DAWN) if (!this.rise.some((b) => b.midi === n)) this.grow(n, t, step, 0.12);
      cut.setTargetAtTime(M.strings.bright, t, 0.25);
      if (stage === 'object') {
        const end = this.timeOf(step + 2 * BAR);
        cut.setTargetAtTime(M.strings.dark, end - 1, 1);
        for (const b of this.rise) b.off(end, 0.8);
        this.rise = [];
      }
    } else if (stage === 'signal' || stage === 'dawn') cut.setTargetAtTime(M.strings.dark, t, 0.2);
  }

  private grow(midi: number, t: number, step: number, attack = 0.3) {
    const b = this.bow(midi, t, step, 1, attack);
    if (b) this.rise.push(b);
  }

  /** Две расстроенные пилы. Огибающая без изломов: её можно отпустить в любой миг. */
  private bow(midi: number, t: number, step: number, vel: number, attack: number): Bow | null {
    if (this.full) return null;
    const src = this.sides.map((side, i) => {
      const g = this.env(side);
      g.gain.setTargetAtTime(vel, t, attack);
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz(midi) * 2 ** (((i ? 6 : -6) + (this.random() - 0.5) * 3) / 1200);
      o.connect(g);
      o.start(t);
      return { o, g };
    });
    const live: Live = { from: t, to: Infinity, src: src.map((x) => x.o) };
    this.note(live, step, 'strings', [midi]);
    const bow: Bow = {
      midi,
      from: t,
      off: (at, fade) => {
        const end = Math.max(at, t + 0.02);
        for (const { o, g } of src) {
          g.gain.setTargetAtTime(0, end, fade);
          o.stop(end + fade * 8);
        }
        live.to = end + fade * 8;
      },
    };
    this.bows.push(bow);
    return bow;
  }

  /** Аккорд растёт и убывает вместе с объектом, по ноте на восьмую. */
  private follow(t: number, step: number) {
    const all = RISE.length - 1;
    const at = this.rise.length;
    const need = (i: number) => 0.06 + (i * 0.86) / all;
    if (at < all && this.s.reveal > need(at)) this.grow(RISE[at], t, step);
    else if (at && this.s.reveal < need(at - 1) - 0.08) this.rise.pop()!.off(t, 0.25);
  }

  private soon() {
    return Math.max(0, Math.ceil((this.ctx.currentTime + 0.004 - this.anchor) / this.six));
  }

  // ---------- такт ----------

  /** Такт начинается заново: после возвращения на вкладку и перед финалом. */
  restart() {
    const now = this.ctx.currentTime;
    for (const l of this.live)
      if (l.from > now)
        for (const s of l.src) {
          try {
            s.stop(now);
          } catch {
            /* уже остановлен */
          }
        }
    this.live = this.live.filter((l) => l.from <= now);
    this.anchor = now + 0.06;
    this.next = 0;
    this.turnedAt = this.touchedAt = -1;
    if (this.strikeAt >= 0) this.strikeAt = 0;
    this.resumed = true;
  }
  /** Вызывать часто. Время нот от точности вызова не зависит. */
  tick() {
    const now = this.ctx.currentTime;
    while (this.timeOf(this.next) < now + M.lookahead) {
      const t = this.timeOf(this.next);
      this.step(this.next, t, t >= now);
      this.next++;
    }
    this.live = this.live.filter((l) => l.to > now);
  }

  private step(n: number, t: number, audible: boolean) {
    const i = n % BAR;
    if (i === 0) this.newBar();
    if (!audible) return;
    const s = this.s;
    if (this.last) {
      this.last = false;
      this.final(t, n);
    }
    this.plan.forEach((hits, voice) => {
      for (const h of hits) if (h.step === i) this.play(voice, h, n, t);
    });

    // Отданный голос до начала следующего такта звучит так, как собрался.
    const waits = s.stage === 'color' && s.seek < 0 && s.colors > this.entered;
    const voice = waits ? s.colors - 1 : s.seek;
    const form = waits ? 'full' : this.form;
    if (s.stage === 'color' && voice >= 0 && form && !this.solo.size) {
      const bar = barOf({ ...this.ask(voice), variant: this.turn + 1 + voice, form, vel: M.gather, drive: voice === RED });
      for (const h of bar) if (h.step === i) this.play(voice, h, n, t, true);
    }
    if ((s.stage === 'signal' || s.stage === 'object') && i % 4 === 0 && this.pulse > 0.08) this.beat(t, n, this.pulse * (i ? 0.75 : 1));
    if (this.scatter > 0) {
      this.scatter--;
      if (this.random() < 0.65)
        this.pluck(t, n, 'scatter', degree(Math.floor(this.random() * 9), false, 50), 0.25 + this.scatter * 0.06, 0.5, this.free);
    }
    if (s.stage === 'signal' && i % 2 === 0) this.follow(t, n);
    if (s.stage === 'dawn') {
      if (this.dawnAt < 0) this.dawnAt = n;
      if ((n - this.dawnAt) % 5 === 0 && this.rise.length < DAWN.length) this.grow(DAWN[this.rise.length], t, n, 0.5);
    }
    if (s.stage === 'under') {
      if (this.strikeAt < 0 && i % 4 === 0) this.strikeAt = n;
      if (this.strikeAt >= 0 && (n - this.strikeAt) % BAR === 0) this.strike(t, n);
    }
  }

  private ask(voice: number) {
    return { voice, variant: this.turn + voice, bar: this.bar, block: this.block };
  }

  private newBar() {
    const s = this.s;
    const again = this.resumed;
    this.resumed = false;
    if (s.stage === 'page' && !this.solo.size) {
      if (!again) this.page++;
      // Тема вступает, раскрытый аккорд переходит в неё.
      for (const b of this.rise) b.off(this.timeOf(this.next), 0.5);
      this.rise = [];
      this.plan = pageBar(Math.max(0, this.page));
      return;
    }
    const singing = s.stage === 'color' || s.stage === 'finale' || s.stage === 'leave' || this.solo.size > 0;
    if (!singing) {
      this.plan = [];
      return;
    }
    if (s.stage === 'color' && s.colors !== this.entered) {
      this.entered = s.colors;
      this.changed(true);
    } else if (s.stage === 'finale' && this.finaleBar < 0) this.changed(true);
    else if (!again && ++this.bar >= BLOCK) this.changed((this.block + 1) % 2 === 0);
    if (s.stage === 'finale' && !(again && this.finaleBar >= 0)) this.finaleBar++;
    if (s.stage === 'leave' && !again) this.leaveBar++;

    this.plan = [];
    if (this.solo.size) {
      for (const v of this.solo) this.plan[v] = barOf({ ...this.ask(v), drive: this.solo.has(RED) });
      return;
    }
    if (s.stage === 'color') {
      MIX[this.entered].forEach(([form, vel], v) => {
        this.plan[v] = barOf({ ...this.ask(v), form, vel, drive: this.entered === 3 });
      });
      return;
    }
    // Уходить нечему, если финала не было.
    if (this.finaleBar < 0) return;
    const major = s.stage === 'leave' || this.finaleBar >= M.minorBars;
    LEAVE.forEach((v, order) => {
      if (s.stage === 'leave' && order <= this.leaveBar) return;
      this.plan[v] = barOf({ ...this.ask(v), major, drive: true, finale: true });
    });
    if (s.stage === 'leave' && this.leaveBar === LEAVE.length - 1) this.last = true;
    if (s.stage === 'leave' && this.leaveBar >= LEAVE.length) this.finaleBar = -1;
  }

  /** Небольшая перемена. С turn голоса берут другой вариант петли. */
  private changed(turn: boolean) {
    this.bar = 0;
    this.block++;
    if (turn) this.turn++;
  }

  // ---------- голоса ----------

  private note(kind: Live, step: number, voice: string, notes: number[]) {
    this.live.push(kind);
    this.onPlay?.({ t: kind.from, asked: this.ctx.currentTime, step, voice, notes });
  }
  private get full() {
    return this.live.length >= M.maxNotes;
  }

  private osc(type: OscillatorType, f: number, t: number, end: number, to: AudioNode) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.connect(to);
    o.start(t);
    o.stop(end);
    return o;
  }
  private env(to: AudioNode) {
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.connect(to);
    return g;
  }
  private low(f: number, q: number, to: AudioNode) {
    const b = this.ctx.createBiquadFilter();
    b.type = 'lowpass';
    b.frequency.value = f;
    b.Q.value = q;
    b.connect(to);
    return b;
  }

  private play(voice: number, h: Hit, step: number, t: number, short = false) {
    if (voice === STRINGS) {
      for (const n of h.notes) this.bow(n, t, step, h.vel, 0.35)?.off(t + h.len * this.six, 0.45);
      this.bows = this.bows.filter((b) => b.from > t - 8);
    } else if (voice === RED) this.drum(h, step, t);
    else if (voice === YELLOW) this.pluck(t, step, NAMES[YELLOW], h.notes[0], h.vel, h.len > 4 ? 1.5 : 0.55, this.bus[YELLOW], 2600 * h.bright);
    else if (voice === BLUE) this.bass(h, step, t);
    else this.chord(h, step, t, short);
  }

  private pluck(t: number, step: number, name: string, midi: number, vel: number, decay: number, to: AudioNode, cut = 1700) {
    if (this.full) return;
    const end = t + decay;
    const g = this.env(to);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    // Небольшая расстройка: тепло живого прибора.
    const f = hz(midi) * 2 ** (((this.random() - 0.5) * 7) / 1200);
    this.note({ from: t, to: end, src: [this.osc('triangle', f, t, end + 0.01, this.low(cut, 0.5, g))] }, step, name, [midi]);
  }

  private bass(h: Hit, step: number, t: number) {
    if (this.full) return;
    const hold = t + h.len * this.six * 0.92;
    const end = hold + 0.16;
    const g = this.env(this.bus[BLUE]);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(h.vel, t + 0.014);
    g.gain.exponentialRampToValueAtTime(h.vel * 0.55, hold);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    const f = this.low(300, 1.2, g);
    f.frequency.setValueAtTime(760 * h.bright, t);
    f.frequency.exponentialRampToValueAtTime(300 * h.bright, t + 0.35);
    this.note({ from: t, to: end, src: [this.osc('square', hz(h.notes[0]), t, end + 0.01, f)] }, step, NAMES[BLUE], h.notes);
  }

  private chord(h: Hit, step: number, t: number, short: boolean) {
    if (this.full) return;
    const attack = short ? 0.09 : 0.75;
    const hold = t + Math.max(attack + 0.05, h.len * this.six);
    const end = hold + (short ? 0.7 : 1.5);
    const g = this.env(this.bus[GREEN]);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(h.vel, t + attack);
    g.gain.linearRampToValueAtTime(h.vel * 0.8, hold);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    const src = h.notes.flatMap((n) => [this.osc('sine', hz(n), t, end + 0.01, g), this.osc('sine', hz(n) * 1.0022, t, end + 0.01, g)]);
    this.note({ from: t, to: end, src }, step, NAMES[GREEN], h.notes);
  }

  private drum(h: Hit, step: number, t: number) {
    if (this.full) return;
    const [f, q, time, level] = ({
      low: [150, 1.6, 0.16, 4.2],
      snap: [1700, 1.1, 0.12, 0.85],
      hat: [8200, 0.9, 0.05, 0.9],
      tick: [4300, 7, 0.03, 2.2],
    } as Record<Drum, number[]>)[h.drum ?? 'tick'];
    const s = this.ctx.createBufferSource();
    s.buffer = this.white;
    const b = this.ctx.createBiquadFilter();
    b.type = 'bandpass';
    b.Q.value = q;
    b.frequency.value = f * (h.drum === 'low' ? 1 : h.bright ** 0.4);
    const g = this.env(this.bus[RED]);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(h.vel * level, t + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + time);
    s.connect(b).connect(g);
    s.start(t, this.random() * 5, time + 0.02);
    this.note({ from: t, to: t + time, src: [s] }, step, NAMES[RED], []);
  }

  /** Пульс из гула. */
  private beat(t: number, step: number, vel: number) {
    if (this.full) return;
    const end = t + 0.42;
    const g = this.env(this.pulseOut);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    const src = [this.osc('sine', hz(38), t, end + 0.01, g), this.osc('triangle', hz(50), t, end + 0.01, this.low(420, 0.5, g))];
    this.note({ from: t, to: end, src }, step, 'pulse', [38]);
  }

  /** Медленный удар в темноте. */
  private strike(t: number, step: number) {
    const end = t + 1.5;
    const g = this.env(this.deep);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(M.under.strike, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    const o = this.osc('sine', hz(38), t, end + 0.01, g);
    o.frequency.setValueAtTime(hz(45), t);
    o.frequency.exponentialRampToValueAtTime(hz(38), t + 0.14);
    this.note({ from: t, to: end, src: [o] }, step, 'strike', [38]);
  }

  /** Последняя чистая нота. */
  private final(t: number, step: number) {
    const end = t + M.lastNote;
    const g = this.env(this.free);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(M.lastLevel, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    this.note({ from: t, to: end, src: [this.osc('sine', hz(74), t, end + 0.01, g)] }, step, 'last', [74]);
  }
}
