import { expect, test, type Page } from '@playwright/test';
import type { Game } from '../src/game';
import type { Orientation } from '../src/input/orientation';

declare global {
  interface Window {
    ostatok: { game: Game; orientation: Orientation };
  }
}

const SHOTS = 'test-results/shots';
const shot = (page: Page, name: string) => page.screenshot({ path: `${SHOTS}/${name}.png` });
const speed = (page: Page, k: number) => page.evaluate((v) => void (window.ostatok.game.timeScale = v), k);
const until = (page: Page, expr: string, timeout = 60_000) =>
  page.waitForFunction(`(() => { const g = window.ostatok.game; return ${expr}; })()`, null, { timeout });

async function begin(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Включить прибор' }).click();
  await page.waitForFunction(() => window.ostatok?.game.scene === 1);
  await page.waitForTimeout(400);
  expect(errors, 'ошибки при запуске').toEqual([]);
  return errors;
}

/** Плавный поворот, как рукой. */
async function turn(page: Page, from: number, to: number, pitch = 0, ms = 900) {
  await page.evaluate(
    ([a, b, p, d]) =>
      new Promise<void>((done) => {
        const t0 = performance.now();
        const tick = () => {
          const k = Math.min(1, (performance.now() - t0) / d);
          const e = k * k * (3 - 2 * k);
          window.ostatok.orientation.lookAt(a + (b - a) * e, p);
          if (k < 1) requestAnimationFrame(tick);
          else done();
        };
        tick();
      }),
    [from, to, pitch, ms],
  );
}

