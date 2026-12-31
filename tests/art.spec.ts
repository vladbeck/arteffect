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

  // Одна подсказка о правке, потом о ладони. Пока открыто меню, о правке молчит.
  await expect(journal).toHaveText('Два нажатия на фигуру: другая форма.', { timeout: 40_000 });
  await page.evaluate(() => { (window as any).sup.save.open = true; });
  await expect(journal).toHaveText('');
  await page.evaluate(() => { (window as any).sup.save.open = false; });
  await expect(journal).toHaveText('Два нажатия на фигуру: другая форма.');
  await expect(journal).toHaveText('Новая картина? Держите клавишу C.', { timeout: 20_000 });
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

test('создание: ссылка ?art пропускает вступление и ничего не запоминает', async ({ page }) => {
  await page.goto('/?test=1&art');
  await expect(page.getByRole('button', { name: 'Пройти вступление' })).toBeVisible();
  await page.getByRole('button', { name: 'Включить визор' }).click();
  await until(page, "a.state === 'look'");
  expect(await page.evaluate(() => localStorage.getItem('arteffect-intro'))).toBeNull();
  await page.goto('/?test=1');
  await expect(page.getByRole('button', { name: 'Включить визор' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Пройти вступление' })).toHaveCount(0);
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
  await page.addInitScript(() => localStorage.setItem('arteffect-hints', JSON.stringify(['look', 'more', 'less', 'tap', 'move', 'double', 'turn', 'size', 'pull', 'fling'])));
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

test('создание: второй палец меняет размер и пропорции, и они переходят в мир', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('arteffect-hints', JSON.stringify(['look', 'more', 'less', 'tap', 'move', 'double', 'turn', 'fling', 'hold'])));
  const errors = await begin(page);
  await until(page, "a.state === 'picture' && a.picture.settled");
  const last = page.locator('#journal p:not(.bye)').last();
  await expect(last).toHaveText('Shift и колесо: другой размер.');
  /**
   * Два пальца на самой большой подходящей фигуре. Места пальцев в точках экрана от её середины, x вдоль неё, y поперёк.
   * half: первые места в долях половины фигуры, а не в точках.
   */
  const fingers = (forms: string[], a0: number[], b0: number[], a1: number[], b1: number[], half = false) => page.evaluate(({ forms, a0, b0, a1, b1, half }) => {
    interface F { index: number; form: string; visible: boolean; w: number; h: number; x: number; y: number; tx: number; ty: number; ta: number }
    interface Plate { id: number; form: string; poly: number[][] }
    const { picture } = (window as unknown as { sup: { picture: { stack: F[]; aspect: number; hit: (x: number, y: number, m: number) => F; plates: () => Plate[] } } }).sup;
    const stage = document.getElementById('art')!, r = stage.getBoundingClientRect(), u = Math.min(r.width / Math.sqrt(picture.aspect), r.height * Math.sqrt(picture.aspect));
    const place = (f: F, [x, y]: number[]) => { const q = (f.ta * Math.PI) / 180, c = Math.cos(q), s = Math.sin(q); return [f.x * u + x * c - y * s, f.y * u + x * s + y * c]; };
    const start = (f: F, p: number[]) => place(f, half ? [(p[0] * f.w * u) / 2, (p[1] * f.h * u) / 2] : p);
    const f = picture.stack.filter((s) => { const p = start(s, a0); return s.visible && forms.includes(s.form) && picture.hit(p[0] / u, p[1] / u, 0) === s; }).sort((a, b) => b.w * b.h - a.w * a.h)[0];
    const was = { w: f.w, h: f.h, ta: f.ta }, sizes = [f.w * f.h];
    const send = (type: string, id: number, [x, y]: number[]) => stage.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: x + r.left + r.width / 2, clientY: y + r.top + r.height / 2, button: 0, bubbles: true }));
    const from = [start(f, a0), start(f, b0)], to = half ? [a1, b1].map((d, i) => { const o = place(f, [0, 0]), p = place(f, d); return [from[i][0] + p[0] - o[0], from[i][1] + p[1] - o[1]]; }) : [place(f, a1), place(f, b1)];
    send('pointerdown', 1, from[0]); send('pointerdown', 2, from[1]);
    for (let i = 1; i <= 40; i++) { for (const n of [0, 1]) send('pointermove', n + 1, [0, 1].map((k) => from[n][k] + ((to[n][k] - from[n][k]) * i) / 40)); sizes.push(f.w * f.h); }
    // Фигура осталась под первым пальцем и после того, как второй ушёл.
    const left = [f.tx, f.ty];
    send('pointerup', 2, to[1]); send('pointermove', 1, to[0]);
    const slip = Math.hypot(f.tx - left[0], f.ty - left[1]) * u;
    send('pointerup', 1, to[0]);
    const plate = picture.plates().find((p) => p.id === f.index)!, edges = plate.poly.map((p, i) => { const n = plate.poly[(i + 1) % plate.poly.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]); });
    return { form: f.form, w: f.w / was.w, h: f.h / was.h, dw: (f.w - was.w) * u, dh: (f.h - was.h) * u, turned: f.ta - was.ta, slip, long: Math.max(f.w, f.h), short: Math.min(f.w, f.h), area: f.w * f.h, points: Math.max(f.w, f.h) * u, plate: Math.max(...edges), jump: Math.max(...sizes.slice(1).map((s, i) => Math.abs(s / sizes[i] - 1))) };
  }, { forms, a0, b0, a1, b1, half });
  const flat = ['rect', 'strip'], O = [0, 0];

  // Второй палец в стороне, пусть даже ровно вдоль фигуры: поворот без размера.
  const turn = await fingers(flat, O, [300, 0], O, [230, 193]);
  expect([turn.w, turn.h]).toEqual([1, 1]);
  expect(turn.turned).toBeCloseTo(40, 0);
  // Свели на 30%, из них 12% ушло на порог: меняется целиком.
  const small = await fingers(flat, O, [300, 0], O, [210, 0]);
  expect(small.w).toBeGreaterThan(0.72);
  expect(small.w).toBeLessThan(0.86);
  expect(small.h).toBeCloseTo(small.w, 6);
  expect(small.jump).toBeLessThan(0.03);

  // Размер освоен: следом просят вытянуть.
  await expect(last).toHaveText('Alt и колесо: длиннее или короче.', { timeout: 5000 });
  // Оба пальца на фигуре: каждая сторона идёт за своим движением, минус 8 точек порога, угол стоит.
  const wide = await fingers(flat, [-0.5, -0.5], [0.5, 0.5], [-14, 0], [14, 0], true);
  expect(wide.dw).toBeCloseTo(20, 0);
  expect(wide.h).toBe(1);
  expect(wide.turned).toBe(0);
  expect(wide.slip).toBeLessThan(0.01);
  const both = await fingers(flat, [-0.5, -0.5], [0.5, 0.5], [6, -10], [-10, 14], true);
  expect(both.dw).toBeCloseTo(-8, 0);
  expect(both.dh).toBeCloseTo(16, 0);
  const wedge = await fingers(['tri'], [-0.3, 0.2], [0.3, 0.2], [-20, 0], [20, 0], true);
  expect(wedge.dw * 1.2).toBeCloseTo(32, 0);
  expect(wedge.h).toBe(1);
  await expect(last).toHaveText('Готово? Держите клавишу C.', { timeout: 5000 });

  // Пределы.
  for (const [x, y] of [[900, 0], [900, 900], [0, 900]]) {
    const big = await fingers(flat, [-0.4, -0.4], [0.4, 0.4], [-x, -y], [x, y], true);
    expect(big.long).toBeLessThanOrEqual(0.9001);
    expect(big.area).toBeLessThanOrEqual(0.3501);
  }
  const thin = await fingers(flat, [0, -0.5], [0, 0.5], [0, 0], [0, -1], true);
  expect(thin.h).toBe(1);
  expect(thin.plate).toBeCloseTo(thin.long, 6);
  expect((await fingers(flat, O, [400, 0], O, [1, 0])).points).toBeGreaterThanOrEqual(47.9);
  expect(errors).toEqual([]);
});

