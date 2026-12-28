import { CFG } from './config';
import { SCENES, type Game } from './game';
import type { Eye } from './input/camera';
import type { TestYard } from './input/testYard';
import { SILENT, type MusicState } from './music';

/** Отладочная панель: ?debug=1 */
export function mountDebug(game: Game, eye: Eye) {
  const box = document.createElement('div');
  box.id = 'debug';
  const out = document.createElement('pre');
  box.append(out);
  const slider = (name: string, min: number, max: number, step: number, get: () => number, set: (v: number) => void) => {
    const label = document.createElement('label');
    const cap = document.createElement('span');
    const input = document.createElement('input');
    Object.assign(input, { type: 'range', min, max, step });
    input.value = String(get());
    const paint = () => (cap.textContent = `${name}: ${get()}`);
    input.addEventListener('input', () => {
      set(Number(input.value));
      paint();
    });
    paint();
    label.append(cap, input);
    box.append(label);
  };
  slider('угол обзора', 40, 80, 0.5, () => CFG.fov, (v) => (CFG.fov = v));
  slider('доля цвета', 0.1, 0.8, 0.01, () => CFG.color.minFraction, (v) => (CFG.color.minFraction = v));
  slider('темнота: яркость', 0.02, 0.3, 0.005, () => CFG.dark.luma, (v) => (CFG.dark.luma = v));
  slider('темнота: детали', 0.001, 0.03, 0.001, () => CFG.dark.detail, (v) => (CFG.dark.detail = v));
  const row = () => {
    const d = document.createElement('div');
    d.className = 'jump';
    box.append(d);
    return d;
  };
  const button = (text: string, fn: (b: HTMLButtonElement) => void, to = jump) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.addEventListener('click', () => fn(b));
    to.append(b);
    return b;
  };
  const jump = row();
  for (const n of [1, 2, 3]) button(String(n), () => game.go(n));
  ['4ж', '4с', '4к', '4з'].forEach((t, i) => button(t, () => game.go(4, i)));
  for (const n of [5, 6]) button(String(n), () => game.go(n));
  for (const n of [1, 2, 3]) button(`6·${n}`, () => game.go(6, n));
  button('7', () => game.go(7));
  button('8', () => game.leave());
  if ('mood' in eye) {
    const yard = eye as TestYard;
    const moods = row();
    for (const [name, mood] of [['двор пёстрый', 'full'], ['ровный', 'plain'], ['тёмный', 'dark']] as const) button(name, () => (yard.mood = mood), moods);
  }

  // Звук: выход, голоса по одному, стадии без перехода по сценам.
  const music = game.sound.music;
  const meter = document.createElement('pre');
  box.append(meter);
  const voices = row();
  ['ж', 'с', 'к', 'з'].forEach((name, v) =>
    button(`♪${name}`, (b) => b.classList.toggle('on', !music.solo.delete(v) && !!music.solo.add(v)), voices),
  );
  button('вибрация', (b) => b.classList.toggle('on', (game.haptics.on = !game.haptics.on)), voices).classList.toggle('on', game.haptics.on);
  const stages = row();
  const list: [string, Partial<MusicState> | null][] = [
    ['авто', null],
    ['калибр', { stage: 'calib' }],
    ['сигнал', { stage: 'signal', still: true }],
    ['рывок', { stage: 'signal', jerk: true }],
    ['появление', { stage: 'signal', still: true, reveal: 0.01 }],
    ['объект', { stage: 'object' }],
    ...[0, 1, 2, 3].map((i): [string, Partial<MusicState>] => [`кольцо ${i + 1}`, { stage: 'color', colors: i, seek: i }]),
    ...[1, 2, 3, 4].map((i): [string, Partial<MusicState>] => [`цвет ${i}`, { stage: 'color', colors: i }]),
    ['темно', { stage: 'under' }],
    ['тишина', { stage: 'hush' }],
    ...[1, 2, 3].map((i): [string, Partial<MusicState>] => [`финал ${i}`, { stage: 'finale', rung: i }]),
    ['уход', { stage: 'leave' }],
    ['рассвет', { stage: 'dawn' }],
    ['страница', { stage: 'page' }],
  ];
  const marks = list.map(([name, s]) =>
    button(name, (b) => {
      music.override = s && { ...SILENT, ...s };
      marks.forEach((m) => m.classList.toggle('on', m === b));
    }, stages),
  );
  marks[0].classList.add('on');
  const db = (v: number) => (20 * Math.log10(Math.max(v, 1e-5))).toFixed(1);
  setInterval(() => {
    const o = music.override;
    // Кольцо само заполняется и пустеет, темнота идёт по кругу.
    if (o && o.seek >= 0) o.fill = Math.max(0, Math.sin(performance.now() / 1600));
    if (o && o.reveal > 0) o.reveal = Math.max(0.01, Math.sin(performance.now() / 2500));
    if (o?.stage === 'under') o.slide = (performance.now() / 6000) % 1;
    const { base, out } = game.sound.delay();
    const { peak, squeeze } = game.sound.output();
    meter.textContent = `звук: ${music.stage}\nпик ${db(peak)} дБ, сжатие ${squeeze.toFixed(1)} дБ\nперегрузок: ${game.sound.overloads}\nзадержка ${base.toFixed(0)} + ${out.toFixed(0)} мс`;
    meter.classList.toggle('over', peak >= 0.98);
  }, 100);
  document.body.append(box);

  setInterval(() => {
    const v = game.vision;
    const [h, s, val] = v.center;
    out.textContent = [
      `сцена ${game.scene}: ${SCENES[game.scene]} ${game.t.toFixed(0)} с`,
      `кадров/с ${game.fps.toFixed(0)}, направлений ${game.gaze.seen.length}, разбор ${game.planes.cost.toFixed(1)} мс`,
      `оттенок ${h.toFixed(0)}° нас ${s.toFixed(2)} ярк ${val.toFixed(2)}`,
      `цвет ${(v.fraction * 100).toFixed(0)}% из ${(CFG.color.minFraction * 100).toFixed(0)}%`,
      `кадр: ярк ${v.luma.toFixed(3)} дет ${v.detail.toFixed(4)}`,
      `камера ${v.closed ? 'закрыта' : 'открыта'}, темнота ${game.darkCount.toFixed(1)}`,
    ].join('\n');
  }, 200);
}
