import { expect, test, type Page } from '@playwright/test';
import type { Game } from '../src/game';
import type { Orientation } from '../src/input/orientation';
import type { TestYard } from '../src/input/testYard';

type Debug = { game: Game; orientation: Orientation; eye: TestYard };
const SHOTS = 'test-results/shots';
const run = <T, A = undefined>(page: Page, fn: (o: Debug, a: A) => T, a?: A) =>
  page.evaluate(([f, x]) => new Function('o', 'a', `return (${f})(o, a)`)((window as unknown as { ostatok: Debug }).ostatok, x) as T, [fn.toString(), a] as const);
const until = (page: Page, expr: string, timeout = 40_000) =>
  page.waitForFunction(`(() => { const g = window.ostatok.game; return ${expr}; })()`, null, { timeout });

/** Сразу у чёрного квадрата, взгляд на него. */
async function square(page: Page, mood: TestYard['mood']) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Включить прибор' }).click();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1);
  await page.waitForTimeout(400);
  const yaw = await run(page, (o, m) => {
    o.eye.mood = m;
    o.game.go(5);
    o.game.go(6);
    const y = (o.game as unknown as { yaw: number }).yaw;
    o.orientation.lookAt(y, 7);
    return y;
  }, mood);
  return { errors, yaw };
}
const tap = (page: Page, x = 195, y = 390) => page.mouse.click(x, y);
const layout = (page: Page) => run(page, (o) => o.game.planes.layout.map((p) => ({ ...p })));

for (const mood of ['full', 'plain', 'dark'] as const)
  test(`финал: три касания, двор ${mood}`, async ({ page }) => {
    const { errors, yaw } = await square(page, mood);
    const shot = (name: string) => page.screenshot({ path: `${SHOTS}/6-${mood}-${name}.png` });
    const journal = page.locator('#journal');

    // Покой: квадрат молчит, касание не засчитывается.
    await until(page, 'g.t > 3.2');
    await tap(page);
    await page.waitForTimeout(120);
    await shot('a-rest');
    expect(await run(page, (o) => o.game.rung)).toBe(0);
    await until(page, 'g.ready');
    // Мимо квадрата: не считается.
    await tap(page, 60, 700);
    await page.waitForTimeout(100);
    expect(await run(page, (o) => o.game.rung)).toBe(0);

    // Первое касание. Двадцать быстрых нажатий: засчитано одно.
    await tap(page, 240, 340);
    await page.waitForTimeout(250);
    await shot('b-touch1-wave');
    for (let i = 0; i < 20; i++) await tap(page, 150 + i * 4, 380);
    expect(await run(page, (o) => o.game.rung)).toBe(1);
    await expect(journal).toContainText('Предметов нет.', { timeout: 8000 });
    await until(page, 'g.rungT > 4');
    await shot('c-touch1');
    const good = async () => {
      const l = await layout(page);
      expect(l.length).toBeGreaterThanOrEqual(10);
      expect(l.length).toBeLessThanOrEqual(14);
      expect(new Set(l.map((p) => p.color)).size, 'все цвета, чёрный и серый').toBe(6);
      expect(l.reduce((s, p) => s + p.w * p.h, 0), 'белого не меньше 40%').toBeLessThan(0.6);
      return l;
    };
    const before = await good();
    // Повернулись: плоскости перестроились.
    await run(page, (o, y) => o.orientation.lookAt(y + 14, 4), yaw);
    await page.waitForTimeout(1800);
    await shot('d-touch1-turned');
    expect(JSON.stringify(await good())).not.toBe(JSON.stringify(before));
    await run(page, (o, y) => o.orientation.lookAt(y, 7), yaw);
    await page.waitForTimeout(700);

    // Второе касание
    await until(page, 'g.ready');
    await tap(page);
    await page.waitForTimeout(350);
    await shot('e-touch2-flow');
    await expect(journal).toContainText('Есть только отношения между ними.', { timeout: 8000 });
    await until(page, 'g.rungT > 3.5');
    await shot('f-touch2');
    expect((await layout(page)).map((p) => p.color)).toEqual([0, 1, 2, 3]);

    // Третье касание: такт черноты, потом весь экран
    await until(page, 'g.ready');
    await tap(page);
    await until(page, 'g.rungT > 1.6');
    await shot('g-touch3-freeze');
    await until(page, 'g.square.world > 0.3');
    await shot('h-world-opens');
    await until(page, 'g.square.world === 1 && g.rungT > 4.6');
    await shot('i-world');
    await good();
    await run(page, (o, y) => o.orientation.lookAt(y - 30, 2), yaw);
    await page.waitForTimeout(1300);
    await shot('j-world-turned');
    await good();
    await run(page, (o, y) => o.orientation.lookAt(y, 7), yaw);
    await until(page, 'g.square.world < 0.6 && g.rungT > 6.5');
    await shot('k-world-closes');
    await until(page, 'g.rungT > 11');
    await shot('l-flight');
    await run(page, (o) => void (o.game.timeScale = 3));
    await until(page, 'g.scene === 7');
    await expect(journal).toContainText('Предметов: 0.', { timeout: 8000 });
    await expect(journal).toContainText('Наблюдателей: 1.', { timeout: 8000 });
    await run(page, (o) => void (o.game.timeScale = 0));
    await page.waitForTimeout(200);
    await shot('m-pixel');
    expect(errors).toEqual([]);
  });

test('финал: частота кадров, подсказки, вторая попытка после «Повторить»', async ({ page }) => {
  const { errors, yaw } = await square(page, 'full');
  await until(page, 'g.ready');
  const beats = await run(page, (o) => o.game.square.breath);
  expect(Math.abs(beats)).toBeLessThan(0.02);
  // Потеряли из виду
  await run(page, (o, y) => o.orientation.lookAt(y - 90, 7), yaw);
  await expect(page.locator('#journal')).toContainText('Он правее.', { timeout: 12_000 });
  await run(page, (o, y) => o.orientation.lookAt(y, 7), yaw);
  await page.waitForTimeout(500);
  /** Самые долгие кадры за время, пока идёт сцена. */
  const frames = (ms: number) =>
    page.evaluate(async (d) => {
      const g = (window as unknown as { ostatok: Debug }).ostatok.game;
      const gaps: number[] = [];
      let cost = 0;
      let last = performance.now();
      const end = last + d;
      while (last < end) {
        const now = await new Promise<number>((r) => requestAnimationFrame(() => r(performance.now())));
        gaps.push(now - last);
        cost = Math.max(cost, g.planes.cost);
        last = now;
      }
      gaps.sort((a, b) => a - b);
      return { fps: 1000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length), slow: gaps[Math.floor(gaps.length * 0.95)], cost };
    }, ms);
  await tap(page);
  const first = await frames(4000);
  await until(page, 'g.ready');
  await tap(page);
  await until(page, 'g.ready');
  await tap(page);
  await until(page, 'g.square.world === 1');
  const world = await frames(3000);
  console.log('кадры:', JSON.stringify({ first, world }));
  expect(first.fps).toBeGreaterThan(30);
  expect(world.fps).toBeGreaterThan(30);

  // Повторный проход: ничего не осталось от прошлого.
  await run(page, (o) => void o.game.go(1));
  await page.waitForTimeout(300);
  const left = await run(page, (o) => [o.game.square.group.visible, o.game.planes.layout.length, o.game.gaze.seen.length]);
  expect(left[0]).toBe(false);
  expect(left[1]).toBe(0);
  expect(errors).toEqual([]);
});
