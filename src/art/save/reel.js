// Кадры ролика и картинка. Рисуют те же Picture, Hang и View3d, что в игре, но на своём холсте и по порядку.
import { TEXT } from '../../texts';
import { PAPER } from '../compose.js';
import { sheet } from '../eye.js';
import { AWAY, FLY, Hang, lookAt } from '../hang.js';
import { Picture } from '../picture.js';
import { BAR, SIX } from '../score.js';
import { INK, back, out } from '../space.js';
import { Spirits } from '../spirits/spirits.js';
import { View3d } from '../view3d.js';

export const W = 1080, H = 1920, FPS = 30;
const BEAT = SIX * 4, TACT = SIX * BAR;
/** Секунды. fold: сворачивается, shut: собрана. С жителями арт висит дольше: last: новые уже не приходят, hide: прячутся, пока он не тронулся. */
function plan(guests) {
  const tacts = guests ? guests.tacts ?? SHORT : 7, frames = Math.round(tacts * TACT * FPS), fold = (tacts - 2) * TACT;
  return { frames, length: frames / FPS, fold, shut: fold + 3 * BEAT, last: 6 * TACT, hide: fold - 0.36 };
}
/** Тактов в ролике: обычно и с гостем, который не успевает. wait: столько тактов ждём его выхода. */
const SHORT = 11, LONG = 13, WAIT = 5;
/** Плотникам можно не успеть унести полосу: мост и прыжок уже были. */
const SPARE = { carpenters: TACT };
const SILENT = { play() {}, wake() {}, hush() {} };
/** Разойтись по слоям перед складыванием. */
const LOOSEN = 0.2, SQUARE = 420, NAME = { y: 118, size: 58, late: 0.25, fade: 0.7 };
/** Где на картинке подпись и сколько секунд арт к этому мигу висит. */
const STILL = { y: 1742, size: 34, hung: 4 };
/** Где искать миг с жителями, секунды, и как часто смотреть, кадры. */
const MOMENT = { from: 5, to: 13, each: 5 };
/** Большие гости и самый выразительный шаг сценки: папа посадил малыша, корова упёрлась, качаются, змей в небе, город со шпилем, все окна Госпрома, вода «Струи», солнце взошло. У техники середина дороги. */
const PEAK = { child: 86, cow: 50, seesaw: 60, kite: 60, tower: 78, gosprom: 106, stream: 96, sun: 127 }, STARS = [...Object.keys(PEAK), 'tractor', 'seeder', 'harvester', 'train', 'riders', 'plane', 'carpenters'];
/** Важное ближе к середине: доли ширины и высоты. */
const SAFE = [0.84, 0.6], TOOTH = 22, GRAIN = 0.035, SPACE_GRAIN = 0.075;
const LEVEL = lookAt(0, 0), DOWN = lookAt(0, -1.4), CALM = { spot: [0, 0], haze: 0, reach: 1, rings: [] };
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1], ink = `rgb(${INK.join()})`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Копия картины: игра может идти дальше. */
function copy(picture) {
  const p = new Picture({ shapes: [], aspect: picture.aspect });
  p.age = 99; // давно сложена
  p.figures = picture.figures.filter((f) => f.visible).map((f) => Object.assign(Object.create(Object.getPrototypeOf(f)), f, {
    id: f.id ?? f.index, x: f.tx, y: f.ty, a: f.ta, turn: 0, bump: 0, breath: 0, show: 1, paint: 1, morph: null, flying: false, held: false, window: false,
  }));
  p.stack = [...p.figures].sort((a, b) => a.z - b.z);
  return p;
}

/** Всё, что нужно от игры в миг нажатия. place: { canvas, part }: кадр места 9:16 и какую часть его высоты занимал экран. */
export function snapshot({ flat, picture, lens, place, guests }) {
  return { flat, guests, picture: copy(picture), lens: { ...lens }, place: flat ? null : place, plates: picture.plates() };
}

