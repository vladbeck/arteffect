import { expect, test, type Page } from '@playwright/test';
// @ts-ignore: модули арта без типов
import { Hang, lookAt } from '../src/art/hang.js';
// @ts-ignore
import { frameOf } from '../src/art/spirits/draw.js';
// @ts-ignore
import { inside, TALL } from '../src/art/spirits/edges.js';
// @ts-ignore
import { Spirits } from '../src/art/spirits/spirits.js';
// @ts-ignore
import { smoke } from '../src/art/spirits/train.js';

const SIX = 60 / 108 / 4;
const lens = { f: 731, W: 390, H: 844, u: 390 };
type V = number[];
const rect = (x: number, y: number, w: number, h: number, a: number) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([p, q]) => [x + p * c - q * s, y + p * s + q * c]);
};
const circle = (x: number, y: number, r: number) => Array.from({ length: 90 }, (_, i) => [x + r * Math.cos((i / 89) * 2 * Math.PI), y + r * Math.sin((i / 89) * 2 * Math.PI)]);

/** Арт без экрана: снизу вверх, y вниз. Косарю хватает места на большом круге, на листе и на пластине перед ним. */
function scene(seed: number, only: string | null = 'mower', plates: unknown[] | null = null, glass = lens) {
  const make = (id: number, form: string, poly: V[], rgb: V) => ({ id, form, poly, rgb, a: 0 });
  const hang = new Hang(plates ?? [
    make(0, 'rect', rect(-0.1, 0.35, 0.8, 0.6, 12), [178, 30, 28]),
    make(1, 'circle', circle(0.12, -0.42, 0.26), [38, 86, 190]),
    make(2, 'rect', rect(-0.12, 0.42, 0.4, 0.25, -8), [18, 17, 16]),
    make(3, 'line', rect(0.2, 0.95, 0.5, 0.02, 10), [18, 17, 16]),
    make(4, 'rect', rect(-0.42, -0.3, 0.16, 0.3, 14), [222, 160, 20]),
    // Женщине с вёдрами: угол, под которым пластина другого цвета.
    ...(only === 'all' ? [make(5, 'rect', rect(0.3, 0.02, 0.3, 0.06, -4), [28, 104, 62])] : []),
  ], glass, 0.4, lookAt(0, 0));
  hang.open(0.2, 0.1);
  let t = 0, s = seed;
  const heard: { kind: string; t: number; k: number }[] = [];
  const clock = { get step() { return t / SIX; }, get time() { return t; }, when: (n: number) => n * SIX, form: { seed }, now: undefined as { way: { part: string; round: number } } | undefined };
  const spirits = new Spirits(clock, only, { play: (kind: string, at: number, k: number) => heard.push({ kind, t: at, k }), wake() {}, hush() {} });
  return {
    hang, spirits, heard, clock,
    get visit() { return spirits.visits[0] ?? null; },
    dice: () => (s = (s * 48271) % 2147483647) / 2147483647,
    frame(eye = lookAt(0, 0), busy = false, fps = 60) {
      t += 1 / 60;
      hang.step(1 / 60, 0.5, eye);
      spirits.step(1 / 60, { hang, lens, busy, fps });
      hang.pose(eye, lens);
      return spirits.build() as number[];
    },
    /** Крутить кадры, пока не случится. */
    until(done: () => boolean, most = 60, eye = lookAt(0, 0)) { for (let i = 0; i < most * 60; i++) { this.frame(eye); if (done()) return; } throw new Error('не дождались'); },
  };
}
type Seen = { stand: { foot: V; T: V; U: V }; joints: Record<string, V>; face: number; behind: boolean; plate: { id: number; poly: V[]; under: unknown[] } };
/** Место детали в пластине q: плоские координаты и расстояние до её середины. */
function within(q: { normal: V; poly: V[] }) {
  const f = frameOf(q), o = f.at(0, 0) as V, d = f.X[0] * f.Y[1] - f.Y[0] * f.X[1];
  return (v: V) => ({ x: ((v[0] - o[0]) * f.Y[1] - (v[1] - o[1]) * f.Y[0]) / d, y: ((v[1] - o[1]) * f.X[0] - (v[0] - o[0]) * f.X[1]) / d, z: v.reduce((s, a, i) => s + (a - o[i]) * q.normal[i], 0) });
}
function touches(m: Seen, q: { normal: V; poly: V[] }, thick: number) {
  const at = within(q), put = (x: number, y: number) => m.stand.foot.map((v, i) => v + m.stand.T[i] * x * m.face + m.stand.U[i] * y);
  // Треугольник проверяем по трём сторонам.
  return Object.values(m.joints).flatMap((j) => (j.length === 6 ? [j.slice(0, 4), j.slice(2), [j[4], j[5], j[0], j[1]]] : [j])).some((j) => {
    const [a, b] = (j.length > 2 ? [put(j[0], j[1]), put(j[2], j[3])] : [put(j[0], j[1] - 0.1), put(j[0], j[1] + 0.1)]).map(at);
    const ways = a.z * b.z < 0 ? [a.z / (a.z - b.z)] : [];
    for (let i = 0; i <= 10; i++) if (Math.abs(a.z + ((b.z - a.z) * i) / 10) < thick / 2) ways.push(i / 10);
    return ways.some((w) => inside(q.poly, a.x + (b.x - a.x) * w, a.y + (b.y - a.y) * w, 0.0005));
  });
}

test('спириты: косарь держится за ребро, обходит углы и круг, сквозь пластины не проходит', () => {
  const plates = new Set<number>(), turned = new Set<string>();
  let far = 0, frames = 0, through = 0, own = 0;
  for (const seed of [12, 223, 3332, 44446, 55555, 66667]) {
    // Круг выше экрана, линия ниже, а приходит он только на виду.
    const s = scene(seed), eye = lookAt(0, [0, 0.35, -0.5][seed % 3]);
    for (let i = 0; i < 60 * 70; i++) {
      // Музыка и пальцы: чаще всего жмут на пластину под ним, в случайный угол.
      if (s.hang.stage === 'hang') {
        const all = s.hang.body.plates, any = all[Math.floor(s.dice() * all.length)];
        if (s.dice() < 0.05) s.hang.sing(any.id, s.dice());
        if (s.dice() < 0.02) { const p = s.dice() < 0.6 && s.visit ? s.visit.plate : any, v = p.poly[Math.floor(s.dice() * p.poly.length)]; s.hang.body.press(p.id, v[0], v[1]); }
      }
      expect(s.frame(s.hang.stage === 'hang' ? eye : undefined).every(Number.isFinite)).toBe(true);
      const m = (s.spirits.people[0] ?? null) as Seen | null;
      if (!m || m.behind) continue;
      frames++;
      plates.add(m.plate.id);
      const p = m.plate as unknown as { normal: V; poly: V[]; id: number }, at = within(p)(m.stand.foot), P = p.poly;
      const gap = Math.min(...P.map(([ax, ay], k) => { const [bx, by] = P[(k + 1) % P.length], l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1, u = Math.min(1, Math.max(0, ((at.x - ax) * (bx - ax) + (at.y - ay) * (by - ay)) / l2)); return Math.hypot(ax + u * (bx - ax) - at.x, ay + u * (by - ay) - at.y); }));
      far = Math.max(far, gap, Math.abs(at.z));
      if (s.visit.keys.some((k: { stop: { corner?: boolean } }) => k.stop.corner)) turned.add('угол');
      if (m.plate.id === 1 && Math.abs(Math.atan2(m.stand.U[0], m.stand.U[1])) > 1) turned.add('круг');
      for (const q of s.hang.body.plates) if (q !== m.plate && touches(m, q, s.hang.body.thick)) through++;
      if (touches(m, p, s.hang.body.thick)) own++;
    }
  }
  expect(frames).toBeGreaterThan(5000);
  // Проверка умеет находить касание: ступни всегда внутри своей пластины.
  expect(own / frames).toBeGreaterThan(0.95);
  expect(far / TALL, 'ступни отошли от ребра, в ростах').toBeLessThan(0.005);
  expect(through).toBe(0);
  expect([...turned].sort()).toEqual(['круг', 'угол']);
  expect(plates.has(3), 'бывает и на линии').toBe(true);
  expect(plates.size).toBeGreaterThan(1);
});

test('спириты: приходит вскоре после раскрытия, с линии уходит линией в ребро, только на виду', () => {
  const s = scene(5);
  let wait = 0;
  while (!s.visit) { s.frame(); if (s.hang.stage === 'hang') wait += 1 / 60; expect(wait).toBeLessThan(2); }
  // Свой уход и ладонь: в обоих случаях никого и ничего не осталось.
  const low = lookAt(0, -0.5);
  for (const palm of [false, true]) {
    s.until(() => s.visit?.plate.id === 3 && s.visit.raw > 40, 200, low);
    const v = s.visit;
    expect(v.keys.at(-1)).toMatchObject({ side: 1, melt: 1 });
    if (palm) { for (let i = 0; i < 40; i++) { s.hang.shutter(Math.min(0.33, i / 60), true, 1 / 60); s.frame(); } expect(s.visit).toBeNull(); expect(s.frame()).toHaveLength(0); }
    else s.until(() => s.visit !== v, 60, low);
  }
  // Смотрят в сторону: никто не приходит. Вернулись: приходит.
  const t = scene(5), aside = lookAt(1.6, 0);
  while (t.hang.stage !== 'hang') t.frame();
  for (let i = 0; i < 600; i++) { t.frame(aside); expect(t.visit).toBeNull(); }
  t.until(() => !!t.visit, 1);
});

test('спириты: ладонь, лист, нажатие, меню и медленный телефон', () => {
  const s = scene(77), mowing = () => s.visit?.raw > 40;
  s.until(mowing);
  // Нажали на его пластину: сел, дело стоит, пока держат, потом продолжает с той же доли.
  const v = s.visit, at = v.pos;
  s.spirits.press(v.plate.id);
  for (let i = 0; i < 90; i++) s.frame();
  expect(v.crouch).toBe(1);
  expect(v.pos - at).toBeLessThan(0.2);
  s.spirits.lift();
  s.until(() => !v.sit);
  expect(v.offset % 4).toBeCloseTo(0, 6);
  s.until(() => v.crouch === 0 && v.pos > at + 4);
  // Потянули арт вправо: наклонился влево.
  for (let i = 0; i < 12; i++) { s.spirits.drag(0.01, 0); s.frame(); }
  expect(v.lean).toBeLessThan(-0.05);

  // Каждый металл косы ровно на сильной доле и выше прежнего.
  s.until(() => s.visit !== v);
  const cuts = s.heard.filter((h) => h.kind === 'blade').slice(0, 4);
  expect(cuts.map((h) => h.k)).toEqual([0, 1, 2, 3]);
  for (const h of cuts) expect(Math.abs(h.t / SIX / 4 - Math.round(h.t / SIX / 4))).toBeLessThan(0.001);

  // Ладонь: за первый толчок ушёл, 8 тактов никого.
  s.until(mowing);
  let steps = 0;
  for (let i = 0; i < 60; i++) { s.hang.shutter(Math.min(0.33, i / 60), true, 1 / 60); const list = s.frame(); if (s.hang.fold > 0 && list.length) steps++; }
  expect(steps / 60).toBeLessThan(0.4);
  expect(s.visit).toBeNull();
  for (let i = 0; i < 60; i++) { s.hang.shutter(0, false, 1 / 60); s.frame(); }
  for (let i = 0; i < 16 * 60; i++) { s.frame(); expect(s.visit).toBeNull(); }
  s.until(mowing, 20);

  // Лист: остаётся, дело не сбивается, теней нет.
  const down = lookAt(0, -1.4), him = s.visit, was = him.pos, shades = (list: number[]) => list.filter((v, k) => k % 12 === 11 && v === -1).length;
  expect(shades(s.frame())).toBeGreaterThan(0);
  for (let i = 0; i < 90; i++) s.frame(down);
  expect(s.hang.lay).toBe(1);
  expect(s.visit).toBe(him);
  expect(him.pos - was).toBeGreaterThan(8);
  expect(shades(s.frame(down))).toBe(0);
  // И на лист приходят новые.
  s.until(() => s.visit && s.visit !== him, 40, down);
  // Подняли, открыли меню: кто был, доделал и ушёл.
  for (let i = 0; i < 40 * 60 && s.visit; i++) s.frame(undefined, true);
  expect(s.visit).toBeNull();

  // Меню открыто или кадров мало: никто не приходит.
  for (let i = 0; i < 25 * 60; i++) { s.frame(undefined, true); expect(s.visit).toBeNull(); }
  for (let i = 0; i < 5 * 60; i++) s.frame(undefined, i < 200, 30);
  expect(s.visit).toBeNull();
  s.until(() => !!s.visit, 5);
});

