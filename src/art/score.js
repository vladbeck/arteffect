// Картина -> музыка: обертоны одного корня, узоры разной длины и долгий путь по кругу. Звука здесь нет.
import { character } from './character.js';

export const TEMPO = 108, BAR = 16, SIX = 60 / TEMPO / 4;
const CHANNEL = { rect: 'bass', strip: 'arp', line: 'rhythm', circle: 'chord', half: 'chord', tri: 'melody' };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Какие обертоны берёт картина: от холодной, терпкой, к тёплой, ясной. */
const SETS = [
  [2, 3, 4, 6, 7, 8, 11, 12, 13, 14, 16, 18, 21, 22, 24, 28],
  [2, 3, 4, 6, 7, 8, 9, 12, 14, 16, 18, 21, 24, 28],
  [2, 3, 4, 6, 8, 9, 10, 12, 14, 16, 18, 20, 24, 27],
  [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30],
];
/** Обертоны тянущегося корня. */
export const DRONE = [[1, 2, 3, 4, 7, 11], [1, 2, 3, 4, 7, 9], [1, 2, 3, 4, 6, 9], [1, 2, 3, 4, 5, 9]];
const RANGE = { bass: [3, 7], chord: [4, 12], arp: [8, 24], melody: [12, 30], motif: [8, 18], late: [12, 24] };
/** Длины петель в шестнадцатых: узоры сдвигаются друг против друга. */
const LENGTHS = [
  { bass: 32, arp: 24, melody: 48, chord: 64, rhythm: 16, motif: 32 },
  { bass: 32, arp: 28, melody: 40, chord: 48, rhythm: 16, motif: 36 },
  { bass: 24, arp: 20, melody: 40, chord: 56, rhythm: 12, motif: 28 },
  { bass: 40, arp: 12, melody: 28, chord: 48, rhythm: 20, motif: 44 },
];
/** Всё короткое: тянется только узор, а не звук. */
const HOLD = { bass: [1.2, 2.6], arp: [1, 2], chord: [1.5, 3], melody: [2, 4], rhythm: [1, 1] };
/** Сколько громкости даёт нота канала: подобрано по измерениям. */
const WEIGHT = { bass: 1, arp: 0.6, chord: 0.9, melody: 0.7, rhythm: 0.08 };
const DRUMS = ['low', 'tick', 'snap', 'hat'];

/** Жребий: для тех же чисел всегда тот же. */
function dice(...n) {
  let s = 17;
  for (const v of n) s = ((s + v + 1) * 48271 + 11) % 2147483647;
  s = (s * 16807) % 2147483647;
  return s / 2147483647;
}

export const setOf = (c) => Math.min(3, Math.floor(c.warm * 4));
/** Корень: от си у тёмных картин до соль у светлых, в герцах. */
export const rootOf = (c) => 440 * 2 ** ((23 + Math.round(c.light * 8) - 69) / 12);

/** Нота по высоте на экране: номер обертона. */
function partial(set, [lo, hi], y) {
  const own = SETS[set].filter((p) => p >= lo && p <= hi);
  return own[clamp(Math.floor(y * own.length), 0, own.length - 1)];
}

/** Металл в том же ряду. from: ступень из metal.js. */
export function metalPitch(c, from, k) {
  const base = { 10: 14, [-5]: 4, 5: 12, [-2]: 6 }[from], own = SETS[setOf(c)].filter((p) => p >= base);
  return rootOf(c) * own[Math.min(k, own.length - 1)];
}

/** Путь: задаётся картиной один раз, от правок не прыгает. */
export function makeForm(figures) {
  const c = character(figures);
  const seed = Math.floor(figures.reduce((s, f) => s + f.x * 7919 + f.y * 104729 + f.area * 1299709, 0));
  const long = clamp((1 - c.contrast) * 0.65 + dice(seed, 1) * 0.35, 0, 1);
  return {
    seed, first: c,
    bars: 52 + 4 * Math.round(long * 6), // от 1:56 до 2:49
    peak: mix(0.68, 0.42, c.contrast), height: mix(0.74, 1, c.contrast),
    twice: c.contrast > 0.6, // пёстрая поднимается два раза
    length: LENGTHS[Math.min(3, Math.floor(c.tilt * 4))],
    swing: mix(0, 0.1, c.tilt),
  };
}