/** Кто большой гость ролика и сколько в нём тактов. Пробует по очереди: сначала кого видел игрок. */
export async function cast(stage, shot, form, breathe) {
  const { guests } = shot;
  if (!guests) return shot;
  const { only, seen } = guests, any = !only || only === 'all' || only === 'snow' || only === 'field';
  // Из адреса позвали одного: он и в ролике.
  const list = any ? STARS.map((kind) => [kind, kind === seen ? -1 : luck(form.seed, kind)]).sort((a, b) => a[1] - b[1]).map((v) => v[0]) : STARS.filter((kind) => kind === only);
  for (const star of list) {
    const tacts = await new Reel(stage, { ...shot, guests: { ...guests, star } }).audition(form, breathe);
    if (tacts) return { ...shot, guests: { ...guests, star, tacts } };
  }
  return shot;
}
const spirited = (star) => ['tractor', 'seeder', 'harvester', 'train'].includes(star);
const luck = (seed, kind) => { let s = Math.abs(Math.floor(seed)) % 2147483647; for (const c of kind) s = (s * 48271 + c.charCodeAt(0) + 1) % 2147483647; return s / 2147483647; };

/** Холст с WebGL: один на ролик и картинку. */
export class Stage {
  constructor() {
    this.gl = new View3d(document.createElement('canvas'));
    this.gl.size(W, H);
    this.page = sheet(W, H);
  }
  /** iPhone держит мало контекстов: отдаём сразу. */
  close() { this.gl.canvas.getContext('webgl').getExtension('WEBGL_lose_context')?.loseContext(); this.gl.canvas.width = this.page.canvas.width = 1; }
}

export class Reel {
  #hang = null; #last = 0; #spirits = null; #tape = []; #now = null;

  constructor(stage, { flat, picture, lens, place, plates, guests }) {
    this.guests = guests; this.at = plan(guests); this.sound = null;
    this.stage = stage; this.flat = flat; this.plates = plates;
    this.picture = copy(picture);
    const side = Math.sqrt(picture.aspect);
    if (flat) {
      const ends = plates.flatMap((p) => p.poly), far = (k) => Math.max(...ends.map((v) => Math.abs(v[k])));
      this.u = Math.min(W / side, H * side, (W * 0.46) / far(0), (H * 0.36) / far(1));
    } else this.u = H * place.part * side; // тот же угол обзора, что у кадра места
    const xs = plates.flatMap((p) => p.poly.map((v) => v[0]));
    this.width = Math.max(...xs) - Math.min(...xs);
    /** Точек ролика в точке экрана. */
    this.k = this.u / lens.u;
    this.lens = { f: lens.f * this.k, W: lens.W * this.k, H: lens.H * this.k, u: this.u };
    // Квадрат в обоих режимах одного размера.
    Object.defineProperty(this.picture, 'side', { value: SQUARE / this.u });
    const image = flat ? sheet(2, 2).canvas : place.canvas;
    stage.gl.look({ still: true, image, w: image.width, h: image.height });
  }

