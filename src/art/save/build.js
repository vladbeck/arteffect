// Картинка и ролик: рисует, считает звук, кодирует. Всё на телефоне, наружу ничего не уходит. Загружается по нажатию «Сохранить».
import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, canEncodeAudio, canEncodeVideo } from 'mediabunny';
import { FPS, H, Reel, Stage, W, cast } from './reel.js';
import { RATE, play } from './music.js';

const VIDEO = { codec: 'avc', bitrate: 9e6 }, AUDIO = { codec: 'aac', bitrate: 192e3 };
/** Между кадрами игра успевает нарисовать свой. */
const breathe = () => new Promise((done) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); done(); }; c.port2.postMessage(0); });

export async function able() {
  if (typeof VideoEncoder === 'undefined' || typeof AudioEncoder === 'undefined') return false;
  const [v, a] = await Promise.all([canEncodeVideo(VIDEO.codec, { width: W, height: H, bitrate: VIDEO.bitrate }), canEncodeAudio(AUDIO.codec, { numberOfChannels: 2, sampleRate: RATE, bitrate: AUDIO.bitrate })]);
  return v && a;
}

/** shot: из snapshot(). voices и form: музыка этого арта. step(k): ход 0..1. dead(): уже не нужно. Возвращает { image, video }, video может быть null. */
export async function build({ shot, voices, form, step, dead }) {
  await document.fonts.load('400 58px "PT Mono"', 'Arteffect');
  const stage = new Stage();
  try {
    shot = await cast(stage, shot, form, breathe);
    const image = await new Reel(stage, shot).still(form, breathe).then((canvas) => new Promise((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('no png'))), 'image/png')));
    let video = null;
    try { if (!dead() && (await able())) video = await film(stage, { shot, voices, form, step, dead }); } catch (e) { if (!dead()) console.warn('Ролик не собрался:', e); }
    return { image, video };
  } finally { stage.close(); }
}

async function film(stage, { shot, voices, form, step, dead }) {
  const reel = new Reel(stage, shot), { frames, length, shut } = reel.at, { buffer, sound } = await play({ voices, form, total: length, strikes: reel.strikes(voices), away: shut, scene: reel.rehearsal(breathe) });
  reel.ready(sound);
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const picture = new CanvasSource(stage.page.canvas, { ...VIDEO, keyFrameInterval: 2 }), music = new AudioBufferSource(AUDIO);
  output.addVideoTrack(picture, { frameRate: FPS });
  output.addAudioTrack(music);
  await output.start();
  const sung = music.add(buffer).then(() => music.close());
  for (let n = 0; n < frames; n++) {
    if (dead()) { await output.cancel(); return null; }
    reel.draw(n / FPS);
    await picture.add(n / FPS, 1 / FPS);
    step((n + 1) / frames);
    await breathe();
  }
  picture.close();
  await sung;
  await output.finalize();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}
