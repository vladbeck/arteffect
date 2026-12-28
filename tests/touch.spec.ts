import { Matrix4 } from 'three';
import { apart, solid } from '../src/world/clear';
import { expect, test, type Browser, type Page } from '@playwright/test';
import type { Game } from '../src/game';
import type { Orientation } from '../src/input/orientation';

type Debug = { game: Game; orientation: Orientation };
type Point = [number, number];
const SHOTS = 'test-results/shots';
const NAMES = ['yellow', 'blue', 'red', 'green'];

/** Сцена цвета: первые step фигур окрашены, взгляд на объект. */
async function stand(page: Page, step: number, turn: (yaw: number) => Promise<unknown>) {
  const yaw = await page.evaluate((n) => {
    const { game } = (window as unknown as { ostatok: Debug }).ostatok;
    game.go(4, n);
    const fills = [[0.87, 0.68, 0.13], [0.14, 0.31, 0.66], [0.76, 0.16, 0.12], [0.16, 0.47, 0.25]] as [number, number, number][];
    for (let i = 0; i < n; i++) {
      game.monument.paint(i, fills[i]);
      game.monument.setFill(i, 1);
    }
    return (game as unknown as { yaw: number }).yaw;
  }, step);
  await turn(yaw);
  await page.waitForTimeout(1500);
}
async function yard(page: Page, step: number) {
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1);
  await page.waitForTimeout(1600);
  await stand(page, step, (yaw) => page.evaluate((y) => (window as unknown as { ostatok: Debug }).ostatok.orientation.lookAt(y, 10), yaw));
}
/** Точка экрана, где касание попадает именно в эту фигуру. */
const spot = (page: Page, piece: number) =>
  page.evaluate((i) => {
    const g = (window as unknown as { ostatok: Debug }).ostatok.game;
    const cam = (g as unknown as { cam: never }).cam;
    const a = g.monument.area(i, cam, innerWidth, innerHeight)!;
    const mid = [a.reduce((s, p) => s + p[0], 0) / a.length, a.reduce((s, p) => s + p[1], 0) / a.length];
    for (let k = 0; k <= 0.8; k += 0.2)
      for (const p of a) {
        const x = mid[0] + (p[0] - mid[0]) * k;
        const y = mid[1] + (p[1] - mid[1]) * k;
        if (g.monument.hit(x, y, cam, innerWidth, innerHeight)?.piece === i) return [x, y] as [number, number];
      }
    return null;
  }, piece) as Promise<Point>;
const state = (page: Page) =>
  page.evaluate(() => {
    const g = (window as unknown as { ostatok: Debug }).ostatok.game;
    return {
      back: g.monument.parts.map((p) => p.bend[0]),
      dim: g.monument.parts.map((p) => p.u.dim.value),
      ripple: Math.min(...(g as unknown as { backdrop: { u: { taps: { value: { z: number }[] } } } }).backdrop.u.taps.value.map((t) => t.z)),
      singing: (g as unknown as { singing: number }).singing,
      yaw: (g as unknown as { orient: { mouse: { yaw: number } | null } }).orient.mouse?.yaw,
    };
  });
type Struck = { piece: number; kind: string; hz: number; t: number };
/** Запоминает звуки касаний. */
const record = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { ostatok: Debug; heard: Struck[] };
    w.heard = [];
    w.ostatok.game.sound.metal.onStrike = (s) => w.heard.push(s);
  });
const heard = (page: Page) => page.evaluate(() => (window as unknown as { heard: Struck[] }).heard);