test('игра проходится от входа до финала', async ({ page }) => {
  await page.goto('/?test=1');
  await page.evaluate(() => document.fonts.ready);
  await shot(page, '0-entry');
  const errors = await begin(page);

  // Калибровка: осмотр в обе стороны, время ускорено
  await speed(page, 3);
  await turn(page, 0, 60, 0, 1200);
  await shot(page, '1-calibration');
  await turn(page, 60, 130, 2, 1400);
  await turn(page, 130, -120, 0, 4500);
  await until(page, 'g.scene === 2');
  expect(await page.evaluate(() => window.ostatok.game.memory.frames.length)).toBeGreaterThanOrEqual(12);

  // Сигнал
  await speed(page, 1);
  await turn(page, -120, 40, 0, 1500);
  const yaw = await page.evaluate(() => (window.ostatok.game as unknown as { yaw: number }).yaw);
  await turn(page, 40, yaw, 8, 700);
  await page.waitForTimeout(500);
  await shot(page, '2-signal');
  await page.waitForTimeout(700);
  // Резкое движение прогоняет объект
  const before = await page.evaluate(() => window.ostatok.game.monument.reveal);
  expect(before).toBeGreaterThan(0.15);
  await turn(page, yaw, yaw + 25, 8, 250);
  await turn(page, yaw + 25, yaw, 8, 250);
  expect(await page.evaluate(() => window.ostatok.game.monument.reveal)).toBeLessThan(before);
  await until(page, 'g.monument.reveal > 0.55');
  await shot(page, '2-signal-reveal');
  await until(page, 'g.scene === 3');
  await page.waitForTimeout(3000);
  await shot(page, '3-object');
  await until(page, 'g.scene === 4');

  // Четыре цвета
  const places = [-35, 160, -105, 115];
  const names = ['yellow', 'blue', 'red', 'green'];
  let at = yaw;
  for (let i = 0; i < 4; i++) {
    await until(page, `g.step === ${i} && g.phase === 'seek'`);
    await page.waitForTimeout(3000);
    await shot(page, `4-${names[i]}-a-waiting`);
    expect(await page.evaluate(() => window.ostatok.game.hold)).toBe(0);
    await turn(page, at, places[i], i === 2 ? 8 : i ? 0 : -3, 1500);
    await until(page, 'g.hold > 0.6');
    await shot(page, `4-${names[i]}-b-hold`);
    await until(page, "g.phase === 'drain'");
    await page.waitForTimeout(1000);
    await shot(page, `4-${names[i]}-c-drain`);
    await until(page, "g.phase === 'return'");
    await turn(page, places[i], yaw, 12, 1500);
    at = yaw;
    await until(page, "g.phase === 'fill'");
    await page.waitForTimeout(1500);
    await shot(page, `4-${names[i]}-d-fill`);
  }

  // Темнота
  await until(page, 'g.scene === 5');
  expect(await page.evaluate(() => window.ostatok.game.monument.parts.every((p) => p.u.fill.value === 1))).toBe(true);
  await page.waitForTimeout(3500);
  await shot(page, '5-dark-before');
  await page.keyboard.down('c');
  await until(page, 'g.darkCount > 2');
  await shot(page, '5-dark-covered');
  // Рано убрали руку: отсчёт начинается заново
  await page.keyboard.up('c');
  await until(page, 'g.darkCount === 0');
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => window.ostatok.game.scene)).toBe(5);
  await page.keyboard.down('c');
  const t0 = Date.now();
  await until(page, 'g.darkDone');
  expect(Date.now() - t0).toBeGreaterThan(5800);
  await page.waitForTimeout(2200);
  await expect(page.locator('#center')).toHaveText('Можно.');
  await shot(page, '5-dark-allowed');
  await page.keyboard.up('c');

  // Квадрат
  await speed(page, 1);
  await until(page, 'g.scene === 6');
  await page.waitForTimeout(1100);
  await shot(page, '6-square-a-fold');
  await page.waitForTimeout(2600);
  await shot(page, '6-square-b-black');
  await until(page, 'g.square.open >= 1');
  await shot(page, '6-square-c-window');
  await turn(page, yaw, yaw + 9, 12, 600);
  await page.waitForTimeout(500);
  await shot(page, '6-square-d-shifted');
  await turn(page, yaw + 9, yaw, 8, 600);
  // Пока смотрим, фигура неподвижна; отвели взгляд: изменилась. Не больше трёх раз.
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => window.ostatok.game.figure.pose)).toBe(0);
  for (let i = 1; i <= 4; i++) {
    await turn(page, yaw, yaw - 60, 5, 500);
    await page.waitForTimeout(600);
    if (i === 1) await shot(page, '6-square-e-away');
    await turn(page, yaw - 60, yaw, 8, 500);
    await page.waitForTimeout(1700);
    expect(await page.evaluate(() => window.ostatok.game.figure.pose)).toBe(Math.min(i, 3));
    if (i <= 3) await shot(page, `6-square-f-pose${i}`);
  }
  await speed(page, 3);
  await until(page, 'g.square.size < 0.5');
  await shot(page, '6-square-g-closing');

  await until(page, 'g.scene === 7');
  await expect(page.locator('#journal')).toContainText('Наблюдателей: 2.', { timeout: 12_000 });
  await until(page, 'g.t > 7');
  await speed(page, 1);
  await shot(page, '7-end');
  await expect(page.getByRole('heading', { name: 'Вы открыли супрематизм' })).toBeVisible({ timeout: 15_000 });
  // На картине цвета, которые нашёл игрок: все разные и не запасные.
  const found = await page.locator('#prize .picture path').evaluateAll((l) => l.slice(1).map((e) => e.getAttribute('fill')));
  expect(new Set(found).size).toBe(4);
  await page.waitForTimeout(3300);
  await shot(page, '7-prize-a');
  await page.setViewportSize({ width: 375, height: 600 });
  await shot(page, '7-prize-b-small');
  await page.getByRole('button', { name: 'Повторить' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await shot(page, '7-prize-c-small-bottom');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await until(page, 'g.scene === 1 && g.memory.frames.length <= 1');
  expect(errors).toEqual([]);
});

