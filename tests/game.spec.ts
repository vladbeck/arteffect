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
  await page.getByRole('button', { name: 'Включить визор' }).click();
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
  expect(await page.evaluate(() => window.ostatok.game.gaze.seen.length)).toBeGreaterThanOrEqual(12);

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
  expect(await page.evaluate(() => window.ostatok.game.monument.ink)).toBe(1);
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
  for (let i = 1; i <= 3; i++) {
    await until(page, 'g.ready');
    await page.mouse.click(195, 420);
    await until(page, `g.rung === ${i}`);
  }
  // Полёт ускоряем, журнал смотрим в обычном темпе.
  await until(page, 'g.square.world === 1');
  await speed(page, 3);
  await until(page, 'g.scene === 7');
  await expect(page.locator('#journal')).toContainText('Наблюдателей: 1.', { timeout: 12_000 });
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
  // Квадрат сначала просто висит, через семь секунд перед глазами зовёт.
  const square = page.getByRole('button', { name: 'Чёрный квадрат' });
  await square.scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  expect(await page.locator('#prize .square').evaluate((e) => (e as unknown as SVGElement).style.transform)).toBe('');
  await expect(page.locator('#prize .hint span span').first()).toHaveText('Коснитесь его.', { timeout: 7000 });
  await shot(page, '7-prize-c-small-bottom');
  // Касание ведёт к созданию артов, вступление освобождает экран.
  await square.click();
  await page.waitForFunction(() => (window as unknown as { sup?: { state: string } }).sup?.state === 'look', null, { timeout: 6000 });
  await expect(page.locator('#prize')).toBeHidden();
  await expect(page.locator('#view')).toBeHidden();
  expect(errors).toEqual([]);
});

test('после четвёртого цвета ось чернеет, и только потом говорят про ключ', async ({ page }) => {
  await begin(page);
  await page.evaluate(() => {
    const g = window.ostatok.game as unknown as { go(n: number, s: number): void; yaw: number; take(c: number[]): void; monument: Game['monument'] };
    g.go(4, 3);
    [[0.87, 0.68, 0.13], [0.14, 0.31, 0.66], [0.76, 0.16, 0.12]].forEach((c, i) => (g.monument.paint(i, c as [number, number, number]), g.monument.setFill(i, 1)));
    window.ostatok.orientation.lookAt(g.yaw, 8);
    g.take([0.16, 0.47, 0.25]);
  });
  await until(page, "g.phase === 'fill'");
  expect(await page.evaluate(() => window.ostatok.game.monument.ink)).toBe(0);
  await until(page, "g.phase === 'axis'", 15_000);
  await until(page, 'g.monument.ink > 0.45');
  await shot(page, '4-axis-a-half');
  await expect(page.locator('#journal')).not.toContainText('Остался последний ключ');
  await until(page, 'g.monument.ink === 1');
  await shot(page, '4-axis-b-black');
  await until(page, 'g.scene === 5');
  await expect(page.locator('#journal')).toContainText('Остался последний ключ', { timeout: 10_000 });
  await page.evaluate(() => window.ostatok.game.go(4, 0));
  expect(await page.evaluate(() => window.ostatok.game.monument.ink)).toBe(0);
});

test('подсказки, «Пропустить» и почти неподвижная калибровка', async ({ page }) => {
  await begin(page);
  await speed(page, 6);
  await until(page, 'g.scene === 2');
  await page.evaluate(() => window.ostatok.game.go(4, 0));
  await expect(page.locator('#journal')).toContainText('Утро было тёплого цвета.', { timeout: 20_000 });
  await expect(page.locator('#journal')).toContainText('Покажите визору что-нибудь жёлтое.', { timeout: 20_000 });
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
  // Без касаний сцена ждёт и подсказывает.
  await expect(page.locator('#journal')).toContainText('Он ждёт.', { timeout: 20_000 });
  await expect(page.locator('#journal')).toContainText('Коснитесь его.', { timeout: 20_000 });
  expect(await page.evaluate(() => window.ostatok.game.scene)).toBe(6);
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
  await page.getByRole('button', { name: 'Включить визор' }).tap();
  await expect(page.locator('.fault')).toBeVisible({ timeout: 15_000 });
  await expect.poll(() => page.evaluate(() => !document.fullscreenElement)).toBe(true);
  await page.screenshot({ path: `${SHOTS}/0-fault.png` });
  await ctx.close();
});

test('iPhone: про иконку сказано в конце игры, с иконки не сказано', async ({ browser }) => {
  for (const icon of [false, true]) {
    const ctx = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 553 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await page.addInitScript((v) => Object.defineProperty(navigator, 'standalone', { value: v }), icon);
    await page.goto('/?test=1');
    await expect(page.locator('#entry')).not.toContainText('Домой');
    await page.getByRole('button', { name: 'Включить визор' }).tap();
    await page.waitForFunction(() => window.ostatok?.game.scene === 1);
    await page.evaluate(() => window.ostatok.game.go(7));
    await speed(page, 6);
    await expect(page.getByRole('button', { name: 'Чёрный квадрат' })).toBeVisible({ timeout: 15_000 });
    await expect(page.locator('#prize .home')).toHaveCount(icon ? 0 : 2);
    await page.locator('#prize').evaluate((e) => e.scrollTo(0, e.scrollHeight));
    await page.waitForTimeout(3300);
    await shot(page, `7-prize-iphone-${icon ? 'icon' : 'browser'}`);
    await ctx.close();
  }
  const manifest = await (await fetch('http://localhost:4180/arteffect.webmanifest')).json();
  for (const { src } of manifest.icons) expect((await fetch(`http://localhost:4180/${src}`)).headers.get('content-type')).toBe('image/png');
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
  await page.getByRole('button', { name: 'Включить визор' }).tap();
  await page.waitForFunction(() => window.ostatok?.game.scene === 1, null, { timeout: 15_000 });
  expect(await page.evaluate(() => document.fullscreenElement === document.documentElement)).toBe(true);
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
  expect(await page.evaluate(() => window.ostatok.game.gaze.seen.length)).toBeGreaterThanOrEqual(2);
  await page.locator('#debug').getByRole('button', { name: '6', exact: true }).tap();
  await until(page, 'g.scene === 6 && g.square.alpha > 0.5', 10_000);
  await page.screenshot({ path: `${SHOTS}/8-phone-debug.png` });
  expect(errors).toEqual([]);
  await browser.close();
});
