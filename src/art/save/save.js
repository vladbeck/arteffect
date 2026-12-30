// Меню готового арта: «Сохранить», шкала, «Видео» и «Картинка», ниже жители и музыка. Открыто, только пока его позвали.
import { TEXT } from '../../texts';

export class Save {
  /** Готовое по режимам: { image, video, guests }. guests: были ли жители. */
  made = { space: null, sheet: null };
  /** Что собирается сейчас и на сколько готово. */
  busy = null;
  /** Правок арта: готовое до правки больше не подходит. */
  edits = 0;
  /** Сколько собирался последний, секунды. */
  spent = 0;
  open = false;
  /** Жители арта: { on, toggle }. null: их нет. */
  guests = null;
  /** Музыка: { on, toggle }. */
  music = null;
  /** Готово, но игрок этого ещё не видел. */
  #due = false;
  #fresh = null; #shown = ''; #job = 0; #bar;

  /** take(flat): всё об арте в миг нажатия. */
  constructor(root, take) {
    this.root = root; this.take = take;
  }

  /** Каждый кадр. hangs: арт висит целиком. flat: он сейчас на листе. */
  update(hangs, flat) {
    if (!hangs) this.open = false;
    else if (this.#due) { this.open = true; this.#due = false; }
    const mode = flat ? 'sheet' : 'space', fits = (m) => m && this.made[m]?.guests === !!this.guests?.on, ready = fits(this.#fresh) ? this.#fresh : fits(mode) && this.made[mode].edits === this.edits ? mode : null;
    const show = !hangs ? '' : this.busy ? 'busy' : !this.open ? '' : `${ready ? `ready ${ready}` : `ask ${mode}`} ${this.guests?.on ?? ''} ${this.music?.on ?? ''}`;
    if (show !== this.#shown) this.#draw(show, mode, ready);
    if (show === 'busy') this.#bar.style.setProperty('--k', String(this.busy.k));
  }

  /** Касание мимо фигур. Начатую сборку не спрятать. */
  tap() { if (!this.busy) this.open = !this.open; }

  /** Арт закончился: сборка отменяется, файлы стираются. */
  clear() {
    this.#job++;
    this.made = { space: null, sheet: null }; this.busy = this.#fresh = null; this.open = this.#due = false;
    if (this.#shown) this.#draw('');
  }

  #draw(show, mode, ready) {
    this.#shown = show;
    // Прячутся сразу, проступают плавно.
    this.root.hidden = !show;
    this.root.replaceChildren();
    if (!show) return;
    if (show === 'busy') {
      this.#bar = document.createElement('div');
      this.#bar.className = 'scale';
      this.#bar.setAttribute('role', 'progressbar');
      this.#bar.setAttribute('aria-label', TEXT.save.save);
      return this.root.append(this.#bar);
    }
    if (!ready) this.#line(TEXT.save.save, () => this.#start(mode));
    else {
      const { image, video } = this.made[ready];
      if (video) this.#line(TEXT.save.video, () => this.#send(ready, video, 'arteffect.mp4'));
      this.#line(TEXT.save.image, () => this.#send(ready, image, 'arteffect.png'));
    }
    // Меню уходит: теперь смотрят на арт.
    if (this.guests) this.#line(this.guests.on ? TEXT.save.hide : TEXT.save.call, () => { this.guests.toggle(); this.open = false; });
    if (this.music) this.#line(this.music.on ? TEXT.save.quiet : TEXT.save.loud, () => { this.music.toggle(); this.open = false; });
  }
  #line(text, run) {
    const b = document.createElement('button');
    b.className = 'line'; b.textContent = text; b.onclick = run;
    this.root.append(b);
  }

  async #start(mode) {
    if (this.busy) return;
    const job = ++this.#job, dead = () => job !== this.#job, busy = (this.busy = { mode, k: 0 }), from = performance.now(), { edits } = this;
    try {
      const parts = this.take(mode === 'sheet'), [{ build }, { snapshot }, place] = await Promise.all([import('./build.js'), import('./reel.js'), parts.shot.place]);
      if (dead()) return;
      const made = await build({ ...parts, shot: snapshot({ ...parts.shot, place }), step: (k) => { busy.k = k; }, dead });
      if (dead()) return;
      this.made[mode] = { ...made, guests: !!parts.shot.guests, edits }; this.#fresh = mode; this.#due = true;
      this.spent = (performance.now() - from) / 1000;
    } catch (e) {
      console.warn('Не сохранилось:', e);
    } finally { if (!dead()) this.busy = null; }
  }

  async #send(mode, blob, name) {
    if (this.#fresh === mode) this.#fresh = null;
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare?.({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); } catch (e) {
        // Меню закрыли или оно уже открыто: строки остаются.
        if (e.name === 'AbortError' || e.name === 'InvalidStateError') return;
      }
    }
    const a = document.createElement('a'), url = URL.createObjectURL(blob);
    a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
}
