/* Find elements overflowing the viewport at a given width. */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const BASE = 'http://127.0.0.1:4173';
const width = Number(process.argv[2] || 768);
const route = process.argv[3] || '/';

const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort', '--host', '127.0.0.1'], {
  cwd: process.cwd(),
  shell: true,
  stdio: 'ignore',
});

for (let i = 0; i < 60; i += 1) {
  await sleep(500);
  try {
    const res = await fetch(BASE);
    if (res.ok) break;
  } catch {
    /* wait */
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });

const offenders = await page.evaluate((vp) => {
  const out = [];
  document.querySelectorAll('*').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.right > vp + 1 && rect.width > 0) {
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: String(el.className).slice(0, 120),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
      });
    }
  });
  return out.slice(-25);
}, width);

console.log(JSON.stringify(offenders, null, 2));
await browser.close();
server.kill();
process.exit(0);
