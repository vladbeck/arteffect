import fs from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import type { Game } from '../src/game';
import type * as Record from '../src/record';
import type * as Score from '../src/score';

type Debug = { game: Game; record: () => Promise<typeof Record>; score: () => Promise<typeof Score> };
const FILE = 'music/ostatok-v0.2.wav';

async function begin(page: Page) {
  await page.goto('/?test=1&debug=1');
  await page.getByRole('button', { name: 'Включить прибор' }).click();
  await page.waitForFunction(() => (window as unknown as { ostatok?: Debug }).ostatok?.game.scene === 1);
}

test('музыка: все стадии в WAV, без перегрузки, ноты в сетке', async ({ page }) => {
  await begin(page);
  const download = page.waitForEvent('download', { timeout: 150_000 });
  const r = await page.evaluate(async () => {
    const { TOUR, render, wav } = await (window as unknown as { ostatok: Debug }).ostatok.record();
    const take = await render(TOUR);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([wav(take)]));
    a.download = 'take.wav';
    a.click();
    const parts = take.marks.map((m, i) => {
      const from = Math.round(m.t * take.rate);
      const to = i + 1 < take.marks.length ? Math.round(take.marks[i + 1].t * take.rate) : take.left.length;
      let peak = 0;
      let sum = 0;
      for (let k = from; k < to; k++) {
        peak = Math.max(peak, Math.abs(take.left[k]), Math.abs(take.right[k]));
        sum += take.left[k] ** 2 + take.right[k] ** 2;
      }
      return { ...m, peak, rms: Math.sqrt(sum / 2 / (to - from)) };
    });
    return { parts, played: take.played, anchors: take.anchors, six: take.six };
  });
  fs.mkdirSync('music', { recursive: true });
  await (await download).saveAs(FILE);

  const line = (p: (typeof r.parts)[0]) =>
    `${Math.floor(p.t / 60)}:${String(Math.floor(p.t % 60)).padStart(2, '0')}  пик ${(20 * Math.log10(p.peak)).toFixed(1)}  средний ${(20 * Math.log10(p.rms)).toFixed(1)} дБ  ${p.name}`;
  fs.writeFileSync('music/ostatok-v0.2.txt', r.parts.map(line).join('\n') + '\n');
  for (const p of r.parts) expect(p.peak, p.name).toBeLessThan(0.98);

  // Каждая нота стоит на шестнадцатой и поставлена заранее.
  expect(r.played.length).toBeGreaterThan(200);
  expect(r.anchors.length, 'такт сдвигается только с первым и третьим касанием').toBe(3);
  for (const p of r.played) {
    const off = Math.min(...r.anchors.map((a) => Math.abs((p.t - a) / r.six - Math.round((p.t - a) / r.six)) * r.six));
    expect(off).toBeLessThan(1e-6);
    expect(p.t).toBeGreaterThanOrEqual(p.asked);
  }

  const at = (name: string) => r.parts.findIndex((p) => p.name === name);
  const heard = (from: number, to = from + 1) => {
    const end = r.parts[to]?.t ?? Infinity;
    return r.played.filter((p) => p.t >= r.parts[from].t && p.t < end);
  };
  const names = (l: typeof r.played) => [...new Set(l.map((p) => p.voice))].sort();
  expect(names(heard(at('калибровка')))).toEqual(['turn']);
  expect(names(heard(at('цвет 1: деталь красится')))).toEqual(['yellow']);
  // Ритма нет до красного.
  expect(heard(0, at('цвет 3: ожидание')).some((p) => p.voice === 'red')).toBe(false);
  expect(names(heard(at('чёрный квадрат: покой'), at('первое касание')))).toEqual([]);
  // С каждым касанием голосов больше, все четыре впервые в полную силу после третьего.
  expect(names(heard(at('первое касание')))).toEqual(['green', 'pulse', 'yellow']);
  expect(names(heard(at('второе касание')))).toEqual(['blue', 'green', 'pulse', 'red', 'yellow']);
  expect(names(heard(at('мир без предметов')))).toEqual(['blue', 'green', 'red', 'yellow']);
  // Ми минор, фа-диез минор, ре мажор. Вторая ступень приходит со следующего такта.
  const tones = (l: typeof r.played) => [...new Set(l.flatMap((p) => p.notes.map((n) => n % 12)))];
  const bar = 16 * r.six;
  for (const n of tones(heard(at('первое касание')))) expect([4, 7, 9, 11, 2]).toContain(n);
  const second = heard(at('второе касание')).filter((p) => p.t > r.parts[at('второе касание')].t + bar);
  for (const n of tones(second)) expect([6, 9, 11, 1, 4]).toContain(n);
  for (const n of tones(heard(at('мир без предметов')))) expect([2, 4, 6, 9, 11, 7, 1]).toContain(n);
  expect(tones(heard(at('мир без предметов')))).toContain(6);
  // Третье касание: ровно такт тишины, потом сильная доля.
  expect(names(heard(at('третье касание: такт тишины')))).toEqual([]);
  const major = heard(at('мир без предметов'))[0].t - r.parts[at('третье касание: такт тишины')].t;
  expect(Math.abs(major - bar)).toBeLessThan(0.06);
  // Аккорд растёт вместе с объектом, а рывок убирает его ноты.
  expect(names(heard(at('сигнал: покой')))).toEqual(['pulse', 'strings']);
  expect(heard(at('объект')).some((p) => p.voice === 'strings')).toBe(true);
  expect(names(heard(at('цвет 1: ожидание'), at('перед страницей')))).not.toContain('strings');
  expect(heard(at('конец')).some((p) => p.voice === 'last')).toBe(true);
  expect(names(heard(at('перед страницей')))).toEqual(['strings']);
  expect(names(heard(at('страница о супрематизме')))).toEqual(['blue', 'red', 'strings', 'yellow']);
  const silence = r.parts[at('тишина')].t;
  expect(r.played.filter((p) => p.asked >= silence)).toEqual([]);
});

