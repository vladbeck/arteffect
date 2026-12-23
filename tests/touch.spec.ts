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
  await page.getByRole('button', { name: 'Включить прибор' }).click();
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
/** Запоминает звуки касаний. Музыка молчит, чтобы её ноты не мешали. */
const record = (page: Page) =>
  page.evaluate(async () => {
    const w = window as unknown as { ostatok: Debug; heard: { t: number; step: number; voice: string; notes: number[] }[]; dry: string[] };
    const { sound } = w.ostatok.game;
    w.heard = [];
    w.dry = [];
    sound.music.override = { stage: 'hush', colors: 0, seek: -1, fill: 0, still: false, jerk: false, slide: 0, reveal: 0 };
    // Ждём, пока игра сама заметит тишину.
    await new Promise((d) => setTimeout(d, 200));
    sound.music.onPlay = (p) => w.heard.push({ t: p.t, step: p.step, voice: p.voice, notes: p.notes });
    for (const k of ['click', 'knock'] as const) {
      const was = sound[k].bind(sound);
      sound[k] = () => (w.dry.push(k), was());
    }
  });
const heard = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { heard: { t: number; step: number; voice: string; notes: number[] }[]; dry: string[] };
    return { notes: w.heard, dry: w.dry };
  });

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
  expect(h.notes.map((n) => n.voice)).toEqual(['yellow', 'blue', 'red']);
  // Цветные щёлкают сухо, бесцветная глухо.
  expect(h.dry.filter((k) => k === 'knock').length).toBe(1);

  // Всё вернулось на место.
  await page.waitForTimeout(1500);
  for (const b of (await state(page)).back) expect(Math.abs(b)).toBeLessThan(0.4);

  // Мимо: рябь, без звука.
  const before = (await heard(page)).notes.length;
  await page.mouse.click(30, 560);
  await page.waitForTimeout(150);
  expect((await state(page)).ripple).toBeLessThan(1);
  await page.screenshot({ path: `${SHOTS}/9-touch-c-ripple.png` });
  expect((await heard(page)).notes.length).toBe(before);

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
  expect((await heard(page)).notes.length).toBe(before);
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
  expect(h.notes.at(-1)!.voice).toBe('blue held');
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
      const music = game.sound.music as unknown as { touched: { to: number }[] };
      let most = 0;
      let far = 0;
      let turn = 0;
      const pieces: number[] = [];
      for (let i = 0; i < 20; i++) {
        const piece = game.press(px, py);
        pieces.push(piece);
        if (piece >= 0) game.lift(piece, false);
        most = Math.max(most, music.touched.filter((l) => l.to > game.sound.ctx.currentTime).length);
        await new Promise((d) => setTimeout(d, 45));
        turn = Math.max(turn, ...game.monument.parts.map((p) => Math.hypot(p.bend[1], p.bend[2])));
        far = Math.max(far, ...game.monument.parts.map((p) => Math.abs(p.bend[0])));
      }
      game.sound.output();
      await new Promise((d) => setTimeout(d, 250));
      return { most, far, turn, pieces, peak: game.sound.output().peak, anchor: game.sound.music.anchor, six: game.sound.music.six };
    },
    [x, y],
  );
  const { notes, dry } = await heard(page);
  expect(dry.filter((k) => k === 'click').length).toBeGreaterThanOrEqual(15);
  expect(notes.length).toBeGreaterThan(3);
  expect(r.most).toBeLessThanOrEqual(6);
  expect(new Set(notes.map((n) => n.step)).size, 'одна нота на шестнадцатую').toBe(notes.length);
  for (const n of notes) {
    const k = (n.t - r.anchor) / r.six;
    expect(Math.abs(k - Math.round(k))).toBeLessThan(1e-6);
  }
  expect(r.far, 'фигура не улетает').toBeLessThan(11);
  expect(r.pieces, 'все нажатия попали в фигуру').toEqual(Array(20).fill(0));
  expect(r.peak).toBeGreaterThan(0.001);
  expect(r.peak).toBeLessThan(0.98);
});

test('касание: каждый голос отвечает разными нотами, удержание слышно и гаснет', async ({ page }) => {
  await yard(page, 3);
  await page.waitForTimeout(1000);
  await record(page);
  const r = await page.evaluate(async () => {
    const { game } = (window as unknown as { ostatok: Debug }).ostatok;
    const w = window as unknown as { heard: { notes: number[]; voice: string }[] };
    const wait = (ms: number) => new Promise((d) => setTimeout(d, ms));
    const { music } = game.sound;
    const out: { kinds: number; quiet: number; loud: number; after: number }[] = [];
    // Измеряем только голос, мимо гула.
    const ctx = game.sound.ctx;
    for (let v = 0; v < 4; v++) {
      w.heard.length = 0;
      for (const k of [0.05, 0.5, 0.95]) {
        music.touch(v, k);
        await wait(200);
      }
      const kinds = v === 2 ? w.heard.length : new Set(w.heard.map((h) => h.notes.join())).size;
      await wait(1800);
      const bus = (music as unknown as { bus: AudioNode[] }).bus[v];
      const an = ctx.createAnalyser();
      an.fftSize = 4096;
      bus.connect(an);
      const level = () => {
        const d = new Float32Array(4096);
        an.getFloatTimeDomainData(d);
        return Math.sqrt(d.reduce((s, x) => s + x * x, 0) / d.length);
      };
      await wait(150);
      const quiet = level();
      music.hold(v, 0.5);
      await wait(1000);
      const loud = level();
      music.release();
      await wait(1600);
      out.push({ kinds, quiet, loud, after: level() });
      bus.disconnect(an);
    }
    return out;
  });
  for (const [i, v] of r.entries()) {
    expect(v.kinds, NAMES[i]).toBe(3);
    expect(v.loud, NAMES[i]).toBeGreaterThan(0.002);
    expect(v.after, NAMES[i]).toBeLessThan(v.loud * 0.05);
  }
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
  await page.getByRole('button', { name: 'Включить прибор' }).tap();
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
    await expect(page.locator('#pads input')).toHaveCount(iphone ? 4 : 0);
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
    const n = (await heard(page)).notes.length;
    await finger('touchStart', [20, 600]);
    await finger('touchEnd');
    await page.waitForTimeout(100);
    expect((await state(page)).ripple).toBeLessThan(1);
    expect((await heard(page)).notes.length).toBe(n);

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
    const dry = (await heard(page)).dry.filter((k) => k === 'knock').length;
    await finger('touchStart', [box.x + box.width / 2, box.y + box.height / 2]);
    await finger('touchEnd');
    await expect.poll(() => page.evaluate(() => (window as unknown as { ostatok: Debug }).ostatok.game.phase)).not.toBe('seek');
    expect((await heard(page)).dry.filter((k) => k === 'knock').length).toBe(dry);
    await browser.close();
  });
