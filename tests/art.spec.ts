import { expect, test, type Page } from '@playwright/test';

interface Art {
  state: string;
  picture: { settled: boolean; count: number } | null;
  hang: { stage: string; fold: number; hung: number } | null;
  sound: { playing: boolean };
}
const SHOTS = 'test-results/shots';
const shot = (page: Page, name: string) => page.screenshot({ path: `${SHOTS}/8-${name}.png` });
const until = (page: Page, expr: string, timeout = 20_000) =>
  page.waitForFunction(`(() => { const a = window.sup; return !!a && (${expr}); })()`, null, { timeout });
const art = <T>(page: Page, fn: (a: Art) => T) => page.evaluate(`(${fn.toString()})(window.sup)`) as Promise<T>;

/** Вступление уже пройдено: со старта сразу к созданию. */
async function begin(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.addInitScript(() => localStorage.setItem('arteffect-intro', '1'));
  await page.goto('/?test=1');
  await expect(page.getByRole('button', { name: 'Пройти вступление' })).toBeVisible();
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await until(page, "a.state === 'look'");
  return errors;
}
/** Клавиша C вместо ладони. */
async function toSpace(page: Page) {
  await until(page, "a.state === 'picture' && a.picture.settled");
  await page.waitForTimeout(300);
  await page.keyboard.down('c');
  await until(page, "a.state === 'done'");
  await page.keyboard.up('c');
  await until(page, "a.state === 'space' && a.hang.time > 1");
}

test('создание: картина, ладонь, место, возврат и следующий арт', async ({ page }) => {
  const errors = await begin(page);
  const journal = page.locator('#journal');
  await expect(journal).toContainText('Поверните мышью и замрите.');
  await until(page, "a.state === 'picture' && a.picture.settled");
  expect(await art(page, (a) => a.picture!.count)).toBe(9);
  await expect(journal).toContainText('Стрелка вправо. Их станет больше.');
  await expect(page.locator('#hud')).toHaveClass(/paper/);
  await shot(page, 'picture');

  await toSpace(page);
  await expect(journal).toHaveText('Выберите место. Нажмите.');
  await shot(page, 'place');
  await page.mouse.click(195, 420);
  await until(page, "a.hang.stage === 'hang'");
  await page.waitForTimeout(1200);
  await shot(page, 'space');

  // Отпустили раньше времени: арт раскрывается обратно.
  await page.keyboard.down('c');
  await until(page, 'a.hang.fold > 0.4');
  await page.keyboard.up('c');
  await until(page, "a.hang.stage === 'hang' && a.hang.fold === 0");
  expect(await art(page, (a) => a.sound.playing)).toBe(true);

  await expect(journal).toHaveText('Клавиша C закроет её.', { timeout: 26_000 });
  await page.keyboard.down('c');
  await until(page, "a.hang.stage === 'shut'");
  await expect(journal).toHaveText('Отпустите клавишу.');
  await shot(page, 'shut');
  await page.keyboard.up('c');
  await until(page, "a.hang?.stage === 'away'");
  await until(page, "a.state === 'look'", 5000);
  expect(await art(page, (a) => a.sound.playing)).toBe(false);
  await expect(journal).toContainText('Поверните мышью и замрите.');

  // Второй арт проходит так же.
  await toSpace(page);
  expect(errors).toEqual([]);
});

test('создание: «Пройти вступление» начинает сначала', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('arteffect-intro', '1'));
  await page.goto('/?test=1');
  await page.getByRole('button', { name: 'Пройти вступление' }).click();
  await page.waitForFunction(() => window.ostatok?.game.scene === 1);
});

test('создание: переключатели вибрации iPhone лежат на квадрате и пластинах', async ({ browser }) => {
  const ctx = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 664 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    delete (Navigator.prototype as unknown as { vibrate?: unknown }).vibrate;
    if (!('switch' in HTMLInputElement.prototype)) Object.defineProperty(HTMLInputElement.prototype, 'switch', { value: true });
    const w = window as unknown as { felt: number };
    w.felt = 0;
    addEventListener('change', () => w.felt++, true);
  });
  await begin(page);
  await toSpace(page);
  const felt = () => page.evaluate(() => (window as unknown as { felt: number }).felt);
  const shown = page.locator('#art-pads input:not([hidden])');
  await expect(shown).toHaveCount(1);
  await page.touchscreen.tap(195, 332);
  await expect.poll(felt).toBe(1);
  await until(page, "a.hang.stage === 'hang'");
  await expect(shown).toHaveCount(9);
  await page.touchscreen.tap(195, 332);
  await expect.poll(felt).toBe(2);
  // Под ладонью отзываться нечему.
  await page.waitForTimeout(400);
  await page.keyboard.down('c');
  await until(page, 'a.hang.fold > 0.2');
  await expect(shown).toHaveCount(0);
  await page.keyboard.up('c');
  await ctx.close();
});

test('создание: телефон почти лежит, арт снова картина на белом', async ({ page }) => {
  const errors = await begin(page);
  await toSpace(page);
  await page.mouse.click(195, 420);
  await until(page, "a.hang.stage === 'hang' && a.hang.hung > 1");
  // Мышь ведёт взгляд: вниз под ноги и обратно. Ведём по краю, мимо пластин.
  const look = async (from: number, to: number) => {
    await page.mouse.move(368, from);
    await page.mouse.down();
    await page.mouse.move(368, to, { steps: 12 });
    await page.mouse.up();
  };
  await look(770, 20);
  await look(770, 20);
  await until(page, 'a.hang.lay === 1 && a.hang.white === 1', 5000);
  await page.waitForTimeout(400);
  await shot(page, 'sheet');
  await expect(page.locator('#hud')).toHaveClass(/paper/);
  // На листе ладонь не складывает: телефон могли положить на стол.
  await page.keyboard.down('c');
  await page.waitForTimeout(2200);
  expect(await art(page, (a) => a.hang!.fold)).toBe(0);
  expect(await art(page, (a) => a.sound.playing)).toBe(true);
  await page.keyboard.up('c');
  await look(20, 770);
  await look(20, 770);
  await until(page, "a.hang.lay === 0 && a.hang.stage === 'hang'", 5000);
  expect(errors).toEqual([]);
});