test('спириты: приходят все шестеро, не больше трёх, вместе с группой не больше семи', () => {
  const came = new Set<string>(), order: string[] = [], known = new Set<unknown>();
  let through = 0, most = 0;
  for (const seed of [8, 91, 1204]) {
    const s = scene(seed, 'all');
    for (let i = 0; i < 60 * 80; i++) {
      if (s.hang.stage === 'hang' && s.dice() < 0.05) s.hang.sing(Math.floor(s.dice() * 6), s.dice());
      expect(s.frame().every(Number.isFinite)).toBe(true);
      const { visits, people } = s.spirits;
      most = Math.max(most, visits.length);
      // Группа вся на одной пластине, остальные по одному.
      const alone = visits.filter((v: { squad?: number }) => !v.squad), squad = visits.filter((v: { squad?: number }) => v.squad);
      expect(new Set([...alone, ...squad.slice(0, 1)].map((v: { plate: unknown }) => v.plate)).size).toBe(alone.length + Math.min(1, squad.length));
      expect(alone.length).toBeLessThanOrEqual(3);
      for (const v of alone) if (!known.has(v)) { known.add(v); came.add(v.hero.title); order.push(`${seed} ${v.hero.title}`); if (visits.length === 1 && s.spirits.count === 1) expect(v.ray, 'первого приносит квадрат').toBeTruthy(); }
      for (const m of people as Seen[]) if (!m.behind) for (const q of s.hang.body.plates) if (q !== m.plate && touches(m, q, s.hang.body.thick)) through++;
    }
    // Всё, что звучит в долю, стоит на сетке шестнадцатых.
    for (const h of s.heard) expect(Math.abs(h.t / SIX - Math.round(h.t / SIX))).toBeLessThan(0.001);
  }
  expect([...came].sort()).toEqual(['дровосек', 'женщина с вёдрами', 'жница', 'косарь', 'силач', 'точильщик']);
  expect(order.some((v, i) => i > 0 && v === order[i - 1]), 'двое одинаковых подряд').toBe(false);
  expect(most).toBeGreaterThan(3);
  expect(most).toBeLessThanOrEqual(7);
  expect(through).toBe(0);
});

test('спириты: самолёт, парашюты, волна и пирамида', () => {
  const s = scene(31, 'plane');
  s.until(() => s.spirits.visits.length > 0);
  const men = [...s.spirits.visits], n = men.length, top = men.filter((v) => v.keys.some((k: { down: number }) => k.down < 0));
  expect(n).toBeGreaterThanOrEqual(3);
  expect(new Set(men.map((v) => v.plate)).size).toBe(1);
  expect(top).toHaveLength(n === 5 ? 2 : 1);
  // Приземляются по одному, каждый на свою долю. Скачка между воздухом и ребром нет.
  let through = 0, jump = 0, last: V | null = null;
  s.until(() => {
    const m = s.spirits.people.find((p: { visit: unknown }) => p.visit === men[0]) as Seen | undefined;
    if (m && last && Math.abs(men[0].raw - men[0].born) < 0.3) jump = Math.max(jump, Math.hypot(...m.stand.foot.map((v, i) => v - last![i])));
    if (m) last = m.stand.foot;
    for (const p of s.spirits.people as Seen[]) for (const q of s.hang.body.plates) if (q !== p.plate && touches(p, q, s.hang.body.thick)) through++;
    return men[0].raw > 46;
  });
  expect(through).toBe(0);
  expect(jump).toBeGreaterThan(0);
  expect(jump / TALL, 'рывок в миг касания ребра, в ростах').toBeLessThan(0.2);
  expect(men.map((v) => (v.born - men[0].born) / 4)).toEqual(men.map((_, i) => i));

  // Нажали посреди волны: сели все и продолжили вместе.
  s.until(() => men[0].pos > 54);
  s.spirits.press(men[0].plate.id);
  for (let i = 0; i < 80; i++) s.frame();
  s.spirits.lift();
  s.until(() => men.every((v) => !v.sit));
  expect(new Set(men.map((v) => v.offset)).size).toBe(1);
  expect(men[0].offset).toBeGreaterThan(0);

  // Пирамида на первую долю: верхний на плечах, аккорд в тот же миг.
  const up = top[0].keys.find((k: { down: number }) => k.down < 0).at;
  expect(up % 16).toBe(0);
  s.until(() => men[0].pos > up + 4);
  const at = (v: unknown) => s.spirits.people.find((p: { visit: unknown }) => p.visit === v).stand, low = at(men[0]), high = at(top[0]);
  expect(high.foot.reduce((a: number, v: number, i: number) => a + ((v - low.foot[i]) * low.U[i]) / Math.hypot(...low.U) ** 2, 0)).toBeGreaterThan(0.6);
  expect(s.heard.filter((h) => h.kind === 'chord')).toHaveLength(1);
  s.until(() => !s.spirits.visits.some((v: unknown) => men.includes(v)));

  // Ладонь, пока летят: через треть секунды никого, ни людей, ни самолёта.
  s.until(() => s.spirits.visits[0]?.raw > 22);
  for (let i = 0; i < 45; i++) { s.hang.shutter(Math.min(0.33, i / 60), true, 1 / 60); s.frame(); }
  expect(s.spirits.visits).toHaveLength(0);
  expect(s.frame()).toHaveLength(0);
});

test('спириты: держат пластину, пока парашюты в воздухе, и группа не сбивается', () => {
  const s = scene(31, 'plane');
  s.until(() => s.spirits.visits[0]?.raw > s.spirits.visits[0]?.born + 1);
  const men = [...s.spirits.visits];
  s.spirits.press(men[0].plate.id);
  s.until(() => men[0].raw > 60);
  expect(men.every((v) => v.crouch === 1 && v.pos === 44)).toBe(true);
  s.spirits.lift();
  s.until(() => men.every((v) => !v.sit));
  expect(new Set(men.map((v) => v.offset)).size).toBe(1);
  expect(men[0].offset % 4).toBeCloseTo(0, 6);
});

test('спириты: самолёт раз за круг, в теме, после двух одиночек', () => {
  const s = scene(9, null);
  const planes = () => s.spirits.visits.filter((v: { plane: unknown }) => v.plane).length;
  const run = (part: string, round: number, sec: number) => { s.clock.now = { way: { part, round } }; let got = 0, was = planes(); for (let i = 0; i < sec * 60; i++) { s.frame(); const now = planes(); if (now > was) got++; was = now; } return got; };
  // Первая группа рано, здесь это самолёт: пластина всадников занята. В счёт круга он не идёт.
  expect(run('рост', 0, 60)).toBe(1);
  expect(s.spirits.count).toBeGreaterThanOrEqual(2);
  expect(run('тема', 0, 70)).toBe(1);
  expect(run('развитие', 0, 30)).toBe(0);
  expect(run('тема', 1, 60)).toBe(1);
});

test('спириты: всадники скачут друг за другом, не останавливаются и прячутся', () => {
  const s = scene(17, 'riders');
  s.until(() => s.spirits.visits.length > 0);
  const men = [...s.spirits.visits], ups = new Set<number>();
  let through = 0;
  expect(men.length).toBeGreaterThanOrEqual(3);
  s.until(() => {
    for (const p of s.spirits.people as Seen[]) if (!p.behind) { ups.add(Math.round(Math.atan2(p.stand.U[0], p.stand.U[1]) * 3)); for (const q of s.hang.body.plates) if (q !== p.plate && touches(p, q, s.hang.body.thick)) through++; }
    return men[0].raw > 12;
  });
  // Палец на пластине: пригнулись, но скачут дальше.
  const at = men[0].pos;
  s.spirits.press(men[0].plate.id);
  for (let i = 0; i < 40; i++) s.frame();
  expect(men[0].crouch).toBe(1);
  expect(men[0].pos - at).toBeGreaterThan(4);
  expect(men.every((v) => v.offset === 0)).toBe(true);
  s.spirits.lift();
  s.until(() => { for (const p of s.spirits.people as Seen[]) if (!p.behind) for (const q of s.hang.body.plates) if (q !== p.plate && touches(p, q, s.hang.body.thick)) through++; return !s.spirits.visits.some((v: unknown) => men.includes(v)); }, 12);
  expect(through).toBe(0);
  expect(ups.size, 'поворачивают вместе с краем').toBeGreaterThan(1);
  expect(s.heard.filter((h) => h.kind === 'gallop').length).toBeGreaterThanOrEqual(1);
});

test('спириты: первая группа рано, дальше всадники раз за круг, в развитии', () => {
  let came = 0;
  for (const seed of [9, 2, 3, 4]) {
    const s = scene(seed, null), groups = () => s.spirits.visits.filter((v: { lead: unknown; scene?: boolean }) => v.lead && !v.scene).length, riders = () => s.spirits.visits.filter((v: { ride: unknown; lead: unknown }) => v.ride && v.lead).length;
    const run = (part: string, round: number, sec: number, count = riders) => { s.clock.now = { way: { part, round } }; let got = 0, was = count(); for (let i = 0; i < sec * 60; i++) { s.frame(); const now = count(); if (now > was) got++; was = now; } return got; };
    // Первая группа рано, в любой части. В счёт круга не идёт.
    expect(run('рост', 0, 14, groups)).toBe(0);
    expect(run('рост', 0, 40, groups)).toBe(1);
    // Место бывает занято машиной или сценкой: тогда круг без всадников. Но это редкость.
    for (const round of [0, 1]) { const n = run('развитие', round, 60); expect(n).toBeLessThanOrEqual(1); came += n; }
  }
  expect(came).toBeGreaterThanOrEqual(6);
});

test('спириты: плотники кладут мост, прыгают на нём и уносят', () => {
  const make = (id: number, poly: V[], rgb: V) => ({ id, form: 'rect', poly, rgb, a: 0 });
  // Две пластины рядом, между ними два с лишним роста.
  const s = scene(5, 'carpenters', [make(0, rect(-0.27, 0.1, 0.36, 0.3, 5), [178, 30, 28]), make(1, rect(0.24, 0.12, 0.34, 0.3, -4), [38, 86, 190])]);
  s.until(() => s.spirits.visits.length > 0);
  const men = [...s.spirits.visits], [lead] = men, { job } = lead, ends: { near: V; far: V; long: number }[] = [];
  expect(men).toHaveLength(3);
  expect(lead.other.id).not.toBe(lead.plate.id);
  const jump = job.jumps[0], off = job.beam.find((k: { to: string; long?: number }) => k.to === 'over' && k.long).at;
  s.until(() => {
    // Пластины качаются и вздрагивают, пока мост лежит.
    if (s.dice() < 0.1) s.hang.sing(Math.floor(s.dice() * 2), s.dice());
    if (lead.pos > 57 && lead.pos < off - 1) {
      const { a, b } = job.now;
      ends.push({ near: within(lead.plate)(a) as unknown as V, far: within(lead.other)(b) as unknown as V, long: Math.hypot(...a.map((v: number, i: number) => v - b[i])) });
    }
    return lead.pos > jump - 2 + 0.7;
  });
  // Ближний конец закреплён, длина не меняется.
  const xs = ends.map((e) => (e.near as unknown as { x: number }).x), longs = ends.map((e) => e.long);
  expect((Math.max(...xs) - Math.min(...xs)) / TALL).toBeLessThan(0.1);
  expect(Math.max(...longs) - Math.min(...longs)).toBeLessThan(1e-6);
  // Прыгает над серединой моста, между пластинами.
  const him = s.spirits.people.find((p: { visit: unknown }) => p.visit === lead).stand.foot, w = (him[0] - job.now.a[0]) / (job.now.b[0] - job.now.a[0]);
  expect(w).toBeGreaterThan(0.35);
  expect(w).toBeLessThan(0.65);
  expect(him[1]).toBeGreaterThan((job.now.a[1] + job.now.b[1]) / 2);
  // Ладонь прячет всех. Второй раз досматриваем до конца: мост унесли.
  for (let i = 0; i < 45; i++) { s.hang.shutter(Math.min(0.33, i / 60), true, 1 / 60); s.frame(); }
  expect(s.frame()).toHaveLength(0);
  for (let i = 0; i < 60; i++) { s.hang.shutter(0, false, 1 / 60); s.frame(); }
  s.until(() => s.spirits.visits.length > 0 && s.spirits.visits[0] !== lead, 40);
  const next = s.spirits.visits[0], from = s.heard.length;
  s.until(() => !s.spirits.visits.includes(next), 40);
  expect(next.job.now).toBeNull();
  const kinds = s.heard.slice(from).map((h) => h.kind);
  expect(kinds.filter((k) => k === 'wood')).toHaveLength(4);
  expect(kinds.filter((k) => k === 'string')).toHaveLength(2);
  expect(kinds).not.toContain('none');
});