test('прошлое и фигура видны только внутри квадрата', async ({ page }) => {
  await begin(page);
  await speed(page, 2);
  await turn(page, 0, 110, 0, 4000);
  await turn(page, 110, -90, 0, 6000);
  await until(page, 'g.scene === 2');
  const yaw = await page.evaluate(() => (window.ostatok.game as unknown as { yaw: number }).yaw);
  await turn(page, -90, yaw, 7, 1200);
  await page.evaluate(() => window.ostatok.game.go(6));
  await until(page, 'g.square.open >= 1 && g.monument.fold >= 1');
  await page.waitForTimeout(400);

  // Останавливаем время: зерно и картинка одинаковы на обоих снимках.
  await speed(page, 0);
  await page.waitForTimeout(200);
  const diff = async (hide: 'memory' | 'figure') => {
    const a = await page.screenshot();
    await page.evaluate((k) => {
      const o = window.ostatok.game[k].group;
      o.traverse((m) => m.layers.set(5));
    }, hide);
    await page.waitForTimeout(150);
    const b = await page.screenshot();
    await page.evaluate((k) => window.ostatok.game[k].group.traverse((m) => m.layers.set(0)), hide);
    return page.evaluate(
      async ([x, y]) => {
        const load = async (s: string) => {
          const i = new Image();
          i.src = `data:image/png;base64,${s}`;
          await i.decode();
          const c = document.createElement('canvas');
          c.width = i.width;
          c.height = i.height;
          const g = c.getContext('2d')!;
          g.drawImage(i, 0, 0);
          return g.getImageData(0, 0, c.width, c.height);
        };
        const p = await load(x);
        const q = await load(y);
        const box = { n: 0, x0: 1e9, x1: -1, y0: 1e9, y1: -1 };
        for (let i = 0; i < p.data.length; i += 4) {
          if (Math.abs(p.data[i] - q.data[i]) + Math.abs(p.data[i + 1] - q.data[i + 1]) < 12) continue;
          const px = ((i / 4) % p.width) / 2;
          const py = Math.floor(i / 4 / p.width) / 2;
          box.n++;
          box.x0 = Math.min(box.x0, px);
          box.x1 = Math.max(box.x1, px);
          box.y0 = Math.min(box.y0, py);
          box.y1 = Math.max(box.y1, py);
        }
        return box;
      },
      [a.toString('base64'), b.toString('base64')] as const,
    );
  };
  const square = await page.evaluate(() => {
    const g = window.ostatok.game;
    const cam = (g as unknown as { cam: import('three').PerspectiveCamera }).cam;
    const V = g.square.dir.constructor as typeof import('three').Vector3;
    const pts = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([x, y]) => {
      const p = new V(x, y, 0).applyMatrix4(g.square.group.matrixWorld).project(cam);
      return [(p.x / 2 + 0.5) * innerWidth, (0.5 - p.y / 2) * innerHeight];
    });
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  });
  for (const what of ['memory', 'figure'] as const) {
    const d = await diff(what);
    expect(d.n, `${what}: внутри квадрата что-то есть`).toBeGreaterThan(500);
    expect(d.x0).toBeGreaterThan(square.x0 - 2);
    expect(d.x1).toBeLessThan(square.x1 + 2);
    expect(d.y0).toBeGreaterThan(square.y0 - 2);
    expect(d.y1).toBeLessThan(square.y1 + 2);
  }
});

test('подсказки, «Пропустить» и почти неподвижная калибровка', async ({ page }) => {
  await begin(page);
  await speed(page, 6);
  await until(page, 'g.scene === 2');
  await page.evaluate(() => window.ostatok.game.go(4, 0));
  await expect(page.locator('#journal')).toContainText('Утро было тёплого цвета.', { timeout: 20_000 });
  await expect(page.locator('#journal')).toContainText('Покажите прибору что-нибудь жёлтое.', { timeout: 20_000 });
  await turn(page, 0, 66, 10, 800);
  const skip = page.getByRole('button', { name: 'Пропустить' });
  await expect(skip).toBeVisible({ timeout: 30_000 });
  await speed(page, 0.1);
  await page.waitForTimeout(600);
  await shot(page, '4-skip');
  await skip.click({ force: true });
  await speed(page, 6);
  await until(page, 'g.step === 1');
  await page.evaluate(() => window.ostatok.game.go(5));
  await expect(skip).toBeVisible({ timeout: 40_000 });
  await skip.click({ force: true });
  await until(page, 'g.scene === 6');
  await until(page, 'g.scene === 7');
});

