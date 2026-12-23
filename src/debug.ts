import { CFG } from './config';
import { SCENES, type Game } from './game';

/** Отладочная панель: ?debug=1 */
export function mountDebug(game: Game) {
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
  const jump = document.createElement('div');
  jump.className = 'jump';
  const button = (text: string, fn: () => void) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.addEventListener('click', fn);
    jump.append(b);
  };
  for (const n of [1, 2, 3]) button(String(n), () => game.go(n));
  ['4ж', '4с', '4к', '4з'].forEach((t, i) => button(t, () => game.go(4, i)));
  for (const n of [5, 6, 7]) button(String(n), () => game.go(n));
  box.append(jump);
  document.body.append(box);

  setInterval(() => {
    const v = game.vision;
    const [h, s, val] = v.center;
    out.textContent = [
      `сцена ${game.scene}: ${SCENES[game.scene]} ${game.t.toFixed(0)} с`,
      `кадров/с ${game.fps.toFixed(0)}, снимков ${game.memory.frames.length}`,
      `оттенок ${h.toFixed(0)}° нас ${s.toFixed(2)} ярк ${val.toFixed(2)}`,
      `цвет ${(v.fraction * 100).toFixed(0)}% из ${(CFG.color.minFraction * 100).toFixed(0)}%`,
      `кадр: ярк ${v.luma.toFixed(3)} дет ${v.detail.toFixed(4)}`,
      `камера ${v.closed ? 'закрыта' : 'открыта'}, темнота ${game.darkCount.toFixed(1)}`,
    ].join('\n');
  }, 200);
}
