import { clamp } from './util';

const $ = <T extends Element>(id: string) => document.getElementById(id) as unknown as T;

interface Line {
  el: HTMLElement;
  text: string;
  shown: number;
  delay: number;
}

/** Экран визора: шкала, дуга, кольцо и журнал. */
export class Hud {
  onTick = () => {};
  private readonly root = $<HTMLElement>('hud');
  private readonly rulerEl = $<HTMLCanvasElement>('ruler');
  private readonly g = this.rulerEl.getContext('2d')!;
  private readonly arcEl = $<SVGElement>('arc');
  private readonly ringEl = $<SVGElement>('ring');
  private readonly centerEl = $<HTMLElement>('center');
  private readonly journalEl = $<HTMLElement>('journal');
  private readonly skipEl = $<HTMLButtonElement>('skip');
  private readonly blackEl = $<HTMLElement>('black');
  private lines: Line[] = [];
  private keep = 2;
  private tickWait = 0;

  show(on: boolean) {
    this.root.hidden = !on;
  }

  /** Новая запись. Прежняя тускнеет, более старые исчезают. whole: сразу целиком, без печати. */
  log(text: string, delay = 0, keep = 2, whole = false) {
    if (keep !== this.keep) this.clear();
    this.keep = keep;
    const el = document.createElement('p');
    const done = document.createElement('span');
    const rest = document.createElement('span');
    rest.className = 'rest';
    rest.textContent = text;
    el.append(done, rest);
    this.journalEl.append(el);
    if (whole) [done.textContent, rest.textContent] = [text, ''];
    this.lines.push({ el, text, shown: whole ? text.length : 0, delay });
    while (this.lines.length > keep) this.lines.shift()!.el.remove();
    if (keep === 2) this.lines.forEach((l, i) => l.el.classList.toggle('old', i < this.lines.length - 1));
  }

  clear() {
    this.lines = [];
    this.journalEl.replaceChildren();
  }

  /** Подсказывать больше нечего: записи гаснут. */
  hush() {
    this.lines = [];
    const old = [...this.journalEl.children];
    for (const el of old) el.classList.add('bye');
    setTimeout(() => old.forEach((el) => el.remove()), 350);
  }

  /** Создание артов: остаётся только журнал. desktop: он встаёт в рамку телефона. */
  art(desktop: boolean) {
    this.show(true);
    this.clear();
    this.arc(null);
    this.ring(null);
    this.center('');
    this.skip(null);
    this.black(0);
    this.root.classList.add('art');
    this.root.classList.toggle('desktop', desktop);
  }
  /** Под журналом белый лист: текст чёрный. */
  paper(on: boolean) {
    this.root.classList.toggle('paper', on);
  }

  center(text: string) {
    if (this.centerEl.textContent !== text) this.centerEl.textContent = text;
  }

  arc(k: number | null) {
    this.arcEl.classList.toggle('on', k !== null);
    if (k !== null) this.arcEl.style.setProperty('--k', String(clamp(k, 0, 1)));
  }
  /** color: цвет, который кольцо сейчас ловит. want: который ищет. */
  ring(k: number | null, color = '', want = '') {
    if (want) this.ringEl.style.setProperty('--want', want);
    this.ringEl.classList.toggle('on', k !== null);
    if (k !== null) this.ringEl.style.setProperty('--k', String(clamp(k, 0, 1)));
    this.ringEl.classList.toggle('catch', !!color && !!k);
    if (color && k) this.ringEl.style.setProperty('--caught', color);
  }

  /** hide: насколько скрыты шкала и журнал. */
  black(k: number, hide = 0) {
    this.blackEl.style.opacity = String(k);
    this.root.style.setProperty('--hud', String((1 - k) * (1 - hide)));
  }

  skip(text: string | null, fn?: () => void) {
    this.skipEl.hidden = text === null;
    this.skipEl.textContent = text ?? '';
    this.skipEl.onclick = fn ?? null;
  }
  skipAt(x: number, y: number) {
    const w = innerWidth;
    const h = innerHeight;
    this.skipEl.style.transform = `translate(${clamp(x, 80, w - 80)}px, ${clamp(y, 110, h - 230)}px) translate(-50%, -50%)`;
  }

  /** Угломерная шкала. level: чистота сигнала 0..1 или null. */
  ruler(yaw: number, level: number | null) {
    const c = this.rulerEl;
    const dpr = Math.min(devicePixelRatio, 2);
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (!w) return;
    if (c.width !== Math.round(w * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const g = this.g;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const per = w / 64;
    g.font = '10px "PT Mono", ui-monospace, monospace';
    g.textAlign = 'center';
    g.lineWidth = 1;
    for (let d = Math.ceil((yaw - 34) / 2) * 2; d <= yaw + 34; d += 2) {
      const x = Math.round(w / 2 + (d - yaw) * per) + 0.5;
      const fade = 1 - Math.abs(d - yaw) / 34;
      const long = d % 10 === 0;
      g.strokeStyle = g.fillStyle = `rgba(222,170,92,${fade * (long ? 0.8 : 0.4)})`;
      g.beginPath();
      g.moveTo(x, 17);
      g.lineTo(x, long ? 26 : 21);
      g.stroke();
      if (d % 10 === 0) g.fillText(String(((d % 360) + 360) % 360).padStart(3, '0'), x, 11);
    }
    g.strokeStyle = 'rgba(232,182,106,0.95)';
    g.beginPath();
    g.moveTo(Math.round(w / 2) + 0.5, 15);
    g.lineTo(Math.round(w / 2) + 0.5, 33);
    if (level !== null) {
      const half = 3 + clamp(level, 0, 1) * w * 0.21;
      g.moveTo(w / 2 - half, 33.5);
      g.lineTo(w / 2 + half, 33.5);
    }
    g.stroke();
  }

  update(dt: number) {
    this.tickWait -= dt;
    for (const l of this.lines) {
      if (l.shown >= l.text.length) continue;
      l.delay -= dt;
      if (l.delay > 0) continue;
      const before = Math.floor(l.shown);
      l.shown = Math.min(l.text.length, l.shown + dt * 30);
      const n = Math.floor(l.shown);
      if (n === before) continue;
      l.el.children[0].textContent = l.text.slice(0, n);
      l.el.children[1].textContent = l.text.slice(n);
      if (this.tickWait <= 0 && l.text[n - 1] !== ' ') {
        this.tickWait = 0.07;
        this.onTick();
      }
    }
  }
}
