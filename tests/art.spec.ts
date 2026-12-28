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

/** Вступление уже пройдено: со старта сразу к созданию. fresh: окно в темноте игрок ещё не видел. */
async function begin(page: Page, fresh = false) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.addInitScript((seen) => {
    localStorage.setItem('arteffect-intro', '1');
    if (seen && !localStorage.getItem('arteffect-hints')) localStorage.setItem('arteffect-hints', '["look"]');
  }, !fresh);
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
  // Окно в темноте было только на входе.
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => (window as unknown as { sup: { glass: { wide: number } } }).sup.glass.wide)).toBe(1);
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

test('создание: фигура берёт главный цвет окна как есть, без палитры', async ({ page }) => {
  await begin(page);
  await until(page, "a.state === 'picture' && a.picture.settled");
  await page.waitForTimeout(300);
  // Перед камерой бирюзовая чашка на бежевой стене. Подменяем только кадр, путь цвета настоящий.
  const [x, y] = await page.evaluate(() => {
    interface F { visible: boolean; w: number; h: number; x: number; y: number; color: number[]; window: boolean }
    const w = window as unknown as { sup: { picture: { stack: F[]; aspect: number } }; figure: F };
    const { stack, aspect } = w.sup.picture;
    const f = (w.figure = stack.filter((s) => s.visible).sort((a, b) => b.w * b.h - a.w * a.h)[0]);
    const u = Math.min(innerWidth / Math.sqrt(aspect), innerHeight * Math.sqrt(aspect));
    const at = [f.x * u + innerWidth / 2, f.y * u + innerHeight / 2];
    const cup = document.createElement('canvas');
    const g = cup.getContext('2d')!;
    const draw = CanvasRenderingContext2D.prototype.drawImage as (...a: unknown[]) => void;
    CanvasRenderingContext2D.prototype.drawImage = function (this: CanvasRenderingContext2D, image: unknown, ...r: number[]) {
      if (image instanceof HTMLCanvasElement && r.length === 8 && image.width > 300) {
        [cup.width, cup.height] = [image.width, image.height];
        g.fillStyle = 'rgb(205,195,180)';
        g.fillRect(0, 0, cup.width, cup.height);
        g.fillStyle = 'rgb(30,170,170)';
        g.arc((at[0] / innerWidth) * cup.width, (at[1] / innerHeight) * cup.height, cup.width * 0.13, 0, 7);
        g.fill();
        image = cup;
      }
      draw.call(this, image, ...r);
    } as typeof CanvasRenderingContext2D.prototype.drawImage;
    return at;
  });
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForFunction(() => (window as unknown as { figure: { window: boolean } }).figure.window);
  await page.mouse.up();
  const color = await page.evaluate(() => (window as unknown as { figure: { color: number[] } }).figure.color);
  [30, 170, 170].forEach((v, i) => expect(Math.abs(color[i] - v), color.join()).toBeLessThan(5));
});

test('создание: просили подержать, а коснулись коротко', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('arteffect-hints', JSON.stringify(['look', 'more', 'less', 'tap', 'move', 'double', 'turn', 'fling'])));
  await begin(page);
  await until(page, "a.state === 'picture' && a.picture.settled");
  const last = page.locator('#journal p:not(.bye)').last();
  await expect(last).toHaveText('Подержите. Она ждёт цвета.');
  const [x, y] = await page.evaluate(() => {
    interface F { visible: boolean; w: number; h: number; x: number; y: number }
    const { stack, aspect } = (window as unknown as { sup: { picture: { stack: F[]; aspect: number } } }).sup.picture;
    const f = stack.filter((s) => s.visible).sort((a, b) => b.w * b.h - a.w * a.h)[0];
    const u = Math.min(innerWidth / Math.sqrt(aspect), innerHeight * Math.sqrt(aspect));
    return [f.x * u + innerWidth / 2, f.y * u + innerHeight / 2];
  });
  await page.mouse.click(x, y);
  await expect(last).toHaveText('Дольше. Не отпускайте.');
  await page.mouse.down();
  await expect(last).toHaveText('Отпустите. Она возьмёт цвет.');
  await page.mouse.up();
  await expect(last).toHaveText('Готово? Держите клавишу C.', { timeout: 5000 });
});

interface Glass { step: number; wide: number; asked: number }
const glass = (page: Page) => page.evaluate(() => ({ ...(window as unknown as { sup: { glass: Glass } }).sup.glass }));
/** Мышь поворачивает взгляд, пока окно ждёт. */
async function lookAround(page: Page) {
  await page.mouse.move(120, 300);
  await page.mouse.down();
  for (let i = 1; i <= 50; i++) {
    await page.mouse.move(120 + i * 12, 300);
    await page.waitForTimeout(20);
  }
  await page.mouse.up();
}

test('создание: окно раскрывается от неподвижности и сжимается от движения', async ({ page }) => {
  await begin(page, true);
  // Не осмотрелся: ничего не снимается.
  await page.waitForTimeout(4000);
  expect((await glass(page)).step).toBe(0);
  await lookAround(page);
  await until(page, 'a.glass.wide > 0.3', 6000);
  const wide = (await glass(page)).wide;
  await lookAround(page);
  expect((await glass(page)).wide).toBeLessThan(wide / 2);
  await shot(page, 'glass');
  expect(await art(page, (a) => a.state)).toBe('look');
  await until(page, "a.state === 'picture'", 8000);
  expect((await glass(page)).wide).toBeGreaterThan(0.98);
});

test('создание: мало форм, об этом сказано, и нужен другой вид', async ({ page }) => {
  await page.addInitScript(() => {
    const send = Worker.prototype.postMessage as (this: Worker, m: { id: number }, t?: Transferable[]) => void;
    let first = true;
    Worker.prototype.postMessage = function (this: Worker, m: { id: number }, t?: Transferable[]) {
      if (!first) return send.call(this, m, t);
      first = false;
      setTimeout(() => this.onmessage?.(new MessageEvent('message', { data: { id: m.id, ms: 1, shapes: [] } })), 50);
    } as typeof Worker.prototype.postMessage;
  });
  await begin(page);
  const last = page.locator('#journal p:not(.bye)').last();
  await expect(last).toHaveText('Здесь мало форм. Наведите на другое.', { timeout: 10_000 });
  await page.waitForTimeout(3500);
  expect((await glass(page)).step).toBe(0);
  await lookAround(page);
  await until(page, "a.state === 'picture'", 8000);
});
