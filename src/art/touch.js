// Жесты: тап, двойной тап, потянул, повернул и растянул вторым пальцем, смахнул, подержал. Плюс вибрация, как в игре.

const SLOP = 10, HOLD = 500, DOUBLE = 320, FLING = 0.9, MIN = 48, SPREAD = Math.log(1.12);

/**
 * to.find(x, y, min) -> фигура или undefined
 * to.press(f), to.tap(f), to.double(f), to.move(f, dx, dy), to.drop(f), to.cancel(f), to.fling(f, vx, vy), to.hold(f), to.release(f, taken)
 * to.mayHold(): открывает ли сейчас удержание окно.
 * to.twist(f, градусы): поворот от начала жеста. to.spread(f): пальцы начали расходиться, to.scale(f, k): во сколько раз с тех пор. to.wheel(f, шаг, событие): колесо мыши.
 * to.grip(f, x, y, min): второй палец лёг на саму фигуру, и её можно вытянуть. to.pull(f, было, стало): от первого пальца ко второму.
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
    stage.addEventListener('wheel', (e) => { e.preventDefault(); const f = this.to.find(e.clientX, e.clientY, MIN); if (f && !this.active) this.to.wheel(f, e.deltaY || e.deltaX, e); }, { passive: false });
    // Страница под пальцем не едет. Первые три точки не трогаем, иначе у касания пропадёт вибрация iPhone.
    let from = null;
    stage.addEventListener('touchstart', (e) => { if (e.touches.length === 1) from = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    stage.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (e.cancelable && (e.touches.length > 1 || !from || Math.hypot(t.clientX - from[0], t.clientY - from[1]) > 3)) e.preventDefault();
    }, { passive: false });
    // Ни выделения, ни увеличения, ни системного меню.
    for (const t of ['contextmenu', 'selectstart', 'gesturestart', 'dragstart']) stage.addEventListener(t, (e) => e.preventDefault());
  }

  get active() { return this.#fingers.size > 0; }
  clear() { for (const id of [...this.#fingers.keys()]) this.#cancel(id); }

  #down(e) {
    if (e.button !== 0) return;
    const now = performance.now();
    // Одну фигуру уже держат: второй палец в стороне её вращает и меняет размер, на ней самой вытягивает.
    const main = [...this.#fingers.values()].find((f) => f.figure);
    if (main) {
      const helper = { x: e.clientX, y: e.clientY };
      this.#fingers.set(e.pointerId, helper);
      if (!main.held && !main.helper) { main.helper = helper; main.moved = main.twisted = true; main.sum = main.sum ?? 0; main.angle = this.#angle(main); main.apart = this.#apart(main); main.spreads = false;
        main.grip = this.to.grip(main.figure, helper.x, helper.y, MIN) ? { ax: main.x, ay: main.y, bx: helper.x, by: helper.y, dx: main.x - main.x0, dy: main.y - main.y0 } : null;
      }
      return;
    }
    const figure = this.to.find(e.clientX, e.clientY, MIN);
    // Палец мимо фигур тоже считается: пока он на экране, наклон молчит.
    this.#fingers.set(e.pointerId, { figure, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, at: now, trail: [[e.clientX, e.clientY, now]] });
    if (figure) this.to.press(figure);
  }

  #move(e) {
    const f = this.#fingers.get(e.pointerId);
    if (!f) return;
    f.x = e.clientX; f.y = e.clientY;
    const main = f.figure ? f : [...this.#fingers.values()].find((m) => m.helper === f);
    if (main?.helper && main.grip) return this.#pull(main);
    if (main?.helper) {
      const a = this.#angle(main);
      main.sum += ((a - main.angle + 540) % 360) - 180; main.angle = a;
      this.to.twist(main.figure, main.sum);
      const d = this.#apart(main);
      // До порога размер молчит, с порога идёт без скачка.
      if (!main.spreads && Math.abs(Math.log(d / main.apart)) > SPREAD) { main.spreads = true; main.apart = d; this.to.spread(main.figure); }
      if (main.spreads) this.to.scale(main.figure, d / main.apart);
    }
    if (!f.figure) return;
    const now = performance.now(), dx = e.clientX - f.x0, dy = e.clientY - f.y0;
    f.trail.push([e.clientX, e.clientY, now]);
    while (f.trail.length > 2 && now - f.trail[0][2] > 90) f.trail.shift();
    if (!f.moved && Math.hypot(dx, dy) > SLOP) f.moved = true;
    if (f.moved) this.to.move(f.figure, dx, dy);
  }

  #angle(f) { return (Math.atan2(f.helper.y - f.y, f.helper.x - f.x) * 180) / Math.PI; }
  #apart(f) { return Math.max(24, Math.hypot(f.helper.x - f.x, f.helper.y - f.y)); }
  /** Середина идёт за серединой пальцев, тогда край идёт ровно за пальцем. */
  #pull(m) {
    const { ax, ay, bx, by, dx, dy } = m.grip, h = m.helper;
    m.pulled = [dx + (m.x - ax + h.x - bx) / 2, dy + (m.y - ay + h.y - by) / 2];
    this.to.move(m.figure, ...m.pulled);
    this.to.pull(m.figure, [bx - ax, by - ay], [h.x - m.x, h.y - m.y]);
  }
  #free(f) {
    for (const m of this.#fingers.values()) if (m.helper === f) {
      // Второй палец ушёл: дальше фигура едет за первым с того же места.
      if (m.grip && m.pulled) { m.x0 = m.x - m.pulled[0]; m.y0 = m.y - m.pulled[1]; }
      m.helper = m.grip = m.pulled = null;
    }
  }

  #up(e) {
    const f = this.#fingers.get(e.pointerId);
    this.#fingers.delete(e.pointerId);
    this.#free(f);
    if (!f?.figure) return;
    const now = performance.now();
    if (f.held) return this.to.release(f.figure, true);
    if (f.moved) {
      const [x, y, t] = f.trail[0], dt = Math.max(now - t, 8), vx = (e.clientX - x) / dt, vy = (e.clientY - y) / dt;
      if (Math.hypot(vx, vy) > FLING && !f.twisted) this.to.fling(f.figure, vx * 1000, vy * 1000); else this.to.drop(f.figure);
      this.#last = null;
      return;
    }
    if (this.#last?.figure === f.figure && f.at - this.#last.at < DOUBLE) { this.#last = null; this.to.double(f.figure); } else { this.#last = { figure: f.figure, at: now }; this.to.tap(f.figure); }
  }

  #cancel(id) {
    const f = this.#fingers.get(id);
    this.#fingers.delete(id);
    this.#free(f);
    if (!f?.figure) return;
    if (f.held) this.to.release(f.figure, false); else this.to.cancel(f.figure);
  }

  /** Каждый кадр: кто лежит достаточно долго. */
  update() {
    const now = performance.now();
    for (const f of this.#fingers.values()) if (f.figure && !f.held && !f.moved && now - f.at > HOLD && this.to.mayHold()) { f.held = true; this.#last = null; this.to.hold(f.figure); }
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
  /** Нужно ли каждый кадр двигать переключатели. */
  get follows() { return this.#pads.length > 0; }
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