test('спириты: мост между пластинами со снимка, а место за кадром названо', () => {
  // Углы со снимка с телефона: серая пластина ближе синей, мост между ними под 35 градусов.
  const shot: V[][] = [
    [[-40, 372], [852, 640], [850, 661], [-40, 398]], [[256, 532], [508, 597], [505, 610], [253, 545]], [[675, 644], [950, 717], [948, 732], [672, 660]], [[52, 567], [543, 690], [498, 951], [0, 850]],
    [[638, 820], [935, 884], [887, 1109], [597, 1055]], [[-150, 1050], [436, 1148], [376, 1517], [-150, 1465]], [[-100, 1735], [250, 1770], [246, 1800], [-100, 1766]], [[332, 1789], [607, 1815], [602, 1842], [327, 1817]],
  ] as unknown as V[][], c = Math.cos(Math.PI / 15), k = Math.sin(Math.PI / 15);
  const plates = () => shot.map((poly, id) => ({ id, form: 'rect', a: 0, rgb: [30, 80, 190], poly: poly.map(([px, py]) => { const x = (px - 460) / 1617, y = (1065 - py) / 1617; return [x * c - y * k, x * k + y * c]; }).reverse() }));
  const s = scene(5, 'carpenters', plates());
  s.until(() => s.spirits.visits.length > 0);
  const [lead] = s.spirits.visits;
  expect([lead.plate.id, lead.other.id].sort()).toEqual([3, 4]);
  // Лежащий мост не проходит сквозь пластину, с которой его кладут.
  s.until(() => lead.pos > 60);
  for (let i = 0; i <= 40; i++) {
    const { a, b } = lead.job.now, at = within(lead.plate)(a.map((v: number, k: number) => v + ((b[k] - v) * i) / 40)) as unknown as { x: number; y: number };
    expect(inside(lead.plate.poly, at.x, at.y, TALL * 0.1)).toBe(false);
  }
  // Телефон смотрит в сторону: места есть, но никто не приходит.
  const away = scene(5, 'carpenters', plates()), eye = lookAt(1.2, 0);
  for (let i = 0; i < 600; i++) away.frame(eye);
  expect(away.spirits.visits).toHaveLength(0);
  expect(away.spirits.note).toContain('места есть, но не в кадре');
});

// ---------- В игре ----------

type Sup = { state: string; hang: { stage: string; hung: number; seen: number; lay: number }; spirits: { visits: { raw: number }[]; count: number } | null };
const until = (page: Page, expr: string, timeout = 30_000) => page.waitForFunction(`(() => { const a = window.sup; return !!a && (${expr}); })()`, null, { timeout });
const get = <T>(page: Page, fn: (a: Sup) => T) => page.evaluate(`(${fn.toString()})(window.sup)`) as Promise<T>;
async function open(page: Page, query: string, hints: string[]) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.addInitScript((list) => { localStorage.setItem('arteffect-intro', '1'); localStorage.setItem('arteffect-hints', JSON.stringify(list)); }, hints);
  await page.goto(`/?test=1${query}`);
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await until(page, "a.state === 'picture' && a.picture.settled");
  await page.waitForTimeout(300);
  await page.keyboard.down('c');
  await until(page, "a.state === 'done'");
  await page.keyboard.up('c');
  await until(page, "a.state === 'space' && a.hang.time > 1");
  await page.mouse.click(195, 420);
  await until(page, "a.hang.stage === 'hang'");
  return errors;
}

test('спириты в игре: косарь приходит, косит и прячется под ладонью', async ({ page }) => {
  const errors = await open(page, '&spirits=mower', ['look', 'menu', 'close']);
  const shot = (name: string) => page.screenshot({ path: `test-results/shots/9-${name}.png` });
  await until(page, 'a.spirits.visits[0]?.raw >= 11');
  await shot('square');
  await until(page, 'a.spirits.visits[0]?.raw >= 31');
  await shot('grass');
  await until(page, 'a.spirits.visits[0]?.raw >= 41');
  await shot('mower');
  await page.keyboard.down('c');
  await until(page, "a.hang.stage === 'shut'");
  expect(await get(page, (a) => a.spirits!.visits.length)).toBe(0);
  await page.keyboard.up('c');

  // Тише касания примерно на 10 дБ.
  const db = await page.evaluate(async () => {
    const { sound, spirits } = (window as any).sup, once = async (run: (s: any, v: any) => void) => {
      const ctx = new OfflineAudioContext(2, 48000, 48000), s = new sound.constructor(ctx), v = new spirits.voice.constructor(s);
      s.metal.tune = (from: number, k: number) => 98 * ({ 10: 14, [-5]: 4, 5: 12, [-2]: 6 } as Record<number, number>)[from] + k * 98;
      run(s, v);
      const d = (await ctx.startRendering()).getChannelData(0);
      return 20 * Math.log10(d.reduce((m, x) => Math.max(m, Math.abs(x)), 0));
    };
    // В звуках есть случайный шум, и пик от раза к разу гуляет на 4 дБ: среднее из двадцати.
    const peak = async (run: (s: any, v: any) => void) => { let sum = 0; for (let i = 0; i < 20; i++) sum += await once(run); return sum / 20; };
    const touch = await Promise.all(['rect', 'strip', 'circle', 'tri'].map((form) => peak((s) => s.metal.strike({ id: 1, form, x: 0.5, y: 0.4 }, 0.8))));
    const quiet = await Promise.all(['hush', 'blade', 'touch', 'tone', 'wood', 'axe', 'split', 'grind', 'note', 'swell', 'lift', 'chord', 'run', 'hum', 'gallop', 'string', 'motor', 'turn', 'seed', 'grain', 'sickle', 'stook', 'thud', 'sheaf', 'stone', 'span', 'join', 'drop', 'purl', 'shove', 'poise', 'crash', 'dawn', 'sunrise', 'facade', 'patter', 'stroll', 'both', 'soar', 'snap', 'away', 'flake', 'shovel', 'flop', 'swing', 'slam', 'trunk', 'rail', 'clank', 'express', 'bell', 'bow'].map((kind) => peak((_, v) => v.play(kind, 0.3, kind === 'note' || kind === 'sheaf' ? { form: 'rect', k: 2 } : kind === 'chord' ? 5 : 1, 0.5))));
    return { touch, quiet };
  });
  console.log('дБ', JSON.stringify(db));
  // Поезд и ствол архитектона громче остальных, но всё ещё тише касания.
  const mean = db.touch.reduce((a, b) => a + b) / 4, train = db.quiet.splice(-6, 4), loud = Math.max(...db.quiet);
  expect(mean - Math.max(...train)).toBeGreaterThan(1); expect(mean - Math.min(...train)).toBeLessThan(7);
  expect(mean - loud).toBeGreaterThan(7);
  expect(mean - loud).toBeLessThan(14);
  // Через динамик телефона, без низа: дерево, корень и нота не тише шороха косы больше чем на 10 дБ.
  const phone = await page.evaluate(async () => {
    const { sound, spirits } = (window as any).sup;
    return Promise.all(['hush', 'wood', 'axe', 'split', 'note', 'swell', 'lift', 'chord', 'motor', 'grain', 'seed', 'sickle', 'stook', 'thud', 'sheaf', 'stone', 'span', 'join', 'drop', 'purl', 'shove', 'poise', 'crash', 'dawn', 'sunrise', 'facade', 'trunk', 'patter', 'stroll', 'both', 'soar', 'snap', 'away', 'flake', 'shovel', 'flop', 'swing', 'slam', 'rail', 'clank', 'express', 'bell', 'bow'].map(async (kind) => {
      const ctx = new OfflineAudioContext(1, 72000, 48000), s = new sound.constructor(ctx), v = new spirits.voice.constructor(s);
      s.metal.tune = (from: number, k: number) => 36.7 * (({ 10: 14, [-5]: 4, 5: 12, [-2]: 6 } as Record<number, number>)[from] + k);
      v.play(kind, 0.3, kind === 'note' || kind === 'sheaf' ? { form: 'rect', k: 1 } : kind === 'chord' ? 4 : kind === 'motor' ? 0 : 1, 0.6);
      const again = new OfflineAudioContext(1, 72000, 48000), n = again.createBufferSource(), a = again.createBiquadFilter(), b = again.createBiquadFilter();
      n.buffer = await ctx.startRendering();
      for (const f of [a, b]) { f.type = 'highpass'; f.frequency.value = 450; }
      n.connect(a).connect(b).connect(again.destination); n.start();
      const d = (await again.startRendering()).getChannelData(0);
      let most = 0;
      for (let i = 0; i + 2880 < d.length; i += 1440) most = Math.max(most, d.subarray(i, i + 2880).reduce((e, x) => e + x * x, 0));
      return 10 * Math.log10(most / 2880);
    }));
  });
  console.log('дБ на телефоне', JSON.stringify(phone));
  expect(Math.min(...phone)).toBeGreaterThan(phone[0] - 10);
  // Корову не расслышали на телефоне: она последняя в списке и должна заметно выступать.
  expect(phone.at(-1)).toBeGreaterThan(phone[0] + 4);
  expect(errors).toEqual([]);
});

test('спириты в игре: часы звука встали, игра перезапускает звук', async ({ page }) => {
  const errors = await open(page, '&spirits=mower&debug=1', ['look', 'menu', 'close']);
  // Как на iPhone после другого приложения: состояние «идёт», а время стоит, пока звук не остановят и не пустят снова.
  await page.evaluate(() => {
    const { ctx } = (window as any).sup.sound, real = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime')!, at = ctx.currentTime, stop = ctx.suspend.bind(ctx);
    Object.defineProperty(ctx, 'currentTime', { configurable: true, get: () => at });
    ctx.suspend = () => { delete ctx.currentTime; delete ctx.suspend; void real; return stop(); };
  });
  const from = await get(page, (a: any) => a.sound.step);
  await page.waitForFunction((v) => (window as any).sup.sound.step > v + 16, from, { timeout: 8000 });
  expect(await page.locator('#art-debug').textContent()).toContain('перезапусков 1');
  expect(await get(page, (a: any) => a.sound.ctx.state)).toBe('running');
  // Дальше часы идут сами, и лишних перезапусков нет.
  await page.waitForTimeout(2500);
  expect(await page.locator('#art-debug').textContent()).toContain('перезапусков 1');
  expect(errors).toEqual([]);
});

test('спириты: первый почти сразу, второй через два такта, спрятать и позвать', () => {
  const s = scene(9, null), hung = () => s.hang.hung;
  s.until(() => s.spirits.visits.some((v: { raw: number }) => v.raw >= 0), 10);
  expect(hung()).toBeLessThan(4);
  const first = s.spirits.visits[0];
  expect(first.ray).toBeTruthy();
  s.until(() => s.spirits.visits.length === 2, 10);
  expect((s.spirits.visits[1].start - first.start) / 16).toBe(2);
  // Спрятали: за треть секунды никого, и новые не идут.
  s.until(() => first.raw > 40);
  s.spirits.toggle();
  for (let i = 0; i < 30; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
  for (let i = 0; i < 1800; i++) s.frame();
  expect(s.spirits.visits).toHaveLength(0);
  s.spirits.toggle();
  s.until(() => s.spirits.visits.some((v: { raw: number }) => v.raw >= 0), 3);
});

test('спириты в игре: меню прячет и зовёт, выбор помнится', async ({ page }) => {
  const errors = await open(page, '', ['look', 'close']);
  const lines = page.locator('#save .line'), empty = () => page.mouse.click(195, 40);
  await until(page, 'a.spirits.visits[0]?.raw > 20');
  await expect(page.locator('#journal')).toHaveText('Нажмите на пустое место.', { timeout: 14_000 });
  await empty();
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);
  await page.screenshot({ path: 'test-results/shots/9-menu.png' });
  await lines.nth(1).click();
  await expect(lines).toHaveCount(0);
  await until(page, 'a.spirits.visits.length === 0');
  expect(await page.evaluate(() => localStorage.getItem('arteffect-alone'))).toBe('1');
  await empty();
  await expect(lines).toHaveText(['Сохранить', 'Позвать жителей', 'Выключить музыку']);
  await lines.nth(1).click();
  await until(page, 'a.spirits.visits.length > 0');
  expect(await page.evaluate(() => localStorage.getItem('arteffect-alone'))).toBeNull();
  // Музыка замолкает целиком и возвращается, касания и жители идут мимо неё.
  const loud = (on: boolean) => page.waitForFunction((v) => { const { sound } = (window as any).sup; return sound.back.every((g: GainNode) => Math.abs(g.gain.value - v) < 0.01) && sound.touch.gain.value === 1; }, on ? 1 : 0, { timeout: 8_000 });
  await empty(); await lines.nth(2).click();
  await expect(lines).toHaveCount(0); await loud(false);
  await empty();
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Включить музыку']);
  await lines.nth(2).click(); await loud(true);
  expect(errors).toEqual([]);
});