  /** Арт в воздухе или на листе. bloom: пока чёрный квадрат, фигуры вылетят по долям. Иначе висит сразу. */
  #raise(bloom = false) {
    const hang = (this.#hang = new Hang(this.plates, this.lens, SQUARE, LEVEL)), { high } = hang.body;
    // Расстояние то же, что в игре, поэтому и объём тот же. Меняется увеличение: виден весь арт.
    const f = (Math.min(SAFE[0] * W, (SAFE[1] * H) / high) * AWAY) / hang.wide;
    hang.side = (SQUARE * AWAY) / f / hang.wide;
    hang.close = (SQUARE / H) * 1.1;
    hang.full *= f / this.lens.f;
    this.view = { f, W, H, u: this.u };
    if (bloom) {
      hang.step(5, 0, LEVEL); // квадрат давно висит: воздух вокруг него уже дрожит
      hang.open(BEAT, this.#gap);
    } else {
      hang.open(0, 0);
      hang.step(10, 0, this.flat ? DOWN : LEVEL);
      hang.rings = [];
      for (const p of hang.body.plates) p.puff = p.vpuff = 0;
    }
    return hang;
  }
  /** Все садятся ко второму такту, как в игре: по доле, а когда фигур много, по полдоли. */
  get #gap() { return this.plates.length > 7 ? BEAT / 2 : BEAT; }

  /** Удары металла, те же, что в игре: каждая фигура села, квадрат собран. */
  strikes(voices) {
    const list = [{ at: this.at.shut, voice: { id: -1, form: 'circle', x: 0.5, y: 0 }, force: 1 }];
    const { order } = this.#raise(true);
    order.forEach((p, i) => list.push({ at: BEAT + i * this.#gap + FLY, voice: voices.find((v) => v.id === p.id), force: i === order.length - 1 ? 0.9 : 0.55 }));
    return list;
  }

  /** Фигуры картины как пластины без толщины: та же краска, что на висящем арте. */
  #flat(items, square = 0) { // у item может быть move: куда сдвинута точка, краска едет вместе с ней
    const width = this.width;
    const f = H, unit = (this.u * AWAY) / f, put = (poly, z) => poly.map(([x, y]) => { const k = unit * (1 - z / AWAY); return [x * k, -y * k, z]; });
    const list = items.filter((o) => o.poly.length > 2).map(({ figure, poly, rgb, at, move = (v) => v }, i) => {
      let q = poly;
      if (Math.hypot(q[0][0] - q.at(-1)[0], q[0][1] - q.at(-1)[1]) < 1e-6) q = q.slice(0, -1);
      const cx = q.reduce((s, v) => s + v[0], 0) / q.length, cy = q.reduce((s, v) => s + v[1], 0) / q.length, r = (at.a * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r), t = TOOTH / width;
      const front = put(q.map(move), i * 0.002);
      return { layer: i, rgb, normal: [0, 0, 1], poly: q, front, back: front, mark: q.map(([x, y]) => [((x - cx) * cs + (y - cy) * sn) * t, ((x - cx) * sn - (y - cy) * cs) * t, figure.id + 1]) };
    });
    if (square > 0) {
      const s = square / 2, front = put([[-s, -s], [s, -s], [s, s], [-s, s]], 0.05);
      list.push({ layer: 99, rgb: INK, normal: [0, 0, 1], poly: front, front, back: front, mark: front.map(() => [0, 0, 0]) });
    }
    const n = 0.1, r = 20;
    return [list, { body: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -AWAY, 1], proj: [(2 * f) / W, 0, 0, 0, 0, (2 * f) / H, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, (2 * r * n) / (n - r), 0], turn: ONE, lit: 0 }];
  }

  #world(t, extra) {
    return { crop: [0, 0, 1, 1], shift: [0, 0], paper: PAPER.map((c) => c / 255), white: this.flat ? 1 : 0, grain: GRAIN, time: t, px: Math.max(1, this.k), air: CALM, ...extra };
  }

  /** Три толчка по долям, как под ладонью. */
  #pull(t) {
    const pull = clamp((t - this.at.fold) / BEAT, 0, 3), k = pull % 1;
    return pull >= 3 ? 1 : (Math.floor(pull) + k * k * (3 - 2 * k)) / 3;
  }

