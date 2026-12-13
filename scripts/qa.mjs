/* Browser QA for the Mercy Pneumatics site (playwright + vite preview). */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const BASE = 'http://127.0.0.1:4173';
const WIDTHS = [1440, 1280, 1024, 768, 430, 390, 375, 320];
const ROUTES = ['/', '/about', '/products', '/contact', '/missing-page'];

const failures = [];
const notes = [];

function check(condition, label, detail = '') {
  if (condition) {
    console.log(`  PASS  ${label}`);
  } else {
    console.log(`  FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
    failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
  }
}

async function startServer() {
  const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort', '--host', '127.0.0.1'], {
    cwd: process.cwd(),
    shell: true,
    stdio: 'pipe',
  });
  for (let i = 0; i < 60; i += 1) {
    await sleep(500);
    try {
      const res = await fetch(BASE);
      if (res.ok) return server;
    } catch {
      /* keep waiting */
    }
  }
  server.kill();
  throw new Error('vite preview did not start');
}

async function main() {
  const server = await startServer();
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`${page.url()} :: ${msg.text()}`);
  });
  page.on('pageerror', (err) => consoleErrors.push(`${page.url()} :: ${err.message}`));
  page.on('response', (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });

  /* 1. Route + responsive overflow matrix */
  console.log('\n== Responsive / routes ==');
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      const expected404 = route === '/missing-page';
      const has404 = (await page.locator('h1', { hasText: 'Page not found' }).count()) > 0;
      if (expected404) {
        check(has404, `404 page renders (${width}px)`);
      } else {
        check(overflow <= 1, `no horizontal overflow ${route} @${width}px`, `overflow=${overflow}px`);
        const h1 = await page.locator('h1').first().textContent();
        check(Boolean(h1 && h1.trim().length > 0), `h1 present ${route} @${width}px`);
      }
    }
  }

  /* 2. Desktop interactions */
  console.log('\n== Desktop interactions @1280 ==');
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.goto(`${BASE}/products`, { waitUntil: 'networkidle' });
  const allCards = await page.locator('article:has(button:text-is("Quick View"))').count();
  check(allCards === 12, 'catalogue shows 12 products', `got ${allCards}`);
  const productVideo = page.locator('video[aria-label="3 Cavity Automatic PET Blowing Machine product video"]');
  check((await productVideo.count()) === 1, 'PET blowing machine video renders');
  const videoMeta = await productVideo.evaluate((el) => ({
    autoplay: el.autoplay,
    muted: el.muted,
    controls: el.controls,
    loop: el.loop,
  }));
  check(
    videoMeta.autoplay && videoMeta.muted && videoMeta.controls && videoMeta.loop,
    'product video autoplays with play/pause controls',
    JSON.stringify(videoMeta),
  );
  const galleryImgs = await page.locator('section[aria-labelledby="gallery-title"] img').count();
  check(galleryImgs === 27, 'gallery shows 27 photos', `got ${galleryImgs}`);

  await page.getByRole('button', { name: 'Pneumatic Valves', exact: true }).click();
  await page.waitForTimeout(250);
  check(page.url().includes('category=valves'), 'category tab updates URL', page.url());
  const valveCards = await page.locator('article:has(button:text-is("Quick View"))').count();
  check(valveCards === 3, 'valves filter shows 3 products', `got ${valveCards}`);

  await page.goto(`${BASE}/products`, { waitUntil: 'networkidle' });
  await page.locator('#catalog-search').fill('pump');
  await page.locator('#catalog-search').press('Enter');
  await page.waitForTimeout(300);
  check(page.url().includes('q=pump'), 'search updates URL', page.url());
  const searchCards = await page.locator('article:has(button:text-is("Quick View"))').count();
  check(searchCards >= 1, 'search finds pump product', `got ${searchCards}`);

  await page.getByRole('button', { name: 'Reset all' }).click();
  await page.waitForTimeout(300);
  const resetCards = await page.locator('article:has(button:text-is("Quick View"))').count();
  check(resetCards === 12, 'reset restores 12 products', `got ${resetCards}`);

  // Quick view open / escape / quote handoff
  await page.locator('article:has(button:text-is("Quick View"))').first().getByRole('button', { name: /Quick view:/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.waitFor({ state: 'visible', timeout: 5000 }).catch(() => null);
  check(await dialog.isVisible(), 'quick view dialog opens');
  const dialogTitle = await dialog.locator('#quick-view-title').textContent();
  check(Boolean(dialogTitle && dialogTitle.trim()), 'dialog has title', String(dialogTitle));
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => null);
  check(!(await dialog.isVisible()), 'Escape closes quick view');

  await page.locator('article:has(button:text-is("Quick View"))').first().getByRole('button', { name: /Quick view:/ }).click();
  await page.waitForTimeout(300);
  await dialog.getByRole('button', { name: /Request Quote/i }).click();
  await page.waitForURL(/\/contact\?product=/);
  check(page.url().includes('/contact?product='), 'quote handoff routes to contact', page.url());
  await page
    .waitForFunction(() => document.querySelector('#field-interest')?.value.startsWith('product:'), { timeout: 5000 })
    .catch(() => null);
  const selected = await page.locator('#field-interest').inputValue();
  check(selected.startsWith('product:'), 'contact form prefilled from quick view', selected);

  // Header navigation
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.locator('header').getByRole('link', { name: 'About', exact: true }).click();
  await page.waitForURL('**/about');
  const aboutH1 = page.locator('h1', { hasText: 'Engineering Pneumatic' });
  await aboutH1.waitFor({ timeout: 5000 }).catch(() => null);
  check(await aboutH1.isVisible().catch(() => false), 'header nav to About');

  await page.locator('header').getByRole('link', { name: 'Contact', exact: true }).click();
  await page.waitForURL('**/contact');
  check(page.url().endsWith('/contact'), 'header nav to Contact');

  // Home featured quick view
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.locator('article:has(button:text-is("Quick View"))').first().getByRole('button', { name: /Quick view:/ }).click();
  await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 }).catch(() => null);
  check(await page.getByRole('dialog').isVisible(), 'home featured product quick view opens');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  /* 3. Contact form */
  console.log('\n== Contact form ==');
  await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Submit Enquiry/i }).click();
  await page.waitForTimeout(200);
  const errorCount = await page.locator('[id^="error-"]').count();
  check(errorCount >= 4, 'empty submit shows validation errors', `got ${errorCount}`);

  await page.locator('#field-name').fill('Ravi Kumar');
  await page.locator('#field-company').fill('Sample Engineering Pvt Ltd');
  await page.locator('#field-email').fill('ravi@sample-eng.com');
  await page.locator('#field-phone').fill('+91 98765 43210');
  await page.locator('#field-quantity').fill('25');
  await page.locator('#field-interest').selectOption({ index: 1 });
  await page.locator('#field-message').fill('Need double acting cylinders for an assembly line, 6 bar supply.');
  await page.getByRole('button', { name: /Submit Enquiry/i }).click();
  await page.waitForSelector('text=Enquiry received', { timeout: 5000 });
  const ref = await page.locator('strong.font-label-mono-lg').textContent();
  check(Boolean(ref && ref.startsWith('AP-ENQ-')), 'success panel shows reference number', String(ref));

  /* 4. Mobile menu */
  console.log('\n== Mobile navigation @390 ==');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Site navigation' });
  check(await menu.isVisible(), 'mobile menu opens');
  await menu.getByRole('link', { name: /About/ }).first().click();
  await page.waitForURL('**/about');
  check(!(await menu.isVisible()), 'menu closes after navigation');
  check(page.url().endsWith('/about'), 'mobile nav routes to About');

  await page.goto(`${BASE}/products`, { waitUntil: 'networkidle' });
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(mobileOverflow <= 1, 'products page no overflow @390', `overflow=${mobileOverflow}px`);

  /* 5. Network / console hygiene */
  console.log('\n== Runtime hygiene ==');
  const realFailures = failedRequests;
  check(realFailures.length === 0, 'no failed asset/request responses', realFailures.slice(0, 6).join(' | '));
  check(consoleErrors.length === 0, 'no console/page errors', consoleErrors.slice(0, 6).join(' | '));

  notes.push(`console errors: ${consoleErrors.length}, failed requests: ${failedRequests.length}`);

  await browser.close();
  server.kill();

  console.log(`\n${failures.length === 0 ? 'ALL CHECKS PASSED' : `${failures.length} CHECK(S) FAILED`}`);
  failures.forEach((f) => console.log(` - ${f}`));
  process.exit(failures.length === 0 ? 0 : 1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
