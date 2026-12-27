// Жесты: тап, двойной тап, потянул, смахнул, подержал. Плюс вибрация, как в игре.

const SLOP = 10, HOLD = 500, DOUBLE = 320, FLING = 0.9, MIN = 48;

/**
 * to.find(x, y, min) -> фигура или undefined
 * to.press(f), to.tap(f), to.double(f), to.move(f, dx, dy), to.drop(f), to.cancel(f), to.fling(f, vx, vy), to.hold(f), to.release(f, taken)
 * Координаты и скорости в точках экрана.
 */
export class Touch {
  #fingers = new Map();
  #last = null;

  constructor(stage, to) {
    this.to = to;
    stage.addEventListener('pointerdown', (e) => this.#down(e));
    addEventListener('pointermove', (e) => this.#move(e));
    addEventListener('pointerup', (e) => this.#up(e));
    addEventListener('pointercancel', (e) => this.#cancel(e.pointerId));
    addEventListener('blur', () => this.clear());
    document.addEventListener('visibilitychange', () => this.clear());
    // Ни выделения, ни увеличения, ни системного меню.
    for (const t of ['contextmenu', 'selectstart', 'gesturestart', 'dragstart']) stage.addEventListener(t, (e) => e.preventDefault());
  }

  get active() { return this.#fingers.size > 0; }
  clear() { for (const id of [...this.#fingers.keys()]) this.#cancel(id); }

  #down(e) {
    if (e.button !== 0) return;
    const now = performance.now(), figure = this.to.find(e.clientX, e.clientY, MIN);
    // Палец мимо фигур тоже считается: пока он на экране, наклон молчит.
    this.#fingers.set(e.pointerId, { figure, x0: e.clientX, y0: e.clientY, at: now, trail: [[e.clientX, e.clientY, now]] });
    if (figure) this.to.press(figure);
  }

  #move(e) {
    const f = this.#fingers.get(e.pointerId);
    if (!f?.figure) return;
    const now = performance.now(), dx = e.clientX - f.x0, dy = e.clientY - f.y0;
    f.trail.push([e.clientX, e.clientY, now]);
    while (f.trail.length > 2 && now - f.trail[0][2] > 90) f.trail.shift();
    if (!f.moved && Math.hypot(dx, dy) > SLOP) f.moved = true;
    if (f.moved) this.to.move(f.figure, dx, dy);
  }

  #up(e) {
    const f = this.#fingers.get(e.pointerId);
    this.#fingers.delete(e.pointerId);
    if (!f?.figure) return;
    const now = performance.now();
    if (f.held) return this.to.release(f.figure, true);
    if (f.moved) {
      const [x, y, t] = f.trail[0], dt = Math.max(now - t, 8), vx = (e.clientX - x) / dt, vy = (e.clientY - y) / dt;
      if (Math.hypot(vx, vy) > FLING) this.to.fling(f.figure, vx * 1000, vy * 1000); else this.to.drop(f.figure);
      this.#last = null;
      return;
    }
    if (this.#last?.figure === f.figure && f.at - this.#last.at < DOUBLE) { this.#last = null; this.to.double(f.figure); } else { this.#last = { figure: f.figure, at: now }; this.to.tap(f.figure); }
  }

  #cancel(id) {
    const f = this.#fingers.get(id);
    this.#fingers.delete(id);
    if (!f?.figure) return;
    if (f.held) this.to.release(f.figure, false); else this.to.cancel(f.figure);
  }

  /** Каждый кадр: кто лежит достаточно долго. */
  update() {
    const now = performance.now();
    for (const f of this.#fingers.values()) if (f.figure && !f.held && !f.moved && now - f.at > HOLD) { f.held = true; this.#last = null; this.to.hold(f.figure); }
  }
}

/** Android: navigator.vibrate. iPhone: прозрачные системные переключатели поверх фигур, отклик даёт только настоящий тап. */
export class Haptics {
  #pads = [];
  constructor(root, count) {
    if ('vibrate' in navigator || !('switch' in HTMLInputElement.prototype) || !navigator.maxTouchPoints) return;
    for (let i = 0; i < count; i++) {
      const pad = document.createElement('input');
      pad.type = 'checkbox'; pad.setAttribute('switch', ''); pad.tabIndex = -1; pad.hidden = true;
      root.append(pad);
      this.#pads.push(pad);
    }
  }
  buzz(ms) { if ('vibrate' in navigator) navigator.vibrate(ms); }

  /** list: контуры в точках экрана, снизу вверх. */
  place(list) {
    this.#pads.forEach((pad, i) => {
      const area = list[i];
      pad.hidden = !area;
      if (!area) return;
      const xs = area.map((p) => p[0]), ys = area.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys);
      pad.style.width = `${Math.max(...xs) - x}px`; pad.style.height = `${Math.max(...ys) - y}px`;
      pad.style.transform = `translate(${x}px, ${y}px)`;
      pad.style.clipPath = `polygon(${area.map((p) => `${(p[0] - x).toFixed(1)}px ${(p[1] - y).toFixed(1)}px`).join(',')})`;
    });
  }
}
