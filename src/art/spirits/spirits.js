// Жители арта: когда приходят, что делают, как отвечают игроку.
import { SIX } from '../score.js';
import { PAPER, PIGMENTS } from '../compose.js';
import { apart } from '../space.js';
import { CREW, along, bridges, drawBeam, labour, onto, span } from './carpenters.js';
import { CAST } from './cast.js';
import { CHILD, GO, PAIR, PARENT, SEATED, outing, runs } from './child.js';
import { COWS, FOLLOW, GO as LEAVES, HERD, SHEPHERD, herding, meadows } from './herd.js';
import { Draw, frameOf, stance } from './draw.js';
import { Edge, TALL, alike, box, inside, nearest } from './edges.js';
import { Farm, MACHINES } from './farm.js';
import { stay } from './field.js';
import { HALF, clearRay, fly, landing, smooth } from './flight.js';
import { GUEST, GUIDE, building, lots, outline } from './tower.js';
import { AWAY, FAR, KITER, flying, skies, torn } from './kite.js';
import { tint } from './props.js';
import { RIDER, gallop, rides } from './riders.js';
import { DAD, FRIEND, KID, ROOM as AROUND, covered, paint, swinging, tops } from './seesaw.js';
import { FALL, READY, ROOM, TEAM, chute, drill, float, path, plane, rows } from './squad.js';
import { END, SWEEPERS, Snow, lane, sweeping } from './snow.js';
import { ROLLERS, hills, rolling } from './sun.js';
import { Voice } from './voice.js';

