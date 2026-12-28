import { CFG } from './config';
import { ripple } from './enter';
import { switchPad } from './haptics';
import { TEXT } from './texts';
import { apple, clamp, fromIcon, smoothstep } from './util';

/** Сколько секунд квадрат просто висит, пока он перед глазами. Потом дышит и зовёт. */
const CALM = 7;
/** Квадрат за нижним краем: когда и как долго он выходит сам, за сколько секунд до зова. Высота полосы в style.css. */
const RISE = { after: 5, time: 1.8, early: 3 };
/** Первое касание: сколько секунд квадрат едет в середину экрана. */
const LIFT = 1.4;
/** Квадрат виден целиком: пауза до имени, между строками и до зова. Страница сначала проступает. */
const NAME = { after: 0.4, between: 0.4, call: 1, fresh: 3 };

type Poke = [number, number];
/** Печатается по буквам, место под текст занято сразу. */
interface Line { done: HTMLElement; rest: HTMLElement; text: string }
function line(el: HTMLElement, text: string): Line {
  const [done, rest] = [0, 1].map(() => document.createElement('span'));
  rest.className = 'rest';
  rest.textContent = text;
  el.append(done, rest);
  return { done, rest, text };
}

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
  private shown = 0;
  private rise = 0;
  private button: HTMLElement | null = null;
  private hint!: HTMLElement;
  private square!: SVGSVGElement;
  /** Стоит там, где квадрат стоял бы без липкости. */
  private readonly mark = Object.assign(document.createElement('i'), { className: 'mark' });
  /** Зов внутри квадрата и подпись под ним. */
  private call!: Line;
  private caption: Line[] = [];
  private under: HTMLElement[] = [];
  /** part: виден не весь. name: печатает своё имя. open: впускает. */
  private stage: 'part' | 'name' | 'open' = 'part';
  private nameT = 0;
  private lift: { t: number; from: number; to: number } | null = null;
  private waited = 0;
  private breath = 0;
  private called = false;
  private tick = () => {};

  /** touch: коснулись квадрата, палец пришёлся сюда, от -0,5 до 0,5. next: он впускает и стоит здесь. tick: щелчок печати. */
  show(colors: string[], touch: (poke: Poke) => void, next: (square: DOMRect, poke: Poke) => void, tick: () => void) {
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
    const hint = Object.assign(document.createElement('span'), { className: 'hint' });
    hint.setAttribute('aria-hidden', 'true');
    const inside = document.createElement('span');
    hint.append(inside);
    button.append(hint);
    const pad = switchPad();
    if (pad) button.append(pad);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') button.click();
    });
    button.addEventListener('click', (e) => {
      if (!this.button) return;
      const from = square.getBoundingClientRect();
      const part = (v: number) => clamp(v, -0.5, 0.5);
      // С клавиатуры касание приходится в центр.
      const byHand = e.clientX || e.clientY;
      const poke: Poke = byHand ? [part((e.clientX - from.left) / from.width - 0.5), part(0.5 - (e.clientY - from.top) / from.height)] : [0, 0];
      touch(poke);
      if (this.stage !== 'open') {
        ripple(square, poke);
        // Страница едет, только если видно не всё.
        if (this.stage === 'part' && !this.lift && !this.whole()) this.raise();
        this.shown = Math.max(this.shown, NAME.fresh);
        return;
      }
      // Дальше квадрат живёт поверх страницы, с того же места и вдоха. Страница под ним стоит.
      this.stop();
      this.el.classList.add('still');
      // Касания выключаем чуть позже: iPhone ещё должен отозваться вибрацией.
      setTimeout(() => this.el.classList.add('deaf'), 400);
      next(from, poke);
      this.fade();
      square.style.visibility = hint.style.visibility = 'hidden';
    });
    this.stop();
    this.square = square;
    this.button = button;
    this.hint = hint;
    this.tick = tick;
    this.call = line(inside, t.touch);
    this.under = t.pixel.map(() => document.createElement('p'));
    this.caption = this.under.map((el, i) => line(el, t.pixel[i]));
    this.stage = 'part';
    this.lift = null;
    this.called = false;
    this.waited = this.breath = this.shown = this.rise = this.nameT = 0;
    const title = Object.assign(document.createElement('h2'), { textContent: t.title });
    const home = apple && !fromIcon ? t.home.map((x) => Object.assign(p(x), { className: 'home' })) : [];
    this.el.replaceChildren(picture, title, ...t.text.map(p), this.mark, button, ...this.under, ...home);
    this.el.hidden = false;
    this.el.scrollTop = 0;
    void this.el.offsetHeight;
    this.el.classList.add('on');
  }

  /** Надпись внутри гаснет там, где стояла. */
  private fade() {
    if (!this.call.done.textContent) return;
    const at = this.hint.getBoundingClientRect();
    const gone = this.hint.cloneNode(true) as HTMLElement;
    gone.className = 'hint-gone';
    Object.assign(gone.style, { visibility: 'visible', left: `${at.left}px`, top: `${at.top}px`, width: `${at.width}px`, height: `${at.height}px` });
    document.body.append(gone);
    gone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => gone.remove();
  }

  /** Больше не зовёт: надпись гаснет, дыхание стихает. */
  private hush() {
    clearInterval(this.typing);
    this.fade();
    this.call.done.textContent = '';
    this.call.rest.textContent = this.call.text;
    this.called = false;
    this.waited = 0;
  }

  private type({ done, rest, text }: Line, then = () => {}) {
    let n = 0;
    clearInterval(this.typing);
    this.typing = window.setInterval(() => {
      n++;
      done.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      if (n % 2 && text[n - 1] !== ' ') this.tick();
      if (n < text.length) return;
      clearInterval(this.typing);
      then();
    }, 33);
  }

  /** Видно и квадрат, и его имя. На лежащем телефоне квадрат выше экрана: хватит большей части. */
  private whole() {
    const view = this.el.getBoundingClientRect();
    const box = this.square.getBoundingClientRect();
    const seen = Math.min(view.bottom, box.bottom) - Math.max(view.top, box.top);
    return this.under[this.under.length - 1].getBoundingClientRect().bottom <= view.bottom + 1 && seen >= Math.min(box.height * 0.9, view.height * 0.6);
  }

  /** Квадрат с подписью едет в середину экрана. */
  private raise() {
    this.hush();
    const { el } = this;
    const view = el.getBoundingClientRect();
    const top = this.mark.getBoundingClientRect().top - view.top + parseFloat(getComputedStyle(this.button!).marginTop);
    const bottom = this.under[this.under.length - 1].getBoundingClientRect().bottom - view.top;
    const by = Math.max((top + bottom - view.height) / 2, bottom + 24 - view.height);
    this.lift = { t: 0, from: el.scrollTop, to: clamp(el.scrollTop + by, 0, el.scrollHeight - el.clientHeight) };
    // Палец важнее: игрок листает сам.
    const drop = () => (this.lift = null);
    for (const type of ['touchmove', 'wheel']) el.addEventListener(type, drop, { once: true, passive: true });
  }

  /** Каждый кадр. phase: где сейчас вдох и выдох, 0..1. Дышит так же, как во вступлении, когда ждёт касания. */
  update(dt: number, phase: number) {
    if (!this.button) return;
    const { lift } = this;
    if (lift) {
      lift.t = Math.min(1, lift.t + dt / LIFT);
      this.el.scrollTop = lift.from + (lift.to - lift.from) * smoothstep(lift.t, 0, 1);
      if (lift.t === 1) this.lift = null;
    }
    this.peek(dt);
    this.name(dt);
    const calls = this.waited >= CALM && this.stage !== 'name' && !this.lift;
    if (calls && !this.called) {
      this.called = true;
      this.type(this.call);
    }
    this.breath += ((calls ? CFG.square.breathStrong : 0) - this.breath) * (1 - Math.exp(-dt * (calls ? 1.5 : 5)));
    this.square.style.transform = this.breath > 1e-4 ? `scale(${1 + this.breath * Math.sin(phase * Math.PI * 2)})` : '';
  }

  /** Виден целиком: называет себя, потом впускает. */
  private name(dt: number) {
    if (this.stage !== 'part' || this.lift || this.shown < NAME.fresh) return;
    this.nameT = this.whole() ? this.nameT + dt : 0;
    if (this.nameT < NAME.after) return;
    this.stage = 'name';
    this.hush();
    const print = (i: number) =>
      this.type(this.caption[i], () => {
        if (i + 1 < this.caption.length) this.typing = window.setTimeout(() => print(i + 1), NAME.between * 1000);
        else {
          this.stage = 'open';
          this.waited = CALM - NAME.call;
        }
      });
    print(0);
  }

  /** Сколько квадрата видно. Не видно совсем: через несколько секунд он выходит из-за края сам. */
  private peek(dt: number) {
    const { button, hint } = this;
    if (!button) return;
    this.shown += dt;
    const side = button.offsetHeight;
    const css = getComputedStyle(button);
    // Липкость отсчитывается от поля страницы, а не от края экрана.
    const strip = side + parseFloat(css.bottom) + parseFloat(getComputedStyle(this.el).paddingBottom);
    const natural = this.el.getBoundingClientRect().bottom - this.mark.getBoundingClientRect().top - parseFloat(css.marginTop);
    if (!this.rise && this.shown > RISE.after && natural < strip) this.rise = 1e-3;
    if (this.rise && this.rise < 1) {
      this.rise = Math.min(1, this.rise + dt / RISE.time);
      if (this.rise === 1) this.waited = Math.max(this.waited, CALM - RISE.early);
    }
    // Липкость держит полосу всегда, до выхода её прячет сдвиг.
    const seen = Math.max(natural, strip * smoothstep(this.rise, 0, 1));
    button.style.transform = this.rise < 1 ? `translateY(${Math.max(natural, strip) - seen}px)` : '';
    button.style.setProperty('--out', String(clamp(seen / strip, 0, 1)));
    hint.style.height = `${clamp(seen, 0, side)}px`;
    if (seen >= strip) this.waited += dt;
  }

  private stop() {
    this.button = null;
    clearInterval(this.typing);
  }

  hide() {
    this.stop();
    this.el.classList.remove('on', 'still', 'deaf');
    this.el.hidden = true;
  }
}
