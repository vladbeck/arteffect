// Жители арта: когда приходят, что делают, как отвечают игроку. Сейчас один косарь.
import { PAPER } from '../compose.js';
import { SIX } from '../score.js';
import { CAST, GRASS } from './cast.js';
import { Draw, frameOf, stance } from './draw.js';
import { Edge, TALL, inside, nearest } from './edges.js';
import { HALF, clearRay, fly, landing, smooth } from './flight.js';
import { Voice } from './voice.js';

const BAR = 16, FIRST = 15, QUIET = 8 * BAR, SNAP = 0.08, FLEE = 0.3, AHEAD = 0.2, SLOW = 34, SUNK = 1.3;
/** Дальше этого цвета спорят, ближе сливаются. */
const CLOSE = 80;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** Жребий от одного числа: сцену можно повторить. */
function dicer(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}
const alike = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < CLOSE;

export class Spirits {
  /** Кто сейчас на арте. */
  visit = null;
  count = 0;
  #hang = null; #places = []; #left = []; #queue = []; #next = 0; #last = null; #dice = Math.random; #slow = 0; #pull = [0, 0]; #why = ''; #draw = new Draw();

  /** sound: { step, time, when(n), form }. only: имя из адреса, приходит сразу и по кругу. */
  constructor(sound, only = null, voice = new Voice(sound)) { this.sound = sound; this.only = only; this.voice = voice; }

