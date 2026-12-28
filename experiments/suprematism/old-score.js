// Картина -> ноты. Звука здесь нет, только что и когда играть. Одна картина и один круг: всегда одни ноты.

export const TEMPO = 108, BAR = 16, BARS = 2;
export const SIX = 60 / TEMPO / 4;
export const CHANNEL = { rect: 'bass', strip: 'arp', line: 'rhythm', circle: 'chord', half: 'chord', tri: 'melody' };

const MINOR = [0, 3, 5, 7, 10], MAJOR = [0, 2, 4, 7, 9], ROOT = 62;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;

/** Ступень пентатоники от ре. */
export function degree(d, major) {
  const o = Math.floor(d / 5);
  return ROOT + 12 * o + (major ? MAJOR : MINOR)[d - o * 5];
}

/** Нижняя и верхняя ступень канала: низ и верх экрана. */
const RANGE = { bass: [-10, -2], arp: [-1, 8], chord: [-4, 3], melody: [4, 11] };
/** Длина в шестнадцатых: у самой мелкой и у самой крупной фигуры. */
const LENGTH = { bass: [3, 12], arp: [3, 9], chord: [8, 28], melody: [4, 14], rhythm: [1, 1] };
/** Насколько громкой выходит нота канала такой же силы: подобрано по измерениям. */
const WEIGHT = { bass: 1, arp: 0.35, chord: 0.8, melody: 0.45, rhythm: 0.08 };
const DRUMS = ['low', 'tick', 'snap', 'hat'];

const light = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
/** Больше нуля: тёплый. Чёрный и серый около нуля. */
const warmth = ([r, , b]) => (r - b) / 255;

function average(list) {
  const sum = list.reduce((s, f) => s + f.area, 0) || 1;
  return [0, 1, 2].map((k) => list.reduce((s, f) => s + f.rgb[k] * f.area, 0) / sum);
}

/** Жребий, который для одной фигуры и круга всегда одинаков. */
function dice(id, round, n) {
  let s = (id + 1) * 7919 + (round + 1) * 104729 + n * 1299709;
  for (let i = 0; i < 3; i++) s = (s * 16807 + 11) % 2147483647;
  return s / 2147483647;
}

/** Общий лад: по средней всей картины. */
export const isMajor = (figures) => warmth(average(figures)) > 0.33;

/**
 * figures: { id, form, x, y, area, rgb }, где x и y от 0 до 1: слева направо и снизу вверх.
 * -> { major, gain, notes: { id, channel, step, notes, drum, len, vel, bright } }
 */
export function makeScore(figures, round = 0, bars = BARS) {
  const STEPS = BAR * bars;
  if (!figures.length) return { major: false, gain: 1, notes: [] };
  const major = isMajor(figures), notes = [];
  for (const channel of ['bass', 'arp', 'rhythm', 'chord', 'melody']) {
    const own = figures.filter((f) => CHANNEL[f.form] === channel);
    if (!own.length) continue;
    const mood = average(own), L = light(mood), warm = warmth(mood);
    // Тёплый ярче, холодный мягче, тёмный глуше и ниже.
    const bright = clamp(0.62 + L * 0.6 + warm * 0.35, 0.45, 1.5), down = L < 0.2 ? 2 : 0;
    const spread = own.length < 2 ? 0 : own.reduce((s, f) => s + Math.hypot(...f.rgb.map((v, k) => v - mood[k])), 0) / own.length;
    const lively = clamp((spread - 25) / 110, 0, 1) * 0.6;

    const list = own.map((f) => {
      const big = clamp((Math.sqrt(f.area) - 0.03) / 0.26, 0, 1), [lo, hi] = RANGE[channel] ?? [0, 3], up = clamp(f.y, 0, 1);
      const [short, long] = LENGTH[channel];
      const n = { id: f.id, channel, step: clamp(Math.floor(f.x * STEPS), 0, STEPS - 1), len: mix(short, long, big), vel: mix(0.55, 1, big), bright, d: Math.round(mix(lo, hi, up)) - down };
      if (channel === 'rhythm') n.drum = DRUMS[clamp(Math.floor(up * 4), 0, 3)];
      n.voices = channel !== 'chord' ? [0] : f.form === 'circle' ? [0, 2, 4] : [0, 3];
      return n;
    }).sort((a, b) => a.step - b.step || a.d - b.d);

    // Пёстрый канал живёт: в новом круге часть нот соседние или с тихим повтором.
    const extra = [];
    if (lively && round) for (const n of list) {
      if (dice(n.id, round, 0) > lively) continue;
      if (dice(n.id, round, 1) < 0.5 && !n.drum) n.d += dice(n.id, round, 2) < 0.5 ? -1 : 1;
      else if (channel !== 'chord') extra.push({ ...n, step: (n.step + 3) % STEPS, vel: n.vel * 0.55, len: Math.min(n.len, 3), again: true });
    }
    list.push(...extra);
    list.sort((a, b) => a.step - b.step || a.d - b.d);

    // Бас одноголосный: ноты не ложатся друг на друга и не гудят.
    if (channel === 'bass') {
      const taken = new Set();
      for (const n of list) { while (taken.has(n.step)) n.step = (n.step + 1) % STEPS; taken.add(n.step); }
      list.sort((a, b) => a.step - b.step);
      list.forEach((n, i) => { const next = i + 1 < list.length ? list[i + 1].step : list[0].step + STEPS; n.len = Math.max(1, Math.min(n.len, next - n.step)); });
    }
    for (const { d, voices, ...n } of list) notes.push({ ...n, notes: n.drum ? [] : voices.map((v) => degree(d + v, major)) });
  }
  // Громкость не растёт с числом фигур.
  const energy = notes.reduce((s, n) => s + WEIGHT[n.channel] * n.vel ** 2 * n.len, 0) / STEPS;
  return { major, gain: clamp(Math.sqrt(0.42 / Math.max(energy, 0.01)), 0.45, 1.7), notes };
}