test('спириты в игре: на белом листе остаются', async ({ page }) => {
  const errors = await open(page, '&spirits=mower', ['look', 'menu', 'close']);
  await until(page, 'a.spirits.visits[0]?.raw >= 28');
  await page.mouse.move(368, 770);
  await page.mouse.down();
  await page.mouse.move(368, 20, { steps: 12 });
  await page.mouse.up();
  await page.mouse.move(368, 770);
  await page.mouse.down();
  await page.mouse.move(368, 20, { steps: 12 });
  await page.mouse.up();
  await until(page, 'a.hang.lay === 1 && a.spirits.visits[0]?.raw >= 41');
  await page.screenshot({ path: 'test-results/shots/9-sheet.png' });
  expect(await get(page, (a) => a.spirits!.visits.length)).toBe(1);
  expect(errors).toEqual([]);
});

test('спириты и правка: с пластины прячутся, остальные продолжают, места ищутся заново', () => {
  const s = scene(12, 'mower');
  s.until(() => s.visit && s.visit.pos > 40);
  const him = s.visit, { body } = s.hang, other = body.plates.find((p: { id: number }) => p.id !== him.plate.id && p.id === 3)!;
  s.spirits.scare(other);
  expect(him.fled).toBe(false);
  expect(s.hang.edit()).toBe(true);
  s.spirits.scare(him.plate);
  expect(him.fled).toBe(true);
  for (let i = 0; i < 30; i++) { s.hang.shutter(0, false, 1 / 60); s.frame(undefined, true); }
  expect(s.hang.loosened).toBe(true);
  expect(s.spirits.clear(him.plate)).toBe(true);
  // Полоса внизу уехала вверх, остальные не сдвинулись ни на точку.
  const rest = body.plates.filter((p: { id: number }) => p.id !== 3).map((p: { poly: V[] }) => JSON.stringify(p.poly));
  body.mould({ id: 3, form: 'line', poly: rect(0.2, 0.8, 0.5, 0.02, 10), rgb: [18, 17, 16], a: 0 });
  body.restack(); s.hang.editing = false; s.spirits.renew();
  expect(body.plates.filter((p: { id: number }) => p.id !== 3).map((p: { poly: V[] }) => JSON.stringify(p.poly))).toEqual(rest);
  s.until(() => { s.hang.shutter(0, false, 1 / 60); return s.visit && s.visit !== him; }, 20);
});

