// Собирает снимки сцен в листы: node tests/sheet.mjs <папка снимков> <папка листов>
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const [, , src, out] = process.argv;
fs.mkdirSync(out, { recursive: true });
const files = fs.readdirSync(src).filter((f) => f.endsWith('.png')).sort();
const b = await chromium.launch({ channel: 'chrome' });
for (let i = 0; i < files.length; i += 8) {
  const p = await b.newPage({ viewport: { width: 1600, height: 1660 } });
  const cells = files.slice(i, i + 8).map((f) => `<div><img src="data:image/png;base64,${fs.readFileSync(`${src}/${f}`).toString('base64')}"><p>${f}</p></div>`);
  await p.setContent(`<style>body{margin:0;background:#333;color:#fff;font:14px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}img{width:100%;display:block}p{margin:4px}</style>${cells.join('')}`);
  await p.screenshot({ path: `${out}/sheet${i / 8}.png` });
}
await b.close();