test('создание: прямоугольный треугольник от двойного тапа, страница под пальцем не едет', async ({ page }) => {
  const errors = await begin(page);
  await until(page, "a.state === 'picture' && a.picture.settled");
  const r = await page.evaluate(() => {
    interface F { index: number; form: string; visible: boolean; w: number; h: number; next: () => void }
    interface Plate { id: number; form: string; poly: number[][] }
    const { picture } = (window as unknown as { sup: { picture: { stack: F[]; plates: () => Plate[]; voice: (f: F) => { form: string } } } }).sup;
    const f = picture.stack.find((s) => s.visible && s.form === 'tri')!;
    const area = (p: number[][]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
    const plate = () => picture.plates().find((p) => p.id === f.index)!;
    const before = area(plate().poly);
    f.next();
    const { poly, form } = plate(), [a, b, c] = poly, dot = (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1]);
    const got = { form: f.form, plate: form, voice: picture.voice(f).form, points: poly.length, dot, area: area(poly) / before };
    f.next();
    // Палец на холсте, мимо переключателей.
    const sheet = document.getElementById('sheet')!;
    const send = (type: string, y: number) => { const t = new Touch({ identifier: 1, target: sheet, clientX: 100, clientY: y }); return !sheet.dispatchEvent(new TouchEvent(type, { touches: [t], changedTouches: [t], bubbles: true, cancelable: true })); };
    return { ...got, after: f.form, touch: [send('touchstart', 100), send('touchmove', 102), send('touchmove', 106)] };
  });
  expect(r).toMatchObject({ form: 'right', plate: 'tri', voice: 'tri', points: 3, after: 'circle' });
  expect(r.dot).toBeCloseTo(0, 6);
  expect(r.area).toBeCloseTo(1, 6);
  // Лёгкая дрожь остаётся касанием, движение забирает игра.
  expect(r.touch).toEqual([false, false, true]);
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test('создание: кручение не засчитывает шаг с размером', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('arteffect-hints', JSON.stringify(['look', 'more', 'less', 'tap', 'move', 'double'])));
  const errors = await begin(page);
  await until(page, "a.state === 'picture' && a.picture.settled");
  const last = page.locator('#journal p:not(.bye)').last();
  await expect(last).toHaveText('Колесо над фигурой повернёт её.');
  /** Второй палец в стороне: угол и расстояние от середины фигуры. */
  const finger = (type: string, id: number, far = 0, deg = 0) => page.evaluate(({ type, id, far, deg }) => {
    interface F { visible: boolean; w: number; h: number; x: number; y: number }
    const w = window as unknown as { spot?: number[]; sup: { picture: { stack: F[]; aspect: number; hit: (x: number, y: number, m: number) => F } } }, { picture } = w.sup;
    const stage = document.getElementById('art')!, r = stage.getBoundingClientRect(), u = Math.min(r.width / Math.sqrt(picture.aspect), r.height * Math.sqrt(picture.aspect));
    if (!w.spot) {
      const f = picture.stack.filter((s) => s.visible && picture.hit(s.x, s.y, 0) === s).sort((a, b) => b.w * b.h - a.w * a.h)[0];
      w.spot = [f.x * u + r.left + r.width / 2, f.y * u + r.top + r.height / 2];
    }
    const q = (deg * Math.PI) / 180;
    stage.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: w.spot[0] + far * Math.cos(q), clientY: w.spot[1] + far * Math.sin(q), button: 0, bubbles: true }));
  }, { type, id, far, deg });
  await finger('pointerdown', 1);
  await finger('pointerdown', 2, 260, 0);
  // Крутят долго, и расстояние гуляет от 260 до 420 точек.
  for (let i = 1; i <= 60; i++) { await finger('pointermove', 2, 260 + 160 * Math.sin(i / 8) ** 2, i * 3); await page.waitForTimeout(40); }
  await finger('pointerup', 2); await finger('pointerup', 1);
  await expect(last).toHaveText('Shift и колесо: другой размер.');
  await page.waitForTimeout(1200);
  await expect(last).toHaveText('Shift и колесо: другой размер.');
  // Новый жест: теперь засчитано.
  await finger('pointerdown', 1);
  await finger('pointerdown', 2, 260, 0);
  for (let i = 1; i <= 20; i++) await finger('pointermove', 2, 260 + 10 * i, 0);
  await finger('pointerup', 2); await finger('pointerup', 1);
  await expect(last).toHaveText('Alt и колесо: длиннее или короче.', { timeout: 5000 });
  expect(errors).toEqual([]);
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