test('касание: фигуры, промах, поворот мышью, удержание', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await yard(page, 3);
  await page.waitForTimeout(2700);
  await record(page);
  await page.screenshot({ path: `${SHOTS}/9-touch-a-rest.png` });

  for (let i = 0; i < 4; i++) {
    const [x, y] = await spot(page, i);
    await page.mouse.click(x, y);
    await page.waitForTimeout(i === 1 ? 260 : 130);
    const s = await state(page);
    expect(s.back[i], NAMES[i]).toBeGreaterThan(0.15);
    if (i === 3) expect(s.dim[3], 'полукруг темнеет').toBeGreaterThan(0.2);
    await page.screenshot({ path: `${SHOTS}/9-touch-b-${NAMES[i]}.png` });
    // Волна доходит до соседей.
    await page.waitForTimeout(350);
    expect((await state(page)).back.some((b, k) => k !== i && Math.abs(b) > 0.02)).toBe(true);
    await page.waitForTimeout(1800);
  }
  let h = await heard(page);
  // Цветные звенят, бесцветная глухая.
  expect(h.map((n) => `${n.piece} ${n.kind}`)).toEqual(['0 full', '1 full', '2 full', '3 dull']);

  // Всё вернулось на место.
  await page.waitForTimeout(1500);
  for (const b of (await state(page)).back) expect(Math.abs(b)).toBeLessThan(0.4);

  // Мимо: рябь, без звука.
  const before = (await heard(page)).length;
  await page.mouse.click(30, 560);
  await page.waitForTimeout(150);
  expect((await state(page)).ripple).toBeLessThan(1);
  await page.screenshot({ path: `${SHOTS}/9-touch-c-ripple.png` });
  expect((await heard(page)).length).toBe(before);

  // Перетаскивание поворачивает, а не толкает. Короткое нажатие не поворачивает.
  const p = await spot(page, 0);
  const yaw = (await state(page)).yaw!;
  await page.mouse.move(...p);
  await page.mouse.down();
  await page.mouse.move(p[0] + 3, p[1], { steps: 2 });
  expect((await state(page)).yaw).toBe(yaw);
  await page.mouse.move(p[0] + 60, p[1], { steps: 6 });
  await page.mouse.up();
  expect((await state(page)).yaw).not.toBe(yaw);
  expect((await heard(page)).length).toBe(before);
  await page.evaluate((v) => (window as unknown as { ostatok: Debug }).ostatok.orientation.lookAt(v, 10), yaw);
  await page.waitForTimeout(900);

  // Удержание: нота тянется, пока палец на фигуре.
  await page.mouse.move(...(await spot(page, 1)));
  await page.mouse.down();
  await page.waitForTimeout(900);
  expect((await state(page)).singing).toBe(1);
  expect((await state(page)).back[1]).toBeGreaterThan(1);
  await page.mouse.up();
  expect((await state(page)).singing).toBe(-1);
  h = await heard(page);
  expect(h.at(-1)).toMatchObject({ piece: 1, kind: 'bow' });
  // Фигура ушла из-под пальца: нота смолкает сама.
  await page.mouse.move(...(await spot(page, 1)));
  await page.mouse.down();
  await page.waitForTimeout(800);
  expect((await state(page)).singing).toBe(1);
  await page.evaluate((v) => (window as unknown as { ostatok: Debug }).ostatok.orientation.lookAt(v + 40, 10), yaw);
  await expect.poll(async () => (await state(page)).singing).toBe(-1);
  await page.mouse.up();
  expect(errors).toEqual([]);
});

test('касание: 20 быстрых нажатий не превращаются в кашу', async ({ page }) => {
  await yard(page, 3);
  await record(page);
  const [x, y] = await spot(page, 0);
  const r = await page.evaluate(
    async ([px, py]) => {
      const { game } = (window as unknown as { ostatok: Debug }).ostatok;
      let far = 0;
      let peak = 0;
      const pieces: number[] = [];
      game.sound.output();
      for (let i = 0; i < 20; i++) {
        const piece = game.press(px, py);
        pieces.push(piece);
        if (piece >= 0) game.lift(piece, false);
        await new Promise((d) => setTimeout(d, 45));
        peak = Math.max(peak, game.sound.output().peak);
        far = Math.max(far, ...game.monument.parts.map((p) => Math.abs(p.bend[0])));
      }
      return { far, pieces, peak };
    },
    [x, y],
  );
  expect((await heard(page)).length).toBe(20);
  expect(r.far, 'фигура не улетает').toBeLessThan(11);
  expect(r.pieces, 'все нажатия попали в фигуру').toEqual(Array(20).fill(0));
  expect(r.peak).toBeGreaterThan(0.001);
  expect(r.peak).toBeLessThan(0.98);
});

