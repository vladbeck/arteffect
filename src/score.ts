/** Ноты игры: петли голосов и их варианты. Здесь нет звука, только что и когда играть. */

export const YELLOW = 0;
export const BLUE = 1;
export const RED = 2;
export const GREEN = 3;
/** Шестнадцатых в такте. */
export const BAR = 16;
/** Раз в столько тактов в петле что-то меняется. */
export const BLOCK = 8;

/** one и two: голос собирается, thin: редкий рисунок, full: весь. */
export type Form = 'one' | 'two' | 'thin' | 'full';
export type Drum = 'low' | 'snap' | 'hat' | 'tick';

export interface Hit {
  /** Шестнадцатая внутри такта. */
  step: number;
  /** Ноты MIDI. У ритма пусто. */
  notes: number[];
  drum?: Drum;
  /** Длина в шестнадцатых. */
  len: number;
  vel: number;
  /** Множитель частоты фильтра. */
  bright: number;
}

const MINOR = [0, 3, 5, 7, 10];
const MAJOR = [0, 2, 4, 7, 9];

/** Ступень пентатоники от ре. */
export function degree(d: number, major = false, root = 62) {
  const o = Math.floor(d / 5);
  return root + 12 * o + (major ? MAJOR : MINOR)[d - o * 5];
}
/** Бас и аккорды в мажоре: фа → фа-диез, соль → ля, до → си. */
const TO_MAJOR: Record<number, number> = { 5: 1, 7: 2, 0: -1 };
const lift = (n: number, major: boolean) => (major ? n + (TO_MAJOR[n % 12] ?? 0) : n);

interface Loop<T> {
  bars: number;
  hits: T[];
}
/** [шестнадцатая, ступень] */
const ARP: Loop<[number, number]>[] = [
  { bars: 2, hits: [[0, 0], [3, 2], [6, 3], [10, 5], [16, 4], [19, 3], [22, 2], [26, 3]] },
  { bars: 2, hits: [[0, 5], [2, 3], [6, 2], [9, 3], [14, 0], [18, 4], [22, 3], [25, 5]] },
  {
    bars: 4,
    hits: [
      [0, 0], [3, 3], [6, 5], [11, 7], [16, 6], [22, 5], [27, 3],
      [32, 2], [35, 3], [38, 5], [44, 4], [48, 3], [54, 2], [59, 0],
    ],
  },
];
const ARP_FINALE: Loop<[number, number]>[] = [
  {
    bars: 2,
    hits: [
      [0, 0], [2, 3], [4, 5], [6, 7], [8, 5], [10, 3], [13, 2],
      [16, 1], [18, 3], [20, 5], [22, 6], [24, 5], [27, 3], [30, 2],
    ],
  },
  {
    bars: 4,
    hits: [
      [0, 5], [3, 3], [6, 7], [8, 5], [11, 8], [14, 7], [16, 6], [19, 5], [22, 3], [26, 5],
      [32, 2], [35, 5], [38, 7], [40, 6], [43, 5], [46, 3], [48, 4], [51, 3], [54, 2], [58, 3],
    ],
  },
];
/** [шестнадцатая, нота, длина] */
type Low = [number, number, number];
/** До красного бас длинный и ровный: музыка ещё не качает. */
const BASS_LONG: Loop<Low>[] = [
  { bars: 4, hits: [[0, 38, 12], [16, 38, 8], [32, 41, 12], [48, 36, 12]] },
  { bars: 4, hits: [[0, 38, 14], [16, 45, 8], [32, 43, 12], [48, 36, 8], [56, 38, 6]] },
  { bars: 2, hits: [[0, 38, 14], [16, 41, 8], [24, 36, 6]] },
];
const BASS_DRIVE: Loop<Low>[] = [
  { bars: 2, hits: [[0, 38, 3], [6, 38, 2], [10, 50, 2], [16, 41, 3], [22, 41, 2], [26, 36, 4]] },
  { bars: 2, hits: [[0, 38, 5], [7, 45, 2], [12, 38, 2], [16, 43, 5], [23, 41, 2], [28, 36, 3]] },
  { bars: 4, hits: [[0, 38, 3], [6, 38, 3], [14, 41, 2], [16, 38, 6], [32, 36, 3], [38, 36, 3], [46, 38, 2], [48, 43, 4], [58, 41, 4]] },
];
type Chord = [number, number[], number];
const CHORDS: Loop<Chord>[] = [
  { bars: 4, hits: [[0, [50, 57, 65], 26], [32, [48, 55, 62], 26]] },
  { bars: 4, hits: [[0, [53, 57, 62], 26], [32, [50, 55, 62], 14], [48, [48, 57, 60], 12]] },
  { bars: 4, hits: [[0, [50, 57, 65], 14], [16, [53, 60, 65], 14], [32, [48, 55, 62], 14], [48, [50, 57, 62], 13]] },
];
/** Два такта: x удар, o слабый удар. */
const BEATS: Record<Drum, string>[] = [
  {
    low: 'x.........x.....x.........x.....',
    snap: '....x.......x.......x.......x...',
    hat: '..o...o...x...o...o...o...x...o.',
    tick: '.......o...............x......o.',
  },
  {
    low: 'x.....x.........x.....x...x.....',
    snap: '....o.......x.......o.......x..o',
    hat: 'o.x...o.x...o...o.x...o.x.....x.',
    tick: '.........x.....o.........x......',
  },
  {
    low: 'x.........x.x...x...............',
    snap: '....x.......x.......x.....o.x...',
    hat: '..x.o.x...x.o.x...x.o.x...x.o...',
    tick: '...o...........x...o.......o....',
  },
];
const DRUM_VEL: Record<Drum, number> = { low: 1, snap: 0.6, hat: 0.34, tick: 0.4 };

