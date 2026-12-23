import { Sound } from './audio';
import { CFG } from './config';
import { SILENT, type MusicState, type Played } from './music';
import { SLAB } from './metal';
import { BAR, RED } from './score';
import { clamp } from './util';

/** Кусок записи: что происходит, сколько длится и как меняется состояние. k идёт от 0 до 1. */
interface Part {
  name: string;
  time: number;
  state: (t: number, k: number) => Partial<MusicState>;
  hum?: number;
  /** На сколько полутонов поднят гул. */
  lift?: number;
  /** Звук игры в начале куска. */
  start?: (s: Sound) => void;
}

const color = (i: number): Part[] => [
  { name: `цвет ${i + 1}: ожидание`, time: 5, state: () => ({ stage: 'color', colors: i, seek: i }) },
  { name: `цвет ${i + 1}: нашёл и потерял`, time: 5, state: (t) => ({ stage: 'color', colors: i, seek: i, fill: t < 1.3 ? t / 2 : Math.max(0, 0.65 - (t - 1.3) / 1.2) }) },
  { name: `цвет ${i + 1}: удержал`, time: 2, state: (_t, k) => ({ stage: 'color', colors: i, seek: i, fill: k }) },
  {
    name: `цвет ${i + 1}: вытекание и возврат`, time: 3.8,
    state: () => ({ stage: 'color', colors: i, seek: i, fill: 1 }),
    start: (s) => (s.click(), s.music.answer(i), s.drain(0.5)),
  },
  { name: `цвет ${i + 1}: деталь красится`, time: 4.4, state: () => ({ stage: 'color', colors: i + 1 }), start: (s) => s.fill() },
];

const [LIFT1, LIFT2] = CFG.music.lift;
const FREEZE = (CFG.square.freezeBars * BAR * 60) / CFG.music.tempo / 4;

/** Все стадии подряд, как в игре, но короче. */
export const TOUR: Part[] = [
  { name: 'калибровка', time: 15, hum: 0, state: () => ({ stage: 'calib' }) },
  { name: 'сигнал: покой', time: 8, state: (t) => ({ stage: 'signal', still: true, reveal: clamp((t - 5.5) / 3, 0, 1) }) },
  { name: 'сигнал: рывок', time: 1.5, state: (t) => ({ stage: 'signal', jerk: true, reveal: clamp(0.8 - t * 1.4, 0, 1) }) },
  { name: 'сигнал: снова покой', time: 6, state: (t) => ({ stage: 'signal', still: true, reveal: clamp((t - 3) / 3, 0, 1) }) },
  { name: 'объект', time: 9, state: () => ({ stage: 'object' }) },
  ...[0, 1, 2, 3].flatMap(color),
  { name: 'перед темнотой', time: 6, state: () => ({ stage: 'color', colors: 4 }) },
  { name: 'темнота', time: 6.5, state: (_t, k) => ({ stage: 'under', slide: k }) },
  { name: '«Можно.»', time: 3, hum: 0, state: () => ({ stage: 'hush' }) },
  { name: 'чёрный квадрат: покой', time: 5.1, hum: 0, state: () => ({ stage: 'hush' }) },
  { name: 'чёрный квадрат: ждёт', time: 5, hum: 0.55 * CFG.music.hushHum, state: () => ({ stage: 'hush' }) },
  { name: 'первое касание', time: 14, hum: 0.55, lift: LIFT1, state: () => ({ stage: 'finale', rung: 1 }), start: (s) => s.metal.strike(SLAB, 0.5, true) },
  { name: 'второе касание', time: 14, hum: 0.55, lift: LIFT2, state: () => ({ stage: 'finale', rung: 2 }), start: (s) => s.metal.strike(SLAB, 0.5, true) },
  { name: 'третье касание: такт тишины', time: FREEZE, hum: 0, state: () => ({ stage: 'finale', rung: 3 }), start: (s) => (s.metal.strike(SLAB, 0.5, false), s.pop()) },
  { name: 'мир без предметов', time: 10.3, hum: 0.55, state: () => ({ stage: 'finale', rung: 3 }) },
  { name: 'квадрат улетает', time: CFG.square.leaveBefore, hum: 0.1, state: () => ({ stage: 'leave' }) },
  { name: 'конец', time: 6.5, hum: 0, state: () => ({ stage: 'leave' }) },
  { name: 'перед страницей', time: CFG.music.dawn, hum: 0, state: () => ({ stage: 'dawn' }) },
  { name: 'страница о супрематизме', time: 92, hum: 0, state: () => ({ stage: 'page' }) },
  { name: 'тишина', time: 3, hum: 0, state: () => ({ stage: 'off' }) },
];