interface Sent { type: string; size: number }
type Kept = { sent: Sent[]; sup: { hang: { stage: string }; save: { open: boolean; busy: unknown; made: { space: { video: Blob | null; image: Blob } | null; sheet: { video: Blob | null; image: Blob } | null } } } };
/** Системное меню подменено: запоминает файлы, первый раз его «закрывают». */
async function hung(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as Kept;
    w.sent = [];
    navigator.canShare = () => true;
    navigator.share = async (d) => {
      const f = d!.files![0];
      w.sent.push({ type: f.type, size: f.size });
      if (w.sent.length === 1) throw new DOMException('closed', 'AbortError');
    };
  });
  const errors = await begin(page);
  await toSpace(page);
  await page.mouse.click(195, 420);
  await until(page, "a.hang.stage === 'hang'");
  return errors;
}
/** Касание мимо фигур: верх экрана, там только небо. */
const free = (page: Page) => page.mouse.click(195, 40);
/** Мышь ведёт взгляд под ноги (на лист) или обратно, по краю, мимо пластин. */
async function tip(page: Page, down: boolean) {
  for (let i = 0; i < 2; i++) {
    await page.mouse.move(368, down ? 770 : 20);
    await page.mouse.down();
    await page.mouse.move(368, down ? 20 : 500, { steps: 12 });
    await page.mouse.up();
  }
  await until(page, down ? 'a.hang.lay === 1' : 'a.hang.lay === 0', 6000);
}

