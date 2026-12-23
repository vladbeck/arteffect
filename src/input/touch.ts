import { CFG } from '../config';

/** Кто отвечает на касания. Координаты экранные. */
export interface Touchable {
  /** Касание. Возвращает номер фигуры или -1, если мимо. */
  press(x: number, y: number): number;
  /** Палец всё ещё на фигуре? */
  under(piece: number, x: number, y: number): boolean;
  /** Палец лежит дольше порога. false: тянуть пока нечего. */
  linger(piece: number, x: number, y: number): boolean;
  /** Палец поднят или соскользнул. held: тянулась ли нота. */
  lift(piece: number, held: boolean): void;
}

interface Finger {
  x: number;
  y: number;
  x0: number;
  y0: number;
  at: number;
  /** undefined: ещё не ясно, касание это или поворот. */
  piece?: number;
  held: boolean;
}

/** Превращает указатели в касания и удержания. */
export class Touch {
  private readonly fingers = new Map<number, Finger>();

  /** late: мышь поворачивает взгляд, поэтому касание засчитывается при отпускании. */
  constructor(private readonly to: Touchable, canvas: HTMLElement, private readonly late: boolean) {
    const pads = document.getElementById('pads')!;
    // Ловим на окне: под пальцем может оказаться и холст, и переключатель вибрации.
    addEventListener('pointerdown', (e) => {
      const t = e.target as Node;
      if (e.button !== 0 || (t !== canvas && !pads.contains(t))) return;
      const f: Finger = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, at: performance.now(), held: false };
      this.fingers.set(e.pointerId, f);
      if (!this.late) f.piece = this.to.press(f.x, f.y);
    });
    addEventListener('pointermove', (e) => {
      const f = this.fingers.get(e.pointerId);
      if (!f) return;
      f.x = e.clientX;
      f.y = e.clientY;
      if (f.piece === undefined && Math.hypot(f.x - f.x0, f.y - f.y0) > CFG.touch.slop) this.fingers.delete(e.pointerId);
    });
    addEventListener('pointerup', (e) => {
      const f = this.fingers.get(e.pointerId);
      if (f && f.piece === undefined) f.piece = this.to.press(f.x, f.y);
      this.drop(e.pointerId);
    });
    addEventListener('pointercancel', (e) => this.drop(e.pointerId));
    addEventListener('blur', () => this.clear());
    document.addEventListener('visibilitychange', () => this.clear());
  }

  get active() {
    return this.fingers.size > 0;
  }

  clear() {
    for (const id of [...this.fingers.keys()]) this.drop(id);
  }

  private drop(id: number) {
    const f = this.fingers.get(id);
    this.fingers.delete(id);
    if (f && f.piece !== undefined && f.piece >= 0) this.to.lift(f.piece, f.held);
  }

  /** Каждый кадр: удержание и фигура, ушедшая из-под пальца. */
  update() {
    const now = performance.now();
    for (const f of this.fingers.values()) {
      const long = now - f.at > CFG.touch.holdAfter * 1000;
      if (long && f.piece === undefined) f.piece = this.to.press(f.x, f.y);
      if (f.piece === undefined || f.piece < 0) continue;
      if (!this.to.under(f.piece, f.x, f.y)) {
        this.to.lift(f.piece, f.held);
        f.piece = -1;
        f.held = false;
      } else if (long && !f.held) f.held = this.to.linger(f.piece, f.x, f.y);
    }
  }
}
