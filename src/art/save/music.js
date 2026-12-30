// Звук ролика: тот же движок, что в игре, только время идёт по кадрам, а не по звуковой карте.
import { Sound } from '../sound.js';
import { BAR, SIX, journey } from '../score.js';

export const RATE = 48000;
/** Ноты не должны попасть в отрицательное время. */
const LEAD = 0.01;

/** За два такта до темы: слышен и подъём, и она сама. */
export function opening(form) {
  for (let b = 0; b < form.bars; b++) if (journey(form, b).part === 'тема') return Math.max(0, b - 2);
  return Math.floor(form.bars * form.peak);
}

/**
 * voices: фигуры для музыки. total: секунды. strikes: удары металла [{ at, voice, force }]. away: когда музыка уходит.
 * scene: репетиция жителей { frames, fps, begin(sound), frame(t) }: их звуки попадают в ту же запись.
 * Возвращает { buffer, sound }: у sound потом спрашивают дыхание и ноты для каждого кадра.
 */
export async function play({ voices, form, total, strikes, away, scene = null }) {
  const ctx = new OfflineAudioContext(2, Math.round(total * RATE), RATE), sound = new Sound(ctx);
  const events = [...strikes.map(({ at, voice, force }) => [at, () => sound.metal.strike(voice, force)]), [away, () => sound.leave()]].sort((a, b) => a[0] - b[0]);
  sound.figures = () => voices;
  sound.clock = 0;
  sound.start(opening(form), form, LEAD);
  if (scene) { scene.begin(sound); for (let n = 0; n < scene.frames; n++) events.push([n / scene.fps, () => scene.frame(n / scene.fps)]); events.sort((a, b) => a[0] - b[0]); }
  for (let t = 0, i = 0; t < total; t += SIX / 4) {
    while (events.length && events[0][0] <= t) { const [at, run] = events.shift(); sound.clock = at; run(); }
    sound.clock = t;
    sound.tick();
    if (scene && ++i % 8 === 0) await scene.breathe();
  }
  const buffer = await ctx.startRendering(), fade = Math.round(RATE * SIX * BAR * 0.15);
  // Хвост зала доходит до нуля точно к концу такта.
  for (let ch = 0; ch < 2; ch++) {
    const d = buffer.getChannelData(ch), n = d.length;
    for (let i = 0; i < fade; i++) d[n - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fade);
  }
  sound.clock = 0;
  return { buffer, sound };
}
