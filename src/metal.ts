import { CFG } from './config';

/** Какой металл звучит под пальцем. Отдельно от музыки: свой тембр, без такта. */
interface Alloy {
  /** Высоты MIDI: место касания выбирает одну. */
  notes: number[];
  /** Призвуки: доля частоты, сила, время затухания в секундах. Доли не целые, поэтому это металл, а не нота. */
  modes: [number, number, number][];
  /** За сколько разгорается звук. Верхние призвуки у тяжёлого листа приходят позже. */
  attack: number;
  bloom: number;
  /** Дрожание громкости: частота, глубина, как быстро успокаивается. */
  sway: [number, number, number];
  /** Сдвиг высоты в начале, в центах: возвращается вместе с фигурой. */
  sag: number;
  /** Звук глохнет: верх фильтра в начале и в конце. */
  shade: [number, number] | null;
  /** Сам удар: частота и сила короткого шума. */
  tap: [number, number];
}

const TAU = Math.PI * 2;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
/** Частота, с которой фигура качается на своей пружине. */
const swing = (i: number) => {
  const { rate, damp } = CFG.touch.pieces[i];
  return (rate * Math.sqrt(Math.max(0, 1 - damp * damp))) / TAU;
};

const ALLOYS: Alloy[] = [
  // Треугольник: тонкий звонкий прут, громкость качается вместе с ним.
  {
    notes: [86, 89, 91, 93, 96],
    modes: [[1, 1, 3.4], [2.76, 0.5, 2.4], [5.4, 0.22, 1.2], [8.93, 0.08, 0.5]],
    attack: 0.002, bloom: 0, sway: [swing(0) * 2, 0.45, 1.6], sag: 14, shade: null, tap: [7000, 0.5],
  },
  // Широкий прямоугольник: тяжёлый лист, разгорается и долго гудит.
  {
    notes: [50, 53, 55, 57, 60],
    modes: [[1, 0.8, 6], [1.52, 0.6, 5.4], [2.09, 0.8, 4.8], [2.63, 0.55, 3.8], [3.47, 0.5, 2.8], [4.71, 0.3, 1.8]],
    attack: 0.006, bloom: 0.22, sway: [0.6, 0.12, 3], sag: -45, shade: null, tap: [420, 1.6],
  },
  // Узкий прямоугольник: зажатая полоса, резко дребезжит с той же частотой, что и дрожит.
  {
    notes: [74, 77, 79, 81, 84],
    modes: [[1, 0.8, 0.75], [1.07, 0.5, 0.6], [2.83, 0.7, 0.45], [5.13, 0.4, 0.3]],
    attack: 0.001, bloom: 0, sway: [71 / TAU, 0.95, 0.7], sag: 0, shade: null, tap: [3800, 1.2],
  },
  // Полукруг: толстый колокол, почти без движения, звук темнеет вместе с ним.
  {
    notes: [57, 60, 62, 65, 67],
    modes: [[1, 1, 2], [1.19, 0.45, 1.6], [2.01, 0.6, 1.5], [2.74, 0.45, 1.2], [4.22, 0.35, 0.9]],
    attack: 0.012, bloom: 0, sway: [0, 0, 1], sag: 0, shade: [4200, 260], tap: [900, 0.5],
  },
  // Чёрный квадрат: огромный лист, волна идёт по нему медленно, как по тяжёлой воде.
  {
    notes: [38, 41, 43, 45, 48],
    modes: [[1, 0.9, 5], [1.41, 0.5, 4.6], [2.26, 0.7, 4.2], [3.18, 0.6, 3.6], [4.37, 0.5, 3], [6.1, 0.3, 2.2], [8.3, 0.14, 1.4]],
    attack: 0.01, bloom: 0.55, sway: [1.6, 0.3, 3.5], sag: -70, shade: null, tap: [260, 2],
  },
];

/** Номер чёрного квадрата среди металлов. */
export const SLAB = 4;

export interface Struck {
  piece: number;
  /** full: цветная, dull: бесцветная или незасчитанное касание, bow: удержание. */
  kind: 'full' | 'dull' | 'bow';
  hz: number;
  t: number;
}

interface Ringing {
  out: GainNode;
  src: AudioScheduledSourceNode[];
}

/** Звуки касаний. У каждой фигуры звучит один удар: новый глушит прежний, как рука на металле. */
export class Metal {
  onStrike: ((s: Struck) => void) | null = null;
  private readonly out: GainNode;
  private readonly ringing: (Ringing | null)[] = ALLOYS.map(() => null);
  private bowed: Ringing | null = null;

  constructor(private readonly ctx: BaseAudioContext, to: AudioNode, private readonly white: AudioBuffer) {
    this.out = ctx.createGain();
    this.out.gain.value = CFG.touch.metal.level;
    this.out.connect(to);
  }

