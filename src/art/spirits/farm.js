// Техника на лице пластины, машины и поезд: когда приезжает, как отвечает игроку, когда сходит след. Рисует tractor.js, путь считает field.js.
import { DEPTH } from '../space.js';
import { SIX, clicks } from '../score.js';
import { fields, plough, seeds, stay, where } from './field.js';
import { ROOF, drawMachine, paint } from './machines.js';
import { LEAD, drawTrain, dress, rails, trip } from './train.js';

const BAR = 16, FADE = 2 * BAR, AHEAD = 0.2, FLEE = 0.3, HOLD = 0.3, REST = 2 * BAR;
export const MACHINES = ['tractor', 'seeder', 'harvester'];
const NAMES = { tractor: 'трактор', seeder: 'сеялка', harvester: 'комбайн', train: 'поезд' };
/** Три машины за круг. Где может начаться вторая и где третья. */
const LATE = new Set(['развитие', 'возврат']), TURNS = [null, new Set(['тема', ...LATE]), LATE];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class Farm {
  /** Кто работает сейчас: { work, plate, start, pos, held, stop, flee, fled }. */
  run = null;
  why = '';
  /** Не раньше этого шага. */
  rest = 0;
  #round = null; #times = 0; #list = null; #rails = null; #hang = null; #last = null; #bag = []; #kind = null;

  /** kinds: кто приезжает. inTurn: по порядку, иначе вразнобой. longest: сколько шагов на поле, не больше. */
  constructor(sound, voice, kinds = MACHINES, inTurn = false, longest = undefined) { this.longest = longest; this.sound = sound; this.voice = voice; this.kinds = kinds; this.inTurn = inTurn; }

  begin(hang) { this.drop(); this.#hang = hang; this.#list = this.#rails = null; this.#round = null; this.#last = null; this.wait = null; this.rest = 0; }
  drop() { if (this.run) this.run.plate.roof = 0; this.run = null; }
  /** Арт изменился: поле искать заново. */
  renew() { this.#list = this.#rails = null; }
  /** Пластина, на которой машина или её след. */
  get plate() { return this.run?.plate ?? null; }
  /** Машина ещё не уехала: большой гость один. */
  get busy() { return !!this.run && !this.run.fled && this.run.pos < this.run.work.end; }
  get fields() { return (this.#list ??= fields(this.#hang.body)); }

  get rails() { return (this.#rails ??= rails(this.#hang.body)); }

  /** Поезд. wait: путь есть и в кадре, но там люди. */
  express(now, { free, seen, dice }) {
    this.wait = null;
    if (this.run || now < this.rest) return false;
    if (!this.rails.length) { this.why = 'пути нет'; return false; }
    const here = this.rails.filter((r) => r.dots.filter(([x, y]) => seen(x, y, r.plate)).length * 2 >= r.dots.length), open = here.filter((r) => free(r.plate));
    if (!here.length) { this.why = 'путь не в кадре'; return false; }
    if (!open.length) { this.wait = here[0].plate; this.why = 'поезд ждёт, пока уйдут с пути'; return false; }
    // Лучше не там, где только что работала машина.
    const other = open.filter((r) => r.plate !== this.#last), work = trip((other.length ? other : open)[0], dice);
    this.#last = work.plate; this.#kind = 'train'; this.why = '';
    this.run = { kind: 'train', work, lead: LEAD, plate: work.plate, colors: dress(work.plate), start: Math.ceil((now + LEAD + 1) / BAR) * BAR, offset: 0, pos: -LEAD - 1, held: 0, down: false, stop: null, go: null, beat: null, tick: 0, kick: 0, flee: 0, fled: false };
    return true;
  }

  /** Следующая машина: никто не повторяется, пока не побывали все. */
  #next(dice) {
    if (!this.#bag.length) {
      this.#bag = [...this.kinds];
      if (!this.inTurn) { for (let i = this.#bag.length - 1; i > 0; i--) { const k = Math.floor(dice() * (i + 1)); [this.#bag[i], this.#bag[k]] = [this.#bag[k], this.#bag[i]]; } if (this.#bag.length > 1 && this.#bag[0] === this.#kind) this.#bag.push(this.#bag.shift()); }
    }
    return this.#bag[0];
  }

  /** Пора ли. round: круг музыки, free(plate): на рёбрах никого, seen(x, y, plate): точка на экране. */
  call(now, round, part, { free, seen, dice }) {
    this.wait = null;
    if (this.run || now < this.rest) return false;
    if (round !== null && round === this.#round && !TURNS[this.#times]?.has(part)) return false;
    // Со всеми по кругу. Негде ехать: дальше по очереди.
    if (this.#next(dice) === 'train') { const go = this.express(now, { free, seen, dice }); if (go || (!this.wait && this.kinds.length > 1)) this.#bag.shift(); return go; }
    if (!this.fields.length) { this.why = 'поля нет'; return false; }
    const here = this.fields.filter((f) => f.dots.filter(([x, y]) => seen(x, y, f.plate)).length * 2 >= f.dots.length), open = here.filter((f) => free(f.plate));
    if (!here.length) { this.why = 'поле не в кадре'; return false; }
    // Все места заняты: ждёт лучшего, новые на эту пластину уже не встают.
    if (!open.length) { this.wait = here[0].plate; this.why = 'ждёт, пока уйдут с поля'; return false; }
    const other = open.filter((f) => f.plate !== this.#last), list = other.length ? other : open, field = this.#last ? list[Math.floor(dice() * list.length)] : list[0], kind = this.#next(dice), work = plough(field, dice, kind, this.longest);
    if (!work) return false;
    const lead = kind === 'tractor' ? 0 : BAR, start = (Math.floor(now / BAR) + 1) * BAR + lead;
    if (lead) work.dots = seeds(work, this.#beat(start), dice);
    this.#times = round === this.#round ? this.#times + 1 : 1; this.#round = round; this.#last = field.plate; this.#kind = kind; this.#bag.shift(); this.why = '';
    this.run = { kind, work, lead, plate: field.plate, colors: paint(field.plate, kind), start, offset: 0, pos: -lead - 1, held: 0, down: false, stop: null, go: null, beat: null, lane: 0, dot: 0, kick: 0, flee: 0, fled: false };
    return true;
  }
  /** Щелчки сетки этой картины: место в петле или -1. */
  #beat(start) {
    const { form, now } = this.sound, own = form?.length ? form : { seed: form?.seed ?? 1, length: { rhythm: 12 } }, bars = new Map();
    return (t) => { const s = start + t, bar = Math.floor(s / BAR); if (!bars.has(bar)) bars.set(bar, clicks(own, now?.heavy ?? 0.5, bar)); return bars.get(bar).find((c) => c.step === s - bar * BAR)?.g ?? -1; };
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
    // Держат: стоит. Поезд не останавливается. Отпустили: ждёт своей доли, чтобы полосы и дальше начинались с сильной.
    if (v.down && v.kind !== 'train' && v.held > HOLD && v.stop === null && v.pos >= 0 && v.pos < v.work.end) v.stop = raw - v.offset;
    if (v.stop !== null) {
      const at = raw - v.offset;
      if (v.down) v.go = null; else v.go ??= v.stop + Math.ceil((at - v.stop) / 8 - 1e-6) * 8;
      if (v.go !== null && at >= v.go) { v.offset += v.go - v.stop; v.stop = null; v.go = null; }
    }
    v.pos = v.stop ?? raw - v.offset;
    v.kick *= Math.exp(-dt / 0.12);
    // Верхние пластины не опускаются ниже крыши. Заранее и плавно.
    v.plate.roof = ROOF * clamp(Math.min((raw + (v.kind === 'train' ? LEAD : 12)) / 12, v.pos < v.work.end ? 1 : 1 - (v.pos - v.work.end) / 8), 0, 1);
    this.#sing(v, now);
    if (v.pos >= v.work.end + stay(v.kind) + (v.kind === 'train' ? 0 : v.kind === 'harvester' ? 8 : FADE)) { this.drop(); this.rest = now + REST; }
  }

  #sing(v, now) {
    // now: слышимый шаг, он отстаёт от часов. Без этой поправки в беспроводных наушниках каждый звук опаздывал и пропадал.
    const ahead = (AHEAD + (this.sound.late ?? 0)) / SIX, soon = now + ahead;
    if (v.kind === 'train') {
      // Стык на каждую долю, молот на вторую и четвёртую, аккорд кусками по такту: ушёл поезд, и он не тянется.
      for (; v.tick * 4 < v.work.run && v.start + v.tick * 4 <= soon; v.tick++) {
        const at = v.tick * 4, end = at + BAR >= v.work.run;
        if (v.tick % 4 === 0) this.#play('express', v.start + at, { bar: v.tick / 4, from: v.work.pan(at), to: v.work.pan(at + BAR), last: end }, BAR * SIX);
        this.#play('rail', v.start + at);
        if (v.tick % 2) this.#play('clank', v.start + at);
      }
      return;
    }
    if (v.pos < v.work.end && soon >= v.start) {
      // Мотор стучит и когда стоит.
      const beat = Math.floor(soon / 2 + 1e-6) * 2;
      if (beat !== v.beat && beat >= v.start) { v.beat = beat; this.#play('motor', beat, v.stop !== null ? 1 : 0); }
    }
    // Бугорки: сеялка щёлкает, комбайн играет.
    const { dots } = v.work;
    while (dots && v.stop === null && v.pos >= -v.lead && dots[v.dot] && dots[v.dot].t - v.pos <= ahead) { const d = dots[v.dot++]; this.#play(v.kind === 'seeder' ? 'seed' : 'grain', v.start + v.offset + d.t, d.k); }
    // Волна в конце: одна нота на шестнадцатую.
    if (v.kind === 'seeder' && v.pos > v.work.end - ahead) { v.wave ??= [...new Map(dots.map((d) => [d.again, d])).values()].sort((a, b) => a.again - b.again); while (v.wave[0] && v.wave[0].again - v.pos <= ahead) { const d = v.wave.shift(); this.#play('sprout', v.start + v.offset + d.again, d.k); } }
    const next = v.kind === 'tractor' ? v.work.lanes[v.lane + 1] : null;
    if (next && v.stop === null && next.at - 4 - v.pos <= ahead) { v.lane++; this.#play('turn', v.start + v.offset + next.at - 4, Math.min(v.lane, 6)); }
  }
  #play(kind, at, k = 0, long = 0) { const t = this.sound.when(at); if (t - this.sound.time > 0.005) this.voice.play(kind, t, k, long); }

  press(id) { const v = this.run; if (v && v.plate.id === id && !v.fled) { v.down = true; v.held = 0; v.kick = 1; } }
  lift() { if (this.run) this.run.down = false; }
  flee() {
    const v = this.run;
    this.wait = null;
    if (!v || v.fled) return;
    if (v.pos < -v.lead) this.drop(); else v.fled = true;
  }
  /** Правят пластину. Под остальными машине хватает места, пока слои не слишком тонкие. */
  scare(plate) { const v = this.run; if (v && (plate === v.plate || plate.layer > v.plate.layer || DEPTH / this.#hang.body.plates.length < 0.04)) this.flee(); }
  clear(plate) { return this.run?.plate !== plate; }

  draw(out, turn) {
    const v = this.run;
    this.shown = null; out.field = v && v.pos >= -v.lead ? v.plate : null;
    if (!v || v.pos < -v.lead) return;
    const eighth = (((this.sound.step % 2) + 2) % 2) * SIX, left = 1 - v.flee, trace = left * clamp(1 - (v.pos - v.work.end - stay(v.kind)) / FADE, 0, 1);
    const hop = Math.min(1, Math.exp(-eighth / 0.05) * (v.stop === null ? 1 : 0.5) + v.kick);
    if (v.kind === 'train') { drawTrain(out, { work: v.work, pos: v.pos, hop, show: left, colors: v.colors, turn }); return; }
    this.shown = drawMachine(out, { work: v.work, pos: v.pos, hop, show: left, trace, colors: v.colors, turn });
  }

  get note() {
    const v = this.run;
    if (!v) return `техника: ${this.why || 'ждёт своей части'}`;
    if (v.kind === 'train') return `поезд ${(v.pos / BAR).toFixed(1)} из ${(v.work.run / BAR).toFixed(0)}, вагонов ${v.work.n}${v.fled ? ', уходит' : ''}`;
    return `${NAMES[v.kind]} ${(v.pos / BAR).toFixed(1)} из ${(v.work.end / BAR).toFixed(1)}, полос ${v.work.lanes.length} из ${v.work.all}${v.stop !== null ? ', стоит' : ''}${v.fled ? ', уходит' : v.pos >= v.work.end ? (v.pos < v.work.end + stay(v.kind) ? ', волна' : ', след сходит') : `, полоса ${where(v.work, Math.max(0, v.pos)).i + 1}`}`;
  }
}