test('создание: телефон подняли со стола, арт не складывается, пока камера не открылась', async ({ page }) => {
  const errors = await hung(page);
  await until(page, 'a.hang.hung > 2');
  await tip(page, true);
  // Лежит на столе: камера закрыта. Подняли, а она всё ещё закрыта.
  await page.keyboard.down('c');
  await page.waitForTimeout(2000);
  await tip(page, false);
  await page.waitForTimeout(2500);
  expect(await page.evaluate("[sup.hang.stage, sup.hang.fold]")).toEqual(['hang', 0]);
  // Мелькнул свет и снова темно: ещё не ладонь.
  await page.keyboard.up('c');
  await page.waitForTimeout(300);
  await page.keyboard.down('c');
  await page.waitForTimeout(2200);
  expect(await page.evaluate("[sup.hang.stage, sup.hang.fold]")).toEqual(['hang', 0]);
  // Камера открыта: ладонь снова складывает арт.
  await page.keyboard.up('c');
  await page.waitForTimeout(1500);
  await page.keyboard.down('c');
  await until(page, "a.hang.stage === 'shut'", 6000);
  await page.keyboard.up('c');
  expect(errors).toEqual([]);
});

test('создание: висящий арт можно править, пластина едет за пальцем и меняет форму', async ({ page }) => {
  const errors = await hung(page);
  await until(page, 'a.hang.hung > 2');
  type Art = { picture: { figures: { index: number; form: string; tx: number; ty: number }[] }; hang: { yaw: number; editing: boolean; find(x: number, y: number, l: unknown): { id: number } | null }; lens(): unknown; save: { edits: number } };
  const figure = (id: number) => page.evaluate((id) => { const { index, form, tx, ty } = (window as unknown as { sup: Art }).sup.picture.figures[id]; return { index, form, tx, ty }; }, id);
  const under = (x: number, y: number) => page.evaluate(([x, y]) => { const a = (window as unknown as { sup: Art }).sup, r = document.getElementById('art')!.getBoundingClientRect(); return a.hang.find(x - r.left, y - r.top, a.lens())?.id ?? null; }, [x, y]);
  /** Точка, где пластина видна с запасом. */
  const spot = async (id: number) => {
    for (let y = 100; y < 760; y += 30) for (let x = 24; x < 370; x += 24) if ((await Promise.all([[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9]].map(([u, v]) => under(x + u, y + v)))).every((v) => v === id)) return [x, y];
    throw new Error('пластины не видно');
  };
  // Быстро потянули: движется весь арт.
  const yaw = () => page.evaluate(() => (window as unknown as { sup: Art }).sup.hang.yaw), before = await yaw(), still = await figure(1);
  let [x, y] = await spot(1);
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 50, y, { steps: 5 }); await page.mouse.up();
  expect(Math.abs((await yaw()) - before)).toBeGreaterThan(0.02);
  expect(await figure(1)).toEqual(still);
  // Подержали: только пластина, и она под пальцем.
  [x, y] = await spot(1);
  const turned = await yaw();
  await page.mouse.move(x, y); await page.mouse.down(); await page.waitForTimeout(650);
  await page.mouse.move(x + 70, y - 90, { steps: 8 }); await page.waitForTimeout(900);
  const at = await figure(1);
  expect(at.tx).toBeGreaterThan(still.tx + 0.03);
  expect(at.ty).toBeLessThan(still.ty - 0.03);
  expect(await yaw()).toBe(turned);
  await page.mouse.up();
  await until(page, '!a.hang.editing && a.save.edits === 1');
  // Два касания: другая форма на том же месте.
  await page.waitForTimeout(1200);
  [x, y] = await spot(2);
  const was = await figure(2);
  await page.mouse.dblclick(x, y, { delay: 40 });
  await until(page, '!a.hang.editing && a.save.edits === 2');
  const now = await figure(2);
  expect(now.form).not.toBe(was.form);
  // Сделал без просьбы: подсказывать больше нечего.
  expect(JSON.parse(await page.evaluate(() => localStorage.getItem('arteffect-hints') ?? '[]'))).toEqual(expect.arrayContaining(['shift', 'reshape']));
  expect([now.tx, now.ty]).toEqual([was.tx, was.ty]);
  expect(errors).toEqual([]);
});

