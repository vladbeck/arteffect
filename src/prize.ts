import { CFG } from './config';
import { switchPad } from './haptics';
import { TEXT } from './texts';
import { apple, clamp, fromIcon } from './util';

/** Сколько секунд квадрат просто висит, пока он перед глазами. Потом дышит и зовёт. */
const CALM = 7;

const NS = 'http://www.w3.org/2000/svg';

function svg(viewBox: string, label: string, shapes: [string, string][]) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', viewBox);
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', label);
  for (const [d, fill] of shapes) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', fill);
    s.append(p);
  }
  return s;
}

/** Последняя страница: те же четыре детали в цветах, которые нашёл игрок. */
export class Prize {
  private readonly el = document.getElementById('prize')!;

  private typing = 0;
  private inView = false;
  private waited = 0;
  private breath = 0;
  private print: (() => void) | null = null;
  private square: SVGSVGElement | null = null;
  private seen: IntersectionObserver | null = null;

  /** next: коснулись квадрата. Он стоит здесь, палец пришёлся сюда, от -0,5 до 0,5. tick: щелчок печати. */
  show(colors: string[], next: (square: DOMRect, poke: [number, number]) => void, tick: () => void) {
    const t = TEXT.prize;
    const p = (text: string) => Object.assign(document.createElement('p'), { textContent: text });
    const [triangle, wide, narrow, half] = colors;
    const picture = svg('0 0 320 300', t.picture, [
      ['M222 6 L227 8 L104 296 L99 294 Z', '#141312'],
      ['M206 28 L262 134 L122 122 Z', triangle],
      ['M88 146 L248 132 L253 190 L93 204 Z', wide],
      ['M62 98 L84 92 L134 254 L112 260 Z', narrow],
      ['M134 262 A52 52 0 0 1 234 234 Z', half],
    ]);
    picture.classList.add('picture');
    const square = svg('0 0 10 10', t.square, [['M0 0H10V10H0Z', '#0b0a0a']]);
    square.classList.add('square');
    const button = document.createElement('div');
    button.className = 'touch';
    button.setAttribute('role', 'button');
    button.setAttribute('aria-label', `${t.square}. ${t.touch}`);
    button.tabIndex = 0;
    button.append(square);
    const line = document.createElement('span');
    const hint = Object.assign(document.createElement('span'), { className: 'hint' });
    hint.setAttribute('aria-hidden', 'true');
    hint.append(line);
    button.append(hint);
    const pad = switchPad();
    if (pad) button.append(pad);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') button.click();
    });
    button.addEventListener('click', (e) => {
      // Дальше квадрат живёт поверх страницы, с того же места и вдоха. Страница под ним стоит.
      this.stop();
      this.el.classList.add('still');
      // Касания выключаем чуть позже: iPhone ещё должен отозваться вибрацией.
      setTimeout(() => this.el.classList.add('deaf'), 400);
      const at = button.getBoundingClientRect();
      const from = square.getBoundingClientRect();
      const part = (v: number) => clamp(v, -0.5, 0.5);
      // С клавиатуры касание приходится в центр.
      const byHand = e.clientX || e.clientY;
      next(from, byHand ? [part((e.clientX - from.left) / from.width - 0.5), part(0.5 - (e.clientY - from.top) / from.height)] : [0, 0]);
      square.style.visibility = hint.style.visibility = 'hidden';
      const gone = hint.cloneNode(true) as HTMLElement;
      gone.className = 'hint-gone';
      Object.assign(gone.style, { visibility: 'visible', left: `${at.left}px`, top: `${at.top}px`, width: `${at.width}px`, height: `${at.height}px` });
      document.body.append(gone);
      gone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => gone.remove();
    }, { once: true });
    this.square = square;
    this.wait(line, t.touch, button, tick);
    const title = Object.assign(document.createElement('h2'), { textContent: t.title });
    const home = apple && !fromIcon ? t.home.map((x) => Object.assign(p(x), { className: 'home' })) : [];
    this.el.replaceChildren(picture, title, ...t.text.map(p), button, ...t.pixel.map(p), ...home);
    this.el.hidden = false;
    this.el.scrollTop = 0;
    void this.el.offsetHeight;
    this.el.classList.add('on');
  }

  /** Подсказка ждёт своего времени, место под неё занято. */
  private wait(line: HTMLElement, text: string, button: Element, tick: () => void) {
    const [done, rest] = [0, 1].map(() => document.createElement('span'));
    rest.className = 'rest';
    rest.textContent = text;
    line.append(done, rest);
    this.stop();
    this.waited = this.breath = 0;
    this.print = () => this.type(done, rest, text, tick);
    this.seen = new IntersectionObserver((list) => (this.inView = list[list.length - 1].isIntersecting), { root: this.el, threshold: 0.8 });
    this.seen.observe(button);
  }

  private type(done: HTMLElement, rest: HTMLElement, text: string, tick: () => void) {
    let n = 0;
    this.typing = window.setInterval(() => {
      n++;
      done.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      if (n % 2 && text[n - 1] !== ' ') tick();
      if (n >= text.length) clearInterval(this.typing);
    }, 33);
  }

  /** Каждый кадр. phase: где сейчас вдох и выдох, 0..1. Дышит так же, как во вступлении, когда ждёт касания. */
  update(dt: number, phase: number) {
    if (this.inView) this.waited += dt;
    if (!this.square || !this.seen || this.waited < CALM) return;
    this.print?.();
    this.print = null;
    this.breath += (CFG.square.breathStrong - this.breath) * (1 - Math.exp(-dt * 1.5));
    this.square.style.transform = `scale(${1 + this.breath * Math.sin(phase * Math.PI * 2)})`;
  }

  private stop() {
    this.seen?.disconnect();
    this.seen = null;
    this.inView = false;
    clearInterval(this.typing);
  }

  hide() {
    this.stop();
    this.el.classList.remove('on', 'still', 'deaf');
    this.el.hidden = true;
  }
}