  /** Раскрытие на листе: полёт тот же, что в мире (Sculpture.place), но плоский и из середины кадра. */
  #bloom(breath) {
    const { body, order } = this.#hang, items = [];
    for (const item of this.picture.scene()) {
      const p = body.plates.find((q) => q.id === item.figure.id), { x, y } = item.at;
      if (p.fly <= 0) continue;
      let move;
      if (p.long) {
        // Длинные прочерчиваются от ближнего к середине конца. Ось y на картине вниз.
        const s = p.long.x * x - p.long.y * y < 0 ? -1 : 1, lx = p.long.x * s, ly = -p.long.y * s, len = out(p.fly), reach = p.long.reach * body.width;
        move = ([a, b]) => { const dx = (a - x) * p.grow, dy = (b - y) * p.grow, along = (dx * lx + dy * ly) * (len - 1) - (1 - len) * reach; return [x + dx + lx * along, y + dy + ly * along]; };
      } else {
        const e = back(p.fly), size = (0.2 + 0.8 * e) * p.grow, turn = -(1 - e) * p.twirl, cs = Math.cos(turn) * size, sn = Math.sin(turn) * size;
        move = ([a, b]) => [x * e + (a - x) * cs - (b - y) * sn, y * e + (a - x) * sn + (b - y) * cs];
      }
      items.push({ ...item, rgb: p.rgb, move });
    }
    const left = 1 - order.reduce((s, p) => s + smooth(p.fly * 1.5), 0) / order.length;
    return this.#flat(items, left > 0.001 ? this.picture.side * Math.sqrt(left) * (1 + 0.05 * breath) : 0);
  }

  get #film() { return { star: this.guests.star ?? null }; }
  /** Проба: выходит ли большой гость и во сколько тактов укладывается. 0: не годится. */
  async audition(form, breathe) {
    let n = 0;
    const clock = { get step() { return n / FPS / SIX; }, get time() { return n / FPS; }, when: (k) => k * SIX, form, now: { way: { part: 'рост', round: 0 } } }, hang = this.#raise(true);
    const spirits = new Spirits(clock, this.guests.only, SILENT, this.#film);
    for (; n < WAIT * TACT * FPS; n++) {
      hang.step(1 / FPS, 0, this.flat ? DOWN : LEVEL);
      spirits.step(1 / FPS, { hang, lens: this.view, busy: false, fps: 60 });
      hang.pose(LEVEL, this.view);
      const { act } = spirits;
      // Группа приходит последней и уходит вместе со всеми, как и раньше.
      if (act) return !spirits.solo ? (spirits.last === this.guests.star ? SHORT : 0) : [SHORT, LONG].find((k) => act.to * SIX - (SPARE[this.guests.star] ?? 0) <= plan({ tacts: k }).hide) ?? 0;
      if (n % 8 === 0) await breathe();
    }
    return 0;
  }
  /** Репетиция для play: жители приходят и звучат вместе с музыкой, пульс и ноты каждого кадра записываются. null: их нет. */
  rehearsal(breathe) {
    if (!this.guests) return null;
    let sound;
    return {
      frames: this.at.frames, fps: FPS, breathe,
      begin: (s) => { sound = s; this.#spirits = new Spirits(s, this.guests.only, undefined, this.#film); },
      frame: (t) => { const now = { breath: sound.breath(), notes: sound.heard(), step: sound.step, time: t, now: sound.now }; this.#tape.push(now); this.#advance(t, now); },
    };
  }
  /** Звук готов. После репетиции всё с начала: те же жители придут в те же мгновения. */
  ready(sound) {
   
    if (!this.guests) return;
    const reel = this, clock = { get step() { return reel.#now.step; }, get time() { return reel.#now.time; }, get now() { return reel.#now.now; }, when: (n) => sound.when(n), form: sound.form };
    this.#raise(true); this.#last = 0;
    this.#spirits = new Spirits(clock, this.guests.only, SILENT, this.#film);
  }

  /** Всё, что меняется к секунде t, без рисования. */
  #advance(t, { breath, notes }) {
    const { fold, last, hide } = this.at, dt = t - this.#last, hang = this.#hang ?? this.#raise(true), spirits = this.#spirits;
    this.#last = t;
    if (this.flat && hang.stage === 'bloom') hang.lay = 1;
    if (t < fold) for (const { id, vel } of notes) hang.sing(id, vel);
    hang.step(dt, breath, this.flat ? DOWN : LEVEL);
    if (t < fold && spirits) { spirits.on = t < hide; spirits.step(dt, { hang, lens: this.view, busy: t >= last, fps: 60 }); }
    if (this.flat && t >= fold) return;
    if (t >= fold - LOOSEN && hang.stage === 'hang') hang.shutter(this.flat ? 0 : this.#pull(t), true, dt);
    hang.pose(LEVEL, this.view); // считает размер и цвет пластин
  }

  /** Кадр в секунду t. Вызывать по порядку. */
  draw(t) {
    const { gl, page } = this.stage, p = this.picture;
    if (this.sound) this.sound.clock = t;
    this.#now = this.#tape.shift() ?? { breath: this.sound?.breath() ?? 0, notes: this.sound?.heard() ?? [] };
    this.#advance(t, this.#now);
    const { breath } = this.#now, hang = this.#hang, pull = this.#pull(t);
    if (this.flat && t >= this.at.fold) {
      // Лист складывается так же, как картина под ладонью.
      p.gather = pull;
      for (const f of p.figures) f.bump = hang.body.plates.find((q) => q.id === f.id).grow - 1;
      gl.draw(...this.#flat(p.scene(), p.square * (pull >= 1 ? 1 + 0.05 * breath : 1)), this.#world(t));
    } else if (this.flat && hang.stage === 'bloom') {
      gl.draw(...this.#bloom(breath), this.#world(t));
    } else this.#paint(t);
    page.drawImage(gl.canvas, 0, 0);
    this.#name(H / 2 + SQUARE / 2 + NAME.y, NAME.size, smooth((t - this.at.shut - NAME.late) / NAME.fade), ink);
    return page.canvas;
  }

  /** Арт и жители, как их поставил Hang.pose. */
  #paint(t) {
    const hang = this.#hang, lens = this.view, { gl } = this.stage;
    const world = this.#world(t, { white: this.flat ? 1 : smooth(hang.fold), grain: mix(SPACE_GRAIN, GRAIN, Math.max(hang.lay, hang.fold)), air: this.flat ? CALM : hang.air(lens) });
    gl.draw(hang.plates, hang.view, world);
    if (this.#spirits) gl.spirits(this.#spirits.build(), hang.view, world);
  }

  /** Готовый арт. На листе он точно такой, каким его сделали, в мире чуть повёрнут. */
  async still(form, breathe) {
    const { gl, page } = this.stage, moment = this.guests && (await this.#moment(form, breathe));
    if (!moment) {
      this.#spirits = null; this.#raise();
      if (!this.flat) for (let t = 0; t < STILL.hung; t += 1 / FPS) this.#hang.step(1 / FPS, 0, LEVEL);
      this.#hang.pose(LEVEL, this.view);
    }
    this.#paint(1);
    page.drawImage(gl.canvas, 0, 0);
    this.#name(STILL.y, STILL.size, 1, this.flat ? ink : `rgb(${PAPER.join()})`);
    return page.canvas;
  }

  /** Довести арт до кадра, где жителей видно больше всего. false: никто не пришёл. */
  async #moment(form, breathe) {
    const run = async (frames, see = () => {}) => {
      let n = 0;
      const clock = { get step() { return n / FPS / SIX; }, get time() { return n / FPS; }, when: (k) => k * SIX, form, now: { way: { part: 'тема', round: 0 } } }, hang = this.#raise();
      const spirits = (this.#spirits = new Spirits(clock, this.guests.only, SILENT, this.#film));
      for (; n <= frames; n++) {
        hang.step(1 / FPS, 0, this.flat ? DOWN : LEVEL);
        spirits.step(1 / FPS, { hang, lens: this.view, busy: false, fps: 60 });
        hang.pose(LEVEL, this.view);
        see(n, spirits);
        if (n % 8 === 0) await breathe();
      }
    };
    if (this.guests.star in PEAK || spirited(this.guests.star)) {
      let best = null, off = Infinity;
      await run((LONG - 3) * TACT * FPS, (n, { act }) => { if (!act) return; const d = Math.abs(act.pos - (PEAK[this.guests.star] ?? act.end / 2)); if (d < off) { off = d; best = n; } });
      if (best !== null) { await run(best); return true; }
    }
    const seen = [];
    await run(MOMENT.to * FPS, (n, spirits) => {
      if (n < MOMENT.from * FPS || n % MOMENT.each) return;
      spirits.build();
      const flies = spirits.visits.some((v) => (v.ray && v.raw >= 0 && v.raw < 36) || (v.air && v.raw >= 0 && v.raw < v.born));
      seen.push({ n, many: flies ? 0 : spirits.people.filter((m) => !m.behind).length });
    });
    const most = Math.max(...seen.map((s) => s.many)), best = seen.filter((s) => s.many === most);
    if (!most) return false;
    await run(best[best.length >> 1].n);
    return true;
  }

  #name(y, size, k, color) {
    if (k <= 0) return;
    const g = this.stage.page;
    g.save();
    g.globalAlpha = k; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `400 ${size}px "PT Mono", ui-monospace, Menlo, monospace`;
    g.fillText(TEXT.save.name, W / 2, y);
    g.restore();
  }
}