/** Где мы на пути: сила от 0 до 1 и название части. */
export function journey(form, bar) {
  const round = Math.floor(bar / form.bars), p = (bar % form.bars) / form.bars;
  const hill = (top, from, to) => (p < top ? smooth((p - from) / (top - from)) : smooth((to - p) / (to - top)));
  const e = form.height * (form.twice ? Math.max(hill(form.peak * 0.85, 0.04, 0.72) * 0.86, hill(0.76, 0.48, 0.98)) : hill(form.peak, 0.04, 0.97));
  const top = form.twice ? 0.76 : form.peak;
  const part = e < 0.16 ? (p < 0.5 ? 'вступление' : 'возврат') : p > top + 0.04 ? (e > 0.4 ? 'развитие' : 'возврат') : e > 0.6 ? 'тема' : 'рост';
  return { round, p, e: 0.04 + 0.96 * e, part };
}

/** Собственная нота фигуры. */
function voice(form, c, f, n) {
  const channel = CHANNEL[f.form], big = clamp((Math.sqrt(f.area) - 0.03) / 0.26, 0, 1), L = form.length[channel];
  const note = {
    id: f.id, channel, L, at: clamp(Math.floor(f.x * L), 0, L - 1), big,
    len: mix(...HOLD[channel], big) * (n > 9 ? 0.85 : 1), vel: mix(0.6, 1, big), bright: clamp(0.7 + 0.5 * c.light + 0.25 * c.warm, 0.6, 1.4),
  };
  if (channel === 'rhythm') note.drum = DRUMS[clamp(Math.floor(f.y * 4), 0, 3)];
  else note.p = partial(setOf(c), RANGE[channel], clamp(f.y, 0, 0.999));
  return note;
}
export function ownNote(form, figures, id) {
  const f = figures.find((g) => g.id === id), c = character(figures);
  if (!f) return null;
  const { p, len, ...n } = voice(form, c, f, figures.length);
  return { ...n, len: Math.min(len, 6), hz: p ? p * rootOf(c) : 0 };
}

/** Щелчки тихой сетки в такте bar: k ударов, разложенных поровну по петле. Петля не равна такту, поэтому узор плывёт. g: место в петле. */
export function clicks(form, heavy, bar) {
  const loop = form.length.rhythm === 16 ? 12 : form.length.rhythm, k = Math.round(mix(0.42, 0.26, heavy) * loop), turn = Math.floor(dice(form.seed, Math.floor(bar / 8), 7) * loop), out = [];
  for (let step = 0; step < BAR; step++) { const g = (bar * BAR + step + turn) % loop; if ((g * k) % loop < k) out.push({ step, g, first: !g }); }
  return out;
}