export interface Take {
  left: Float32Array;
  right: Float32Array;
  rate: number;
  played: Played[];
  anchors: number[];
  six: number;
  marks: { name: string; t: number }[];
}

/** Играет куски тем же кодом, что и игра. bare: только голоса, без гула и звуков игры. solo: один голос. noRhythm: без красного. */
export async function render(parts: Part[], opt: { bare?: boolean; solo?: number[]; noRhythm?: boolean } = {}): Promise<Take> {
  const rate = 48000;
  const total = parts.reduce((a, p) => a + p.time, 0);
  const ctx = new OfflineAudioContext(2, Math.ceil(total * rate), rate);
  const red = CFG.music.voices[RED];
  const level = red.level;
  if (opt.noRhythm) red.level = 0;
  const sound = new Sound(ctx);
  red.level = level;
  const played: Played[] = [];
  const anchors: number[] = [];
  sound.music.onPlay = (p) => played.push(p);
  opt.solo?.forEach((v) => sound.music.solo.add(v));
  const marks: Take['marks'] = [];
  let part = -1;
  let from = 0;
  let last = 0;
  let yaw = 0;
  const move = () => {
    const now = ctx.currentTime;
    const dt = now - last;
    last = now;
    while (part < 0 || (part < parts.length - 1 && now >= from + parts[part].time)) {
      if (part >= 0) from += parts[part].time;
      part++;
      marks.push({ name: parts[part].name, t: from });
      if (!opt.bare) parts[part].start?.(sound);
    }
    const p = parts[part];
    const t = now - from;
    const music = { ...SILENT, ...p.state(t, clamp(t / p.time, 0, 1)) };
    sound.update(
      {
        pan: 0.5 * Math.sin(now * 0.4), facing: 0.75, hum: opt.bare ? 0 : (p.hum ?? 1), lift: p.lift ?? 0,
        noise: music.stage === 'calib' || music.stage === 'signal' ? 1 : 0,
        under: music.stage === 'under' || p.name.startsWith('«') ? 1 : 0,
        mass: music.stage === 'under' && !opt.bare ? music.slide : -1, music,
      },
      dt,
    );
    if (music.stage === 'calib') {
      yaw += dt * 24 * (0.6 + 0.4 * Math.sin(now * 0.9));
      if (sound.music.turned(yaw)) sound.click();
    }
    sound.music.tick();
    if (anchors.at(-1) !== sound.music.anchor) anchors.push(sound.music.anchor);
  };
  move();
  for (let t = 0.04; t < total; t += 0.04)
    void ctx.suspend(t).then(() => {
      move();
      void ctx.resume();
    });
  const out = await ctx.startRendering();
  return { left: out.getChannelData(0), right: out.getChannelData(1), rate, played, anchors, six: sound.music.six, marks };
}

/** WAV, 16 бит, стерео. */
export function wav(take: Take): Uint8Array<ArrayBuffer> {
  const n = take.left.length;
  const v = new DataView(new ArrayBuffer(44 + n * 4));
  const text = (at: number, s: string) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  v.setUint32(4, 36 + n * 4, true);
  text(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 2, true);
  v.setUint32(24, take.rate, true);
  v.setUint32(28, take.rate * 4, true);
  v.setUint16(32, 4, true);
  v.setUint16(34, 16, true);
  text(36, 'data');
  v.setUint32(40, n * 4, true);
  for (let i = 0; i < n; i++) {
    v.setInt16(44 + i * 4, Math.round(clamp(take.left[i], -1, 1) * 32767), true);
    v.setInt16(46 + i * 4, Math.round(clamp(take.right[i], -1, 1) * 32767), true);
  }
  return new Uint8Array(v.buffer);
}
