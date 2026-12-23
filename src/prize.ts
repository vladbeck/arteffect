import { TEXT } from './texts';
import { apple, fromIcon } from './util';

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

  show(colors: string[], again: () => void) {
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
    const button = document.createElement('button');
    button.className = 'line';
    button.textContent = TEXT.again;
    button.addEventListener('click', () => {
      this.hide();
      again();
    }, { once: true });
    const title = Object.assign(document.createElement('h2'), { textContent: t.title });
    const home = apple && !fromIcon ? t.home.map((x) => Object.assign(p(x), { className: 'home' })) : [];
    this.el.replaceChildren(picture, title, ...t.text.map(p), square, ...t.pixel.map(p), button, ...home);
    this.el.hidden = false;
    this.el.scrollTop = 0;
    void this.el.offsetHeight;
    this.el.classList.add('on');
  }

  hide() {
    this.el.classList.remove('on');
    this.el.hidden = true;
  }
}