test('звук есть, камера закрывается ладонью и отличается от стены', async ({ page }) => {
  await begin(page);
  await page.evaluate(() => window.ostatok.game.go(4, 0));
  await page.waitForTimeout(2500);
  const rms = await page.evaluate(async () => {
    window.ostatok.game.sound.level();
    await new Promise((r) => setTimeout(r, 300));
    return window.ostatok.game.sound.level();
  });
  expect(rms).toBeGreaterThan(0.01);
  expect(rms).toBeLessThan(0.7);

  const judge = (css: string, usual = 0.45) =>
    page.evaluate(
      ([fill, u]) => {
        const V = window.ostatok.game.vision.constructor as new () => Game['vision'];
        const v = new V();
        v.usual = u as number;
        const c = document.createElement('canvas');
        c.width = 720;
        c.height = 1280;
        const g = c.getContext('2d')!;
        g.fillStyle = fill as string;
        g.fillRect(0, 0, 720, 1280);
        const eye = { image: c, width: 720, height: 1280, texture: null!, update() {} };
        for (let i = 0; i < 12; i++) v.update(eye as never, 0.5, 0.125);
        return v.closed;
      },
      [css, usual] as const,
    );
  expect(await judge('#050505')).toBe(true);
  expect(await judge('#6e140c')).toBe(true); // ладонь на солнце
  expect(await judge('#cfcabf')).toBe(false); // светлая стена
  expect(await judge('#1c1b1a', 0.12)).toBe(false); // просто тёмная комната
});

test('понятный отказ, если датчиков или камеры нет', async ({ browser }) => {
  const ctx = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 664 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.getByRole('button', { name: 'Включить прибор' }).tap();
  await expect(page.locator('.fault')).toBeVisible({ timeout: 15_000 });
  await page.screenshot({ path: `${SHOTS}/0-fault.png` });
  await ctx.close();
});

test('телефонный путь: камера, датчики и направления', async ({ playwright }) => {
  const browser = await playwright.chromium.launch({
    channel: 'chrome',
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-angle=metal'],
  });
  const ctx = await browser.newContext({
    baseURL: 'http://localhost:4180', hasTouch: true, isMobile: true, deviceScaleFactor: 3,
    viewport: { width: 390, height: 664 }, permissions: ['camera', 'accelerometer', 'gyroscope', 'magnetometer'],
  });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const cdp = await ctx.newCDPSession(page);
  const hold = (alpha: number, beta: number, gamma = 0) =>
    cdp.send('DeviceOrientation.setDeviceOrientationOverride', { alpha, beta, gamma });
  await page.goto('/?debug=1');
  await hold(200, 90);
  await page.getByRole('button', { name: 'Включить прибор' }).tap();
  await page.waitForFunction(() => window.ostatok?.game.scene === 1, null, { timeout: 15_000 });
  const look = async () => {
    await page.waitForTimeout(900);
    return page.evaluate(() => {
      const q = window.ostatok.orientation.q;
      const V = window.ostatok.game.square.dir.constructor as typeof import('three').Vector3;
      const d = new V(0, 0, -1).applyQuaternion(q);
      const up = new V(0, 1, 0).applyQuaternion(q);
      return { yaw: (Math.atan2(d.x, -d.z) * 180) / Math.PI, pitch: (Math.asin(d.y) * 180) / Math.PI, up: up.y };
    });
  };
  let v = await look();
  expect(v.yaw).toBeCloseTo(0, 0);
  expect(v.pitch).toBeCloseTo(0, 0);
  expect(v.up).toBeCloseTo(1, 1);
  await hold(170, 90); // повернулись направо на 30 градусов
  v = await look();
  expect(v.yaw).toBeCloseTo(30, 0);
  await hold(170, 110); // подняли взгляд на 20 градусов
  v = await look();
  expect(v.pitch).toBeCloseTo(20, 0);
  expect(await page.evaluate(() => window.ostatok.game.memory.frames.length)).toBeGreaterThanOrEqual(2);
  await page.locator('#debug button', { hasText: '6' }).tap();
  await until(page, 'g.scene === 6 && g.square.open >= 0', 10_000);
  await page.screenshot({ path: `${SHOTS}/8-phone-debug.png` });
  expect(errors).toEqual([]);
  await browser.close();
});