test('касание: металл у каждой фигуры свой, новый удар глушит прежний, удержание гаснет', async ({ page }) => {
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1);
  const r = await page.evaluate(async () => {
    const { game } = (window as unknown as { ostatok: Debug }).ostatok;
    const Metal = game.sound.metal.constructor as new (c: BaseAudioContext, to: AudioNode, w: AudioBuffer) => Game['sound']['metal'];
    const rate = 48000;
    /** Записывает только металл. Действия привязаны ко времени записи. */
    const take = async (time: number, acts: [number, (m: Game['sound']['metal']) => void][]) => {
      const ctx = new OfflineAudioContext(1, time * rate, rate);
      const white = ctx.createBuffer(1, rate * 6, rate);
      const d = white.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const m = new Metal(ctx, ctx.destination, white);
      for (const [t, act] of acts)
        if (t) void ctx.suspend(t).then(() => (act(m), ctx.resume()));
        else act(m);
      return (await ctx.startRendering()).getChannelData(0);
    };
    const rms = (x: Float32Array, a: number, b: number) => {
      let s = 0;
      for (let i = Math.round(a * rate); i < b * rate; i++) s += x[i] * x[i];
      return Math.sqrt(s / ((b - a) * rate));
    };
    const peak = (x: Float32Array) => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    const out = [];
    for (let i = 0; i < 4; i++) {
      const hz = new Set<number>();
      const full = await take(4, [[0, (m) => { m.onStrike = (s) => hz.add(s.hz); m.strike(i, 0.5, true); }]]);
      await take(0.1, [[0, (m) => { m.onStrike = (s) => hz.add(s.hz); [0, 0.25, 0.5, 0.7, 1].forEach((k) => m.strike(i, k, true)); }]]);
      const dull = await take(1, [[0, (m) => m.strike(i, 0.5, false)]]);
      const many = await take(2, Array.from({ length: 20 }, (_, n) => [n * 0.08, (m: Game['sound']['metal']) => m.strike(i, 0.5, true)] as [number, (m: Game['sound']['metal']) => void]));
      const bow = await take(4, [[0, (m) => void m.hold(i, 0.5)], [2, (m) => m.release()]]);
      out.push({
        pitches: hz.size, first: rms(full, 0, 0.05), one: peak(full), many: peak(many), half: rms(full, 0.5, 0.7) / rms(full, 0, 0.2),
        tail: rms(full, 1.4, 1.6) / rms(full, 0, 0.2), dullTail: rms(dull, 0.4, 0.6) / rms(dull, 0, 0.05), dullPeak: peak(dull),
        bow: rms(bow, 1.5, 1.9), after: rms(bow, 3.7, 3.9),
      });
    }
    return out;
  });
  if (process.env.SHOW) console.log(JSON.stringify(r, (_, v) => (typeof v === 'number' ? +v.toFixed(4) : v), 1));
  for (const [i, v] of r.entries()) {
    expect(v.pitches, NAMES[i]).toBe(5);
    expect(v.first, `${NAMES[i]}: звук начинается сразу`).toBeGreaterThan(0.003);
    expect(v.many, `${NAMES[i]}: удары не складываются`).toBeLessThan(v.one * 1.8);
    expect(v.dullTail, `${NAMES[i]}: бесцветная глохнет`).toBeLessThan(0.02);
    expect(v.bow, NAMES[i]).toBeGreaterThan(0.002);
    expect(v.after, NAMES[i]).toBeLessThan(v.bow * 0.02);
  }
  // Характер движения: лист гудит дольше всех, полоса смолкает первой.
  const tails = r.map((v) => v.tail);
  expect(Math.max(...tails)).toBe(tails[1]);
  expect(Math.min(...tails)).toBe(tails[2]);
});

