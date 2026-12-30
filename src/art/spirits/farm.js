// Техника на поле: когда приезжает, как отвечает игроку, когда сходит след. Рисует tractor.js, путь считает field.js.
import { DEPTH } from '../space.js';
import { SIX } from '../score.js';
import { fields, plough, where } from './field.js';
import { ROOF, drawTractor, paint } from './tractor.js';

const BAR = 16, FADE = 2 * BAR, AHEAD = 0.2, FLEE = 0.3, HOLD = 0.3, REST = 2 * BAR;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class Farm {
  /** Кто работает сейчас: { work, plate, start, pos, held, stop, flee, fled }. */
  run = null;
  why = '';
  /** Не раньше этого шага. */
  rest = 0;
  #round = null; #list = null; #hang = null;

  constructor(sound, voice) { this.sound = sound; this.voice = voice; }

  begin(hang) { this.drop(); this.#hang = hang; this.#list = null; this.#round = null; this.rest = 0; }
  drop() { if (this.run) this.run.plate.roof = 0; this.run = null; }
  /** Арт изменился: поле искать заново. */
  renew() { this.#list = null; }
  /** Пластина, на которой машина или её след. */
  get plate() { return this.run?.plate ?? null; }
  /** Машина ещё не уехала: большой гость один. */
  get busy() { return !!this.run && !this.run.fled && this.run.pos < this.run.work.end; }
  get fields() { return (this.#list ??= fields(this.#hang.body)); }

  /** Пора ли. round: круг музыки, free(plate): на рёбрах никого, seen(x, y, plate): точка на экране. */
  call(now, round, { free, seen, dice }) {
    if (this.run || now < this.rest || (round !== null && round === this.#round)) return false;
    if (!this.fields.length) { this.why = 'поля нет'; return false; }
    const field = this.fields.find((f) => f.dots.filter(([x, y]) => seen(x, y, f.plate)).length * 2 >= f.dots.length);
    if (!field) { this.why = 'поле не в кадре'; return false; }
    // Место занято: ждёт, новые на эту пластину уже не встают.
    this.wait = field.plate;
    if (!free(field.plate)) { this.why = 'ждёт, пока уйдут с поля'; return false; }
    const work = plough(field, dice);
    this.wait = null;
    if (!work) return false;
    this.#round = round; this.why = '';
    this.run = { work, plate: field.plate, colors: paint(field.plate), start: (Math.floor(now / BAR) + 1) * BAR, offset: 0, pos: -1, held: 0, down: false, stop: null, go: null, beat: null, lane: 0, kick: 0, flee: 0, fled: false };
    return true;
  }
  /** Пластина, которую держат для машины. */
  wait = null;

  step(dt, now) {
    const v = this.run;
    if (!v) return;
    if (v.fled) {
      v.flee = Math.min(1, v.flee + dt / FLEE);
      v.plate.roof = ROOF * (1 - v.flee);
      if (v.flee >= 1) { this.drop(); this.rest = now + REST; }
      return;
    }
    const raw = now - v.start;
    if (v.down) v.held += dt;
    // Держат: стоит. Отпустили: ждёт своей доли, чтобы полосы и дальше начинались с сильной.
    if (v.down && v.held > HOLD && v.stop === null && v.pos >= 0 && v.pos < v.work.end) v.stop = raw - v.offset;
    if (v.stop !== null) {
      const at = raw - v.offset;
      if (v.down) v.go = null; else v.go ??= v.stop + Math.ceil((at - v.stop) / 8 - 1e-6) * 8;
      if (v.go !== null && at >= v.go) { v.offset += v.go - v.stop; v.stop = null; v.go = null; }
    }
    v.pos = v.stop ?? raw - v.offset;
    v.kick *= Math.exp(-dt / 0.12);
    // Верхние пластины не опускаются ниже крыши. Заранее и плавно.
    v.plate.roof = ROOF * clamp(Math.min((raw + 12) / 12, v.pos < v.work.end ? 1 : 1 - (v.pos - v.work.end) / 8), 0, 1);
    this.#sing(v, now);
    if (v.pos >= v.work.end + FADE) { this.drop(); this.rest = now + REST; }
  }

  #sing(v, now) {
    const soon = now + AHEAD / SIX;
    if (v.pos < v.work.end && soon >= v.start) {
      // Мотор стучит и когда стоит.
      const beat = Math.ceil(now / 2 - 1e-6) * 2;
      if (beat !== v.beat && beat >= v.start && beat <= soon) { v.beat = beat; this.#play('motor', beat, v.stop !== null ? 1 : 0); }
    }
    const next = v.work.lanes[v.lane + 1];
    if (next && v.stop === null && next.at - 4 - v.pos <= AHEAD / SIX) { v.lane++; this.#play('turn', v.start + v.offset + next.at - 4, Math.min(v.lane, 6)); }
  }
  #play(kind, at, k) { const t = this.sound.when(at); if (t - this.sound.time > 0.005) this.voice.play(kind, t, k); }

  press(id) { const v = this.run; if (v && v.plate.id === id && !v.fled) { v.down = true; v.held = 0; v.kick = 1; } }
  lift() { if (this.run) this.run.down = false; }
  flee() {
    const v = this.run;
    this.wait = null;
    if (!v || v.fled) return;
    if (v.pos < 0) this.drop(); else v.fled = true;
  }
  /** Правят пластину. Под остальными машине хватает места, пока слои не слишком тонкие. */
  scare(plate) { const v = this.run; if (v && (plate === v.plate || plate.layer > v.plate.layer || DEPTH / this.#hang.body.plates.length < 0.04)) this.flee(); }
  clear(plate) { return this.run?.plate !== plate; }

  draw(out, turn) {
    const v = this.run;
    this.shown = null; out.field = v && v.pos >= 0 ? v.plate : null;
    if (!v || v.pos < 0) return;
    const eighth = (((this.sound.step % 2) + 2) % 2) * SIX, left = 1 - v.flee, trace = left * clamp(1 - (v.pos - v.work.end) / FADE, 0, 1);
    this.shown = drawTractor(out, { work: v.work, pos: v.pos, hop: Math.min(1, Math.exp(-eighth / 0.05) * (v.stop === null ? 1 : 0.5) + v.kick), show: left, trace, colors: v.colors, turn });
  }

  get note() {
    const v = this.run;
    if (!v) return `трактор: ${this.why || 'ждёт своей части'}`;
    return `трактор ${(v.pos / BAR).toFixed(1)} из ${(v.work.end / BAR).toFixed(1)}, полос ${v.work.lanes.length} из ${v.work.all}${v.stop !== null ? ', стоит' : ''}${v.fled ? ', уходит' : v.pos >= v.work.end ? ', след сходит' : `, полоса ${where(v.work, Math.max(0, v.pos)).i + 1}`}`;
  }
}
