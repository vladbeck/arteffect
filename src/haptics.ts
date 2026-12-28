import { CFG } from './config';
import type { Point } from './world/monument';

/** Системный переключатель iPhone, который вибрирует под пальцем. На других телефонах не нужен. */
export function switchPad() {
  if ('vibrate' in navigator || !('switch' in HTMLInputElement.prototype) || !(navigator as Navigator).maxTouchPoints) return null;
  const pad = document.createElement('input');
  pad.type = 'checkbox';
  pad.setAttribute('switch', '');
  pad.tabIndex = -1;
  return pad;
}

/**
 * Вибрация. Украшение: без неё игра ничего не теряет.
 * Android: navigator.vibrate. iPhone: прозрачные системные переключатели поверх фигур,
 * отклик даёт только настоящее нажатие пальцем. Программный click() не используем.
 */
export class Haptics {
  private enabled = CFG.haptics.on;
  private readonly pads: HTMLInputElement[] = [];

  constructor(count: number) {
    const root = document.getElementById('pads')!;
    for (let i = 0; i < count; i++) {
      const pad = switchPad();
      if (!pad) return;
      pad.hidden = true;
      root.append(pad);
      this.pads.push(pad);
    }
  }

  get on() {
    return this.enabled;
  }
  set on(v: boolean) {
    this.enabled = v;
    if (!v) this.pads.forEach((_, i) => this.place(i, null));
  }
  /** Нужно ли каждый кадр двигать переключатели. */
  get follows() {
    return this.enabled && this.pads.length > 0;
  }

  /** Касание фигуры. На iPhone вибрирует сам переключатель. */
  tap(piece: number) {
    if (this.enabled && 'vibrate' in navigator) navigator.vibrate(CFG.haptics.ms[piece]);
  }

  /** Кладёт переключатель на фигуру или квадрат. null: убрать. */
  place(i: number, area: Point[] | null) {
    const pad = this.pads[i];
    pad.hidden = !area;
    if (!area) return;
    const xs = area.map((p) => p[0]);
    const ys = area.map((p) => p[1]);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    pad.style.width = `${Math.max(...xs) - x}px`;
    pad.style.height = `${Math.max(...ys) - y}px`;
    pad.style.transform = `translate(${x}px, ${y}px)`;
    // Обрезка действует и на нажатия: мимо фигуры переключатель не срабатывает.
    pad.style.clipPath = `polygon(${area.map((p) => `${(p[0] - x).toFixed(1)}px ${(p[1] - y).toFixed(1)}px`).join(',')})`;
  }
}