async function phone(browser: Browser, iphone: boolean) {
  const ctx = await browser.newContext({
    baseURL: 'http://localhost:4180', hasTouch: true, isMobile: true, deviceScaleFactor: 3,
    viewport: { width: 390, height: 664 }, permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'],
  });
  const page = await ctx.newPage();
  await page.addInitScript((apple) => {
    const w = window as unknown as { buzz: unknown[] };
    w.buzz = [];
    if (apple) {
      delete (Navigator.prototype as unknown as { vibrate?: unknown }).vibrate;
      if (!('switch' in HTMLInputElement.prototype)) Object.defineProperty(HTMLInputElement.prototype, 'switch', { value: true });
    } else Navigator.prototype.vibrate = (ms) => (w.buzz.push(ms), true);
  }, iphone);
  const cdp = await ctx.newCDPSession(page);
  const hold = (alpha: number, beta: number) => cdp.send('DeviceOrientation.setDeviceOrientationOverride', { alpha, beta, gamma: 0 });
  await page.goto('/?debug=1');
  await hold(200, 90);
  await page.getByRole('button', { name: 'Включить визор' }).tap();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1, null, { timeout: 15_000 });
  await page.addStyleTag({ content: '#debug { display: none }' });
  await page.waitForTimeout(1600);
  await stand(page, 2, (yaw) => hold(200 - yaw, 100));
  await record(page);
  const finger = (type: 'touchStart' | 'touchEnd', p?: Point) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1] }] : [] });
  return { ctx, page, finger };
}