/** Такт номер bar. hot: фигуры, которых недавно касались. */
export function makeBar(form, figures, bar, hot = new Set()) {
  const c = character(figures), way = journey(form, bar), { e, round, part } = way, root = rootOf(c), set = setOf(c);
  const from = bar * BAR, notes = [], n = figures.length, sparse = 1 - c.full;
  // Порядок вступления: суть, потом подробности. Начинают каждый круг другие две из четырёх главных.
  const order = [...figures].sort((a, b) => a.id - b.id), lead = Math.floor(dice(form.seed, round, 2) * Math.min(4, n));
  order.unshift(...order.splice(lead, 1));

  const put = (v, step, extra) => { const k = (((step - from) % v.L) + v.L) % v.L; for (let s = k; s < BAR; s += v.L) notes.push({ ...v, step: s, ...extra }); };
  order.forEach((f, i) => {
    const gate = i < 2 ? -0.12 : 0.08 + (0.56 * (i - 1)) / Math.max(1, n - 1);
    const level = Math.max(clamp((e - gate) / 0.14, 0, 1), hot.has(f.id) ? 1 : 0) * (hot.has(f.id) ? 1.3 : 1);
    if (level <= 0.02) return;
    const v = voice(form, c, f, n), cycle = Math.floor(from / v.L);
    v.vel *= level;
    // Напряжённая картина чаще меняет ноты между повторами.
    if (v.p && dice(form.seed, f.id, cycle, 3) < 0.05 + 0.3 * c.contrast) {
      const own = SETS[set].filter((p) => p >= RANGE[v.channel][0] && p <= RANGE[v.channel][1]), k = own.indexOf(v.p);
      v.p = own[clamp(k + (dice(form.seed, f.id, cycle, 4) < 0.5 ? -1 : 1), 0, own.length - 1)];
    }
    put(v, v.at);
    // Мелкие повторяются: чем плотнее картина, тем чаще.
    const open = smooth((e - 0.05) / 0.45), steady = v.channel === 'bass' || v.channel === 'chord';
    // Бас и аккорды не тянутся, а повторяются ровной фигурой, как в секвенсоре.
    const more = Math.round(steady ? (1.5 + 2.5 * c.full) * open : (1 - v.big) * (1 + 3.2 * c.full) * open);
    const gap = (steady ? [4, 6, 3, 8] : [3, 5, 6, 2])[Math.floor(dice(form.seed, f.id, 5) * 4)];
    for (let k = 1; k <= more; k++) put(v, v.at + k * gap, { vel: v.vel * (steady ? 0.84 : 0.68) ** k });
  });

  // Мотив: пять главных фигур слева направо. Есть у любой картины, даже без треугольников.
  const sing = smooth((e - 0.5) / 0.22);
  if (sing > 0.02 && n) {
    const late = part === 'развитие', L = form.length.motif, turn = (round + Math.floor(bar / 8)) % 4;
    const main = [...figures].filter((f) => f.form !== 'line').sort((a, b) => b.area - a.area).slice(0, 5).sort((a, b) => a.x - b.x);
    main.forEach((f, i) => {
      if (late && dice(form.seed, f.id, Math.floor(bar / 4), 6) < 0.35) return;
      // Каждые восемь тактов мотив иной: прямой, зеркальный, наоборот, сдвинутый.
      const y = turn === 1 ? 1 - f.y : f.y, k = turn === 2 ? main.length - 1 - i : i;
      const at = Math.round(((k + 0.45 * f.x) / main.length) * L * 0.72) + (turn === 3 ? 2 : 0);
      put({ id: f.id, channel: 'melody', L, len: mix(2, 4, c.round), vel: 0.85 * sing, bright: 0.9 + 0.3 * c.light, p: partial(set, late ? RANGE.late : RANGE.motif, clamp(y, 0, 0.999)) }, at);
    });
  }

  // Громкость идёт за путём, а не за числом фигур.
  const energy = notes.reduce((s, v) => s + WEIGHT[v.channel] * v.vel ** 2 * v.len, 0) / BAR;
  const gain = clamp(Math.sqrt((0.03 + 0.24 * e ** 1.3) / Math.max(energy, 0.02)), 0.2, 1.3);

  // Пульс: тяжёлая масса бьёт редко и глубоко, россыпь легко и с дробью.
  const heavy = c.mass, every = heavy > 0.72 ? 8 : 4, pulse = [];
  for (let s = 0; s < BAR; s += every) pulse.push({ step: s, vel: mix(0.42, 1, smooth(e * 1.4)) * (s % 8 ? 0.86 : 1) });
  // Между ударами: тихая сетка, которую задаёт картина. Россыпь дробит чаще, тяжёлая масса реже.
  const ticks = [], hit = (step, drum, vel) => { if (vel > 0.02) ticks.push({ step, drum, vel }); };
  const wake = (at) => smooth((e - at) / 0.25), quiet = mix(1, 0.7, heavy);
  for (const { step, first } of clicks(form, heavy, bar)) hit(step, 'tick', 0.3 * wake(0.14) * quiet * (first ? 1 : 0.7));
  // Тарелочка между долями, с роста. Шестнадцатые шёпотом, только у вершины.
  for (let s = 2; s < BAR; s += heavy > 0.72 ? 8 : 4) hit(s, 'hat', 0.42 * wake(0.3) * quiet);
  if (heavy < 0.72) for (let s = 1; s < BAR; s += 2) hit(s, 'hat', 0.16 * wake(0.55) * (0.6 + 0.4 * dice(form.seed, s, 8)));
  // Сухой ответ в теме: на второй и четвёртой доле, у тяжёлых один раз за такт.
  for (const s of heavy > 0.72 ? [12] : [4, 12]) hit(s, 'snap', 0.34 * wake(0.5));
  // Конец каждой восьмитактовой фразы отмечен короткой дробью.
  if (bar % 8 === 7) [11, 13, 14, 15].forEach((s, i) => hit(s, i % 2 ? 'low' : 'snap', (0.2 + 0.07 * i) * wake(0.2)));
  return {
    way, c, root, trueRoot: root, set, heavy, pulse, ticks, gain, sparse,
    notes: notes.map(({ p, L, at, big, ...v }) => ({ ...v, step: v.step, hz: p ? p * root : 0 })),
  };
}