test('жница: срез на второй доле, три вязанки, сквозь пластину и неё не проходят, после ничего нет', () => {
  const s = scene(12, 'reaper');
  s.until(() => s.visit?.raw >= 0);
  const v = s.visit, { plate } = v;
  expect(v.hero.title).toBe('жница');
  let low = 1, high = 0;
  s.until(() => {
    const list = s.spirits.build(), at = within(plate), thick = frameOf(plate).thick / 2;
    // Вязанки: номера краски 85–90. Перед серединой ребра, у самого ребра не дальше его лица.
    for (let i = 0; i < list.length; i += 12) if (list[i + 11] >= 85 && list[i + 11] <= 90) { const { z } = at(list.slice(i, i + 3)); low = Math.min(low, z); high = Math.max(high, z); }
    expect(thick).toBeGreaterThan(0.0012);
    return v.pos >= v.leave;
  }, 60);
  expect(low).toBeGreaterThan(0); expect(high).toBeLessThan(0.01);
  const on = (kind: string) => s.heard.filter((h) => h.kind === kind).map((h) => Math.round(h.t / SIX) % 16);
  expect(on('sickle')).toEqual([4, 4, 4]); expect(on('stook')).toEqual([12, 12, 12]);
  const notes = s.heard.filter((h) => h.kind === 'sheaf').map((h) => (h.k as unknown as { k: number }).k);
  expect(notes).toEqual([notes[0], notes[0] + 2, notes[0] + 4]);
  // Вязанок уже нет, хотя она ещё идёт.
  expect(v.sheaves.every((q: { gone: number }) => v.pos - q.gone > 1.9)).toBe(true);
  s.until(() => s.visit !== v, 20);
  // Ладонь посреди работы: никого и ничего.
  s.until(() => s.visit?.pos > 50, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('малыш и папа: малыш замирает у угла, через угол идут вдвоём, сквозь пластины не проходят', () => {
  type Man = Seen & { visit: { hero: { title: string }; pos: number; keys: { at: number; pose: string }[] } };
  for (const seed of [5, 12, 31]) for (const press of [false, true]) {
    const s = scene(seed, 'child');
    s.until(() => s.spirits.visits.length === 2 && s.visit.raw >= 0);
    const [dad, kid] = s.spirits.visits, bodies = s.hang.body.plates, down = new Set<number>();
    expect([dad.hero.title, kid.hero.title]).toEqual(['папа', 'малыш']);
    let far = 0, still = 0, was = '', corner = false, bad = 0;
    s.until(() => {
      // Нажали посреди дороги вдвоём и пока малыш бежит: оба ждут и не расходятся.
      for (const at of press ? [10, 84] : []) if (dad.pos > at && !down.has(at)) { down.add(at); s.spirits.press(dad.plate.id); for (let i = 0; i < 50; i++) s.frame(); s.spirits.lift(); }
      s.frame();
      expect(dad.pos).toBe(kid.pos);
      const men = s.spirits.people as Man[], a = men.find((m) => m.visit.hero === dad.hero), b = men.find((m) => m.visit.hero === kid.hero);
      for (const m of men) if (!m.behind) for (const q of bodies) if (q !== m.plate && !m.plate.under.includes(q) && touches(m, q, frameOf(q).thick)) bad++;
      if (b && kid.pos >= 32.6 && kid.pos < 47.9 && !kid.crouch) { const now = b.stand.foot.map((v) => v.toFixed(2)).join(); if (was && now !== was) still++; was = now; }
      if (a && b && dad.pos > 74 && dad.pos < dad.end - 5) far = Math.max(far, Math.abs(Math.hypot(...a.stand.foot.map((v, i) => v - b.stand.foot[i])) / TALL - 0.84 + 0.14 * dad.crouch));
      corner ||= dad.keys.some((k: { at: number; pose: string }) => k.pose === 'up corner' && k.at < dad.pos);
      return dad.pos >= dad.end;
    }, 60);
    expect(bad).toBe(0); expect(corner).toBe(true); expect(far).toBeLessThan(0.12); expect(still).toBeLessThan(40);
    if (!press) {
      const steps = (kind: string) => s.heard.filter((h) => h.kind === kind && h.t < s.clock.when(dad.start + dad.end)).map((h) => Math.round(h.t / SIX - dad.start));
      expect(steps('patter')).toHaveLength(20); expect(steps('patter').some((v) => v >= 32)).toBe(false);
      expect(steps('stroll').every((v) => v % 2 === 0 && v < 54)).toBe(true); expect(steps('both').length).toBeGreaterThan(3);
    }
  }
});

test('пастух и корова: она упёрлась и стоит, уходит за угол сама, он за ней, сквозь пластины не проходят', () => {
  type Man = Seen & { visit: { hero: { title: string } } };
  for (const seed of [5, 12, 31]) for (const press of [false, true]) {
    const s = scene(seed, 'cow');
    s.until(() => s.spirits.visits.length === 2 && s.visit.raw >= 0);
    const [man, cow] = s.spirits.visits, down = new Set<number>(), bodies = s.hang.body.plates;
    expect([man.hero.title, cow.hero.title]).toEqual(['пастух', 'корова']);
    let bad = 0, moved = 0, was = '';
    s.until(() => {
      for (const at of press ? [38, 86] : []) if (man.pos > at && !down.has(at)) { down.add(at); s.spirits.press(man.plate.id); for (let i = 0; i < 50; i++) s.frame(); s.spirits.lift(); }
      s.frame();
      if (cow.pos < cow.end) expect(man.pos).toBe(cow.pos);
      const men = s.spirits.people as Man[], c = men.find((m) => m.visit.hero === cow.hero);
      for (const m of men) if (!m.behind) for (const q of bodies) if (q !== m.plate && !m.plate.under.includes(q) && touches(m, q, frameOf(q).thick)) bad++;
      if (c && cow.pos > 33 && cow.pos < 99.9) { const now = cow.keys.findLast((k: { at: number }) => k.at <= cow.pos).stop.s.toFixed(4); if (was && now !== was) moved++; was = now; }
      return man.pos >= man.end;
    }, 60);
    expect(bad).toBe(0); expect(moved).toBe(0); expect(cow.end).toBeLessThan(man.end); expect(man.end).toBeLessThan(160);
    if (press) continue;
    const at = (kind: string) => s.heard.filter((h) => h.kind === kind && h.t < s.clock.when(man.start + man.end)).map((h) => Math.round(h.t / SIX - man.start));
    expect(at('bow')).toEqual([32, 98]);
    expect(at('bell').some((v) => v >= 32 && v < 100)).toBe(false); expect(at('bell').length).toBeGreaterThan(8);
  }
  const s = scene(12, 'cow');
  s.until(() => s.visit?.pos > 82, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

/** Арт с крутым наклоном: у верхних углов оба бока идут вниз. */
const tilted = () => [[0, -0.05, 0.4, 0.8, 0.5, 22, [178, 30, 28]], [1, -0.2, -0.45, 0.5, 0.4, 28, [38, 86, 190]], [2, 0.25, -0.1, 0.3, 0.2, 40, [18, 17, 16]]].map(([id, x, y, w, h, a, rgb]) => ({ id, form: 'rect', poly: rect(x as number, y as number, w as number, h as number, a as number), rgb, a: 0 }));
test('качели: качаются по долям, папа сел и поймал приятеля, сквозь пластины не проходят', () => {
  type Man = Seen & { visit: { hero: { title: string } } };
  for (const seed of [5, 12, 31]) for (const press of [false, true]) {
    const s = scene(seed, 'seesaw', tilted());
    s.until(() => s.spirits.visits.length === 3 && s.visit.raw >= 0);
    const [kid, friend, dad] = s.spirits.visits, down = new Set<number>(), bodies = s.hang.body.plates;
    expect([kid.hero.title, friend.hero.title, dad.hero.title]).toEqual(['малыш', 'приятель', 'папа']);
    let bad = 0, high = 0, caught = 9;
    s.until(() => {
      for (const at of press ? [50, 100] : []) if (kid.pos > at && !down.has(at)) { down.add(at); s.spirits.press(kid.plate.id); for (let i = 0; i < 50; i++) s.frame(); s.spirits.lift(); }
      s.frame();
      expect([friend.pos, dad.pos]).toEqual([kid.pos, kid.pos]);
      const men = s.spirits.people as Man[], who = (v: unknown) => men.find((m) => m.visit === v), f = who(friend), d = who(dad), top = kid.place.first;
      for (const m of men) if (!m.behind) for (const q of bodies) if (q !== m.plate && !m.plate.under.includes(q) && touches(m, q, frameOf(q).thick)) bad++;
      if (f && kid.pos > 97 && kid.pos < 104) high = Math.max(high, (within(kid.plate)(f.stand.foot).y - top.y) / TALL);
      if (f && d && kid.pos > 105 && kid.pos < 111) caught = Math.min(caught, Math.hypot(...f.stand.foot.map((v, i) => v - d.stand.foot[i])) / TALL);
      return kid.pos >= kid.end;
    }, 60);
    expect(bad).toBe(0); expect(high).toBeGreaterThan(0.6); expect(high).toBeLessThan(1.05); expect(caught).toBeLessThan(0.65);
    if (press) continue;
    const mine = s.heard.filter((h) => h.t < s.clock.when(kid.start + kid.end)).map((h) => [h.kind, Math.round(h.t / SIX - kid.start)] as const);
    expect(mine.filter(([k]) => k === 'swing').map(([, at]) => at)).toEqual([32, 40, 48, 56, 64, 72, 80, 84]);
    expect(mine.filter(([k]) => k === 'slam').map(([, at]) => at)).toEqual([96]);
    expect(mine.some(([, at]) => at > 96 && at <= 104)).toBe(false);
  }
  const s = scene(12, 'seesaw', tilted());
  s.until(() => s.visit?.pos > 60, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('змей: оба конца, сквозь пластины не проходит, улетевший квадрат приносит следующего', () => {
  type Flown = { kite?: { lost: boolean; ray: unknown }; ray: unknown; pos: number; raw: number; start: number; end: number; plate: { id: number }; keys: { at: number; pose: string }[] };
  for (const seed of [5, 12, 31]) for (const press of [false, true]) {
    const s = scene(seed, 'kite'), bodies = s.hang.body.plates;
    for (const lost of [false, true]) {
      s.until(() => s.spirits.visits.some((v: Flown) => v.kite?.lost === lost && v.raw >= 0), 60);
      const v = s.spirits.visits.find((w: Flown) => w.kite?.lost === lost) as Flown, down = new Set<number>();
      let bad = 0, high = 0, points = 0, low = 9, n = 0;
      s.until(() => {
        for (const at of press ? [40, 86] : []) if (v.pos > at && !down.has(at)) { down.add(at); s.spirits.press(v.plate.id); for (let i = 0; i < 50; i++) s.frame(); s.spirits.lift(); }
        if (n % 60 === 0) s.hang.sing(bodies[(n / 60) % bodies.length].id, 0.8);
        const list = s.frame();
        if (n++ % 3) return v.pos >= v.end;
        const at = bodies.map((q: { normal: V; poly: V[]; id: number }) => [q, within(q), frameOf(q).thick] as const), own = within(v.plate as never), foot = (v as unknown as { place: { first: { y: number } } }).place.first.y;
        for (let i = 0; i < list.length; i += 12) {
          const id = list[i + 11];
          if (id < 111 || id > 116) continue;
          points++;
          const p = list.slice(i, i + 3);
          for (const [q, where, thick] of at) { if (q === (v.plate as unknown)) continue; const w = where(p); if (Math.abs(w.z) < thick / 2 && inside(q.poly, w.x, w.y)) bad++; }
          if (id === 111 && v.pos > 34 && v.pos < 78) { const { y } = own(p); high = Math.max(high, (y - foot) / TALL); low = Math.min(low, (y - foot) / TALL); }
        }
        return v.pos >= v.end;
      }, 60);
      expect(bad).toBe(0); expect(points).toBeGreaterThan(2000); expect(high).toBeGreaterThan(2.2); expect(high).toBeLessThan(3.4); expect(low).toBeGreaterThan(1.4);
      const mine = s.heard.filter((h) => h.t >= s.clock.when(v.start) && h.t < s.clock.when(v.start + v.end)).map((h) => h.kind);
      expect(mine.filter((k) => k === 'snap')).toHaveLength(lost ? 1 : 0); expect(mine).toContain('soar');
      if (!lost) continue;
      // Следующий прилетает на том же квадрате, а не выходит сам.
      const next = () => s.spirits.visits.find((w: Flown) => !w.kite) as Flown | undefined;
      s.until(() => !!next(), 25);
      expect(next()!.ray).toBeTruthy();
    }
  }
  const s = scene(12, 'kite');
  s.until(() => s.visit?.pos > 50, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('снег: падает, ложится, его сгребают и он тает без следа, сквозь пластины не проходит', () => {
  type Run = { pos: number; lane: { L: number; edge: { plate: { id: number } } } | null };
  const roof = [[0, 0, -0.1, 0.8, 0.5, -10, [178, 30, 28]], [1, 0.1, 0.35, 0.4, 0.2, 12, [235, 230, 218]]].map(([id, x, y, w, h, a, rgb]) => ({ id, form: 'rect', poly: rect(x as number, y as number, w as number, h as number, a as number), rgb, a: 0 }));
  for (const seed of [5, 12]) for (const plates of [null, roof]) for (const press of [false, true]) {
    const s = scene(seed, 'snow', plates), bodies = s.hang.body.plates, run = () => s.spirits.snow.run as Run | null;
    s.until(() => !!run() && run()!.pos >= 0, 20);
    const lane = run()!.lane, men = [...s.spirits.visits], down = new Set<number>();
    if (plates) expect(lane).toBeTruthy();
    expect(men).toHaveLength(lane ? 3 : 0);
    let most = 0, bad = 0, band = 0, n = 0, was = 0, back = 0;
    s.until(() => {
      const r = run();
      if (!r) return true;
      for (const at of press && lane ? [90, 130] : []) if (r.pos > at && !down.has(at)) { down.add(at); const held = r.pos; s.spirits.press(lane!.edge.plate.id); for (let i = 0; i < 50; i++) s.frame(); expect(run()!.pos - held).toBeLessThan(2); s.spirits.lift(); }
      const list = s.frame(), now = run()?.pos ?? was;
      if (now < was - 1e-6) back++;
      was = now;
      expect(s.spirits.visits.every((v: unknown) => men.includes(v))).toBe(true);
      if (n++ % 4) return false;
      const at = bodies.map((q: { normal: V; poly: V[] }) => [q, within(q), frameOf(q).thick] as const);
      let flakes = 0;
      for (let i = 0; i < list.length; i += 12) {
        const id = list[i + 11];
        if (id === 127) band++;
        if (id < 120 || id > 126) continue;
        flakes++;
        // Последний путь до ребра, 126: ложится на него, а не внутрь.
        if (id < 126) for (const [q, where, thick] of at) { const w = where(list.slice(i, i + 3)); if (Math.abs(w.z) < thick / 2 && inside(q.poly, w.x, w.y)) bad++; }
      }
      most = Math.max(most, flakes / 6);
      return false;
    }, 60);
    expect(bad).toBe(0); expect(back).toBe(0); expect(band).toBeGreaterThan(500); expect(most).toBeGreaterThan(35); expect(most).toBeLessThanOrEqual(70);
    // Растаял: через такт на арте ничего.
    for (let i = 0; i < 40; i++) s.frame();
    expect(s.frame()).toHaveLength(0);
    const beats = (kind: string) => s.heard.filter((h) => h.kind === kind).length;
    expect(beats('flop')).toBe(lane ? 1 : 0); if (lane) expect(beats('shovel')).toBe(8);
    if (lane) { const hit = s.heard.find((h) => h.kind === 'flop')!.t; expect(s.heard.filter((h) => h.t > hit + 0.01 && h.t < hit + 4 * SIX)).toHaveLength(0); }
    expect(beats('flake')).toBeGreaterThan(20);
    for (const h of s.heard) expect(s.heard.filter((o) => o.kind === 'flake' && o.t >= h.t - 1e-6 && o.t < h.t + 4 * SIX - 1e-6).length).toBeLessThanOrEqual(2);
  }
  // Ладонь: сходит всё и сразу.
  const s = scene(5, 'snow', roof);
  s.until(() => s.spirits.snow.run?.pos > 100, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('снег: раз в три круга музыки, со второго, пока идёт, никто не приходит', () => {
  const s = scene(12, null);
  const run = (part: string, round: number, sec: number) => {
    let got = 0, was = !!s.spirits.snow.run;
    s.clock.now = { way: { part, round } };
    for (let i = 0; i < sec * 60; i++) {
      s.frame();
      const now = !!s.spirits.snow.run;
      if (now && !was) got++;
      was = now;
      if (now && s.spirits.visits.length > 3) throw new Error('гости в снегопад');
    }
    return got;
  };
  expect(run('вступление', 0, 20) + run('рост', 0, 20) + run('возврат', 0, 20)).toBe(0);
  expect(run('вступление', 1, 75)).toBe(1);
  expect(run('тема', 1, 15) + run('возврат', 1, 20) + run('вступление', 2, 20) + run('возврат', 3, 20)).toBe(0);
  expect(run('возврат', 4, 75)).toBe(1);
  // После снега гости снова приходят.
  s.clock.now = { way: { part: 'рост', round: 5 } };
  s.until(() => s.spirits.visits.length > 0, 30);
});

/** Длинная пластина с путём, поперёк неё сверху ещё одна. */
const railway = () => [[0, 0, 0.1, 0.92, 0.22, 14, [178, 30, 28]], [1, 0.05, 0.12, 0.12, 0.4, 10, [38, 86, 190]], [2, -0.1, -0.5, 0.5, 0.4, -6, [222, 160, 20]]].map(([id, x, y, w, h, a, rgb]) => ({ id, form: 'rect', poly: rect(x as number, y as number, w as number, h as number, a as number), rgb, a: 0 }));
/** Что нарисовано у башни: номера брусьев, верх в ростах, доля лимонных вершин. */
const built = (list: number[], v: { plate: { normal: V; poly: V[] }; place: { first: { x: number; y: number; up: number } } }) => {
  const own = within(v.plate), { first } = v.place, ids = new Set<number>(), marks: V[] = [];
  let top = 0;
  for (let i = 0; i < list.length; i += 12) {
    const id = list[i + 11];
    if (id < 201 || id > 225) continue;
    const p = list.slice(i, i + 3), at = own(p); ids.add(id); marks.push(p);
    top = Math.max(top, ((at.x - first.x) * Math.cos(first.up) + (at.y - first.y) * Math.sin(first.up)) / TALL);
  }
  return { ids, top, marks };
};

/** Широкое пологое ребро, перед ним пластина пониже. */
const flat = () => [[0, rect(0.05, 0.3, 1.1, 0.5, -6), [222, 160, 20]], [1, rect(0.1, 0.4, 0.75, 0.3, 3), [178, 30, 28]], [2, rect(-0.35, -0.5, 0.2, 0.5, 12), [38, 86, 190]]].map(([id, poly, rgb]) => ({ id, form: 'rect', poly, rgb, a: 0 }));

test('архитектон: растёт снизу вверх, пауза, ствол, свет по высоте, складывается, сквозь пластины не проходит', () => {
  type Man = Seen & { visit: { hero: { title: string } } };
  for (const press of [false, true]) {
    const s = scene(5, 'tower', flat()), bodies = s.hang.body.plates, down = new Set<number>(), order: number[] = [];
    s.until(() => s.spirits.visits.length === 2 && s.visit.raw >= 0);
    const [guide, guest] = s.spirits.visits, { high, first } = guide.place, tall: Record<number, number> = {}, ids: Record<number, number> = {};
    expect([3, 4, 5]).toContain(high);
    let bad = 0, points = 0, ember = 0;
    s.until(() => {
      for (const at of press ? [40, 90] : []) if (guide.pos > at && !down.has(at)) { down.add(at); s.spirits.press(guide.plate.id); const was = guide.pos; for (let i = 0; i < 50; i++) s.frame(); expect(guide.pos - was).toBeLessThan(0.3); s.spirits.lift(); }
      const list = s.frame();
      expect(guest.pos).toBe(guide.pos); expect(s.spirits.visits).toHaveLength(2); expect(s.spirits.farm?.busy ?? false).toBe(false);
      for (const m of s.spirits.people as Man[]) if (!m.behind) for (const q of bodies) if (q !== m.plate && !m.plate.under.includes(q) && touches(m, q, frameOf(q).thick)) bad++;
      const own = within(guide.plate), beat = [30, 56, 62, 76, 100, 126].find((b) => Math.abs(guide.pos - b) < 0.12), now = new Set<number>();
      let top = 0;
      for (let i = 0; i < list.length; i += 12) {
        const id = list[i + 11];
        if (id < 201 || id > 221) continue;
        const p = list.slice(i, i + 3); points++; now.add(id);
        for (const q of bodies) { if (q === guide.plate) continue; const w = within(q)(p); if (Math.abs(w.z) < frameOf(q).thick / 2 && inside(q.poly, w.x, w.y)) bad++; }
        const at = own(p); top = Math.max(top, (at.x - first.x) * Math.cos(first.up) + (at.y - first.y) * Math.sin(first.up));
      }
      for (const id of now) if (!order.includes(id)) order.push(id);
      if (now.has(221)) ember++;
      if (beat) { tall[beat] = top / TALL; ids[beat] = now.size; }
      return guide.pos >= guide.end;
    }, 60);
    expect(bad).toBe(0); expect(points).toBeGreaterThan(5000); expect(ember).toBeGreaterThan(100);
    // Брусья встают по порядку таблицы, красный последним.
    expect(order).toHaveLength(21); expect(order).toEqual([...order].sort((a, b) => a - b));
    // На паузе ничего не растёт, ствол удваивает силуэт, потом башня пропадает.
    expect(ids[56]).toBe(18); expect(ids[62]).toBe(18); expect(tall[62]).toBeLessThan(high * 0.7);
    expect(tall[76] / high).toBeGreaterThan(0.95); expect(tall[76] / high).toBeLessThan(1.1); expect(ids[76]).toBe(21); expect(ids[126]).toBeLessThan(4);
    if (press) continue;
    const mine = s.heard.filter((h) => h.t >= s.clock.when(guide.start) && h.t < s.clock.when(guide.start + guide.end)).map((h) => ({ ...h, at: Math.round(h.t / SIX - guide.start) }));
    expect(mine.filter((h) => h.kind === 'trunk').map((h) => h.at)).toEqual([64]);
    expect(mine.filter((h) => h.at > 54 && h.at < 64)).toHaveLength(0); expect(mine.filter((h) => h.at > 68 && h.at < 96)).toHaveLength(0);
    const light = mine.filter((h) => h.kind === 'facade');
    expect(light.map((h) => h.at)).toEqual(Array.from({ length: 16 }, (_, i) => 96 + i)); expect(light[8].k).toBe(Math.max(...light.map((h) => h.k)));
    expect(mine.filter((h) => h.kind === 'pebble')).toHaveLength(16);
  }
  // Ладонь: складывается за 0,3 секунды. Нет пологого ребра: нет и башни.
  const s = scene(12, 'tower', flat());
  s.until(() => s.visit?.pos > 80, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
  const none = scene(5, 'tower', [{ id: 0, form: 'rect', poly: rect(0, 0, 0.9, 0.9, 45), rgb: [178, 30, 28], a: 0 }]);
  for (let i = 0; i < 60 * 15; i++) none.frame();
  expect(none.spirits.visits).toHaveLength(0);
});

test('Госпром: от середины к краям, мосты, тишина, мачта, окна по этажам, сквозь пластины не проходит', () => {
  for (const seed of [5, 12]) {
    const s = scene(seed, 'gosprom', flat()), bodies = s.hang.body.plates, order: number[] = [];
    s.until(() => s.spirits.visits.length === 2 && s.visit.raw >= 0);
    const [guide] = s.spirits.visits, { high } = guide.place, tall: Record<number, number> = {}, ids: Record<number, number> = {};
    expect(guide.place.kind).toBe('gosprom');
    let bad = 0;
    s.until(() => {
      const { ids: now, top, marks } = built(s.frame(), guide), beat = [62, 86, 104, 126].find((b) => Math.abs(guide.pos - b) < 0.12);
      for (const p of marks) for (const q of bodies) { if (q === guide.plate) continue; const w = within(q)(p); if (Math.abs(w.z) < frameOf(q).thick / 2 && inside(q.poly, w.x, w.y)) bad++; }
      for (const id of now) if (!order.includes(id)) order.push(id);
      if (beat) { tall[beat] = top; ids[beat] = now.size; }
      return guide.pos >= guide.end;
    }, 60);
    expect(bad).toBe(0);
    expect(order).toEqual(Array.from({ length: 25 }, (_, i) => 201 + i));
    expect(ids[62]).toBe(21); expect(ids[86]).toBe(25); expect(ids[104]).toBe(25); expect(ids[126]).toBeLessThan(5);
    expect(tall[62]).toBeLessThan(high * 0.65); expect(tall[86] / high).toBeGreaterThan(0.9); expect(tall[86] / high).toBeLessThan(1);
    const mine = s.heard.filter((h) => h.t >= s.clock.when(guide.start) && h.t < s.clock.when(guide.start + guide.end)).map((h) => ({ ...h, at: Math.round(h.t / SIX - guide.start) }));
    expect(mine.filter((h) => h.kind === 'span').map((h) => h.at)).toEqual([53, 55]);
    expect(mine.filter((h) => h.at > 55 && h.at < 64)).toHaveLength(0);
    expect(mine.filter((h) => h.kind === 'trunk').map((h) => h.at)).toEqual([64]);
    expect(mine.filter((h) => h.kind === 'facade').map((h) => [h.at, h.k])).toEqual(Array.from({ length: 12 }, (_, i) => [88 + i, i]));
  }
});

test('«Зеркальная струя»: арки смыкаются, шпиль на долю, вода только внизу и замирает, сквозь пластины не проходит', () => {
  for (const press of [false, true]) {
    const s = scene(5, 'stream', flat()), bodies = s.hang.body.plates;
    s.until(() => s.spirits.visits.length === 2 && s.visit.raw >= 0);
    const [guide, guest] = s.spirits.visits, { high, first } = guide.place, k = high / 5, tall: Record<number, number> = {}, own = (p: V) => { const at = within(guide.plate)(p); return ((at.x - first.x) * Math.cos(first.up) + (at.y - first.y) * Math.sin(first.up)) / TALL; };
    expect(guide.place.kind).toBe('stream'); expect(guest.hero.title).toBe('харьковчанин');
    const wet = (list: number[]) => { const out: V[] = []; for (let i = 0; i < list.length; i += 12) if (list[i + 11] === 207 || list[i + 11] === 208) out.push(list.slice(i, i + 3)); return out; };
    let bad = 0, highest = 0, drops = 0, held = false;
    s.until(() => {
      const list = s.frame(), { top, marks } = built(list, guide), beat = [62, 78, 126].find((b) => Math.abs(guide.pos - b) < 0.12), water = wet(list);
      for (const p of marks) for (const q of bodies) { if (q === guide.plate) continue; const w = within(q)(p); if (Math.abs(w.z) < frameOf(q).thick / 2 && inside(q.poly, w.x, w.y)) bad++; }
      if (beat) tall[beat] = top;
      if (water.length) { drops++; expect(guide.pos).toBeGreaterThan(79.9); expect(guide.pos).toBeLessThan(112.1); }
      for (const p of water) highest = Math.max(highest, own(p));
      if (press && !held && guide.pos > 95) {
        held = true; s.spirits.press(guide.plate.id);
        for (let i = 0; i < 40; i++) s.frame();
        const before = wet(s.frame()).map(own), was = guide.pos;
        for (let i = 0; i < 30; i++) s.frame();
        const after = wet(s.frame()).map(own);
        expect(guide.pos).toBeCloseTo(was, 3); expect(after).toHaveLength(before.length);
        after.forEach((v, i) => expect(Math.abs(v - before[i])).toBeLessThan(0.06));
        s.spirits.lift();
      }
      return guide.pos >= guide.end;
    }, 60);
    expect(bad).toBe(0); expect(drops).toBeGreaterThan(100); expect(highest).toBeLessThan(0.75 * k + 0.05);
    expect(tall[62]).toBeLessThan(high * 0.92); expect(tall[78] / high).toBeGreaterThan(0.95); expect(tall[126]).toBeLessThan(k * 0.8);
    if (press) continue;
    const mine = s.heard.filter((h) => h.t >= s.clock.when(guide.start) && h.t < s.clock.when(guide.start + guide.end)).map((h) => ({ ...h, at: Math.round(h.t / SIX - guide.start) }));
    expect(mine.filter((h) => h.kind === 'join').map((h) => h.at)).toEqual([50, 52, 53, 54]);
    expect(mine.filter((h) => h.at > 55 && h.at < 64)).toHaveLength(0);
    expect(mine.filter((h) => h.kind === 'trunk').map((h) => h.at)).toEqual([64]);
    expect(mine.filter((h) => h.kind === 'purl').map((h) => h.at)).toEqual([80, 84, 88, 92, 96, 100, 104]);
    expect(mine.filter((h) => h.kind === 'drop')).toHaveLength(12);
  }
});

/** Горка: угол наверху справа или слева. */
const hill = (lean: number, high = 0.16) => [[0, rect(0, 0.1, 0.8, 0.55, 5), [168, 174, 176]], [1, rect(0, 0.1, 0.4, high, lean), [28, 104, 62]]].map(([id, poly, rgb]) => ({ id, form: 'rect', poly, rgb, a: 0 }));
test('солнце: катят по долям, сползли, сорвался, тишина, всходит из-за ребра, тонкую пластину снизу не выдаёт, ладонь прячет', () => {
  for (const [lean, high, press] of [[22, 0.16, false], [-22, 0.05, false], [22, 0.05, true]] as [number, number, boolean][]) {
    const s = scene(5, 'sun', hill(lean, high));
    s.until(() => s.spirits.visits.length === 3 && s.visit.raw >= 0);
    const [lead] = s.spirits.visits, { place, plate } = lead, up = [Math.cos(place.first.up), Math.sin(place.first.up)];
    // Арт покачивается: оси пластины каждый кадр свои.
    const disc = (list: number[]) => { const out: V[] = [], home = within(plate); for (let i = 0; i < list.length; i += 12) if (list[i + 11] === 230) { const v = list.slice(i, i + 3), { z } = home(v), p = home(v.map((m, k) => m - plate.normal[k] * z)); out.push([(p.x - place.low.x) / TALL, (p.y - place.low.y) / TALL, p.x, p.y]); } return out; };
    const height = (p: V) => p[0] * up[0] + p[1] * up[1], along = (p: V) => (p[0] * up[1] - p[1] * up[0]) * -place.up, mid = (P: V[], of: (p: V) => number) => (Math.min(...P.map(of)) + Math.max(...P.map(of))) / 2;
    const x: Record<number, number> = {}, y: Record<number, number> = {};
    let hidden = 0, bad = 0, held = false, faces = 0;
    s.until(() => {
      const P = disc(s.frame()), { pos } = lead, beat = [14, 34, 38.5, 54, 84, 96, 111.9].find((b) => Math.abs(pos - b) < 0.12);
      if (P.length && beat) { x[beat] = mid(P, along); y[beat] = Math.max(...P.map(height)); }
      if (pos > 70 && pos < 79.9) hidden += P.length;
      // Всходит только над ребром, своей пластины не касается.
      if (pos > 80 && pos < 112) for (const p of P) if (height(p) < -0.01) bad++;
      if (pos > 66.6 && pos < 70) for (const p of P) if (inside(plate.poly, p[2], p[3], 0.0005)) bad++;
      if (pos > 125 && pos < 127) faces = (s.spirits.people as Seen[]).filter((m) => Math.sign(m.face) === place.up).length;
      if (press && !held && pos > 94) {
        held = true; s.spirits.press(plate.id);
        for (let i = 0; i < 40; i++) s.frame();
        const before = Math.max(...disc(s.frame()).map(height)), was = lead.pos;
        for (let i = 0; i < 30; i++) s.frame();
        expect(lead.pos).toBeCloseTo(was, 3); expect(Math.max(...disc(s.frame()).map(height))).toBeCloseTo(before, 3);
        s.spirits.lift();
      }
      return lead.pos >= lead.end;
    }, 60);
    expect(hidden).toBe(0); expect(bad).toBe(0); expect(faces).toBe(3);
    expect(x[34]).toBeGreaterThan(x[14] + 1); expect(x[38.5]).toBeLessThan(x[34] - 0.1); expect(x[54]).toBeCloseTo(place.len, 1);
    expect(y[54]).toBeCloseTo(2, 1); expect(y[96]).toBeGreaterThan(y[84]); expect(y[111.9]).toBeGreaterThan(2.3); expect(x[96]).toBeLessThan(2.1);
    if (press) continue;
    const mine = s.heard.filter((h) => h.t >= s.clock.when(lead.start) - 1e-6 && h.t < s.clock.when(lead.start + lead.end)).map((h) => ({ ...h, at: Math.round(h.t / SIX - lead.start) }));
    expect(mine.filter((h) => h.kind === 'shove').map((h) => h.at)).toEqual([8, 16, 20, 24, 28, 32, 36, 40, 44]);
    expect(mine.filter((h) => h.at > 68 && h.at < 80)).toHaveLength(0);
    expect(mine.filter((h) => h.kind === 'dawn').map((h) => h.at)).toEqual([80, 88, 96, 104]);
    expect(mine.filter((h) => h.kind === 'sunrise').map((h) => h.at)).toEqual([112]);
  }
  const s = scene(5, 'sun', hill(22));
  s.until(() => s.visit?.pos > 30);
  s.spirits.toggle();
  for (let i = 0; i < 24; i++) s.frame();
  expect(s.spirits.visits).toHaveLength(0);
});

test('солнце и архитектон: по одному за круг, каждый не чаще раза в два круга', () => {
  let suns = 0, both = 0;
  for (const seed of [6, 21]) {
    const s = scene(seed, null, [...flat().slice(0, 2), { id: 2, form: 'rect', poly: rect(0, 0.95, 0.4, 0.12, 22), rgb: [28, 104, 62], a: 0 }]), log: [string, number][] = [];
    let was: unknown = null;
    for (let i = 0; i < 60 * 430; i++) {
      const beat = Math.floor(s.clock.step / 16), at = beat % 48;
      s.clock.now = { way: { part: ['вступление', 'рост', 'тема', 'развитие', 'пауза', 'возврат'][at < 4 ? 0 : at < 12 ? 1 : at < 24 ? 2 : at < 36 ? 3 : at < 40 ? 4 : 5], round: Math.floor(beat / 48) } };
      s.frame();
      const v = (s.spirits.visits as { tower?: boolean; place: { kind: string } }[]).find((m) => m.tower);
      if (v && v.place !== was) { was = v.place; log.push([v.place.kind === 'sun' ? 'sun' : 'tower', s.clock.now.way.round]); }
    }
    log.forEach(([kind, round], i) => { const last = log.slice(0, i).filter((v) => v[0] === kind).at(-1); if (last) expect(round - last[1]).toBeGreaterThanOrEqual(2); if (i) expect(round).toBeGreaterThan(log[i - 1][1]); });
    suns += log.filter((v) => v[0] === 'sun').length; if (new Set(log.map((v) => v[0])).size === 2) both++;
  }
  expect(suns).toBeGreaterThan(0); expect(both).toBeGreaterThan(0);
});

test('архитектон: раз в два круга, в росте или теме, один на сцене, три постройки по очереди', () => {
  let came = 0;
  const kinds = new Set<string>();
  for (const seed of [6, 21, 44]) {
    const s = scene(seed, null, flat()), rounds: number[] = [], seen: string[] = [], STAGES = ['вступление', 'рост', 'тема', 'развитие', 'пауза', 'возврат'];
    let was: unknown = null;
    for (let i = 0; i < 60 * 330; i++) {
      const beat = Math.floor(s.clock.step / 16), at = beat % 48;
      s.clock.now = { way: { part: STAGES[at < 4 ? 0 : at < 12 ? 1 : at < 24 ? 2 : at < 36 ? 3 : at < 40 ? 4 : 5], round: Math.floor(beat / 48) } };
      const part = s.clock.now.way.part;
      s.frame();
      const men = s.spirits.visits as { tower?: boolean; place: { kind: string }; squad?: number; scene?: boolean; raw: number }[], mine = men.filter((v) => v.tower && v.place.kind !== 'sun');
      if (!mine.length) continue;
      if (mine[0] !== was) { was = mine[0]; seen.push(mine[0].place.kind); kinds.add(mine[0].place.kind); rounds.push(s.clock.now.way.round); came++; expect(['рост', 'тема']).toContain(part); }
      expect(men.length).toBeLessThanOrEqual(3); expect(s.spirits.farm?.busy ?? false).toBe(false);
    }
    for (let i = 1; i < seen.length; i++) expect(seen[i]).not.toBe(seen[i - 1]);
    for (let i = 1; i < rounds.length; i++) expect(rounds[i] - rounds[i - 1]).toBeGreaterThanOrEqual(2);
  }
  expect(came).toBeGreaterThanOrEqual(3); expect(kinds.size).toBeGreaterThanOrEqual(2);
});

test('поезд: от края до края, за них не выглядывает, дыма под верхней пластиной нет', () => {
  for (const seed of [3, 8, 21]) {
    const s = scene(seed, 'train', railway());
    s.until(() => s.spirits.farm.run?.pos >= -24);
    const { run } = s.spirits.farm, { work, plate } = run, [ax, ay] = work.at(work.from, work.w), [bx, by] = work.at(work.to, work.w), long = Math.hypot(bx - ax, by - ay), over = s.hang.body.plates.filter((q: { layer: number }) => q.layer > plate.layer);
    let most = 0, out = 0, puffs = 0, pressed = false, sleepers = 0, short = 0;
    s.until(() => {
      if (run.pos > 20 && !pressed) { pressed = true; s.spirits.press(plate.id); }
      if (run.pos > 26) s.spirits.lift();
      const list = s.frame(), f = frameOf(plate), o = f.at(0, 0), d = f.X[0] * f.Y[1] - f.Y[0] * f.X[1];
      let count = 0, laid = 0;
      for (let i = 0; i < list.length; i += 12) if (list[i + 11] <= -2 && list[i + 11] >= -3) laid++;
      // Рельсы лежат целиком, пока поезд не ушёл.
      if (run.pos >= 1 && run.pos < work.run - 1) { sleepers ||= laid; if (laid < sleepers) short++; }
      for (let i = 0; i < list.length; i += 12) {
        const id = list[i + 11];
        if (id < 100 || id > 109) continue;
        count++;
        if (id > 102) continue;
        // Обратно на пластину: сколько прошло вдоль пути.
        const p = [0, 1, 2].map((k) => list[i + k] - o[k]), h = p[0] * f.N[0] + p[1] * f.N[1] + p[2] * f.N[2], [px, py] = [p[0] - f.N[0] * h, p[1] - f.N[1] * h], x = (px * f.Y[1] - py * f.Y[0]) / d, y = (py * f.X[0] - px * f.X[1]) / d, along = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long;
        if (along < -1e-4 || along > long + 1e-4) out++;
      }
      most = Math.max(most, count / 3);
      for (const p of smoke(work, run.pos)) if (p.r > 0.002) { puffs++; if (over.some((q: { poly: V[] }) => inside(q.poly, p.x, p.y))) out++; }
      return s.spirits.farm.run !== run;
    }, 30);
    expect(sleepers).toBeGreaterThan(50); expect(short).toBe(0); expect(out).toBe(0); expect(puffs).toBeGreaterThan(50); expect(most).toBeGreaterThan(200); expect(most).toBeLessThan(600);
    // Палец его не остановил.
    expect(run.offset).toBe(0); expect(run.pos).toBeGreaterThanOrEqual(work.end);
    const mine = s.heard.filter((h) => h.t < s.clock.when(run.start + work.end)).map((h) => [h.kind, Math.round(h.t / SIX - run.start)] as const), at = (kind: string) => mine.filter(([k]) => k === kind).map(([, t]) => t), each = (n: number) => Array.from({ length: work.run / n }, (_, i) => i * n);
    expect(at('rail')).toEqual(each(4)); expect(at('clank')).toEqual(each(8).map((t) => t + 4)); expect(at('express')).toEqual(each(16));
  }
  const s = scene(3, 'train', railway());
  s.until(() => s.spirits.farm.run?.pos > 20);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('техника слышна и в беспроводных наушниках: задержка вывода звуки не съедает', () => {
  for (const only of ['train', 'tractor', 'seeder', 'harvester']) {
    const count = [0, 0.25, 0.4].map((late) => {
      const s = scene(3, only, only === 'train' ? railway() : null), { clock } = s, near: number[] = [];
      // Слышимый шаг отстаёт от часов, ноты ставятся по часам.
      const time = () => clock.time;
      Object.defineProperty(clock, 'step', { get: () => (time() - late) / SIX }); Object.assign(clock, { late });
      const push = s.heard.push.bind(s.heard); s.heard.push = (...h) => { near.push(h[0].t - time()); return push(...h); };
      s.until(() => s.spirits.farm.run?.pos >= 0, 60);
      const run = s.spirits.farm.run;
      s.until(() => s.spirits.farm.run !== run || run.pos >= run.work.end + 1, 60);
      expect(Math.min(...near)).toBeGreaterThan(0.005);
      const first = clock.when(run.start - 16), last = clock.when(run.start + run.work.end);
      return s.heard.filter((h) => h.t >= first && h.t < last).length;
    });
    console.log(only, count.join(' '));
    expect(count[0]).toBeGreaterThan(15); expect(count[1]).toBe(count[0]); expect(count[2]).toBe(count[0]);
  }
});

test('поезд и всадники: в развитии через круг, первым поезд', () => {
  // Монета арта: поезд ждёт развития или едет раньше машин, тогда в своём круге второй раз не едет никто из больших.
  // Расстановка гостей у каждого арта своя, поэтому смотрим на несколько. Точно по порядку на 80 пробных артах вышло у 50.
  let right = 0, rides = 0, trains = 0;
  const seeds = [730, 150, 100, 110, 190, 230, 350, 440];
  for (const seed of seeds) {
  const s = scene(seed, null, [...railway(), { id: 3, form: 'rect', poly: rect(0, 0.6, 0.6, 0.35, 5), rgb: [18, 17, 16], a: 0 }]), who: string[] = [];
  s.clock.now = { way: { part: 'рост', round: 0 } };
  let rode = false;
  for (let i = 0; i < 54 * 60; i++) { s.frame(); rode ||= s.spirits.farm.run?.kind === 'train'; }
  const order = rode ? ['', 'всадники', 'поезд', 'всадники'] : ['поезд', 'всадники', 'поезд', 'всадники'];
  for (let round = 0; round < 4; round++) {
    s.clock.now = { way: { part: 'развитие', round } };
    const got = new Set<string>();
    for (let i = 0; i < 50 * 60; i++) { s.frame(); if (s.spirits.farm.run?.kind === 'train') got.add('поезд'); if (s.spirits.visits.some((v: { ride: unknown }) => v.ride)) got.add('всадники'); const run = s.spirits.farm.run, busy = s.spirits.farm.busy, men = s.spirits.visits as { squad?: number; ride?: boolean }[]; if (busy && run.kind === 'train') expect(men.some((v) => v.squad)).toBe(false); if (men.some((v) => v.ride)) expect(!!busy).toBe(false); }
    who.push([...got].join('+'));
  }
  if (who.join() === order.join()) right++;
  trains += +rode + who.filter((v) => v.includes('поезд')).length; rides += who.filter((v) => v.includes('всадники')).length;
  }
  console.log('по порядку', right, 'поездов', trains, 'всадников', rides);
  expect(right).toBeGreaterThanOrEqual(3); expect(trains).toBeGreaterThanOrEqual(13); expect(rides).toBeGreaterThanOrEqual(13);
});

test('поезд или машина первыми: решает случай, поровну', () => {
  const who = { train: 0, other: 0 };
  // Как в игре: у каждого арта свои большие числа.
  for (let n = 0; n < 24; n++) {
    const s = scene(1000 + n * 7717, null, [...railway(), { id: 3, form: 'rect', poly: rect(0, 0.6, 0.6, 0.35, 5), rgb: [18, 17, 16], a: 0 }]), came: string[] = [];
    let last: unknown = null;
    for (let i = 0; i < 150 * 60 && came.length < 2; i++) {
      s.clock.now = { way: { part: i < 65 * 60 ? 'рост' : 'развитие', round: 0 } }; s.frame();
      const run = s.spirits.farm.run;
      if (run && run !== last) { came.push(run.kind); last = run; }
    }
    // Ранний поезд не отменяет машину и второй раз в этом круге не едет.
    expect(came.filter((k) => k === 'train').length).toBeLessThan(2);
    if (came[0] === 'train') { who.train++; expect(came).toHaveLength(2); } else who.other++;
  }
  console.log('первым поезд', who.train, 'машина', who.other);
  expect(who.train).toBeGreaterThan(6); expect(who.other).toBeGreaterThan(6);
});

test('малыш и папа: после первой группы, рядом один человек, без группы и поезда, под ладонью уходят', () => {
  let came = 0;
  for (const seed of [3, 14, 25]) {
    const s = scene(seed, 'all');
    let on = false;
    for (let i = 0; i < 60 * 100; i++) {
      s.frame();
      const pair = s.spirits.visits.filter((v: { scene?: boolean }) => v.scene), rest = s.spirits.visits.filter((v: { scene?: boolean }) => !v.scene) as { squad?: number }[];
      if (pair.length && !on) came++;
      on = !!pair.length;
      if (!on) continue;
      expect(rest.length).toBeLessThan(2); expect(rest.some((v) => v.squad)).toBe(false); expect(!!s.spirits.farm.busy && s.spirits.farm.run.kind === 'train').toBe(false);
    }
  }
  expect(came).toBeGreaterThan(1);
  const s = scene(12, 'child');
  s.until(() => s.visit?.pos > 80, 40);
  s.hang.fold = 0.1; for (let i = 0; i < 25; i++) s.frame();
  expect(s.frame()).toHaveLength(0);
});

test('косарь срезает все травинки, до последней', () => {
  for (const seed of [12, 3, 7]) {
    const s = scene(seed, 'mower');
    s.until(() => s.spirits.visits[0]?.pos >= 0);
    const { blades } = s.spirits.visits[0] as { blades: { cut: number; grow: number }[] };
    expect(blades.length).toBeGreaterThanOrEqual(8);
    for (const g of blades) { expect(g.cut).toBeLessThanOrEqual(56); expect(g.grow).toBeLessThan(g.cut); }
  }
});

test('жница и косарь: второй приходит следом чаще других', () => {
  let near = 0, all = 0;
  for (const seed of [3, 14, 25, 36, 47, 58, 69, 80]) {
    const s = scene(seed, 'all'), known = new Set<unknown>(), came: string[] = [];
    for (let i = 0; i < 60 * 45; i++) { s.frame(); for (const v of s.spirits.visits as { squad?: number; hero: { title: string } }[]) if (!v.squad && !known.has(v)) { known.add(v); came.push(v.hero.title); } }
    came.forEach((name, i) => { const mate = { косарь: 'жница', жница: 'косарь' }[name]; if (!mate || came.slice(0, i).includes(mate) || i + 1 >= came.length) return; all++; if (came[i + 1] === mate) near++; });
  }
  console.log('дуэт', near, 'из', all);
  expect(near / all).toBeGreaterThan(0.3);
});

test('трактор: пашет полосами, парит над полем, под пальцем стоит, след сходит сам', () => {
  const s = scene(3, 'tractor'), { farm } = s.spirits;
  s.until(() => farm.run?.pos >= 0);
  const { run } = farm, { work, plate } = run, bar = 16;
  // Поле: самая большая видимая. Полосы с сильной доли, вместе не дольше 8 тактов.
  expect(plate.id).toBe(farm.fields[0].plate.id);
  expect(work.lanes.length).toBeGreaterThanOrEqual(2);
  expect(work.end).toBeLessThanOrEqual(8 * bar);
  expect(run.start % bar).toBe(0);
  for (const v of work.lanes) expect(v.at % (bar / 2)).toBe(0);
  // Всё нарисованное не дальше края пластины и не ниже её лица.
  let most = 0;
  const check = () => {
    const list = s.frame(), at = within(plate), thick = frameOf(plate).thick / 2;
    let low = 1, out = 0;
    for (let i = 0; i < list.length; i += 12) { const raw = list.slice(i, i + 3), { z } = at(raw), v = at(raw.map((m, k) => m - plate.normal[k] * z)); most = Math.max(most, z - thick); low = Math.min(low, z - thick); if (!inside(plate.poly, v.x, v.y, -1e-4)) out++; }
    expect(low).toBeGreaterThan(0); expect(out).toBe(0);
  };
  while (run.pos < 40) check();
  expect(most).toBeGreaterThan(0.02); expect(most).toBeLessThan(0.026);
  // Коснулись: едет дальше. Держат: стоит, мотор стучит. Отпустили: снова в долю.
  s.spirits.press(plate.id); for (let i = 0; i < 6; i++) check(); s.spirits.lift(); for (let i = 0; i < 30; i++) check();
  expect(run.stop).toBeNull(); expect(run.offset).toBe(0);
  s.spirits.press(plate.id); for (let i = 0; i < 80; i++) check();
  const stood = run.pos, knocks = s.heard.length;
  expect(run.stop).not.toBeNull();
  for (let i = 0; i < 40; i++) check();
  expect(run.pos).toBe(stood); expect(s.heard.length).toBeGreaterThan(knocks);
  s.spirits.lift(); s.until(() => run.stop === null, 3);
  expect(run.offset % 8).toBeCloseTo(0); expect(run.offset).toBeGreaterThan(0);
  s.until(() => run.pos >= work.end, 40);
  expect(farm.shown === null || !farm.busy).toBe(true);
  expect(s.frame().length).toBeGreaterThan(0);
  s.until(() => farm.run === null, 6);
  expect(s.frame()).toHaveLength(0);
  expect(s.heard.filter((h) => h.kind === 'turn').map((h) => h.k)).toEqual(work.lanes.slice(1).map((_: unknown, i: number) => i + 1));
});

test('трактор: ладонь, меню жителей и правка поля сразу убирают машину и след', () => {
  for (const act of ['ладонь', 'меню', 'правка']) {
    const s = scene(4, 'tractor'), { farm } = s.spirits;
    s.until(() => farm.run?.pos > 40);
    const { plate } = farm.run;
    if (act === 'ладонь') s.hang.fold = 0.1; else if (act === 'меню') s.spirits.toggle(); else s.spirits.scare(plate);
    for (let i = 0; i < 20; i++) s.frame();
    expect(farm.run, act).toBeNull(); expect(s.frame(), act).toHaveLength(0); expect(plate.roof).toBe(0);
  }
});

test('сеялка и комбайн: поле поднимается перед машиной, посеянный ритм возвращается нотами', () => {
  const ways: Record<string, string> = {};
  for (const kind of ['seeder', 'harvester']) {
    const s = scene(3, kind), { farm } = s.spirits;
    s.until(() => farm.run);
    const { run } = farm, { work } = run, dots = work.dots as { t: number; x: number; y: number; k: number }[];
    s.until(() => run.pos >= -15);
    s.until(() => run.pos >= -2);
    // Поле готово, машины ещё нет.
    expect(s.spirits.build().length).toBeGreaterThan(0); expect(farm.shown).toBeNull();
    expect(dots.length).toBeGreaterThan(work.lanes.length * 3);
    for (const d of dots) { expect(Number.isInteger(d.t)).toBe(true); expect(inside(run.plate.poly, d.x, d.y)).toBe(true); }
    s.until(() => run.pos > 4); expect(farm.shown).not.toBeNull();
    s.until(() => run.pos >= work.end, 40);
    const own = s.heard.filter((h) => h.kind === (kind === 'seeder' ? 'seed' : 'grain'));
    expect(own.map((h) => Math.round(h.t / SIX - run.start))).toEqual(dots.map((d) => d.t));
    if (kind === 'seeder') {
      // Уехала: ещё волна слева направо, по одной ноте на шестнадцатую, потом след сходит.
      s.until(() => run.pos >= work.end + 20, 5);
      const wave = s.heard.filter((h) => h.kind === 'sprout').map((h) => Math.round(h.t / SIX - run.start - work.end));
      expect(wave.length).toBeGreaterThan(6); expect(wave[0]).toBe(4); expect(wave.at(-1)).toBeLessThan(20);
      expect(new Set(wave).size).toBe(wave.length);
    }
    // Сеялка оставляет след, за комбайном гладко.
    expect(s.frame().length > 0).toBe(kind === 'seeder');
    if (kind === 'harvester') expect(new Set(own.map((h) => h.k)).size).toBeGreaterThan(3);
    s.until(() => farm.run !== run, 6);
    ways[kind] = dots.slice(1).map((d, i) => d.t - dots[i].t).filter((v) => v < 6).slice(0, 6).join();
  }
  // Промежутки между щелчками у обеих из одного узора.
  const gaps = (v: string) => [...new Set(v.split(','))].sort().join();
  expect(gaps(ways.harvester)).toBe(gaps(ways.seeder));
});

test('техника: три машины без повторов, трижды за круг музыки, пластины меняются', () => {
  const s = scene(9, null), { farm } = s.spirits, came: { kind: string; plate: number; round: number }[] = [];
  let last: unknown = null;
  for (let i = 0; i < 60 * 400; i++) {
    const bar = s.clock.step / 16, p = (bar % 56) / 56;
    s.clock.now = { way: { part: p < 0.1 ? 'вступление' : p < 0.3 ? 'рост' : p < 0.55 ? 'тема' : p < 0.85 ? 'развитие' : 'возврат', round: Math.floor(bar / 56) } };
    s.frame();
    if (farm.run && farm.run !== last) { last = farm.run; came.push({ kind: farm.run.kind, plate: farm.run.plate.id, round: s.clock.now.way.round }); }
  }
  expect(came.length).toBeGreaterThanOrEqual(5);
  expect(new Set(came.slice(0, 3).map((v) => v.kind)).size).toBe(3);
  came.forEach((v, i) => { if (i) expect(v.kind).not.toBe(came[i - 1].kind); });
  for (const r of [0, 1, 2]) expect(came.filter((v) => v.round === r).length).toBeLessThanOrEqual(3);
});

test('машина и жители вместе: на разных пластинах, не больше пяти, со всадниками и поездом нет', () => {
  type Man = { plate: unknown; other?: unknown; squad?: number; ride?: boolean; scene?: boolean; raw: number };
  let runs = 0, beside = 0, last: unknown = null;
  for (const seed of [6, 21]) {
    const s = scene(seed, 'all'), { farm } = s.spirits;
    for (let i = 0; i < 60 * 150; i++) {
      s.frame();
      if (farm.run && farm.run !== last) { last = farm.run; runs++; }
      if (!farm.busy) continue;
      const men = s.spirits.visits as Man[], train = farm.run.kind === 'train';
      expect(men.length).toBeLessThanOrEqual(5);
      for (const v of men) { expect(v.plate).not.toBe(farm.plate); expect(v.other).not.toBe(farm.plate); expect(v.ride).toBeFalsy(); if (train) expect(v.squad).toBeFalsy(); }
      if (men.some((v) => v.squad && v.raw > 0)) beside++;
    }
  }
  expect(runs).toBeGreaterThanOrEqual(4); expect(beside).toBeGreaterThan(300);
});

test('спириты в ролике: все успевают, кадры точно повторяют репетицию, к складыванию никого', () => {
  // Как в ролике: арт виден целиком.
  const TACT = SIX * 16, whole = { ...lens, f: 400, u: (390 * 400) / 731 }, run = () => {
    const base = scene(5, 'all', null, whole), { hang } = base, log: string[] = [], came: [string, number][] = [];
    let t = 0;
    const clock = { get step() { return t / SIX; }, get time() { return t; }, when: (n: number) => n * SIX, form: { seed: 5 }, now: { way: { part: 'тема', round: 0 } } };
    const film = new Spirits(clock, null, { play: (kind: string, at: number) => log.push(`${kind} ${at}`), wake() {}, hush() {} }, true), seen = new Set();
    for (; t < 9 * TACT; t += 1 / 30) {
      hang.step(1 / 30, 0.5, lookAt(0, 0));
      film.on = t < 9 * TACT - 0.36;
      film.step(1 / 30, { hang, lens: whole, busy: t >= 6 * TACT, fps: 60 });
      hang.pose(lookAt(0, 0), whole);
      log.push(film.build().join());
      for (const v of film.visits as { raw: number; squad?: number }[]) if (v.raw >= 0 && !seen.has(v)) { seen.add(v); came.push([v.squad ? 'группа' : 'один', t]); }
    }
    expect(film.build()).toHaveLength(0);
    return { log, came };
  };
  const a = run(), b = run();
  expect(b.log).toEqual(a.log);
  const when = (who: string) => a.came.filter(([w]) => w === who).map(([, t]) => t);
  expect(when('один').length).toBeGreaterThanOrEqual(2);
  expect(when('группа').length).toBeGreaterThanOrEqual(3);
  expect(when('группа')[0]).toBeLessThan(5 * TACT);
});

test('ролик: каждый большой гость успевает, кадры повторяют репетицию, звук тот же, к складыванию никого', () => {
  type Act = { from: number; to: number } | null;
  const TACT = SIX * 16, whole = { ...lens, f: 400, u: (390 * 400) / 731 };
  const sites: Record<string, unknown[] | null> = { child: null, cow: null, seesaw: tilted(), kite: null, tractor: null, seeder: null, harvester: null, train: railway(), tower: flat(), gosprom: flat(), stream: flat(), sun: hill(22) };
  for (const [star, plates] of Object.entries(sites)) {
    const hide = 11 * TACT - 0.36, run = () => {
      const { hang } = scene(5, 'all', plates, whole), log: string[] = [], heard: string[] = [];
      let t = 0, act: Act = null, solo = 0, torn = false;
      const clock = { get step() { return t / SIX; }, get time() { return t; }, when: (n: number) => n * SIX, form: { seed: 5 }, now: { way: { part: 'тема', round: 0 } } };
      const film = new Spirits(clock, null, { play: (kind: string, at: number) => { log.push(`${kind} ${at}`); heard.push(kind); }, wake() {}, hush() {} }, { star });
      for (; t < 11 * TACT; t += 1 / 30) {
        hang.step(1 / 30, 0.5, lookAt(0, 0));
        film.on = t < hide;
        film.step(1 / 30, { hang, lens: whole, busy: t >= 6 * TACT, fps: 60 });
        hang.pose(lookAt(0, 0), whole);
        log.push(film.build().join());
        act ??= film.act;
        solo = Math.max(solo, film.visits.filter((v: { squad?: number }) => !v.squad).length);
        torn ||= film.visits.some((v: { kite?: { lost: boolean } }) => v.kite?.lost);
      }
      expect(film.build()).toHaveLength(0); expect(film.snow).toBeNull();
      return { log, act: act as Act, solo, torn, heard, seen: film.seen };
    };
    const a = run(), b = run();
    expect(b.log, star).toEqual(a.log);
    expect(a.act, star).toBeTruthy(); expect(a.seen).toBe(star);
    expect(a.act!.from, star).toBeLessThanOrEqual(3 * 16); expect(a.act!.to * SIX, star).toBeLessThanOrEqual(hide);
    // В настоящем ролике гость выходит со второго такта: на историю 141 шаг.
    if (star === 'sun') expect(a.act!.to - a.act!.from).toBeLessThanOrEqual(141);
    expect(a.solo, star).toBeLessThanOrEqual(1); expect(a.torn).toBe(false);
    expect(new Set(a.heard).size, star).toBeGreaterThan(1);
  }
});

test('спириты в игре: ?spirits=0 выключает', async ({ page }) => {
  const errors = await open(page, '&spirits=0', ['look', 'menu', 'close']);
  expect(await get(page, (a) => a.spirits)).toBeNull();
  expect(errors).toEqual([]);
});

test('спириты в игре: сами приходят почти сразу', async ({ page }) => {
  const errors = await open(page, '', ['look', 'menu', 'close']);
  await until(page, 'a.spirits.visits[0]?.raw >= 0', 8_000);
  expect(await get(page, (a) => a.hang!.hung)).toBeLessThan(5);
  expect(errors).toEqual([]);
});