for (const iphone of [false, true])
  test(`касание пальцем: ${iphone ? 'переключатели iPhone' : 'вибрация Android'}`, async ({ playwright }) => {
    const browser = await playwright.chromium.launch({
      channel: 'chrome',
      args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-angle=metal'],
    });
    const { page, finger } = await phone(browser, iphone);
    await expect(page.locator('#pads input')).toHaveCount(iphone ? 5 : 0);
    const at = await spot(page, 0);
    const what = (p: Point) => page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.tagName, p);
    expect(await what(at)).toBe(iphone ? 'INPUT' : 'CANVAS');
    expect(await what([20, 600]), 'мимо фигур переключателя нет').toBe('CANVAS');

    // Фигура сдвинулась в первом же кадре после касания.
    await page.evaluate(() => {
      const w = window as unknown as { ostatok: Debug; first: number };
      const { game } = w.ostatok;
      w.first = -1;
      addEventListener('pointerdown', () => requestAnimationFrame(() => (w.first = game.monument.parts[0].bend[0])), { once: true, capture: true });
    });
    await finger('touchStart', at);
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => (window as unknown as { first: number }).first)).toBeGreaterThan(0);
    await page.waitForTimeout(600);
    expect((await state(page)).singing).toBe(0);
    await finger('touchEnd');
    await page.waitForTimeout(100);
    expect((await state(page)).singing).toBe(-1);
    if (!iphone) expect(await page.evaluate(() => (window as unknown as { buzz: number[] }).buzz)).toEqual([10]);

    // Мимо: рябь, фигуры стоят, датчики работают.
    await page.waitForTimeout(1500);
    const n = (await heard(page)).length;
    await finger('touchStart', [20, 600]);
    await finger('touchEnd');
    await page.waitForTimeout(100);
    expect((await state(page)).ripple).toBeLessThan(1);
    expect((await heard(page)).length).toBe(n);

    // Уход со страницы посреди удержания: нота не зависает.
    await finger('touchStart', await spot(page, 0));
    await page.waitForTimeout(800);
    expect((await state(page)).singing).toBe(0);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    expect((await state(page)).singing).toBe(-1);
    await finger('touchEnd');

    // «Пропустить» лежит на детали и важнее её.
    await page.evaluate(() => {
      const g = (window as unknown as { ostatok: Debug }).ostatok.game as unknown as { hints: number; phaseT: number };
      g.hints = 2;
      g.phaseT = 200;
    });
    const skip = page.getByRole('button', { name: 'Пропустить' });
    await expect(skip).toBeVisible();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SHOTS}/9-touch-d-skip-${iphone ? 'iphone' : 'android'}.png` });
    const box = (await skip.boundingBox())!;
    const before = (await heard(page)).length;
    await finger('touchStart', [box.x + box.width / 2, box.y + box.height / 2]);
    await finger('touchEnd');
    await expect.poll(() => page.evaluate(() => (window as unknown as { ostatok: Debug }).ostatok.game.phase)).not.toBe('seek');
    expect((await heard(page)).length).toBe(before);
    await browser.close();
  });

test('фигуры вступления не проходят друг сквозь друга и сквозь ось', async ({ page }) => {
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1);
  const r = await page.evaluate(() => {
    const { game } = (window as unknown as { ostatok: Debug }).ostatok;
    const m = game.monument;
    const own = m as unknown as { angle: number };
    m.spin = 0;
    const shapes = m.parts.map((p) => p.shape.map(({ x, y }) => ({ x, y })));
    const frames: number[][][] = [];
    let time = 0;
    let slow = 0;
    const step = (n: number, keep: boolean) => {
      for (let i = 0; i < n; i++) {
        const from = performance.now();
        m.update(1 / 60, (time += 1 / 60), 2, 0);
        slow = Math.max(slow, performance.now() - from);
        if (!keep || i % 4) continue;
        frames.push(m.parts.map((p) => (p.mesh.updateMatrix(), p.mesh.matrix.toArray())));
      }
    };
    // Покой: полный круг вращения и качания, каждая деталь по очереди выдвинута, со сменой.
    for (let i = 0; i < 630; i++) {
      own.angle = i * 0.1;
      m.waiting = (Math.floor(i / 9) % 5) - 1;
      step(5, true);
    }
    const calm = frames.length;
    // Нажатия: сильные, в углы, подряд и с удержанием.
    let far = 0;
    for (let i = 0; i < 400; i++) {
      own.angle = i * 0.37;
      const piece = i % 4;
      const hit = { piece, x: Math.sin(i * 2.3), y: Math.cos(i * 1.7), along: 0.5 };
      m.waiting = (i % 5) - 1;
      m.push(hit);
      m.lean(piece, i % 3 ? null : hit);
      const before = m.parts[piece].mesh.position.z;
      step(16, true);
      far = Math.max(far, Math.abs(m.parts[piece].mesh.position.z - before));
      m.lean(piece, null);
    }
    return { shapes, frames, calm, far, slow };
  });
  const axis = solid([{ x: -0.17, y: -20.5 }, { x: 0.17, y: -20.5 }, { x: 0.17, y: 20.5 }, { x: -0.17, y: 20.5 }], 0.17, new Matrix4());
  const clash = [0, 0];
  r.frames.forEach((f, n) => {
    const all = [axis, ...f.map((a, i) => solid(r.shapes[i], 0.25, new Matrix4().fromArray(a)))];
    if (all.some((a, i) => all.some((b, j) => j > i && !apart(a, b)))) clash[n < r.calm ? 0 : 1]++;
  });
  if (process.env.SHOW) console.log({ кадров: r.frames.length, clash, far: r.far, slow: r.slow });
  expect(clash, 'пересечения: в покое, при нажатии').toEqual([0, 0]);
  expect(r.far, 'фигуры по-прежнему уходят от пальца').toBeGreaterThan(2);
});