/** CROWD: сколько людей на арте, BESIDE: сколько рядом с машиной. */
const BAR = 16, FIRST = 1.5, GROUP = 16, WAITED = 40, QUIET = 8 * BAR, MOST = 3, CROWD = 7, BESIDE = 5, LONG = 126, SNAP = 0.08, FLEE = 0.3, AHEAD = 0.2, SLOW = 34, SUNK = 1.3;
/** Сколько свободного между двумя людьми, в ширинах арта. */
const APART = TALL * 0.1, LAND = [-1, 1, 0, 1.8];
/** Спрятан: за пластиной или, на узкой, линией в ребре. Наполовину. На виду. */
const GONE = (side) => (side ? { side: 1, melt: 1 } : { down: SUNK, back: 1 }), HALFWAY = (side) => (side ? { side: 1 } : { down: 0.5, back: 1 }), PLAIN = { down: 0, back: 0, side: 0, melt: 0 };
const { black: BLACK } = PIGMENTS;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const add = (p, a, k) => p.map((m, i) => m + a[i] * k);
/** Жребий от одного числа: сцену можно повторить. */
function dicer(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

/** Место группы: кто и на какой пластине. */
const siteOf = (kind, { edge, other }) => `${kind} ${edge.plate.id} ${other?.id ?? ''}`;
const KINDS = ['plane', 'riders', 'carpenters'], GROUPS = new Set(KINDS), FIELD = [...MACHINES, 'train', 'field'], SCENES = ['child', 'cow', 'seesaw', 'kite'];
/** Архитектон и солнце: каждый раз в столько кругов музыки, где может начаться. Пока ему пора, новые машины и сценки ждут, но не дольше. */
const SELDOM = 2, TOWERS = ['tower', 'gosprom', 'stream'], GIANTS = [...TOWERS, 'sun'], RISE = new Set(['рост', 'тема']);
/** Сколько сценки и машины ждут поезда или всадников, и сколько поезд ждёт свою пластину. */
const GRAND = 8 * BAR, PATIENT = 4 * BAR;
/** Сценок за круг музыки и такты между ними. */
const TWICE = 2, SPACE = 20 * BAR;
/** Снег: раз в столько кругов музыки, и с какого круга, считая с нуля. */
const RARE = 3, SECOND = 1;

export class Spirits {
  /** Кто сейчас на арте, по порядку прихода. */
  visits = [];
  /** Кто нарисован в этом кадре. */
  people = [];
  count = 0;
  /** Игрок может спрятать их через меню. */
  on = true;
  /** Группы: где им есть место, когда были в последний раз. */
  #squads = { plane: [], riders: [], carpenters: [] }; #nobridge = 0; #flew = null; #tries = []; #rounds = {}; #since = 0; #rest = 0; #kind = null; #blind = false;
  /** Первая группа приходит рано, не дожидаясь своей части музыки: всадники, а если негде, самолёт. */
  #met = false; #early = 'riders';
  /** Игрок правил арт. known: где было место группам, gift: группы, которым оно появилось только что. */
  #known = null; #changed = false; #gift = null;
  /** Сценки: где им есть место, кого уже пробовали, сколько было в этом круге. */
  #spots = []; #tryout = []; #stage = { round: -1, n: 0, next: 0, last: null, turn: false, bag: [], missed: [], again: false, guest: null };
  /** Большой гость развития. last: кто был в прошлый раз, until: докуда его ждут остальные, miss: поезду в этом круге негде. */
  #grand = { round: null, last: null, until: 0, miss: false };
  /** Архитектон и солнце. round и sun: в каком круге были, until: до какого шага ждёт свободного арта, next: когда пробовать снова, kind: какая постройка была. */
  #tower = { round: null, sun: null, until: null, next: 0, kind: null }; #lots = [];
  /** Монета на арт: поезд едет раньше первой машины, с роста, а не ждёт развития. */
  #ahead = false;
  /** Улетевший змей: { ray, until }. Следующего гостя приносит именно этот квадрат. kites: сколько раз запускали. */
  #owed = null; #kites = 0;
  /** Ролик: большой гость уже вышел. guests: сколько пришло одиночек. */
  #shown = false; #guests = 0;
  /** Кого из больших гостей игрок видел на этом арте последним. */
  seen = null; #mark = null;
  /** Снег: где чистить, в каком круге шёл, ждёт ли, пока все уйдут. */
  #lanes = []; #storm = { round: null, due: false, next: 0 };
  #hang = null; #places = []; #left = []; #queue = []; #next = 0; #last = null; #guest = null; #came = new Set(); #dice = Math.random; #slow = 0; #pull = [0, 0]; #why = ''; #draw = new Draw();

  /** sound: { step, time, when(n), form, now }. only: из адреса: имя, приходит один и по кругу, plane, riders или carpenters, одна группа по кругу, child: малыш с папой по кругу, cow: пастух с коровой, seesaw: качели, kite: змей, то унёс, то улетел, snow: снег, tractor, seeder, harvester или train, одна машина по кругу, field, три на поле подряд, или all, все без ожидания. film: короткое расписание для ролика. */
  /** film: ролик, короткое расписание. film.star: кто в нём большой гость. */
  constructor(sound, only = null, voice = new Voice(sound), film = false) {
    this.sound = sound; this.voice = voice; this.film = film;
    /** Большой гость ролика. Всадники и спортсмены идут по обычному расписанию ролика, остальные сразу: плотникам нужны две свободные пластины. */
    const star = film?.star ?? null;
    this.solo = star && (star === 'carpenters' || !GROUPS.has(star)) ? star : null;
    if (star) only = null;
    const alone = CAST[only] || GROUPS.has(only) || FIELD.includes(only) || SCENES.includes(only) || only === 'snow' || GIANTS.includes(only);
    this.groups = this.solo ? KINDS.filter((v) => v === star) : KINDS.filter((v) => v === only || !alone);
    this.kite = only === 'kite';
    this.snowy = only === 'snow';
    this.snow = film || (alone && !this.snowy) ? null : new Snow();
    this.scenes = film ? [...SCENES, ...GIANTS].filter((v) => v === star) : GIANTS.includes(only) ? [only] : only === 'all' ? [...SCENES, ...GIANTS] : SCENES.filter((v) => v === only || !alone);
    /** По расписанию он приходит сам, вместо одной из двух сценок круга. В ролике он как сценка. */
    this.rises = !film && !alone && only !== 'all';
    /** Техника. В ролике только если она большой гость. */
    this.farm = film ? (this.solo && !this.scenes.length && !this.groups.length ? new Farm(sound, voice, [star], false, star === 'seeder' ? 6.5 * BAR : undefined) : null) : (FIELD.includes(only) || !alone) ? new Farm(sound, voice, MACHINES.includes(only) || only === 'train' ? [only] : only === 'all' ? [...MACHINES, 'train'] : MACHINES, only === 'field') : null;
    this.soon = only === 'all' || this.snowy || GIANTS.includes(only) || SCENES.includes(only) || FIELD.includes(only) || GROUPS.has(only) || !!CAST[only];
    // Со змеем по кругу другие приходят только на улетевшем квадрате.
    this.heroes = this.kite ? Object.values(CAST) : GROUPS.has(only) || FIELD.includes(only) || SCENES.includes(only) || this.snowy || GIANTS.includes(only) ? [] : CAST[only] ? [CAST[only]] : Object.values(CAST);
    this.most = CAST[only] || this.solo ? 1 : MOST;
    this.early = GROUPS.has(star) ? star : 'riders';
  }

  #begin(hang) {
    this.#hang = hang; this.farm?.begin(hang); this.visits = []; this.#last = null; this.#next = 0; this.#places = []; this.#queue = []; this.count = 0; this.#came.clear(); this.#guest = null; this.#squads = { plane: [], riders: [], carpenters: [] }; this.#nobridge = 0; this.#flew = null; this.#tries = []; this.#rounds = {}; this.#since = 0; this.#rest = 0; this.#kind = null; this.#blind = false; this.#met = false; this.#early = this.early; this.#shown = false; this.#guests = 0; this.seen = this.#mark = null; this.#known = this.#gift = null; this.#changed = false;
    this.#grand = { round: null, last: null, until: 0, miss: false }; this.#spots = []; this.#tryout = []; this.#stage = { round: -1, n: 0, next: 0, last: null, turn: false, bag: [], missed: [], again: false, guest: null };
    this.#left = hang.body.plates.flatMap((plate) => [...this.heroes, ...this.scenes, ...this.groups, ...(this.rises ? GIANTS : []), ...(this.snow ? ['snow'] : [])].map((hero) => [plate, hero])); this.#dice = dicer((this.sound.form?.seed ?? 1) + 7);
    this.#tower = { round: null, sun: null, until: null, next: 0, kind: null }; this.#lots = [];
    this.#owed = null; this.#kites = 0; this.snow?.drop(); this.#lanes = []; this.#storm = { round: null, due: false, next: 0 };
    this.#ahead = dicer((this.sound.form?.seed ?? 1) * 31 + 5)() < 0.5;
  }

  /** Каждый кадр после Hang.step. busy: открыто меню или идёт сохранение. */
  step(dt, { hang, lens, busy, fps }) {
    if (hang !== this.#hang) this.#begin(hang);
    if (!hang.view) return;
    const now = this.sound.step, gone = hang.stage !== 'hang' || hang.fold > 0;
    this.#slow = fps < SLOW ? this.#slow + dt : 0;
    // Пауза только после ладони. Раскрытие арта её не начинает.
    if (hang.fold > 0) this.#next = Math.max(this.#next, now + QUIET);
    if (gone) { if (hang.stage !== 'hang') { this.visits = []; this.farm?.drop(); this.snow?.drop(); } else this.#flee(); }
    if (!this.on) this.#flee();
    // Места не меняются, пока арт висит. Понемногу за кадр, чтобы не было рывка.
    // В ролике ищет, пока арт раскрывается: края пластин уже известны.
    for (let n = this.film ? 3 : 1; n && (this.film || hang.stage === 'hang') && this.#left.length; n--) { const [plate, hero] = this.#left.pop(); if (hero === 'snow') { const v = lane(new Edge(plate, hang.body, SWEEPERS[0])); if (v) this.#lanes.push(v); } else if (GIANTS.includes(hero)) { const list = hero === 'sun' ? hills(new Edge(plate, hang.body, ROLLERS[0])) : lots(new Edge(plate, hang.body, GUIDE), hero); (this.rises ? this.#lots : this.#spots).push(...list); } else if (hero === 'child') this.#spots.push(...runs(new Edge(plate, hang.body, PAIR)).map((p) => ({ ...p, kind: hero }))); else if (hero === 'seesaw') this.#spots.push(...tops(new Edge(plate, hang.body, KID)).map((p) => ({ ...p, kind: hero }))); else if (hero === 'cow') this.#spots.push(...meadows(new Edge(plate, hang.body, HERD), new Edge(plate, hang.body, COWS)).map((p) => ({ ...p, kind: hero }))); else if (hero === 'kite') this.#spots.push(...skies(new Edge(plate, hang.body, KITER)).map((p) => ({ ...p, kind: hero }))); else if (hero === 'plane') this.#squads.plane.push(...rows(new Edge(plate, hang.body, TEAM[0]))); else if (hero === 'riders') this.#squads.riders.push(...rides(new Edge(plate, hang.body, RIDER))); else if (hero === 'carpenters') this.#squads.carpenters.push(...bridges(new Edge(plate, hang.body, CREW[0]))); else this.#places.push(...new Edge(plate, hang.body, hero).places()); }
    this.#compare();
    this.farm?.step(dt, now);
    // Большие гости не торопятся друг за другом.
    if (this.#express) this.#rest = Math.max(this.#rest, now + 2 * BAR);
    this.visits = this.visits.filter((v) => this.#live(v, dt, now));
    this.snow?.step(dt, now, (kind, step, k) => { const at = this.sound.when(step); if (at - this.sound.time > 0.005) this.voice.play(kind, at, k); });
    for (const v of this.visits) if (v.kite?.lost && !v.kite.told && !v.fled && v.pos >= AWAY + FAR) { v.kite.told = true; this.#owed = { ray: v.kite.ray, until: now + 8 * BAR }; this.#next = Math.min(this.#next, now); this.#queue = []; }
    if (this.#owed && now > this.#owed.until) this.#owed = null;
    this.#note();
    const alone = this.visits.filter((v) => !v.squad).length, crowd = this.visits.length - alone, time = hang.hung >= (this.film ? 0 : this.soon ? 1 : FIRST), part = this.sound.now?.way.part, big = this.#turnOf(now, part), wait = !!big && now < this.#grand.until, rise = !wait && !this.#owed && this.#rising(now, part), stage = !wait && !rise && !this.#owed && this.#cue(now, part), most = this.visits.some((v) => v.tower) ? 0 : Math.min(this.most, stage || rise || this.visits.some((v) => v.scene) ? 1 : MOST, part === 'вступление' || part === 'возврат' || crowd || wait || this.farm?.busy || (this.groups.length && !this.soon && !this.#met && hang.hung < WAITED) ? 2 : MOST, (this.farm?.busy ? BESIDE : CROWD) - crowd);
    // Поезд и всадники паузу между гостями не ждут: иначе пропускали свой круг, хотя арт был свободен.
    this.#why = gone ? 'арт сложен или раскрывается' : !this.on ? 'спрятаны' : this.#left.length && !this.#gift ? 'ищет места' : !this.#places.length && !this.groups.some((v) => this.#squads[v].length) && !this.farm && !this.#spots.length && !this.#lots.length && !this.snowy ? 'нет подходящего ребра' : !time ? 'рано' : busy ? 'открыто меню' : this.#slow >= 3 ? 'мало кадров' : now < this.#next && !this.#first && !this.#gift && !big ? `следующий через ${((this.#next - now) / BAR).toFixed(1)} такта` : '';
    if (!this.#why && this.solo) { if (!this.#shown) this.#shown = this.#debut(lens, now, part); else if (!alone && this.heroes.length && !this.visits.some((v) => v.air && v.raw < v.born)) this.#invite(lens, now, part); this.#why ||= 'ролик'; }
    if (!this.#why && this.#weather(lens, now, part)) this.#why = this.snow.run ? `снег ${(this.snow.run.pos / BAR).toFixed(1)}` : 'снег ждёт, пока все уйдут';
    if (!this.#why && (this.#owed || !(this.#due(now, part, crowd, big) && this.#call(lens, now, alone)) && !this.#drive(lens, now, part, crowd, alone, big, wait || rise) && !(rise && this.#raise(lens, now, crowd, alone)) && !(stage && this.#perform(lens, now, crowd, alone)))) {
      if (alone >= most || !this.#plain) this.#why = this.#plain ? 'больше пока нельзя' : this.#blind && !crowd ? 'места есть, но не в кадре' : 'ждёт группу'; else if (now >= this.#next) this.#invite(lens, now, part);
    }
    this.#pull = this.#pull.map((v) => v * Math.exp(-dt / 0.1));
  }

  /** Запомнить большого гостя, как только он вышел. */
  #note() {
    const v = this.visits.find((v) => v.lead && v.raw >= v.born && !v.fled), r = this.farm?.run, big = v ?? (r && !r.fled && r.pos >= 0 ? r : null);
    if (!big || big === this.#mark) return;
    this.#mark = big;
    this.seen = (v ? (v.scene ? v.place.kind : v.ride ? 'riders' : v.crew ? 'carpenters' : 'plane') : r.kind) ?? this.seen;
  }
  /** Ролик: машина, поезд или сценка сразу, как арт раскрылся. Одно место за кадр. */
  #debut(lens, now, part) {
    if (this.farm) return this.farm.call(now, null, part, this.#can(lens));
    const n = this.visits.length;
    if (this.groups.length) { this.#kind = this.solo; this.#call(lens, now, 0); } else this.#perform(lens, now, 0, 0);
    if (this.visits.length === n) return false;
    this.#next = 0;
    return true;
  }
  /** Большой гость ролика: когда вышел и когда закончит, в шагах. null: ещё не вышел. */
  get act() {
    const v = this.visits.filter((v) => v.squad), r = this.farm?.run;
    if (r) return { from: r.start - r.lead, to: r.start + r.work.end + stay(r.kind), pos: r.pos, end: r.work.end };
    return v.length ? { from: v[0].start, to: v[0].start + Math.max(...v.map((m) => m.end)), pos: v[0].pos, end: v[0].end } : null;
  }

  // ---------- Приход ----------

  /** Снег: true, пока он идёт или вот-вот пойдёт. Новые тогда не приходят, а те, кто здесь, спокойно уходят. */
  #weather(lens, now, part) {
    if (!this.snow) return false;
    if (this.snow.run) return true;
    const S = this.#storm, round = this.sound.now?.way.round ?? 0;
    if (!S.due) {
      if (this.snowy ? now < S.next : (part !== 'возврат' && part !== 'вступление') || round < SECOND || (S.round !== null && round - S.round < RARE) || this.#owed) return false;
      S.due = true;
    }
    if (this.visits.length || this.farm?.run) return true;
    const start = (Math.floor(now / BAR) + 1) * BAR, { body } = this.#hang, seen = ({ edge, mid }) => { const { plate } = edge, k = 1 - plate.depth / body.far, p = edge.at(mid), [x, y] = this.#hang.screen([p.x * k, p.y * k, plate.depth], lens); return x > lens.W * 0.08 && x < lens.W * 0.92 && y > lens.H * 0.1 && y < lens.H * 0.88; };
    let men = null, spot = null;
    for (const v of this.#lanes.filter((v) => this.#free(v.edge.plate) && seen(v)).sort((a, b) => b.L - a.L)) if ((men = this.#sweeping(v))) { spot = v; break; }
    this.voice.wake();
    this.snow.begin(start, body, spot, men && sweeping(spot.L), this.#dice);
    if (men) { for (const v of men) v.start = start; this.visits.push(...men); this.snow.run.lead = men[0]; this.#last = spot.edge.plate; }
    S.due = false; S.round = round; S.next = start + END + 2 * BAR; this.#queue = [];
    return true;
  }
  /** Дворники с двух концов и малыш. Он ближе к зрителю: пробегает перед одним из них. */
  #sweeping(place) {
    const { edge, mid, L } = place, { plate } = edge, { sweep, kid, sounds, leave } = sweeping(L), small = new Edge(plate, this.#hang.body, CHILD);
    const put = (e, list, way) => list.map((k) => { const stop = e.stop(mid - way * k.x * TALL), side = stop && !e.hidden(stop); return { ...PLAIN, ...(k.in === undefined || !stop ? {} : k.in ? HALFWAY(side) : GONE(side)), at: k.at, pose: k.pose, stop, face: -way, ...(k.arc ? { arc: k.arc, free: true } : {}) }; });
    const teams = [1, -1].map((way) => put(edge, sweep, way)), run = put(small, kid, this.#dice() < 0.5 ? 1 : -1);
    if ([...teams, run].some((keys) => keys.some((k) => !k.stop))) return null;
    const ends = teams.map((keys, i) => {
      const way = i ? -1 : 1, end = this.#leave(keys, edge, leave, { ways: [-way], pace: 1, most: 14, first: 0 });
      keys.forEach((k, n) => { keys[n] = { ...PLAIN, ...k }; });
      if (end) return end;
      // Уйти некуда: спускается на месте.
      const last = keys.at(-1), side = !edge.hidden(last.stop);
      keys.push({ ...last, at: leave + 4, ...HALFWAY(side) }, { ...last, at: leave + 6, ...GONE(side) });
      return leave + 7;
    });
    const rooms = [...teams.flat().map((k) => box(k.stop, edge.walk)), ...run.map((k) => box(k.stop, small.walk))];
    return this.#cast({ way: 1, edge, first: edge.at(mid) }, mid, rooms, sounds, [[SWEEPERS[0], edge, teams[0], 0, ends[0]], [SWEEPERS[1], edge, teams[1], 0, ends[1]], [CHILD, small, run, 0.0055, run.at(-1).at + 1]]);
  }
  /** Первого одиночку всегда приносит квадрат. */
  get #opener() { return this.solo ? !this.#guests : !this.count; }
  /** Приходят ли одиночки. */
  get #plain() { return !!this.heroes.length && (!this.kite || !!this.#owed); }
  /** Одно место за кадр: поиск дороги долгий. */
  #invite(lens, now, part) {
    if (!this.#queue.length) this.#queue = this.#choose(lens);
    if (!this.#queue.length) { this.#why = 'место занято или за экраном'; return; }
    const p = this.#queue.shift(), v = this.#free(p.edge.plate) && (!p.fall || this.farm?.plate !== p.fall.plate) && this.#plan(p, lens);
    if (!v) { if (!this.#queue.length) this.#next = now + BAR / 4; return; }
    v.start = (Math.floor(now / BAR) + 1) * BAR;
    // Только что ушли от ладони: голос был приглушён.
    if (!this.visits.length) this.voice.wake();
    this.visits.push(v); this.#last = v.plate; this.#came.add(v.hero); this.#guest = v.hero; this.#queue = []; this.count++; this.#guests++; this.#since++; this.#owed = null;
    // Один по кругу: следующий сразу за ним. Второй на арте через два такта. Иначе через 3-5 тактов, в возврате реже.
    this.#next = this.most === 1 ? now : this.count === 1 ? v.start + (this.film ? 1 : 2) * BAR - 1 : v.start + BAR * (3 + Math.floor(this.#dice() * 3)) * (part === 'возврат' && !this.soon ? 2 : 1) - 1;
  }
  // ---------- Группы ----------

  /** Раз за круг музыки: самолёт в теме, когда побывали двое, со спортсменами или с плотниками по очереди, всадники в развитии. С белым квадратом вместе не бывают. */
  #due(now, part, crowd, big) {
    if (!this.groups.length || crowd || (this.soon && this.#stage.turn && this.#spots.length) || this.#express || (now < this.#rest && !this.#gift) || this.visits.some((v) => v.ray && v.raw < (this.film ? 20 : 36))) return false;
    const last = this.#kind, first = this.#first, kind = this.#gift ? this.#gift.kinds[0] : first ? this.#early : this.soon ? (this.#since >= 2 || !this.heroes.length ? this.groups[(this.groups.indexOf(this.last) + 1) % this.groups.length] : null) : part === 'тема' && this.count >= 2 ? (this.#flew !== 'carpenters' && now >= this.#nobridge ? 'carpenters' : 'plane') : big === 'riders' ? big : null;
    // Всадники главные: пока машина не уехала, не выезжают.
    if (kind === 'riders' && this.farm?.busy) return false;
    if (kind !== last) this.#tries = [];
    this.#kind = kind;
    return !!kind && (this.#gift || first || this.soon || this.#rounds[kind === 'riders' ? kind : 'plane'] !== this.sound.now.way.round);
  }
  /** Чей проезд в развитии: поезда или всадников, через круг, первым поезд. Уже был или некому: null. */
  #turnOf(now, part) {
    const G = this.#grand, round = this.sound.now?.way.round;
    if (this.soon || this.#rounds.riders === round) return null;
    const early = this.#ahead && (part === 'рост' || part === 'тема'), key = early ? 'early' : round;
    // Машина успела раньше или пути нет: дальше обычным порядком.
    if (early && (this.farm?.run || !this.farm?.rails.length)) { this.#ahead = false; return null; }
    if (early ? !this.#met && this.#hang.hung < WAITED : part !== 'развитие') return null;
    if (G.round !== key) { G.round = key; G.until = now + GRAND; G.miss = false; G.late = now + PATIENT; }
    // Срок идёт, только когда арт свободен: машину и сценку, начатые раньше, большой гость дожидается. Новые в это время не начинаются.
    if (now < G.until && (this.farm?.run || this.visits.some((v) => v.squad))) { G.until = now + GRAND; G.late = now + PATIENT; }
    if (G.last !== 'train' && !G.miss && this.farm?.rails.length && (this.#met || this.#hang.hung >= WAITED)) return 'train';
    if (early) { this.#ahead = false; return null; }
    return this.#squads.riders.length ? 'riders' : null;
  }
  /** Пора ли сценке: до двух раз за круг музыки, не во вступлении, после первой группы. Одиночки уступают ей место. */
  #cue(now, part) {
    if (!this.scenes.length || now < this.#stage.next || this.visits.some((v) => v.scene) || (this.#hang.hung < 1)) return false;
    // Все без ожидания: после каждой группы очередь сценки.
    if (this.soon) return !this.#plain || (this.#stage.turn && this.#since >= 2);
    if (part === 'вступление' || this.count < 2 || (this.groups.length && !this.#met && this.#hang.hung < WAITED)) return false;
    return this.#stage.round !== this.sound.now?.way.round || this.#stage.n < TWICE;
  }
  /** Кому из больших пора: архитектону, солнцу. По одному за круг, каждому не чаще раза в два круга. Первым архитектон. */
  #ripe(round) {
    const T = this.#tower, rest = (v) => (v === null ? Infinity : round - v);
    if (!rest(T.round) || !rest(T.sun)) return [];
    return [['tower', T.round], ['sun', T.sun]].filter(([kind, was]) => rest(was) >= SELDOM && this.#lots.some((p) => (p.kind === 'sun') === (kind === 'sun'))).map((v) => v[0]);
  }
  /** Пора ли архитектону или солнцу: в росте или теме, после первой группы, вместо одной сценки. */
  #rising(now, part) {
    const T = this.#tower, S = this.#stage, round = this.sound.now?.way.round ?? 0;
    if (!this.rises || !this.#lots.length || !RISE.has(part) || now < T.next || !this.#ripe(round).length || (S.round === round && S.n >= TWICE)) { T.until = null; return false; }
    if (this.count < 2 || (this.groups.length && !this.#met && this.#hang.hung < WAITED) || this.visits.some((v) => v.scene)) return false;
    T.until ??= now + GRAND;
    if (now < T.until) return true;
    T.until = null; T.next = now + PATIENT;
    return false;
  }
  /** Башня или горка солнца видна целиком, вместе с людьми. */
  #whole(p, lens) {
    const { depth } = p.edge.plate, k = 1 - depth / this.#hang.body.far;
    return (p.view ?? [...p.men, { x: p.top[0], y: p.top[1] }]).every(({ x, y }) => { const [a, b] = this.#hang.screen([x * k, y * k, depth], lens); return a > lens.W * 0.03 && a < lens.W * 0.97 && b > lens.H * 0.05 && b < lens.H * 0.92; });
  }
  /** Свободно: ни группы, ни машины, не больше одного одиночки. Архитектоны по очереди, первого выбирает случай. Из мест сначала самые большие. */
  #raise(lens, now, crowd, alone) {
    if (crowd || this.farm?.busy || this.farm?.run || alone > 1) return false;
    const luck = new Map(this.#hang.body.plates.map((q) => [q, this.#dice()])), T = this.#tower, from = T.kind ? TOWERS.indexOf(T.kind) + 1 : Math.floor(this.#dice() * TOWERS.length), turn = (p) => (TOWERS.indexOf(p.kind) - from + 2 * TOWERS.length) % TOWERS.length;
    const ripe = this.#ripe(this.sound.now?.way.round ?? 0), family = (p) => ripe.indexOf(p.kind === 'sun' ? 'sun' : 'tower');
    const list = this.#lots.filter((p) => family(p) >= 0 && this.#free(p.edge.plate) && this.#whole(p, lens)).sort((a, b) => family(a) - family(b) || turn(a) - turn(b) || (b.high ?? b.len) - (a.high ?? a.len) || luck.get(b.edge.plate) - luck.get(a.edge.plate));
    let men = null, spot = null;
    for (const p of list) if ((men = this.#giant(p))) { spot = p; break; }
    if (!men) { T.next = now + PATIENT; T.until = null; return false; }
    const start = (Math.floor(now / BAR) + 1) * BAR, round = this.sound.now?.way.round ?? 0, S = this.#stage;
    if (!this.visits.length) this.voice.wake();
    for (const v of men) v.start = start;
    this.visits.push(...men); this.#last = spot.edge.plate; this.#queue = []; this.#since = 0; this.count++;
    if (spot.kind === 'sun') T.sun = round; else { T.round = round; T.kind = spot.kind; }
    T.until = null;
    S.n = S.round === round ? S.n + 1 : 1; S.round = round; S.next = start + SPACE;
    this.#next = start + BAR * 9 - 1;
    return true;
  }
  /** Пока такой гость на арте, новые не приходят. */
  #giant(place) {
    const men = place.kind === 'sun' ? this.#rolling(place) : this.#building(place);
    for (const v of men ?? []) v.tower = true;
    return men;
  }
  /** Солнце: трое в ряд на горке, круг рисует первый. */
  #rolling(place) {
    const { edge, at, up, rooms } = place, { men, sounds, end } = rolling(place);
    if (this.#crosses(rooms)) return null;
    const teams = men.map((list) => list.map((k) => { const stop = edge.stop(at(k.x)), line = stop && !edge.hidden(stop); return { ...PLAIN, ...(k.in === undefined || !stop ? {} : k.in ? HALFWAY(line) : GONE(line)), at: k.at, pose: k.pose, stop, face: k.back ? up : -up }; }));
    if (teams.some((keys) => keys.some((k) => !k.stop))) return null;
    return this.#cast(place, place.s, rooms, sounds, teams.map((keys, i) => [ROLLERS[i], edge, keys, 0, end]));
  }
  /** Архитектон: двое по бокам, башню рисует первый. */
  #building(place) {
    const { edge, plan, high, s, men: spots, first } = place, { men, sounds, end } = building(plan), put = (list, stop, face) => list.map((k) => { const line = !edge.hidden(stop); return { ...PLAIN, ...(k.in === undefined ? {} : k.in ? HALFWAY(line) : GONE(line)), at: k.at, pose: k.pose, stop, face }; });
    const rooms = [...outline(plan, high / 5).map((r) => box(first, r)), ...spots.map((p) => box(p, edge.walk))];
    if (this.#crosses(rooms)) return null;
    return this.#cast(place, s, rooms, sounds, [[GUIDE, edge, put(men[0], spots[0], 1), 0, end], [plan.guest ?? GUEST, edge, put(men[1], spots[1], -1), 0, end]]);
  }
  /** Чья очередь: вразнобой, без повторов, пока не побывали все, кому есть место. */
  #turn() {
    const S = this.#stage;
    if (!S.bag.length) { S.bag = this.scenes.map((v) => [v, this.#dice() + (v === S.guest ? 1 : 0)]).sort((a, b) => a[1] - b[1]).map((v) => v[0]); }
    return S.bag[0];
  }
  /** Одно место за кадр. С группой и техникой сценка вместе не бывает, рядом не больше одного человека. */
  #perform(lens, now, crowd, alone) {
    if (crowd || this.#express || alone > 1 || !this.#spots.length) return false;
    if (!this.#tryout.length) {
      const kind = this.#turn(), { far } = this.#hang.body, seen = ({ edge: { plate }, first }) => { const k = 1 - plate.depth / far, [x, y] = this.#hang.screen([first.x * k, first.y * k, plate.depth], lens); return x > lens.W * 0.08 && x < lens.W * 0.92 && y > lens.H * 0.15 && y < lens.H * 0.88; };
      const luck = new Map(this.#hang.body.plates.map((q) => [q, this.#dice() + (q === this.#stage.last ? 100 : 0)]));
      this.#tryout = this.#spots.filter((p) => p.kind === kind && this.#free(p.edge.plate) && seen(p)).map((p) => ({ p, rank: luck.get(p.edge.plate) + this.#dice() * 0.1 - (p.prior ?? 0) * 2 })).sort((a, b) => a.rank - b.rank).slice(0, 12).map((v) => v.p);
    }
    const p = this.#tryout.shift(), men = p && this.#free(p.edge.plate) && (GIANTS.includes(p.kind) ? !this.farm?.busy && this.#whole(p, lens) && this.#giant(p) : p.kind === 'cow' ? this.#herding(p) : p.kind === 'seesaw' ? this.#swinging(p) : p.kind === 'kite' ? this.#flying(p, lens) : this.#outing(p));
    if (!men && !this.#tryout.length) {
      const S = this.#stage;
      // Этой негде: следующая. Остальные уже были: заново те, кому место нашлось.
      S.missed.push(S.bag.shift());
      if (!S.bag.length && !S.again && S.missed.length < this.scenes.length) { S.bag = this.scenes.filter((v) => !S.missed.includes(v)); S.again = true; }
      if (S.bag.length) return true;
      S.missed = []; S.again = false;
    }
    // Негде никому: одиночки приходят как обычно, а сценка попробует позже.
    if (!men) { if (!this.#tryout.length) this.#stage.turn = false, this.#stage.next = now + (this.soon ? 1 : 4) * BAR; return this.#tryout.length > 0; }
    const start = (Math.floor(now / BAR) + 1) * BAR, round = this.sound.now?.way.round ?? 0;
    if (!this.visits.length) this.voice.wake();
    for (const v of men) v.start = start;
    this.visits.push(...men); this.#last = this.#stage.last = p.edge.plate; this.#tryout = []; this.#queue = []; this.#since = 0; this.count++;
    this.#stage.n = this.#stage.round === round ? this.#stage.n + 1 : 1; this.#stage.round = round; this.#stage.next = this.soon ? 0 : start + SPACE; this.#stage.turn = false;
    this.#stage.guest = p.kind; this.#stage.bag = [...this.#stage.bag.slice(1), ...this.#stage.missed]; this.#stage.missed = []; this.#stage.again = false;
    this.#next = start + BAR * 3 - 1;
    return true;
  }
  /** Малыш и папа: один путь на двоих. Через угол папа идёт с ним на плечах. */
  #outing(place) {
    const { way, edge: { plate } } = place, s = place.s - way * place.back * TALL, { kid, dad, sounds } = outing(place.back), face = -way, pair = place.edge;
    const [small, tall] = [CHILD, PARENT].map((hero) => new Edge(plate, this.#hang.body, hero)), side = (stop) => !pair.hidden(stop);
    const put = (edge, list) => list.map((k) => { const stop = edge.stop(s + way * k.q * TALL); return { ...PLAIN, ...(k.in === undefined || !stop ? {} : k.in ? HALFWAY(side(stop)) : GONE(side(stop))), at: k.at, pose: k.pose, stop, face: k.back ? way : face, ...(k.down ? { down: k.down } : {}) }; });
    const a = put(small, kid), b = put(tall, dad);
    if ([...a, ...b].some((k) => !k.stop)) return null;
    // Дальше вдвоём, проход выше: дорогу ищем уже для пары.
    const from = pair.stop(b.at(-1).stop.s);
    if (!from) return null;
    const road = [{ ...b.at(-1), stop: from }], end = this.#leave(road, pair, GO, { ways: [way], pace: 2, most: 14, first: 0, past: true });
    if (!end) return null;
    for (const k of road.slice(1)) {
      b.push({ ...PLAIN, ...k, pose: `up ${k.pose}` });
      const gone = k.melt || k.down === SUNK;
      a.push({ ...PLAIN, ...k, pose: k.at % 8 === 4 ? 'wave' : 'sit', down: gone ? (k.melt ? 0 : SUNK) : (k.down ?? 0) - SEATED });
      if (k.at > GO && k.at < end - 4) sounds.push({ at: k.at, kind: 'both', k: (k.at >> 1) % 4 });
    }
    const rooms = [...a.map((k) => box(k.stop, small.walk)), ...b.map((k) => box(k.stop, k.at < 70 ? tall.walk : pair.walk))];
    if (this.#crosses(rooms)) return null;
    return this.#cast(place, s, rooms, sounds, [[PARENT, tall, b, 0, end], [CHILD, small, a, 0.003, end]]);
  }
  /** Люди одной сценки: первый ведёт счёт и звук. */
  #cast(place, s, rooms, sounds, men) {
    const { way, edge: { plate } } = place;
    return men.map(([hero, edge, keys, deep, end], i) => {
      for (const k of keys) k.colors = this.#colors(hero, plate, k.stop, k.face, Math.max(0, -k.down));
      return { hero, place, edge, plate, s, keys, sounds: i ? [] : sounds.map((e) => ({ ...e, plate })), squad: men.length, scene: true, lead: !i, way, ray: null, deep, rooms, born: 2, end, offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 };
    });
  }
  /** Качели на верхнем углу: стоят отвесно, места считаются от угла, а не вдоль ребра. */
  #swinging(place) {
    const { side, first, edge } = place, { kid, friend, man, board, sounds, end } = swinging(place), rooms = [box(first, AROUND)];
    if (this.#crosses(rooms)) return null;
    const put = (list, home, tall) => list.map((k) => {
      const at = { s: first.s, x: first.x + k.x * side * TALL, y: first.y + k.y * TALL, up: Math.PI / 2 + (k.turn ?? 0) * side }, line = !covered(edge, at, tall);
      return { ...PLAIN, ...(k.in === undefined ? {} : k.in ? HALFWAY(line) : GONE(line)), at: k.at, pose: k.pose, arc: k.arc, free: true, stop: { ...at, hide: { ...at, side: true } }, face: (k.away ? -1 : 1) * home * side };
    });
    const men = this.#cast(place, first.s, rooms, sounds, [[KID, edge, put(kid, -1, 0.6), 0.0055, end], [FRIEND, edge, put(friend, 1, 0.6), 0.003, end], [DAD, edge, put(man, -1, 1), -0.0025, end]]);
    const under = this.#hang.body.ranked.filter((q) => q.layer < edge.plate.layer).reverse().find((q) => inside(q.poly, first.x, first.y + TALL * 0.1))?.color;
    men[0].board = { keys: board, side, rgb: paint((c) => under && alike(c, under)) };
    return men;
  }
  /** Змей. Чем кончится, по жребию: в одном случае из трёх нитка лопнет, если ему есть куда улететь. */
  #flying(place, lens) {
    const { edge, way, dir } = place, { plate } = edge, s = place.s - way * place.back * TALL, face = -way;
    const ray = !this.film && (this.kite ? this.#kites % 2 : this.#dice() < 1 / 3) ? clearRay(this.#hang, lens, { edge, first: torn(edge, place) }, this.#dice) : null, { kid, sounds, leave } = flying(place.back, !!ray);
    const keys = kid.map((k) => { const stop = edge.stop(s + way * k.q * TALL), side = stop && !edge.hidden(stop); return { ...PLAIN, ...(k.in === undefined || !stop ? {} : k.in ? HALFWAY(side) : GONE(side)), at: k.at, pose: k.pose, stop, face }; });
    if (keys.some((k) => !k.stop)) return null;
    const end = this.#leave(keys, edge, leave, { ways: [way, -way], pace: ray ? 2 : 1, most: 16, first: 6 });
    if (!end) return null;
    keys.forEach((k, i) => { keys[i] = { ...PLAIN, ...k }; });
    const { x, y } = edge.at(place.s), wide = dir > 0 ? [-1.3, 2.4] : [-2.4, 1.3], rooms = [...keys.map((k) => box(k.stop, edge.walk)), box({ x, y, up: Math.PI / 2 }, [...wide, 0.5, 2.95])];
    if (this.#crosses(rooms)) return null;
    const men = this.#cast(place, s, rooms, sounds, [[KITER, edge, keys, 0.003, end]]);
    // Чёрная нитка на чёрной пластине не видна.
    const under = this.#hang.body.ranked.filter((q) => q.layer < plate.layer).reverse().find((q) => inside(q.poly, x + dir * 0.75 * TALL, y + 1.4 * TALL))?.color;
    men[0].kite = { dir, lost: !!ray, ray, rgb: under && alike(under, BLACK) ? PAPER : BLACK };
    this.#kites++;
    return men;
  }
  /** Пастух и корова. Когда обходит её, он ближе к зрителю. */
  #herding(place) {
    const { way, back, road, edge: { plate } } = place, s = place.cow.s, face = -way, { cow, man, sounds } = herding(back);
    const [big, tall] = [COWS, SHEPHERD].map((hero) => new Edge(plate, this.#hang.body, hero)), side = (e, stop) => !e.hidden(stop);
    const put = (edge, list) => list.map((k) => { const stop = edge.stop(s + way * k.q * TALL); return { ...PLAIN, ...(k.in === undefined || !stop ? {} : k.in ? HALFWAY(side(edge, stop)) : GONE(side(edge, stop))), at: k.at, pose: k.pose, stop, face: k.back ? way : face }; });
    const a = put(big, cow), b = put(tall, man);
    if ([...a, ...b].some((k) => !k.stop)) return null;
    let at = LEAVES;
    road.forEach((stop, i) => { a.push({ ...PLAIN, at, pose: i % 2 ? 'step2' : 'step1', stop, face }); sounds.push({ at, kind: 'bell', k: i % 2 }); at += 2; });
    const last = road.at(-1), narrow = side(big, last);
    a.push({ ...PLAIN, at, pose: 'stand', stop: last, face, ...HALFWAY(narrow) }, { ...PLAIN, at: at + 2, pose: 'stand', stop: last, face, ...GONE(narrow) });
    const end = this.#leave(b, tall, FOLLOW, { ways: [way], pace: 2, most: this.film ? 11 : 18, first: 0, past: true });
    if (!end) return null;
    b.forEach((k, i) => { b[i] = { ...PLAIN, ...k }; });
    const rooms = [...a.map((k) => box(k.stop, big.walk)), ...b.map((k) => box(k.stop, tall.walk))];
    if (this.#crosses(rooms)) return null;
    const men = this.#cast(place, s, rooms, sounds, [[SHEPHERD, tall, b, 0.0055, end], [COWS, big, a, 0, at + 3]]);
    // Трава цвета пластины. Позади почти такая же: на тон светлее или темнее, иначе её не видно.
    const spot = box(big.point(s + way * 0.8 * TALL), [0, 0, 0.15, 0.15])[0], behind = this.#hang.body.ranked.filter((q) => q.layer < plate.layer).reverse().find((q) => inside(q.poly, ...spot))?.color;
    if (behind && alike(plate.color, behind)) men[1].grass = tint(plate.color, behind);
    return men;
  }
  /** Что машине можно: пластины без людей и то, что на экране. */
  #can(lens) {
    const { far } = this.#hang.body, seen = (x, y, { depth }) => { const k = 1 - depth / far, [a, b] = this.#hang.screen([x * k, y * k, depth], lens); return a > 0 && a < lens.W && b > 0 && b < lens.H; };
    return { free: (q) => this.#empty(q), seen, dice: this.#dice };
  }
  /** Техника: до двух раз за круг музыки, с роста, когда кто-то уже побывал и группы нет. */
  #drive(lens, now, part, crowd, alone, big, wait) {
    if (!this.farm || this.farm.run) return false;
    // Со всадниками вместе не бывает: они главные.
    if (this.visits.some((v) => v.ride)) { this.farm.rest = now + 2 * BAR; return false; }
    if (crowd + alone > BESIDE || this.visits.some((v) => v.tower)) return false;
    // Сначала первая группа. Ей негде: ждём недолго.
    if (this.groups.length && !this.soon && !this.#met && this.#hang.hung < WAITED) return false;
    if (this.heroes.length && (!this.count || (!this.soon && part === 'вступление') || (this.soon && this.farm.rest && !this.#since))) return false;
    const can = this.#can(lens);
    if (big === 'train') {
      if (crowd || alone > 2) return false;
      if (!this.farm.express(now, can)) { if (now >= this.farm.rest && (!this.farm.wait || now > this.#grand.late)) { this.#grand.miss = true; this.farm.wait = null; } return false; }
      this.#rounds.riders = this.sound.now.way.round; this.#grand.last = 'train'; this.#ahead = false;
      if (!this.visits.length) this.voice.wake();
      return true;
    }
    // Машины ждут, пока не проедут всадники.
    if (wait) return false;
    if (!this.farm.call(now, this.soon ? null : this.sound.now?.way.round ?? 0, part, can)) return false;
    if (!this.visits.length) this.voice.wake();
    return true;
  }
  /** Едет поезд: группы, сценки и машины ждут. */
  get #express() { return this.farm?.run?.kind === 'train' && this.farm.busy; }
  get #first() { return !this.soon && !this.#met && this.count >= (this.film ? 1 : 2) && (this.film || this.#hang.hung >= GROUP); }
  /** Одно место за кадр. false: сейчас негде, пусть придёт кто-то один. */
  #call(lens, now, alone) {
    const kind = this.#kind, riders = kind === 'riders', room = (this.farm?.busy ? BESIDE : CROWD) - alone, sites = this.#gift ? this.#squads[kind].filter((p) => this.#gift.sites.has(siteOf(kind, p))) : this.#squads[kind];
    if (!this.#tries.length) {
      const { far } = this.#hang.body, seen = ({ edge: { plate }, first }) => { const k = 1 - plate.depth / far, [x, y] = this.#hang.screen([first.x * k, first.y * k, plate.depth], lens); return x > lens.W * 0.2 && x < lens.W * 0.8 && y > lens.H * (riders ? 0.15 : 0.28) && y < lens.H * 0.88; };
      this.#blind = sites.length > 0 && !sites.some(seen);
      const luck = new Map(this.#hang.body.plates.map((q) => [q, this.#dice() + (q === this.#last ? 1 : 0)])), got = new Map();
      this.#tries = sites.filter((p) => this.#free(p.edge.plate) && seen(p)).map((p) => ({ p, rank: riders ? -p.long : luck.get(p.edge.plate) + this.#dice() * 0.1 })).sort((a, b) => a.rank - b.rank)
        .filter(({ p }) => { const n = (got.get(p.edge.plate) ?? 0) + 1; got.set(p.edge.plate, n); return n <= 3; }).slice(0, 10).map((v) => v.p);
    }
    const p = this.#tries.shift(), men = p && this.#free(p.edge.plate) && (riders ? this.#ride(p, room) : kind === 'carpenters' ? this.#build(p, lens, room) : this.#squad(p, lens, room));
    // На новом месте не вышло: следующая группа, которой оно появилось, или обычный порядок.
    if (!men && this.#gift) { if (!this.#tries.length && (this.#gift.kinds.shift(), !this.#gift.kinds.length)) this.#gift = null; return true; }
    // Моста негде положить: тут же прилетят спортсмены.
    if (!men && !this.soon && kind === 'carpenters') { if (!this.#tries.length) this.#nobridge = now + 4 * BAR; return true; }
    if (!men) { if (!this.#tries.length) { this.#rest = now + (this.film ? 1 : BAR); this.last = kind; if (this.#first) this.#early = riders ? 'plane' : 'riders'; } return this.#tries.length > 0; }
    const start = (Math.floor(now / BAR) + 1) * BAR;
    if (!this.visits.length) this.voice.wake();
    for (const v of men) v.start = start;
    this.#gift = null;
    this.visits.push(...men); this.#last = p.edge.plate; this.#tries = []; this.#queue = []; this.#since = 0; if (this.soon || this.sound.now?.way.part === (riders ? 'развитие' : 'тема')) this.#rounds[riders ? kind : 'plane'] = this.sound.now?.way.round ?? 0; this.#met = true; if (riders) this.#grand.last = kind; if (!riders) this.#flew = kind; this.last = kind; this.#stage.turn = this.scenes.length > 0; this.count++;
    this.#next = start + BAR * (3 + Math.floor(this.#dice() * 3)) - 1;
    return true;
  }
  /** Всадники: один путь на всех, каждый на долю позже. Не останавливаются. */
  #ride(place, room) {
    const { edge } = place, { plate } = edge, n = Math.min(room, 3 + Math.floor(this.#dice() * 3)), way = this.#dice() < 0.5 ? 1 : -1, face = -way, men = [], rooms = [];
    if (n < 3) return null;
    const first = gallop(place, way);
    for (const k of first.keys) {
      if (!(k.stop = edge.stop(k.s))) return null;
      const side = !edge.hidden(k.stop);
      Object.assign(k, PLAIN, { face }, k.in === 2 ? {} : k.in ? HALFWAY(side) : GONE(side));
      k.colors = this.#colors(RIDER, plate, k.stop, face);
      rooms.push(box(k.stop, edge.walk));
    }
    for (let i = 0; i < n; i++) {
      const keys = first.keys.map((k) => ({ ...k, at: k.at + i * 4 })), end = first.end + i * 4;
      men.push({ hero: RIDER, place, edge, plate, s: 0, keys, sounds: [], squad: n, lead: !i, ride: true, way, ray: null, deep: (i % 2 ? 1 : -1) * 0.002, rooms, born: i * 4 + 2, end, offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 });
    }
    men[0].sounds.push({ at: 4, kind: 'gallop', steps: men.at(-1).end - 6, plate });
    return this.#crosses(rooms) ? null : men;
  }
  /** Плотники: приносят полосу, кладут мостом на вторую пластину, прибивают, прыгают на нём и уносят. */
  #build(place, lens, room) {
    const { edge: { plate }, dir, other } = place;
    if (room < 3 || !this.#free(other)) return null;
    const way = path(this.#hang, lens, place), { men, beam, jumps, sounds } = labour(place), job = { place, beam, jumps, hold: {}, now: null, men: [] };
    for (const [i, m] of men.entries()) {
      const hero = CREW[i], edge = new Edge(plate, this.#hang.body, hero), keys = m.keys.map((k) => ({ ...k, stop: edge.stop(along(place, k.q)), face: dir }));
      if (keys.some((k) => !k.stop)) return null;
      const side = !edge.hidden(keys.at(-1).stop);
      for (const k of keys) { Object.assign(k, { ...PLAIN, ...k }, k.hide === 1 ? HALFWAY(side) : k.hide ? GONE(side) : {}); k.colors = this.#colors(hero, plate, k.stop, k.face); }
      job.men.push({ hero, place, edge, plate, other, s: 0, keys, sounds: [...(i < 2 ? [{ at: m.land, kind: 'touch', raw: true, shake: 0.2, plate }] : []), ...(i ? [] : sounds.map((e) => ({ ...e, plate: e.other ? other : plate })))], squad: 3, crew: true, job, lead: !i, way: 1, ray: null, plane: i ? null : way, air: { way, drop: m.drop, side: i ? (i === 1 ? 0.3 : -0.3) * dir * TALL : 0 }, deep: (i - 1) * 0.0028, rooms: place.rooms, born: m.land, end: m.end, offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 });
    }
    return this.#crosses(place.rooms) ? null : job.men;
  }
  #squad(place, lens, room) {
    const { edge: { plate }, s, first } = place, n = Math.min(room, 3 + Math.floor(this.#dice() * (place.most - 2)));
    if (n < 3) return null;
    const way = path(this.#hang, lens, place), rooms = [], men = [];
    for (const [i, m] of drill(n, this.#dice).entries()) {
      const hero = TEAM[i], edge = new Edge(plate, this.#hang.body, hero), keys = m.keys.map((k) => ({ ...k, stop: edge.stop(s - k.x * TALL), face: 1 }));
      if (keys.some((k) => !k.stop)) return null;
      const end = this.#leave(keys, edge, m.leave, { ways: [-m.away, m.away], pace: 1, most: 14, first: 30 });
      if (!end) return null;
      for (const k of keys) { Object.assign(k, { ...PLAIN, ...k }); k.colors = this.#colors(hero, plate, k.stop, k.face); }
      rooms.push(...[...new Map(keys.map((k) => [`${k.stop.s} ${k.at < m.leave}`, box(k.stop, k.at < m.leave ? ROOM : edge.walk)])).values()]);
      men.push({ hero, place, edge, plate, s, keys, sounds: m.sounds.map((e) => ({ ...e, plate })), squad: n, lead: !i, way: 1, ray: null, plane: i ? null : way, air: { way, drop: m.drop }, deep: (i - (n - 1) / 2) * 0.0028, rooms, born: m.land, end, offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 });
    }
    return this.#crosses(rooms) ? null : men;
  }
  /** Чужую дорогу не пересекает, пока оба на арте. */
  #crosses(rooms) { return [...new Set(this.visits.map((v) => v.rooms))].some((list) => list.some((a) => rooms.some((b) => !apart(a, b, APART)))); }

  // ---------- Место и дорога ----------

  #empty(plate) { return !this.visits.some((v) => v.plate === plate || v.other === plate || v.place.fall?.plate === plate); }
  #free(plate) { return this.farm?.plate !== plate && this.farm?.wait !== plate && !this.visits.some((v) => v.plate === plate || v.other === plate); }

  /** Места по порядку: другая пластина, кого ещё не было, жребий. */
  #choose(lens) {
    const { body } = this.#hang, seen = ({ edge: { plate }, first }) => { const k = 1 - plate.depth / body.far, [x, y] = this.#hang.screen([first.x * k, first.y * k, plate.depth], lens); return x > lens.W * 0.08 && x < lens.W * 0.92 && y > lens.H * 0.1 && y < lens.H * 0.88; };
    // Только те, что видны на экране. Первого всегда приносит квадрат.
    // Поле занято машиной, выбор меньше: последний гость пропускает очередь, даже если больше некому.
    const again = (this.farm?.plate || this.farm?.wait) && this.heroes.length > 1 ? this.#guest : null;
    const here = this.#places.filter((p) => p.edge.hero !== again && this.#free(p.edge.plate) && ((!this.#opener && !this.#owed) || p.air) && seen(p)), heroes = new Set(here.map((p) => p.edge.hero));
    // Побывали все, для кого есть место: начинаем заново.
    if ([...heroes].every((h) => this.#came.has(h))) { const last = [...this.#came].at(-1); this.#came = new Set(heroes.size > 1 && last ? [last] : []); }
    // Косарь и жница: пока один работает, второй часто приходит следом.
    const pair = [CAST.mower, CAST.reaper], partner = this.visits.find((v) => pair.includes(v.hero) && !v.fled), mate = partner && this.#dice() < 0.5 ? pair.find((h) => h !== partner.hero && !this.#came.has(h)) : null;
    const luck = new Map([...heroes, ...body.plates].map((k) => [k, this.#dice()])), groups = new Map();
    // У людей и пластин шансы равные, сколько бы мест у них ни было.
    const list = here.map((p) => ({ p, rank: (p.edge.plate === this.#last ? 100 : 0) - (p.edge.hero === mate ? 50 : 0) + (this.#came.has(p.edge.hero) ? 10 : 0) + luck.get(p.edge.hero) * 4 + luck.get(p.edge.plate) + this.#dice() * 0.2 })).sort((a, b) => a.rank - b.rank);
    // По два места на человека и пластину: остальные почти такие же.
    return list.filter(({ p }) => { const key = `${p.edge.hero.title}${p.edge.plate.id}`, n = (groups.get(key) ?? 0) + 1; groups.set(key, n); return n <= 2; }).slice(0, 24).map((v) => v.p);
  }

  #plan(place, lens) {
    const { edge, s, way, first } = place, { hero } = edge, plan = hero.plan(this.#dice);
    const ray = place.air && (this.#owed || this.#opener || (!this.film && this.#dice() < 0.5)) ? clearRay(this.#hang, lens, place, this.#dice, this.#owed?.ray) : null;
    if (!ray && (this.#owed || this.#opener)) return null;
    const keys = ray ? [] : this.#enter(edge, first, way), work = keys.length;
    for (const k of plan.keys) keys.push({ ...k, stop: edge.stop(s + way * (k.x ?? 0) * TALL), face: k.turn ? way : -way });
    if (keys.some((k) => !k.stop)) return null;
    const at = this.#leave(keys, edge, plan.leave, { ways: [way, -way], pace: 2, most: Math.floor((LONG - plan.leave) / 2) - 2, first: 0 });
    if (!at) return null;
    for (const k of keys) { Object.assign(k, { ...PLAIN, ...k }); k.colors = this.#colors(hero, edge.plate, k.stop, k.face); }
    const rooms = [...keys.map((k) => box(k.stop, edge.walk)), ...plan.keys.map((k) => box(edge.at(s + way * (k.x ?? 0) * TALL), edge.work(way))), ...(ray ? [box(first, LAND)] : [])];
    if (place.fall) rooms.push([[-0.1, 0], [0.1, 0], [0.1, 1], [-0.1, 1]].map(([x, y]) => [place.fall.x + x * TALL, mix(place.fall.y, first.y, y)]));
    if (this.#crosses(rooms)) return null;
    const sounds = [...(ray ? [{ at: 0, kind: 'tone', raw: true, steps: BAR }, { at: 16, kind: 'touch', raw: true }] : []), ...plan.sounds.map((e) => ({ ...e, plate: e.under ? place.fall.plate : edge.plate }))];
    return { ...plan, water: place.fall && tint(edge.plate.color, place.fall.plate.color), hero, place, edge, plate: edge.plate, s, way, keys, work, sounds, ray, rooms, born: ray ? 16 : 2, end: Math.max(at, plan.until ?? 0), offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 };
  }

  /** Дописывает уход: по ребру и за пластину. Возвращает, когда закончит, или null. ways: сначала куда лучше, first: насколько. past: только за углом. */
  #leave(keys, edge, at, { ways, pace, most, first, past = false }) {
    const from = keys.at(-1).stop, exits = [];
    for (const to of ways) {
      const road = edge.route(from, to, most);
      road.forEach((stop, i) => {
        if (stop.corner) return;
        const turned = road.slice(0, i + 1).some((v) => v.corner) || Math.abs(nearest(stop.up - from.up)) > 1;
        if (past && !road.slice(0, i).some((v) => v.corner)) return;
        exits.push({ road, i, to, rank: (edge.hidden(stop) ? 1000 : 0) + (turned && i >= 6 ? 100 : 0) + Math.min(i, 14) + this.#dice() * 6 + (to === ways[0] ? first : 0) });
      });
    }
    const exit = exits.sort((a, b) => b.rank - a.rank)[0];
    if (!exit) return null;
    const face = -exit.to, stop = exit.road[exit.i], side = !edge.hidden(stop);
    keys.push({ at, stop: from, pose: 'pass', face });
    exit.road.slice(0, exit.i + 1).forEach((v, i) => keys.push({ at: (at += pace), stop: v, pose: v.corner ? 'corner' : i % 2 ? 'pass' : 'stride', face }));
    keys.push({ at: (at += 2), stop, pose: 'pass', face, ...HALFWAY(side) }, { at: (at += 2), stop, pose: 'pass', face, ...GONE(side) });
    return at + 1;
  }

  /** Выходит из-за пластины сам: несколько шагов позади места и к нему. */
  #enter(edge, first, way) {
    const road = [first, ...edge.route(first, -way, 4)], corner = road.findIndex((v) => v.corner), path = (corner < 0 ? road : road.slice(0, corner)).reverse();
    while (path.length > 1 && !edge.hidden(path[0]) && path.some((v) => edge.hidden(v))) path.shift();
    const side = !edge.hidden(path[0]), pose = (name) => (edge.hero.enter ?? '') + name, face = -way, stop = path[0];
    return [{ at: 0, stop, pose: pose('pass'), face, ...GONE(side) }, { at: 2, stop, pose: pose('pass'), face, ...HALFWAY(side) }, { at: 4, stop, pose: pose('stand'), face }, ...path.slice(1).map((v, i) => ({ at: 6 + i * 2, stop: v, pose: pose(i % 2 ? 'pass' : 'stride'), face }))];
  }

  /** Деталь, которая сливается с пластиной позади, берёт другой цвет из набора этого человека, а keep только другой тон. high: насколько он поднят. */
  #colors({ parts, colors }, plate, { x, y, up }, face, high = 0) {
    const under = this.#hang.body.ranked.filter((q) => q.layer < plate.layer).reverse(), got = {}, c = Math.cos(up) * TALL, s = Math.sin(up) * TALL;
    // Сначала те, на кого смотрят остальные.
    for (const part of [...parts].sort((a, b) => !!(a.like ?? a.unlike) - !!(b.like ?? b.unlike) || !!a.like - !!b.like)) {
      if (part.own) { got[part.name] = null; continue; }
      if (part.like) { got[part.name] = got[part.like]; continue; }
      const ahead = (part.ahead ?? 0) * face, behind = part.over ? undefined : under.find((q) => inside(q.poly, x + c * (part.at + high) + s * ahead, y + s * (part.at + high) - c * ahead))?.color, bad = (v) => (behind && alike(v, behind)) || v === got[part.unlike];
      if (part.keep) { got[part.name] = bad(part.color) ? tint(part.color, behind) : part.color; continue; }
      got[part.name] = bad(part.color) ? (colors.find((v) => !bad(v)) ?? part.color) : part.color;
    }
    return parts.map((part) => got[part.name]);
  }

  // ---------- Визит ----------

  /** Возвращает false, когда человек ушёл и всё за ним исчезло. */
  #live(v, dt, now) {
    v.raw = now - v.start;
    if (v.fled) return (v.flee = Math.min(1, v.flee + dt / FLEE)) < 1;
    // Группа садится вся разом, иначе собьётся. Пока не все приземлились, приседают, а время идёт.
    if (v.squad && !v.ride && !v.scene && v.held && v.pos < READY && v.raw >= READY) v.sit = { from: v.start + READY, until: v.start + READY + 4 };
    if (v.sit) {
      if (v.held && now >= v.sit.until) v.sit.until += 4;
      if (now >= v.sit.until) { if (!v.sit.free) v.offset += v.sit.until - v.sit.from; v.sit = null; }
    }
    v.pos = (v.sit && !v.sit.free ? v.sit.from : now) - v.start - v.offset;
    v.crouch = clamp(v.crouch + ((v.sit ? 1 : -1) * dt) / SNAP, 0, 1);
    if (v.stand) {
      const { T } = v.stand, l = Math.hypot(T[0], T[1]) || 1, to = clamp((-(T[0] * this.#pull[0] + T[1] * this.#pull[1]) / l) * 9, -0.35, 0.35);
      v.lean += (to - v.lean) * (1 - Math.exp(-dt / 0.09));
    }
    for (const e of v.sounds) {
      if (e.shake && !e.shook && e.at <= v.pos) { e.shook = true; this.#hang.sing(e.plate.id, e.shake); }
      if (e.sent || (v.sit && !e.raw)) continue;
      const at = this.sound.when(v.start + e.at + (e.raw ? 0 : v.offset)), wait = at - this.sound.time;
      if (wait > AHEAD) continue;
      e.sent = true;
      if (wait > 0.005 && e.kind) this.voice.play(e.kind, at, e.kind === 'note' ? { form: e.plate.form, k: this.#degree(e.plate, e.lower) } : e.kind === 'sheaf' ? { form: e.plate.form, k: Math.min(2, this.#degree(e.plate)) + e.k * 2 } : e.k, (e.steps ?? 0) * SIX);
    }
    if (v.pos < v.end) return true;
    return (v.wilt += dt / 0.15) < 1;
  }
  /** Ступень пластины: выше на арте, выше нота. Второй раз на ступень ниже. */
  #degree({ c }, lower = 0) { return Math.max(0, clamp(Math.floor((0.5 + c[1] / this.#hang.body.high) * 5), lower ? 1 : 0, 4) - lower); }

  /** Пластину правят. poly: где она сейчас. Прячутся все, кто на ней, у неё на дороге или ещё в воздухе. */
  scare(plate, poly = null) {
    this.farm?.scare(plate);
    // Край, на котором лежит снег, меняется: снег сходит весь, с ним и дворники.
    if (this.snow?.run) this.#flee();
    const { plates } = this.#hang.body, over = (v) => plates.indexOf(plate) > plates.indexOf(v.plate);
    this.visits = this.visits.filter((v) => v.raw >= 0);
    for (const v of this.visits) {
      if (v.fled) continue;
      const on = v.plate === plate || v.other === plate || v.place.fall?.plate === plate, air = (v.ray && v.raw < 36) || (v.air && v.raw < v.born);
      if (on || air || (poly && over(v) && v.rooms.some((r) => !apart(r, poly, APART)))) { v.from = this.#state(v); v.fled = true; }
    }
  }
  /** Все, кто был на пластине, уже спрятались. */
  clear(plate) { return !this.snow?.run && (this.farm?.clear(plate) ?? true) && !this.visits.some((v) => v.plate === plate || v.other === plate); }
  /** Правка закончена: места искать заново, сначала группам. */
  renew() {
    const { plates } = this.#hang.body, pairs = (list) => plates.flatMap((plate) => list.map((v) => [plate, v]));
    this.farm?.renew(); this.#lanes = [];
    this.#places = []; this.#queue = []; this.#tries = []; this.#squads = { plane: [], riders: [], carpenters: [] }; this.#gift = null; this.#spots = []; this.#lots = []; this.#tryout = [];
    this.#left = [...pairs(this.heroes), ...pairs(this.snow ? ['snow'] : []), ...pairs(this.rises ? GIANTS : []), ...pairs(this.scenes), ...pairs(this.groups)]; this.#changed = true;
    this.#next = Math.min(this.#next, this.sound.step);
  }
  /** Группы обошли весь арт: у кого появилось место, которого не было. */
  #compare() {
    if (this.#left.some(([, v]) => GROUPS.has(v)) || (this.#known && !this.#changed)) return;
    const now = new Set(), fresh = new Set();
    for (const kind of this.groups) for (const p of this.#squads[kind]) { const site = siteOf(kind, p); now.add(site); if (this.#known && !this.#known.has(site)) fresh.add(site); }
    // Кто приходил последним, уступает.
    const kinds = ['carpenters', 'plane', 'riders'].filter((k) => [...fresh].some((v) => v.startsWith(k))).sort((a, b) => (a === this.last) - (b === this.last));
    if (kinds.length) this.#gift = { kinds, sites: fresh };
    this.#known = now; this.#changed = false;
  }

  #flee() {
    // Ещё не вышел: никто и не приходил.
    this.visits = this.visits.filter((v) => v.raw >= 0);
    if (this.visits.some((v) => !v.fled) || (this.farm?.run && !this.farm.run.fled) || (this.snow?.run && !this.snow.run.fled)) this.voice.hush();
    this.farm?.flee(); this.snow?.flee();
    for (const v of this.visits) if (!v.fled) { v.from = this.#state(v); v.fled = true; }
  }

  // ---------- Игрок ----------

  /** Спрятать или позвать. Позвали: приходят сразу, без паузы. */
  toggle() { this.on = !this.on; this.#next = 0; this.count = 0; }

  press(id) {
    this.farm?.press(id);
    for (const v of this.visits) {
      if (v.plate.id !== id || (v.raw < v.born && !v.squad) || v.fled || v.pos >= v.end) continue;
      v.held = true;
      if (v.raw >= v.born) v.sit ??= { from: this.sound.step, until: this.sound.step + 4, free: !!v.squad && !v.scene && (v.ride || v.raw < READY) };
    }
  }
  lift() { this.farm?.lift(); for (const v of this.visits) v.held = false; }
  /** Арт потянули: вправо и вверх, радианы. */
  drag(dx, dy) { this.#pull[0] += dx; this.#pull[1] += dy; }

  // ---------- Рисование ----------

  /** Поза сейчас: переход за SNAP, потом стоит. */
  #state(v) {
    const i = Math.max(0, v.keys.findLastIndex((k) => k.at <= v.pos)), b = v.keys[i], a = v.keys[i - 1] ?? b;
    // Присел посреди шага: шаг доводит до конца.
    const run = v.sit ? this.sound.step - v.start - v.offset : v.pos, t = smooth(((run - b.at) * SIX) / SNAP);
    // На качелях место не на ребре. В полёте движется ровно, а не ступенью.
    const fly = b.arc ? clamp((v.pos - b.at) / b.arc, 0, 1) : t, p = b.free ? { x: mix(a.stop.x, b.stop.x, fly), y: mix(a.stop.y, b.stop.y, fly) + (b.arc ? 4 * fly * (1 - fly) * 0.75 * TALL : 0) } : v.edge.at(mix(a.stop.s, b.stop.s, t)), pa = v.hero.poses[a.pose], pb = v.hero.poses[b.pose], joints = {};
    for (const n in pb) joints[n] = pb[n].map((q, k) => mix(pa[n][k], q, t));
    const of = (k) => mix(a[k], b[k], t);
    return { x: p.x, y: p.y, s: mix(a.stop.s, b.stop.s, t), up: v.ride || v.hero.span ? p.up : a.stop.up + nearest(b.stop.up - a.stop.up) * t, down: of('down'), back: of('back'), side: of('side'), melt: of('melt'), face: of('face'), on: a.u === undefined && b.u === undefined ? null : { u: mix(a.u ?? b.u, b.u ?? a.u, t), w: mix(+(a.u !== undefined), +(b.u !== undefined), t) }, joints, colors: b.colors, hide: b.stop.hide };
  }

  /** Присел: туловище ниже, колени врозь. То, что стоит на ребре, стоит. */
  #sit(parts, joints, c, low = 0.17) {
    if (!c) return joints;
    const out = {}, d = low * c;
    for (const { name, still } of parts) { const j = joints[name]; out[name] = still ? j : name === 'back' || name === 'front' ? j.map((q, k) => (k === 1 ? q - d : k === 2 ? q * (1 + 0.5 * c) : q)) : j.map((q, k) => (k % 2 ? Math.max(Math.min(q, 0.05), q - d) : q)); }
    return out;
  }

  /** Треугольники для View3d.spirits, после Hang.pose. */
  build() {
    this.#draw.clear(); this.people = []; this.#draw.sheet = this.#hang ? smooth(this.#hang.lay) : 0;
    if (this.#hang?.view) this.farm?.draw(this.#draw, this.#hang.view.turn);
    for (const v of this.visits) if (v.raw >= 0) this.#show(v);
    // Последним: у хлопьев прозрачная кайма.
    if (this.#hang?.view) this.snow?.draw(this.#draw);
    return this.#draw.list;
  }
  #show(v) {
    const out = this.#draw, { hero } = v, f = frameOf(v.plate), { body } = this.#hang, left = 1 - Math.max(v.flee, Math.min(1, v.wilt));
    if (v.lead && v.job) this.#beam(v, f, out);
    if (v.plane) plane(out, v.plane, v.raw, body.far, 1 - v.flee);
    if (v.raw < v.born && v.air) return this.#float(v, f, left);
    let p = v.fled ? v.from : this.#state(v);
    if (v.fled) {
      const t = v.flee, up = p.up + nearest(p.hide.up - p.up) * t, q = v.edge.at(mix(p.s, p.hide.s, t));
      p = p.hide.side || p.on?.w > 0.5 ? { ...p, side: Math.max(p.side, Math.min(1, t * 2)), melt: Math.max(p.melt, t * 2 - 1), down: v.scene && p.down < 0 ? p.down * Math.min(1, 2 - t * 2) : p.down } : { ...p, x: q.x, y: q.y, up, back: Math.min(1, p.back + t * 4), down: mix(p.down, Math.max(p.down, SUNK), t) };
    }
    // На плечах: приседает вместе с нижними и наклоняется вместе с ними.
    const high = Math.max(0, -p.down);
    if (high) p = { ...p, down: p.down + 0.17 * v.crouch * Math.min(1, high) };
    const stand = (v.stand = stance(f, p, hero.size));
    if (p.on && v.job.now) {
      const b = onto(v.job.now, p.on.u, p.down), { w } = p.on;
      for (const n of ['foot', 'T', 'U']) stand[n] = stand[n].map((m, k) => mix(m, b[n][k], w));
    }
    if (v.deep || high) stand.foot = stand.foot.map((m, k) => m + stand.N[k] * (v.deep ?? 0) + stand.T[k] * v.lean * high);
    if (v.raw >= (v.ray ? 16 : 0) && p.down < SUNK - 0.01 && p.melt < 0.99) {
      const joints = this.#sit(hero.parts, p.joints, v.crouch, hero.low), flat = Math.cos((p.side * Math.PI) / 2), colors = p.colors.map((c) => c ?? v.water);
      const size = hero.tall ?? 1;
      if (p.back < 0.5) out.shadow(size === 1 ? stand : { ...stand, U: stand.U.map((m) => m * size), T: stand.T.map((m) => m * size) }, body.ranked.filter((q) => q.layer < v.plate.layer).reverse(), this.#hang.view.turn, (1 - v.crouch * 0.3) * flat);
      if (flat > 0.05) out.person(stand, hero.parts, joints, colors, p.face * flat, v.lean * flat);
      if (p.side > 0.5) out.edgeOn(stand, colors[hero.parts.findIndex((q) => q.name === (hero.main ?? 'left') || q.name === 'skirt')], (1 - p.melt) * size);
      this.people.push({ stand, joints, face: p.face, lean: v.lean, behind: p.back > 0 || p.side > 0, plate: v.plate, visit: v });
    }
    v.shown = { p, joints: p.joints }; v.turn = this.#hang.view.turn;
    hero.prop?.(v, f, out, left);
    if (v.ray) this.#square(v, f);
    // Купол сложился в полосу.
    const fold = (v.raw - v.born) * SIX / SNAP;
    if (v.air && fold < 1 && !v.fled) chute(out, stand, p.colors[0], 1 - fold, 1);
  }

  /** Спускается под парашютом. */
  #float(v, f, left) {
    const t = (v.raw - v.air.drop) / FALL;
    if (t < 0 || left <= 0) return;
    const { hero, keys: [first] } = v, stand = this.#sky(v, f, t), joints = hero.poses.hang;
    if (left < 1) { stand.T = stand.T.map((m) => m * left); stand.U = stand.U.map((m) => m * left); }
    chute(this.#draw, stand, first.colors[0], 1, smooth(t / 0.12));
    this.#draw.person(stand, hero.parts, joints, first.colors, 1, 0);
    this.people.push({ stand, joints, face: 1, lean: 0, behind: false, plate: v.plate, visit: v });
  }

  #sky(v, f, t) {
    const end = stance(f, v.keys[0].stop, v.hero.size);
    end.foot = end.foot.map((m, k) => m + end.N[k] * v.deep);
    return float(v.air.way, v.air.drop, t, end, this.#hang.body.far, v.air.side);
  }
  /** Полоса плотников: летит с ними, лежит мостом, уходит с ними. */
  #beam(v, f, out) {
    const { job } = v, rear = job.men[2], t = (v.raw - rear.air.drop) / FALL;
    if (t < 0 || v.pos >= job.beam.at(-1).at + 1) { job.now = null; return; }
    if (!v.fled) job.pos = v.raw < rear.born ? v.raw : v.pos;
    const on = v.fled ? v.from.on : this.#state(v).on, air = t < 1 ? this.#sky(rear, f, Math.min(1, t)) : null;
    job.now = span(job, job.pos, f, frameOf(v.other), air, on?.w ?? 0);
    // Присели: полоса над головой опускается вместе с руками.
    if (v.crouch && job.now.over) for (const n of ['a', 'b']) job.now[n] = job.now[n].map((m, k) => m - job.now.U[k] * 0.17 * v.crouch);
    drawBeam(out, job.now, (1 - v.flee) * smooth(t / 0.12));
  }
  #square(v, f) {
    const there = v.raw < 16 ? v.raw / 16 : v.raw < 20 ? 1 : 1 - (v.raw - 20) / 16;
    const t = v.fled ? there - v.flee * 0.6 : there, shrink = v.fled ? 1 - v.flee : 1;
    if (t <= 0 || shrink <= 0) return;
    // Садится у первой остановки, где бы человек уже ни был.
    const st = stance(f, v.place.first), { at, size, over } = fly(v.ray, t, landing(st)), half = HALF * size * shrink;
    // Боком: поворачивается вокруг своей оси и отступает к зрителю, чтобы не войти в пластину позади.
    const side = (v.raw < 16 ? 0 : v.raw < 18 ? smooth((v.raw - 16) / 2) : v.raw < 20 ? 1 : 1 - smooth((v.raw - 20) / 3)) * (Math.PI / 2), tilt = 0.24 * (1 - over);
    const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((m) => m / l); }, blend = (a, b) => unit(a.map((m, k) => mix(m, b[k], over)));
    const T0 = blend([Math.cos(tilt), Math.sin(tilt), 0], unit(st.T)), U = blend([-Math.sin(tilt), Math.cos(tilt), 0], unit(st.U)), N = f.N;
    const T = T0.map((m, k) => m * Math.cos(side) + N[k] * Math.sin(side)), n = N.map((m, k) => m * Math.cos(side) - T0[k] * Math.sin(side));
    const mid = at.map((m, k) => m + N[k] * (0.006 + half * Math.sin(side)));
    this.#draw.square(mid, U.map((m) => m * half), T.map((m) => m * half), side > 1.2 ? N : n);
    // Совсем ребром он пропал бы: остаётся линия толщиной с пластину.
    if (side > 1.2) this.#draw.square(add(mid, N, half), U.map((m) => m * half), T0.map((m) => m * f.thick * 0.3), N);
  }

  /** Для показаний. */
  get note() {
    const who = this.visits.filter((v) => !v.squad || v.lead).map((v) => v.squad ? `${v.ride ? 'всадники' : v.crew ? 'плотники' : 'спортсмены'} ${v.squad}, ${(v.raw / 16).toFixed(1)}${v.sit ? ' сидят' : ''}` : `${v.hero.title} ${(v.raw / 16).toFixed(1)}${v.sit ? ' сидит' : ''}${v.fled ? ' уходит' : ''}`);
    return `${who.join(', ') || 'никого'}\n${this.#why || 'выбирает место'}, мест ${this.#places.length}${this.groups.length ? `, для групп ${this.groups.map((v) => this.#squads[v].length).join(' и ')}` : ''}${this.farm ? `\n${this.farm.note}` : ''}`;
  }
}