test('музыка: стыки без щелчков, удары слышны на сетке', async ({ page }) => {
  await begin(page);
  const r = await page.evaluate(async () => {
    const { TOUR, render } = await (window as unknown as { ostatok: Debug }).ostatok.record();
    /** Щелчок: скачок, который намного резче соседних 20 мс с обеих сторон. */
    const clicks = (x: Float32Array, rate: number) => {
      const w = Math.round(rate * 0.001);
      const edge: number[] = [];
      for (let i = 2; i + w < x.length; i += w) {
        let m = 0;
        for (let k = i; k < i + w; k++) m = Math.max(m, Math.abs(x[k] - 2 * x[k - 1] + x[k - 2]));
        edge.push(m);
      }
      const found: { t: number; jump: number; ratio: number }[] = [];
      for (let i = 20; i < edge.length - 20; i++) {
        const near = [...edge.slice(i - 20, i - 2), ...edge.slice(i + 3, i + 20)];
        const ratio = edge[i] / (Math.max(...near) + 1e-5);
        if (edge[i] > 0.004 && ratio > 4) found.push({ t: (i * w) / rate, jump: edge[i], ratio });
      }
      return found;
    };
    // Красный голос сам состоит из щелчков, поэтому стыки проверяем без него.
    const take = await render(TOUR, { bare: true, noRhythm: true });
    const found = clicks(take.left, take.rate);
    // Проверка самой проверки: подложенный скачок должен найтись.
    const spoiled = take.left.slice();
    const at = Math.round(30 * take.rate);
    for (let i = at; i < at + 2000; i++) spoiled[i] += 0.03 * Math.exp((at - i) / 300);
    const caught = clicks(spoiled, take.rate).some((c) => Math.abs(c.t - 30) < 0.02);

    // Начала звуков ищем в самом звуке, а не в расписании.
    const red = await render([{ name: 'ритм', time: 12, state: () => ({ stage: 'color', colors: 3 }) }], { bare: true, solo: [2] });
    const x = red.left;
    const onsets: number[] = [];
    const n = 48;
    let slow = 0;
    for (let i = 0; i + n < x.length; i += n) {
      let p = 0;
      for (let k = i; k < i + n; k++) p = Math.max(p, Math.abs(x[k]));
      if (p > 0.03 && p > slow * 3 && i / red.rate - (onsets.at(-1) ?? -1) > 0.06) onsets.push(i / red.rate);
      slow = Math.max(p, slow * 0.93);
    }
    const off = onsets.map((t) => {
      const k = (t - red.anchors[0]) / red.six;
      return (k - Math.round(k)) * red.six;
    });
    return { found, caught, off };
  });
  expect(r.caught, 'проверка находит подложенный щелчок').toBe(true);
  expect(r.found).toEqual([]);
  expect(r.off.length).toBeGreaterThan(10);
  // Компрессор задерживает выход на 6 мс, поэтому важен разброс, а не сдвиг.
  const mid = r.off.slice().sort((a, b) => a - b)[r.off.length >> 1];
  expect(Math.abs(mid)).toBeLessThan(0.012);
  for (const o of r.off) expect(Math.abs(o - mid)).toBeLessThan(0.006);
});