  #begin(hang) {
    this.#hang = hang; this.visit = null; this.#last = null; this.#next = 0; this.#places = []; this.#queue = []; this.count = 0;
    this.#left = [...hang.body.plates]; this.#dice = dicer((this.sound.form?.seed ?? 1) + 7);
  }

  /** Каждый кадр после Hang.step. hints: подсказки ещё впереди, busy: открыто меню или идёт сохранение. */
  step(dt, { hang, lens, hints, busy, fps }) {
    if (hang !== this.#hang) this.#begin(hang);
    if (!hang.view) return;
    const now = this.sound.step, gone = hang.stage !== 'hang' || hang.fold > 0 || hang.lay > 0;
    this.#slow = fps < SLOW ? this.#slow + dt : 0;
    // Пауза только после ладони и листа. Раскрытие арта её не начинает.
    if (hang.fold > 0 || hang.lay > 0) this.#next = Math.max(this.#next, now + QUIET);
    if (gone) { if (hang.stage !== 'hang') this.visit = null; else this.#flee(); }
    // Места не меняются, пока арт висит. По пластине за кадр, чтобы не было рывка.
    if (hang.stage === 'hang' && this.#left.length) this.#places.push(...new Edge(this.#left.pop(), hang.body).places(CAST.mower.need, CAST.mower.ahead));
    if (this.visit) this.#live(dt, now);
    const time = this.only ? hang.hung >= 1 : hang.seen >= FIRST && !hints;
    this.#why = gone ? 'арт сложен, лежит или раскрывается' : this.#left.length ? 'ищет места' : !this.#places.length ? 'нет подходящего ребра' : !time ? 'рано или впереди подсказки' : busy ? 'открыто меню' : this.#slow >= 3 ? 'мало кадров' : now < this.#next ? `ждёт ещё ${((this.#next - now) / BAR).toFixed(1)} такта` : '';
    if (!this.visit && !this.#why) this.#invite(lens, now);
    this.#pull = this.#pull.map((v) => v * Math.exp(-dt / 0.1));
  }

  // ---------- Приход ----------

  /** Одно место за кадр: поиск дороги для квадрата долгий. */
  #invite(lens, now) {
    if (!this.#queue.length) this.#queue = this.#choose(lens);
    if (!this.#queue.length) { this.#why = 'место за экраном'; return; }
    const p = this.#queue.shift(), visit = this.#plan(p, lens);
    if (visit) {
      visit.start = (Math.floor(now / BAR) + 1) * BAR;
      this.visit = visit; this.#last = p.edge.plate; this.#queue = []; this.count++;
      this.voice.wake();
    } else if (!this.#queue.length) this.#next = now + BAR / 4;
  }
  #choose(lens) {
    const seen = ({ edge: { plate }, first }) => { const k = 1 - plate.depth / this.#hang.body.far, [x, y] = this.#hang.screen([first.x * k, first.y * k, plate.depth], lens); return x > lens.W * 0.08 && x < lens.W * 0.92 && y > lens.H * 0.1 && y < lens.H * 0.88; };
    const here = this.#places.filter(seen), other = here.filter((p) => p.edge.plate !== this.#last), luck = new Map(this.#hang.body.plates.map((p) => [p, this.#dice()]));
    // Только те, что видны на экране. У пластин шансы равные, какой бы длины ни было ребро.
    return (other.length ? other : here).map((p) => ({ p, rank: luck.get(p.edge.plate) + this.#dice() * 0.2 })).sort((a, b) => a.rank - b.rank).slice(0, 10).map((v) => v.p);
  }

  #plan(place, lens) {
    const hero = CAST.mower, plan = hero.plan(this.#dice), { edge, s, way } = place, keys = plan.keys.map((k) => ({ ...k, stop: edge.stop(s + way * k.x * TALL), face: -way }));
    const from = keys.at(-1).stop, exits = [];
    for (const to of [way, -way]) {
      const road = edge.route(from, to, 27);
      road.forEach((stop, i) => {
        if (stop.corner) return;
        const turned = road.slice(0, i + 1).some((v) => v.corner) || Math.abs(nearest(stop.up - from.up)) > 1;
        exits.push({ road, i, to, rank: (edge.hidden(stop) ? 1000 : 0) + (turned && i >= 6 ? 100 : 0) + Math.min(i, 14) + this.#dice() * 6 });
      });
    }
    const exit = exits.sort((a, b) => b.rank - a.rank)[0], ray = exit && clearRay(this.#hang, lens, place, this.#dice);
    if (!ray) return null;
    let at = plan.leave;
    const face = -exit.to;
    keys.push({ at, stop: from, pose: 'pass', face });
    exit.road.slice(0, exit.i + 1).forEach((stop, i) => keys.push({ at: (at += 2), stop, pose: stop.corner ? 'corner' : i % 2 ? 'pass' : 'stride', face }));
    const stop = exit.road[exit.i];
    // За пластину, а на узкой боком в линию и в ребро.
    const [turn, away] = edge.hidden(stop) ? [{ down: 0.5, back: 1 }, { down: SUNK, back: 1 }] : [{ side: 1 }, { side: 1, melt: 1 }];
    keys.push({ at: (at += 2), stop, pose: 'pass', face, ...turn }, { at: (at += 2), stop, pose: 'pass', face, ...away });
    for (const k of keys) Object.assign(k, { down: 0, back: 0, side: 0, melt: 0, ...k });
    for (const k of keys) k.colors = this.#colors(hero, edge.plate, k.stop);
    const sounds = [{ at: 0, kind: 'tone', raw: true }, { at: 16, kind: 'touch', raw: true }, ...plan.sounds.map((e) => ({ ...e }))];
    return { hero, edge, plate: edge.plate, s, way, keys, grass: plan.grass, sounds, ray, end: at + 1, offset: 0, sit: null, held: false, crouch: 0, lean: 0, flee: 0, fled: false, wilt: 0, pos: 0, raw: -1 };
  }

  /** Деталь, которая сливается с пластиной позади, берёт другой цвет из своих. */
  #colors({ parts, colors }, plate, { x, y, up }) {
    const under = this.#hang.body.ranked.filter((q) => q.layer < plate.layer).reverse(), got = {};
    return parts.map((part) => {
      const behind = under.find((q) => inside(q.poly, x + Math.cos(up) * part.at * TALL, y + Math.sin(up) * part.at * TALL))?.color;
      let rgb = part.color;
      if (behind && alike(rgb, behind)) rgb = colors.find((c) => !alike(c, behind) && c !== got.left && c !== (part.name === 'left' ? PAPER : null)) ?? rgb;
      // Половины туловища всегда разные.
      if (part.name === 'right' && rgb === got.left) rgb = colors.find((c) => c !== rgb && !(behind && alike(c, behind))) ?? rgb;
      if (part.name === 'arm') rgb = got.left;
      return (got[part.name] = rgb);
    });
  }

  // ---------- Визит ----------

  #live(dt, now) {
    const v = this.visit;
    v.raw = now - v.start;
    if (v.fled) {
      v.flee = Math.min(1, v.flee + dt / FLEE);
      if (v.flee >= 1) this.#end(now);
      return;
    }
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
      if (e.sent || (v.sit && !e.raw)) continue;
      const at = this.sound.when(v.start + e.at + (e.raw ? 0 : v.offset)), wait = at - this.sound.time;
      if (wait > AHEAD) continue;
      e.sent = true;
      if (wait > 0.005) this.voice.play(e.kind, at, e.k, e.kind === 'tone' ? BAR * SIX : 0);
    }
    if (v.pos >= v.end) { v.wilt += dt / 0.15; if (v.wilt >= 1) this.#end(now); }
  }
  #end(now) {
    this.#next = Math.max(this.#next, this.only ? now : now + BAR * (2 + Math.floor(this.#dice() * 3)));
    this.visit = null;
  }
  #flee() {
    const v = this.visit;
    if (!v || v.fled) return;
    // Квадрат ещё не вылетел: никто и не приходил.
    if (v.raw < 0) { this.visit = null; return this.voice.hush(); }
    v.fled = true; v.from = this.#state(v);
    this.voice.hush();
  }

  // ---------- Игрок ----------

  press(id) {
    const v = this.visit;
    if (!v || v.plate.id !== id || v.raw < 16 || v.fled || v.pos >= v.end) return;
    v.held = true;
    v.sit ??= { from: this.sound.step, until: this.sound.step + 4 };
  }
  lift() { if (this.visit) this.visit.held = false; }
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
    return { x: p.x, y: p.y, s: mix(a.stop.s, b.stop.s, t), up: a.stop.up + nearest(b.stop.up - a.stop.up) * t, down: mix(a.down, b.down, t), back: mix(a.back, b.back, t), side: mix(a.side, b.side, t), melt: mix(a.melt, b.melt, t), face: mix(a.face, b.face, t), joints, colors: b.colors, hide: b.stop.hide, still: t >= 1 };
  }

  /** Присел: туловище ниже, колени врозь. */
  #sit(joints, c) {
    if (!c) return joints;
    const out = {}, d = 0.17 * c;
    for (const n in joints) out[n] = n === 'back' || n === 'front' ? joints[n].map((q, k) => (k === 1 ? q - d : k === 2 ? q * (1 + 0.5 * c) : q)) : joints[n].map((q, k) => (k % 2 ? Math.max(0.05, q - d) : q));
    return out;
  }

  /** Треугольники для View3d.spirits, после Hang.pose. */
  build() {
    const v = this.visit, out = this.#draw;
    out.clear();
    this.seen = null;
    if (!v || v.raw < 0) return out.list;
    const f = frameOf(v.plate), body = this.#hang.body, below = body.ranked.filter((q) => q.layer < v.plate.layer).reverse();
    let p = v.fled ? v.from : this.#state(v);
    if (v.fled) {
      const t = v.flee, up = p.up + nearest(p.hide.up - p.up) * t, q = v.edge.at(mix(p.s, p.hide.s, t));
      p = p.hide.side ? { ...p, side: Math.max(p.side, Math.min(1, t * 2)), melt: Math.max(p.melt, t * 2 - 1) } : { ...p, x: q.x, y: q.y, up, back: Math.min(1, p.back + t * 4), down: mix(p.down, SUNK, t) };
    }
    const stand = (v.stand = stance(f, p)), here = v.raw >= 16 && p.down < SUNK - 0.01 && p.melt < 0.99;
    if (here) {
      const joints = this.#sit(p.joints, v.crouch), flat = Math.cos((p.side * Math.PI) / 2);
      if (p.back < 0.5) out.shadow(stand, below, this.#hang.view.turn, (1 - v.crouch * 0.3) * flat);
      if (flat > 0.05) out.person(stand, v.hero.parts, joints, p.colors, p.face * flat, v.lean * flat);
      if (p.side > 0.5) out.edgeOn(stand, p.colors[2], 1 - p.melt);
      this.seen = { stand, joints, face: p.face, lean: v.lean, behind: p.back > 0 || p.side > 0, still: p.still, plate: v.plate };
    }
    this.#grass(v, f);
    this.#square(v, f);
    return out.list;
  }

  #grass(v, f) {
    v.grass.forEach((g, i) => {
      const up = clamp(((v.pos - g.grow) * SIX) / SNAP, 0, 1) * (1 - Math.max(v.flee, Math.min(1, v.wilt)));
      if (up <= 0) return;
      const st = stance(f, v.edge.at(v.s + v.way * g.x * TALL)), place = (x, y) => st.foot.map((m, k) => m - st.T[k] * v.way * x + st.U[k] * y - st.N[k] * 0.002), after = v.pos - g.cut;
      if (after < 0) this.#draw.bar(place, st.N, [0, -0.03, 0.02 * up, GRASS.tall * up], GRASS.wide, v.plate.rgb, 70 + i);
      // Срезанная ложится и уходит в ребро.
      else if (after < 6) { const sink = smooth((after - 2) / 4) * 0.07, t = smooth((after * SIX) / SNAP); this.#draw.bar(place, st.N, [0, 0.01 - sink, 0.18 * t + 0.02, mix(GRASS.tall, 0.03, t) - sink], GRASS.wide, v.plate.rgb, 70 + i); }
    });
  }

  #square(v, f) {
    const there = v.raw < 16 ? v.raw / 16 : v.raw < 20 ? 1 : 1 - (v.raw - 20) / 16;
    const t = v.fled ? there - v.flee * 0.6 : there, shrink = v.fled ? 1 - v.flee : 1;
    if (t <= 0 || shrink <= 0) return;
    // Садится у первой остановки, где бы косарь уже ни был.
    const st = stance(f, v.keys[0].stop), { at, size, over } = fly(v.ray, t, landing(st)), half = HALF * size * shrink;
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
  get note() { const v = this.visit; return !v ? `никого, ${this.#why || 'выбирает место'}, мест ${this.#places.length}` : `косарь на ${v.plate.id}, такт визита ${(v.raw / 16).toFixed(1)}${v.sit ? ', сидит' : ''}${v.fled ? ', уходит' : ''}`; }
}
const add = (p, a, k) => p.map((m, i) => m + a[i] * k);