test('создание: подсказки о правке чередуются и уходят, когда жест сделан', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const errors = await hung(page), journal = page.locator('#journal');
  const at = (s: number) => page.evaluate((s) => { (window as any).sup.hang.seen = s; }, s);
  await until(page, 'a.hang.hung > 2');
  await page.evaluate(() => (window as any).sup.learned.add('menu').add('shift next'));
  await at(23);
  // Очередь сдвига. Строка помещается на узком экране.
  await expect(journal).toHaveText('Подержите фигуру и тяните.');
  expect(await page.evaluate(() => localStorage.getItem('arteffect-hints'))).not.toContain('shift next');
  await page.evaluate(() => { const { learned } = (window as any).sup; learned.add('shift'); });
  await expect(journal).toHaveText('');
  // В этом арте о другом жесте уже не говорим.
  await at(24); await page.waitForTimeout(500);
  await expect(journal).toHaveText('');
  await at(34);
  await expect(journal).toHaveText('Новая картина? Держите клавишу C.');
  expect(errors).toEqual([]);
});

test('создание: арт сохраняется из мира и с листа, видео со звуком и картинка', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = await hung(page);
  const lines = page.locator('#save .line');
  // Чисто, пока не коснулись пустого места. О касании говорит подсказка.
  await expect(page.locator('#journal')).toHaveText('Нажмите на пустое место.', { timeout: 16_000 });
  await expect(lines).toHaveCount(0);
  await free(page);
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);
  await expect(page.locator('#journal')).toHaveText('');
  await free(page);
  await expect(lines).toHaveCount(0);
  // Фигура меню не открывает.
  await page.mouse.click(195, 420);
  await page.waitForTimeout(200);
  await expect(lines).toHaveCount(0);
  // На листе то же. Поворот меню не трогает.
  await tip(page, true);
  await expect(lines).toHaveCount(0);
  await free(page);
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);
  expect((await lines.first().boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await expect(lines.first()).toHaveCSS('color', 'rgb(20, 19, 18)');
  await tip(page, false);
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);

  await lines.first().click();
  await expect(page.locator('#save .scale')).toBeVisible();
  // Шкалу касанием не спрятать, готовое появляется само, и вот его уже можно убрать.
  await free(page);
  await expect(page.locator('#save .scale')).toBeVisible();
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Спрятать жителей', 'Выключить музыку'], { timeout: 60_000 });
  await free(page);
  await expect(page.locator('#save')).toBeHidden();
  await free(page);
  // Повернули: готовое видно и здесь, пока не открыли меню отправки.
  await tip(page, true);
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Спрятать жителей', 'Выключить музыку'], { timeout: 60_000 });
  await lines.nth(0).click();
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);
  await lines.first().click();
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Спрятать жителей', 'Выключить музыку'], { timeout: 60_000 });
  await lines.nth(1).click();
  await lines.nth(0).click();
  // Вернулись в мир: там его готовый ролик, можно отправить ещё раз.
  await tip(page, false);
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Спрятать жителей', 'Выключить музыку']);
  await lines.nth(0).click();
  // Без жителей ролик другой: снова «Сохранить». Передумал: прежний на месте.
  await lines.nth(2).click();
  await free(page);
  await expect(lines).toHaveText(['Сохранить', 'Позвать жителей', 'Выключить музыку']);
  await lines.nth(1).click();
  await free(page);
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Спрятать жителей', 'Выключить музыку']);

  const look = () => page.evaluate(async () => {
    const w = window as unknown as Kept, { space, sheet } = w.sup.save.made;
    const about = async (m: { video: Blob | null; image: Blob }) => {
      const v = document.createElement('video');
      v.muted = true;
      v.src = URL.createObjectURL(m.video!);
      await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = no; });
      const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
      const corner = async (at: number) => {
        v.currentTime = at;
        await new Promise((r) => (v.onseeked = r));
        c.drawImage(v, 0, 0, 300, 150);
        const px = (x: number, y: number) => [...c.getImageData(x, y, 1, 1).data].slice(0, 3);
        return { corner: px(20, 75), middle: px(150, 75) };
      };
      const sound = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(await m.video!.arrayBuffer());
      const d = sound.getChannelData(0), loud = (a: number, b: number) => Math.max(...d.slice(a * 48000, b * 48000).map(Math.abs));
      const png = await createImageBitmap(m.image);
      return { size: [v.videoWidth, v.videoHeight, png.width, png.height], video: v.duration, audio: sound.duration, middle: loud(5, 7), strike: loud(v.duration - 2.88, v.duration - 2.38), end: loud(v.duration - 0.04, v.duration - 0.02), first: await corner(0), last: await corner(v.duration - 0.18) };
    };
    return { sent: w.sent, space: await about(space!), sheet: await about(sheet!) };
  });
  const got = await look();
  expect(got.sent.map((s) => s.type)).toEqual(['video/mp4', 'image/png', 'video/mp4', 'video/mp4']);
  expect(got.sent[3].size).toBe(got.sent[0].size);
  for (const m of [got.space, got.sheet]) {
    expect(m.size).toEqual([1080, 1920, 1080, 1920]);
    // С длинным гостем на два такта дольше.
    expect(Math.min(Math.abs(m.video - 24.47), Math.abs(m.video - 28.91))).toBeLessThan(0.05);
    expect(Math.abs(m.video - m.audio)).toBeLessThan(0.035);
    expect(m.middle).toBeGreaterThan(0.03);
    expect(m.strike).toBeGreaterThan(0.01);
    expect(m.end).toBeLessThan(0.002);
    // Конец одинаковый: чёрный квадрат на белом.
    expect(Math.min(...m.last.corner)).toBeGreaterThan(200);
    expect(Math.max(...m.last.middle)).toBeLessThan(40);
  }
  // На листе кадра места нет с первой секунды.
  expect(Math.min(...got.sheet.first.corner)).toBeGreaterThan(200);
  expect(Math.min(...got.space.first.corner)).toBeLessThan(200);
  // Оба начинаются с чёрного квадрата.
  for (const m of [got.space, got.sheet]) expect(Math.max(...m.first.middle)).toBeLessThan(40);

  // Спрятали: ролик прежний, короткий.
  await lines.nth(2).click();
  await free(page);
  await lines.first().click();
  await expect(lines).toHaveText(['Видео', 'Картинка', 'Позвать жителей', 'Выключить музыку'], { timeout: 60_000 });
  const alone = (await look()).space;
  expect(alone.video).toBeCloseTo(15.58, 1);
  expect(Math.max(...alone.last.middle)).toBeLessThan(40);

  // Сложили арт: файлов больше нет.
  await page.keyboard.down('c');
  await expect(lines).toHaveCount(0);
  await until(page, "a.hang.stage === 'shut'");
  await page.keyboard.up('c');
  expect(await page.evaluate(() => (window as unknown as Kept).sup.save.made)).toEqual({ space: null, sheet: null });
  expect(errors).toEqual([]);
});