test('музыка: нет дословного повтора дольше 30 секунд, у каждого голоса три петли', async ({ page }) => {
  await begin(page);
  const r = await page.evaluate(async () => {
    const { barOf, pageBar } = await (window as unknown as { ostatok: Debug }).ostatok.score();
    const runs: number[] = [];
    const measure = (bars: string[]) => {
      let longest = 0;
      for (let lag = 1; lag < 200; lag++) {
        let run = 0;
        for (let b = lag; b < bars.length; b++) {
          run = bars[b] === bars[b - lag] ? run + 1 : 0;
          longest = Math.max(longest, run);
        }
      }
      runs.push((longest * 240) / 108);
    };
    // Десять минут на последней странице.
    measure(Array.from({ length: 270 }, (_, b) => JSON.stringify(pageBar(b))));
    const loops: number[] = [];
    for (let voice = 0; voice < 4; voice++) {
      const kinds = new Set<string>();
      for (let variant = 0; variant < 3; variant++)
        kinds.add(JSON.stringify([0, 1, 2, 3].map((bar) => barOf({ voice, variant, bar, block: 0 }))));
      loops.push(kinds.size);
      // Десять минут одного голоса в одной сцене: блок меняется раз в 8 тактов, петля раз в 16.
      const bars = Array.from({ length: 270 }, (_, b) => {
        const block = Math.floor(b / 8);
        return JSON.stringify(barOf({ voice, variant: Math.floor(block / 2), bar: b % 8, block }));
      });
      measure(bars);
    }
    return { runs, loops };
  });
  expect(r.loops).toEqual([3, 3, 3, 3]);
  for (const s of r.runs) expect(s).toBeLessThan(30);
});

test('музыка: отладка, живой такт и возвращение на вкладку', async ({ page }) => {
  await begin(page);
  const panel = page.locator('#debug');
  const press = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  const listen = (ms: number) =>
    page.evaluate(async (d) => {
      const m = (window as unknown as { ostatok: Debug }).ostatok.game.sound.music;
      const got: { voice: string; off: number; early: number }[] = [];
      m.onPlay = (p) => {
        const k = (p.t - m.anchor) / m.six;
        got.push({ voice: p.voice, off: Math.abs(k - Math.round(k)), early: p.t - p.asked });
      };
      await new Promise((r) => setTimeout(r, d));
      m.onPlay = null;
      return got;
    }, ms);
  const voices = ['yellow', 'blue', 'red', 'green'];
  for (const [i, k] of ['ж', 'с', 'к', 'з'].entries()) {
    await press(`♪${k}`);
    await page.waitForTimeout(2300);
    const got = await listen(5000);
    expect([...new Set(got.map((g) => g.voice))]).toEqual([voices[i]]);
    for (const g of got) {
      expect(g.off).toBeLessThan(1e-6);
      expect(g.early).toBeGreaterThanOrEqual(0);
    }
    await press(`♪${k}`);
  }
  const stage = () => page.evaluate(() => (window as unknown as { ostatok: Debug }).ostatok.game.sound.music.stage);
  for (const [name, want] of [
    ['калибр', 'calib'], ['сигнал', 'signal'], ['рывок', 'signal'], ['объект', 'object'], ['кольцо 2', 'color'],
    ['цвет 4', 'color'], ['темно', 'under'], ['тишина', 'hush'], ['финал 1', 'finale'], ['финал 2', 'finale'], ['финал 3', 'finale'], ['уход', 'leave'],
    ['появление', 'signal'], ['рассвет', 'dawn'], ['страница', 'page'],
  ]) {
    await press(name);
    await expect.poll(stage).toBe(want);
  }
  await press('авто');
  await expect.poll(stage).toBe('calib');
  await expect(panel).toContainText('перегрузок: 0');

  // Пауза и возвращение: такт начинается заново.
  await press('цвет 3');
  // «финал 3» ставит такт на 2,2 секунды вперёд: ждём, пока он точно останется позади.
  await page.waitForTimeout(3500);
  const r = await page.evaluate(async () => {
    const { sound } = (window as unknown as { ostatok: Debug }).ostatok.game;
    const ctx = sound.ctx as AudioContext;
    await ctx.suspend();
    await new Promise((done) => setTimeout(done, 300));
    const before = sound.music.anchor;
    await ctx.resume();
    await new Promise((done) => setTimeout(done, 300));
    return { moved: sound.music.anchor - before, now: ctx.currentTime - sound.music.anchor };
  });
  expect(r.moved).toBeGreaterThan(1);
  expect(r.now).toBeLessThan(0.6);
});
