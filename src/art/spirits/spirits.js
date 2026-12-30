// Жители арта: когда приходят, что делают, как отвечают игроку.
import { SIX } from '../score.js';
import { apart } from '../space.js';
import { CAST } from './cast.js';
import { Draw, frameOf, stance } from './draw.js';
import { Edge, TALL, alike, box, inside, nearest } from './edges.js';
import { HALF, clearRay, fly, landing, smooth } from './flight.js';
import { tint } from './props.js';
import { Voice } from './voice.js';

const BAR = 16, FIRST = 15, QUIET = 8 * BAR, MOST = 3, LONG = 126, SNAP = 0.08, FLEE = 0.3, AHEAD = 0.2, SLOW = 34, SUNK = 1.3;
/** Сколько свободного между двумя людьми, в ширинах арта. */
const APART = TALL * 0.1, LAND = [-1, 1, 0, 1.8];
/** Спрятан: за пластиной или, на узкой, линией в ребре. Наполовину. На виду. */
const GONE = (side) => (side ? { side: 1, melt: 1 } : { down: SUNK, back: 1 }), HALFWAY = (side) => (side ? { side: 1 } : { down: 0.5, back: 1 }), PLAIN = { down: 0, back: 0, side: 0, melt: 0 };
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const add = (p, a, k) => p.map((m, i) => m + a[i] * k);
/** Жребий от одного числа: сцену можно повторить. */
function dicer(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

export class Spirits {
  /** Кто сейчас на арте, по порядку прихода. */
  visits = [];
  /** Кто нарисован в этом кадре. */
  people = [];
  count = 0;
  #hang = null; #places = []; #left = []; #queue = []; #next = 0; #last = null; #came = new Set(); #dice = Math.random; #slow = 0; #pull = [0, 0]; #why = ''; #draw = new Draw();

  /** sound: { step, time, when(n), form, now }. only: из адреса: имя, приходит один и по кругу, или all, все без ожидания. */
  constructor(sound, only = null, voice = new Voice(sound)) {
    this.sound = sound; this.voice = voice;
    this.soon = only === 'all' || !!CAST[only];
    this.heroes = CAST[only] ? [CAST[only]] : Object.values(CAST);
    this.most = CAST[only] ? 1 : MOST;
  }

  #begin(hang) {
    this.#hang = hang; this.visits = []; this.#last = null; this.#next = 0; this.#places = []; this.#queue = []; this.count = 0; this.#came.clear();
    this.#left = hang.body.plates.flatMap((plate) => this.heroes.map((hero) => [plate, hero])); this.#dice = dicer((this.sound.form?.seed ?? 1) + 7);
  }

  /** Каждый кадр после Hang.step. hints: подсказки ещё впереди, busy: открыто меню или идёт сохранение. */
  step(dt, { hang, lens, hints, busy, fps }) {
    if (hang !== this.#hang) this.#begin(hang);
    if (!hang.view) return;
    const now = this.sound.step, gone = hang.stage !== 'hang' || hang.fold > 0 || hang.lay > 0;
    this.#slow = fps < SLOW ? this.#slow + dt : 0;
    // Пауза только после ладони и листа. Раскрытие арта её не начинает.
    if (hang.fold > 0 || hang.lay > 0) this.#next = Math.max(this.#next, now + QUIET);
    if (gone) { if (hang.stage !== 'hang') this.visits = []; else this.#flee(); }
    // Места не меняются, пока арт висит. Понемногу за кадр, чтобы не было рывка.
    if (hang.stage === 'hang' && this.#left.length) { const [plate, hero] = this.#left.pop(); this.#places.push(...new Edge(plate, hang.body, hero).places()); }
    this.visits = this.visits.filter((v) => this.#live(v, dt, now));
    const time = this.soon ? hang.hung >= 1 : hang.seen >= FIRST && !hints, part = this.sound.now?.way.part, most = Math.min(this.most, part === 'вступление' || part === 'возврат' ? 2 : MOST);
    this.#why = gone ? 'арт сложен, лежит или раскрывается' : this.#left.length ? 'ищет места' : !this.#places.length ? 'нет подходящего ребра' : !time ? 'рано или впереди подсказки' : busy ? 'открыто меню' : this.#slow >= 3 ? 'мало кадров' : this.visits.length >= most ? 'больше пока нельзя' : now < this.#next ? `следующий через ${((this.#next - now) / BAR).toFixed(1)} такта` : '';
    if (!this.#why) this.#invite(lens, now, part);
    this.#pull = this.#pull.map((v) => v * Math.exp(-dt / 0.1));
  }

  // ---------- Приход ----------

  /** Одно место за кадр: поиск дороги долгий. */
  #invite(lens, now, part) {
    if (!this.#queue.length) this.#queue = this.#choose(lens);
    if (!this.#queue.length) { this.#why = 'место занято или за экраном'; return; }
    const p = this.#queue.shift(), v = this.#free(p.edge.plate) && this.#plan(p, lens);
    if (!v) { if (!this.#queue.length) this.#next = now + BAR / 4; return; }
    v.start = (Math.floor(now / BAR) + 1) * BAR;
    // Только что ушли от ладони: голос был приглушён.
    if (!this.visits.length) this.voice.wake();
    this.visits.push(v); this.#last = v.plate; this.#came.add(v.hero); this.#queue = []; this.count++;
    // Один по кругу: следующий сразу за ним. Иначе через 3-5 тактов, в возврате реже.
    this.#next = this.most === 1 ? now : v.start + BAR * (3 + Math.floor(this.#dice() * 3)) * (part === 'возврат' && !this.soon ? 2 : 1) - 1;
  }
  #free(plate) { return !this.visits.some((v) => v.plate === plate); }

  /** Места по порядку: другая пластина, кого ещё не было, жребий. */
  #choose(lens) {
    const { body } = this.#hang, seen = ({ edge: { plate }, first }) => { const k = 1 - plate.depth / body.far, [x, y] = this.#hang.screen([first.x * k, first.y * k, plate.depth], lens); return x > lens.W * 0.08 && x < lens.W * 0.92 && y > lens.H * 0.1 && y < lens.H * 0.88; };
    // Только те, что видны на экране. Первого всегда приносит квадрат.
    const here = this.#places.filter((p) => this.#free(p.edge.plate) && (this.count || p.air) && seen(p)), heroes = new Set(here.map((p) => p.edge.hero));
    // Побывали все, для кого есть место: начинаем заново.
    if ([...heroes].every((h) => this.#came.has(h))) { const last = [...this.#came].at(-1); this.#came = new Set(heroes.size > 1 && last ? [last] : []); }
    const luck = new Map([...heroes, ...body.plates].map((k) => [k, this.#dice()])), groups = new Map();
    // У людей и пластин шансы равные, сколько бы мест у них ни было.
    const list = here.map((p) => ({ p, rank: (p.edge.plate === this.#last ? 100 : 0) + (this.#came.has(p.edge.hero) ? 10 : 0) + luck.get(p.edge.hero) * 4 + luck.get(p.edge.plate) + this.#dice() * 0.2 })).sort((a, b) => a.rank - b.rank);
    // По два места на человека и пластину: остальные почти такие же.
    return list.filter(({ p }) => { const key = `${p.edge.hero.title}${p.edge.plate.id}`, n = (groups.get(key) ?? 0) + 1; groups.set(key, n); return n <= 2; }).slice(0, 24).map((v) => v.p);
  }

  #plan(place, lens) {
    const { edge, s, way, first } = place, { hero } = edge, plan = hero.plan(this.#dice);
    const ray = place.air && (!this.count || this.#dice() < 0.5) ? clearRay(this.#hang, lens, place, this.#dice) : null;
    if (!ray && !this.count) return null;
    const keys = ray ? [] : this.#enter(edge, first, way), work = keys.length;
    for (const k of plan.keys) keys.push({ ...k, stop: edge.stop(s + way * (k.x ?? 0) * TALL), face: k.turn ? way : -way });
    if (keys.some((k) => !k.stop)) return null;
    const from = keys.at(-1).stop, exits = [];
    for (const to of [way, -way]) {
      const road = edge.route(from, to, Math.floor((LONG - plan.leave) / 2) - 2);
      road.forEach((stop, i) => {
        if (stop.corner) return;
        const turned = road.slice(0, i + 1).some((v) => v.corner) || Math.abs(nearest(stop.up - from.up)) > 1;
        exits.push({ road, i, to, rank: (edge.hidden(stop) ? 1000 : 0) + (turned && i >= 6 ? 100 : 0) + Math.min(i, 14) + this.#dice() * 6 });
      });
    }
    const exit = exits.sort((a, b) => b.rank - a.rank)[0];
    if (!exit) return null;
    let at = plan.leave;
    const face = -exit.to, stop = exit.road[exit.i], side = !edge.hidden(stop);
    keys.push({ at, stop: from, pose: 'pass', face });
    exit.road.slice(0, exit.i + 1).forEach((v, i) => keys.push({ at: (at += 2), stop: v, pose: v.corner ? 'corner' : i % 2 ? 'pass' : 'stride', face }));
    keys.push({ at: (at += 2), stop, pose: 'pass', face, ...HALFWAY(side) }, { at: (at += 2), stop, pose: 'pass', face, ...GONE(side) });
    for (const k of keys) { Object.assign(k, { ...PLAIN, ...k }); k.colors = this.#colors(hero, edge.plate, k.stop, k.face); }
    // Чужую дорогу не пересекает, пока оба на арте.
    const rooms = [...keys.map((k) => box(k.stop, edge.walk)), ...plan.keys.map((k) => box(edge.at(s + way * (k.x ?? 0) * TALL), edge.work(way))), ...(ray ? [box(first, LAND)] : [])];
    if (place.fall) rooms.push([[-0.1, 0], [0.1, 0], [0.1, 1], [-0.1, 1]].map(([x, y]) => [place.fall.x + x * TALL, mix(place.fall.y, first.y, y)]));
    if (this.visits.some((v) => v.rooms.some((a) => rooms.some((b) => !apart(a, b, APART))))) return null;
    const sounds = [...(ray ? [{ at: 0, kind: 'tone', raw: true, steps: BAR }, { at: 16, kind: 'touch', raw: true }] : []), ...plan.sounds.map((e) => ({ ...e, plate: e.under ? place.fall.plate : edge.plate }))];
    return { ...plan, water: place.fall && tint(edge.plate.color, place.fall.plate.color), hero, place, edge, plate: edge.plate, s, way, keys, work, sounds, ray, rooms, born: ray ? 16 : 2, end: Math.max(at + 1, plan.until ?? 0), offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 };
  }

  /** Выходит из-за пластины сам: несколько шагов позади места и к нему. */
  #enter(edge, first, way) {
    const road = [first, ...edge.route(first, -way, 4)], corner = road.findIndex((v) => v.corner), path = (corner < 0 ? road : road.slice(0, corner)).reverse();
    while (path.length > 1 && !edge.hidden(path[0]) && path.some((v) => edge.hidden(v))) path.shift();
    const side = !edge.hidden(path[0]), pose = (name) => (edge.hero.enter ?? '') + name, face = -way, stop = path[0];
    return [{ at: 0, stop, pose: pose('pass'), face, ...GONE(side) }, { at: 2, stop, pose: pose('pass'), face, ...HALFWAY(side) }, { at: 4, stop, pose: pose('stand'), face }, ...path.slice(1).map((v, i) => ({ at: 6 + i * 2, stop: v, pose: pose(i % 2 ? 'pass' : 'stride'), face }))];
  }

  /** Деталь, которая сливается с пластиной позади, берёт другой цвет из набора этого человека. */
  #colors({ parts, colors }, plate, { x, y, up }, face) {
    const under = this.#hang.body.ranked.filter((q) => q.layer < plate.layer).reverse(), got = {}, c = Math.cos(up) * TALL, s = Math.sin(up) * TALL;
    // Сначала те, на кого смотрят остальные.
    for (const part of [...parts].sort((a, b) => !!(a.like ?? a.unlike) - !!(b.like ?? b.unlike) || !!a.like - !!b.like)) {
      if (part.own) { got[part.name] = null; continue; }
      if (part.like) { got[part.name] = got[part.like]; continue; }
      const ahead = (part.ahead ?? 0) * face, behind = under.find((q) => inside(q.poly, x + c * part.at + s * ahead, y + s * part.at - c * ahead))?.color, bad = (v) => (behind && alike(v, behind)) || v === got[part.unlike];
      got[part.name] = bad(part.color) ? (colors.find((v) => !bad(v)) ?? part.color) : part.color;
    }
    return parts.map((part) => got[part.name]);
  }

  // ---------- Визит ----------

  /** Возвращает false, когда человек ушёл и всё за ним исчезло. */
  #live(v, dt, now) {
    v.raw = now - v.start;
    if (v.fled) return (v.flee = Math.min(1, v.flee + dt / FLEE)) < 1;
    if (v.sit) {
      if (v.held && now >= v.sit.until) v.sit.until += 4;
      if (now >= v.sit.until) { v.offset += v.sit.until - v.sit.from; v.sit = null; }
    }
    v.pos = (v.sit ? v.sit.from : now) - v.start - v.offset;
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
      if (wait > 0.005) this.voice.play(e.kind, at, e.kind === 'note' ? { form: e.plate.form, k: this.#degree(e.plate, e.lower) } : e.k, (e.steps ?? 0) * SIX);
    }
    if (v.pos < v.end) return true;
    return (v.wilt += dt / 0.15) < 1;
  }
  /** Ступень пластины: выше на арте, выше нота. Второй раз на ступень ниже. */
  #degree({ c }, lower = 0) { return Math.max(0, clamp(Math.floor((0.5 + c[1] / this.#hang.body.high) * 5), lower ? 1 : 0, 4) - lower); }

  #flee() {
    // Ещё не вышел: никто и не приходил.
    this.visits = this.visits.filter((v) => v.raw >= 0);
    if (this.visits.some((v) => !v.fled)) this.voice.hush();
    for (const v of this.visits) if (!v.fled) { v.from = this.#state(v); v.fled = true; }
  }

  // ---------- Игрок ----------

  press(id) {
    for (const v of this.visits) {
      if (v.plate.id !== id || v.raw < v.born || v.fled || v.pos >= v.end) continue;
      v.held = true;
      v.sit ??= { from: this.sound.step, until: this.sound.step + 4 };
    }
  }
  lift() { for (const v of this.visits) v.held = false; }
  /** Арт потянули: вправо и вверх, радианы. */
  drag(dx, dy) { this.#pull[0] += dx; this.#pull[1] += dy; }

  // ---------- Рисование ----------

  /** Поза сейчас: переход за SNAP, потом стоит. */
  #state(v) {
    const i = Math.max(0, v.keys.findLastIndex((k) => k.at <= v.pos)), b = v.keys[i], a = v.keys[i - 1] ?? b;
    // Присел посреди шага: шаг доводит до конца.
    const run = v.sit ? this.sound.step - v.start - v.offset : v.pos, t = smooth(((run - b.at) * SIX) / SNAP);
    const p = v.edge.at(mix(a.stop.s, b.stop.s, t)), pa = v.hero.poses[a.pose], pb = v.hero.poses[b.pose], joints = {};
    for (const n in pb) joints[n] = pb[n].map((q, k) => mix(pa[n][k], q, t));
    const of = (k) => mix(a[k], b[k], t);
    return { x: p.x, y: p.y, s: mix(a.stop.s, b.stop.s, t), up: a.stop.up + nearest(b.stop.up - a.stop.up) * t, down: of('down'), back: of('back'), side: of('side'), melt: of('melt'), face: of('face'), joints, colors: b.colors, hide: b.stop.hide };
  }

  /** Присел: туловище ниже, колени врозь. То, что стоит на ребре, стоит. */
  #sit(parts, joints, c) {
    if (!c) return joints;
    const out = {}, d = 0.17 * c;
    for (const { name, still } of parts) { const j = joints[name]; out[name] = still ? j : name === 'back' || name === 'front' ? j.map((q, k) => (k === 1 ? q - d : k === 2 ? q * (1 + 0.5 * c) : q)) : j.map((q, k) => (k % 2 ? Math.max(Math.min(q, 0.05), q - d) : q)); }
    return out;
  }

  /** Треугольники для View3d.spirits, после Hang.pose. */
  build() {
    this.#draw.clear(); this.people = [];
    for (const v of this.visits) if (v.raw >= 0) this.#show(v);
    return this.#draw.list;
  }
  #show(v) {
    const out = this.#draw, { hero } = v, f = frameOf(v.plate), { body } = this.#hang, left = 1 - Math.max(v.flee, Math.min(1, v.wilt));
    let p = v.fled ? v.from : this.#state(v);
    if (v.fled) {
      const t = v.flee, up = p.up + nearest(p.hide.up - p.up) * t, q = v.edge.at(mix(p.s, p.hide.s, t));
      p = p.hide.side ? { ...p, side: Math.max(p.side, Math.min(1, t * 2)), melt: Math.max(p.melt, t * 2 - 1) } : { ...p, x: q.x, y: q.y, up, back: Math.min(1, p.back + t * 4), down: mix(p.down, Math.max(p.down, SUNK), t) };
    }
    const stand = (v.stand = stance(f, p, hero.size));
    if (v.raw >= (v.ray ? 16 : 0) && p.down < SUNK - 0.01 && p.melt < 0.99) {
      const joints = this.#sit(hero.parts, p.joints, v.crouch), flat = Math.cos((p.side * Math.PI) / 2), colors = p.colors.map((c) => c ?? v.water);
      if (p.back < 0.5) out.shadow(stand, body.ranked.filter((q) => q.layer < v.plate.layer).reverse(), this.#hang.view.turn, (1 - v.crouch * 0.3) * flat);
      if (flat > 0.05) out.person(stand, hero.parts, joints, colors, p.face * flat, v.lean * flat);
      if (p.side > 0.5) out.edgeOn(stand, colors[hero.parts.findIndex((q) => q.name === 'left' || q.name === 'skirt')], 1 - p.melt);
      this.people.push({ stand, joints, face: p.face, lean: v.lean, behind: p.back > 0 || p.side > 0, plate: v.plate, visit: v });
    }
    hero.prop?.(v, f, out, left);
    if (v.ray) this.#square(v, f);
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
    const who = this.visits.map((v) => `${v.hero.title} ${(v.raw / 16).toFixed(1)}${v.sit ? ' сидит' : ''}${v.fled ? ' уходит' : ''}`);
    return `${who.join(', ') || 'никого'}\n${this.#why || 'выбирает место'}, мест ${this.#places.length}`;
  }
}
