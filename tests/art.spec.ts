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