test('создание: без кодирования звука остаётся картинка, ладонь отменяет сборку', async ({ page }) => {
  await page.addInitScript(() => delete (window as unknown as { AudioEncoder?: unknown }).AudioEncoder);
  const errors = await hung(page);
  const lines = page.locator('#save .line');
  await free(page);
  await expect(lines).toHaveText(['Сохранить', 'Спрятать жителей', 'Выключить музыку']);
  await lines.first().click();
  await expect(lines).toHaveText(['Картинка', 'Спрятать жителей', 'Выключить музыку'], { timeout: 20_000 });
  await lines.first().click();
  await expect(lines).toHaveText(['Картинка', 'Спрятать жителей', 'Выключить музыку']);
  // Без жителей картинка другая, её надо собрать: нажали и сразу закрыли ладонью.
  await lines.nth(1).click();
  await free(page);
  await expect(lines.first()).toHaveText('Сохранить');
  await lines.first().click();
  await page.keyboard.down('c');
  expect(await page.evaluate(() => !!(window as unknown as Kept).sup.save.busy), 'сборка ещё идёт').toBe(true);
  await until(page, "a.hang.stage === 'shut'");
  await page.keyboard.up('c');
  await until(page, "a.state === 'look'", 6000);
  expect(await page.evaluate(() => (window as unknown as Kept).sup.save)).toMatchObject({ busy: null, made: { space: null, sheet: null } });
  await expect(page.locator('#save')).toBeHidden();
  expect(errors).toEqual([]);
});