  /** Удар сразу, без ожидания такта: звук начинается вместе с движением. */
  strike(piece: number, along: number, coloured: boolean) {
    const a = ALLOYS[piece];
    const c = this.ctx;
    const t = c.currentTime;
    this.stop(this.ringing[piece], 0.012);
    // Бесцветная: тот же металл, но словно зажатый в руке.
    const short = coloured ? 1 : CFG.touch.metal.dull;
    const { ring, sum } = this.make(piece, t, coloured, false);
    const f0 = this.pitch(a, along);
    a.modes.forEach(([ratio, level, decay], i) => {
      const g = this.gain(0, sum);
      const rise = a.attack + (coloured ? (a.bloom * i) / a.modes.length : 0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level, t + rise);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rise + decay * short);
      const o = this.tone(f0 * ratio, g, ring, t, t + rise + decay * short + 0.02);
      if (a.sag && coloured) {
        o.detune.setValueAtTime(a.sag, t);
        o.detune.setTargetAtTime(0, t, 0.35);
      }
    });
    const [freq, force] = a.tap;
    const n = c.createBufferSource();
    n.buffer = this.white;
    const b = this.filter('bandpass', coloured ? freq : freq * 0.4, 1.2, this.gainAt(force, t, 0.03, sum));
    n.connect(b);
    n.start(t, Math.random() * 5, 0.05);
    ring.src.push(n);
    this.ringing[piece] = ring;
    this.onStrike?.({ piece, kind: coloured ? 'full' : 'dull', hz: f0, t });
  }

  /** Палец лежит: металл тихо поёт, будто по нему ведут смычком. */
  hold(piece: number, along: number) {
    this.release();
    const a = ALLOYS[piece];
    const t = this.ctx.currentTime;
    const { ring, sum } = this.make(piece, t, true, true);
    const f0 = this.pitch(a, along);
    for (const [ratio, level] of a.modes.slice(0, 4))
      // Две чуть разные частоты: медленные биения.
      for (const k of [1, 1.003]) {
        const g = this.gain(0, sum);
        g.gain.setTargetAtTime((level * CFG.touch.metal.bow) / 2, t, 0.25);
        this.tone(f0 * ratio * k, g, ring, t);
      }
    this.bowed = ring;
    this.onStrike?.({ piece, kind: 'bow', hz: f0, t });
    return true;
  }
  release() {
    this.stop(this.bowed, 0.16);
    this.bowed = null;
  }

  private pitch(a: Alloy, along: number) {
    return hz(a.notes[Math.min(a.notes.length - 1, Math.max(0, Math.floor(along * a.notes.length)))]);
  }

  /** Общая часть удара и удержания: глушение, дрожание, фильтр. */
  private make(piece: number, t: number, coloured: boolean, bow: boolean) {
    const a = ALLOYS[piece];
    const out = this.gain(CFG.touch.metal.levels[piece] * (coloured ? 1 : CFG.touch.metal.dullLevel), this.out);
    const ring: Ringing = { out, src: [] };
    let sum: AudioNode = out;
    if (!coloured) sum = this.filter('lowpass', 1500, 0.5, sum);
    else if (a.shade) {
      const [top, low] = a.shade;
      const f = this.filter('lowpass', bow ? low * 2.5 : top, 0.5, sum);
      if (!bow) f.frequency.setTargetAtTime(low, t, 0.3);
      sum = f;
    }
    const [rate, depth, calm] = a.sway;
    if (coloured && depth) {
      const deep = bow ? depth * 0.5 : depth;
      const body = this.gain(1 - deep / 2, sum);
      if (!bow) body.gain.linearRampToValueAtTime(1, t + calm);
      const shake = this.gain(deep / 2, body.gain);
      if (!bow) {
        shake.gain.setValueAtTime(deep / 2, t);
        shake.gain.linearRampToValueAtTime(0, t + calm);
      }
      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = rate;
      lfo.connect(shake);
      lfo.start(t);
      if (!bow) lfo.stop(t + calm + 0.1);
      ring.src.push(lfo);
      sum = body;
    }
    return { ring, sum };
  }

  private stop(r: Ringing | null, fade: number) {
    if (!r) return;
    const now = this.ctx.currentTime;
    r.out.gain.setTargetAtTime(0, now, fade);
    for (const s of r.src) s.stop(now + fade * 8);
  }

  private gain(v: number, to: AudioNode | AudioParam) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    g.connect(to as AudioNode);
    return g;
  }
  private gainAt(v: number, t: number, time: number, to: AudioNode) {
    const g = this.gain(0, to);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t + time);
    return g;
  }
  private filter(type: BiquadFilterType, f: number, q: number, to: AudioNode) {
    const b = this.ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    b.connect(to);
    return b;
  }
  private tone(f: number, to: AudioNode, ring: Ringing, t: number, end?: number) {
    const o = this.ctx.createOscillator();
    o.frequency.value = Math.min(f, 15000);
    o.connect(to);
    o.start(t);
    if (end) o.stop(end);
    ring.src.push(o);
    return o;
  }
}