export interface Ask {
  voice: number;
  variant: number;
  /** Который такт внутри блока из восьми. */
  bar: number;
  /** Который блок с начала игры: от него зависят мелкие перемены. */
  block: number;
  major?: boolean;
  form?: Form;
  vel?: number;
  /** Есть ли ритм: бас с ним подвижнее. */
  drive?: boolean;
  finale?: boolean;
}

/** Чем меняется аккорд: обращения и пропуски. */
const TURNS: ((n: number[]) => number[])[] = [
  ([a, b, c]) => [b, c, a + 12],
  ([a, b, c]) => [c - 12, a, b],
  ([a, , c]) => [a, c],
  ([a, b]) => [a, b, a + 12],
  ([, b, c]) => [b, c],
];
const LOWS = [45, 50, 41, 43, 36];

const pick = <T>(list: T[], i: number) => list[i % list.length];

/** Один такт одного голоса. */
export function barOf(a: Ask): Hit[] {
  const { voice, bar, block, major = false, form = 'full', vel = 1 } = a;
  if (form === 'one' || form === 'two') return gathering(voice, form, major, vel);
  // Воздух: в каждом третьем блоке последний такт без арпеджио и ритма.
  if (block % 3 === 2 && bar === BLOCK - 1 && (voice === YELLOW || voice === RED)) return [];
  const bright = [1, 0.72, 1.3][block % 3];
  // Подобрано так, чтобы и соседние, и далёкие блоки отличались.
  const kind = (block + Math.floor(block / 6)) % 5;
  const out: Hit[] = [];
  const cut = <T extends [number, ...unknown[]]>(loop: Loop<T>, make: (h: T, i: number, changed: boolean) => Omit<Hit, 'step' | 'bright'>) => {
    const from = (bar % loop.bars) * BAR;
    // Первая нота баса держит лад, её не трогаем.
    const change = voice === BLUE ? 1 + (block % (loop.hits.length - 1)) : block % loop.hits.length;
    loop.hits.forEach((h, i) => {
      if (h[0] < from || h[0] >= from + BAR || (form === 'thin' && voice === YELLOW && i % 2)) return;
      out.push({ step: h[0] - from, bright, ...make(h, i, i === change) });
    });
  };
  if (voice === YELLOW) {
    const loop = pick(a.finale ? ARP_FINALE : ARP, a.variant);
    const side = Math.floor(block / loop.hits.length) % 2 ? -1 : 1;
    cut(loop, ([s, d], _i, c) => ({
      notes: [degree(c ? d + side : d, major)],
      len: 2,
      vel: vel * (s % 8 === 0 ? 1 : 0.72),
    }));
  } else if (voice === BLUE) {
    cut(pick(a.drive ? BASS_DRIVE : BASS_LONG, a.variant), ([s, n, len], _i, c) => ({
      notes: [lift(c ? (LOWS[kind] === n ? 38 : LOWS[kind]) : n, major)],
      len,
      vel: vel * (s % BAR === 0 ? 1 : 0.8),
    }));
  } else if (voice === GREEN) {
    cut(pick(CHORDS, a.variant), ([, n, len], _i, c) => ({
      notes: (c ? TURNS[kind](n) : n).map((x) => lift(x, major)),
      len,
      vel,
    }));
  } else {
    const beat = pick(BEATS, a.variant);
    const from = (bar % 2) * BAR;
    for (const drum of ['low', 'snap', 'hat', 'tick'] as Drum[]) {
      if (form === 'thin' && (drum === 'low' || drum === 'snap')) continue;
      for (let i = 0; i < BAR; i++) {
        // Перемена: щелчок каждый блок стоит на новом месте.
        const at = drum === 'tick' ? (from + i + block * 3) % 32 : from + i;
        const c = beat[drum][at];
        if (c !== 'x' && c !== 'o') continue;
        out.push({ step: i, notes: [], drum, len: 1, vel: vel * DRUM_VEL[drum] * (c === 'x' ? 1 : 0.55), bright });
      }
    }
  }
  return out.sort((x, y) => x.step - y.step);
}

const CORE: number[][] = [[62, 69], [38, 45], [], [50, 57]];

/** Голос собирается: сначала одна нота, потом две. */
function gathering(voice: number, form: 'one' | 'two', major: boolean, vel: number): Hit[] {
  const steps = form === 'one' ? [0, 8] : [0, 4, 8, 12];
  return steps.map((step, i) => {
    const second = form === 'two' && i % 2 === 1;
    if (voice === RED) return { step, notes: [], drum: second ? 'hat' : 'tick', len: 1, vel: vel * (second ? 0.34 : 0.4), bright: 1 };
    return { step, notes: [lift(CORE[voice][second ? 1 : 0], major)], len: form === 'one' ? 5 : 3, vel, bright: 1 };
  });
}

/** Нота направления: вперёд низко, за спиной высоко. */
export const noteOfSector = (sector: number) => {
  const k = ((sector % 24) + 24) % 24;
  return degree(k <= 12 ? k : 24 - k, false, 50);
};
/** Нота, которой голос отвечает на взятый цвет. */
export const answerOf = (voice: number) => (voice === RED ? [] : [CORE[voice][0]]);
