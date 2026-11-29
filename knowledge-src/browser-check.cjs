// Run against generated pages with playwright-core and its Chromium browser installed.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const local = http.createServer(async (request, response) => {
  try {
    const requestPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.resolve(root, '.' + (requestPath.endsWith('/') ? requestPath + 'index.html' : requestPath));
    if (!file.startsWith(root + path.sep) || request.method !== 'GET') {
      response.writeHead(403).end();
      return;
    }
    const bytes = await fs.readFile(file);
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(bytes);
  } catch {
    response.writeHead(404).end();
  }
});

async function assertFits(page, description) {
  const sizes = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  assert.ok(sizes.content <= sizes.viewport + 1, description + ' overflows: ' + JSON.stringify(sizes));
}

async function run() {
  await new Promise(resolve => local.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + local.address().port;
  const url = file => origin + '/blog/' + file;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    const errors = [];
    async function openContext(options) {
      const context = await browser.newContext(options);
      // Every check is local. No analytics, contact forms or live submissions are called.
      await context.route('**/*', route => {
        const request = route.request();
        return request.url().startsWith(origin + '/') && request.method() === 'GET'
          ? route.continue() : route.abort();
      });
      const page = await context.newPage();
      page.on('pageerror', error => errors.push(error.message));
      return { context, page };
    }

    for (const width of [1440, 768, 390, 320]) {
      const { context, page } = await openContext({ viewport: { width, height: 880 } });
      await page.goto(url('index.html#appeals'));
      const appeals = page.locator('#appeals');
      assert.ok(await appeals.evaluate(node => node.open), 'Fragment opens the appeals category');
      assert.ok(await appeals.locator('li a').first().isVisible());
      await page.locator('#questions summary').focus();
      await page.keyboard.press('Enter');
      assert.ok(await page.locator('#questions li a').first().isVisible(), 'Keyboard expands a subject');
      const query = page.locator('#kc-query');
      await query.fill('postcard');
      const matches = page.locator('.kc-group li:visible');
      assert.ok(await matches.count() > 0);
      assert.ok(await matches.filter({ hasText: 'postcard' }).count() > 0);
      await assertFits(page, 'Search at ' + width);
      await query.fill('how long does it take');
      assert.ok(await matches.filter({hasText:/time|long/i}).count()>0, 'Plain-language timing search finds a timing resource');
      await query.fill('xqzznotareviewterm');
      assert.equal(await matches.count(), 0);
      assert.match(await page.locator('#kc-status').innerText(), /no matches/i);
      await page.locator('[data-clear]').click();
      assert.equal(await query.inputValue(), '');
      assert.ok(await query.evaluate(input => input === document.activeElement));
      assert.ok(await appeals.evaluate(node => node.open), 'Clearing restores the original expanded state');
      await page.locator('#questions a[href="google-account-to-leave-a-review.html"]').click();
      await page.waitForURL('**/google-account-to-leave-a-review.html');
      assert.match(await page.locator('h1').innerText(), /Gmail/);
      const home = await page.locator('.article-breadcrumb a').first().evaluate(link => new URL(link.href).pathname);
      assert.ok(['/', '/index.html'].includes(home), 'Breadcrumb resolves to the homepage');
      const assessment = new URL(await page.locator('.kc-next a').last().getAttribute('href'), page.url());
      assert.ok(['/', '/index.html'].includes(assessment.pathname) && assessment.hash === '#quote', 'Assessment returns to the homepage form');
      const illustration = page.locator('.kc-figure img');
      await illustration.evaluate(img => img.decode());
      assert.ok(await illustration.evaluate(img => img.naturalWidth > 0));
      await assertFits(page, 'Article at ' + width);

      await page.goto(url('google-review-removal-rate-comparison-tool.html'));
      const result = page.locator('.kc-result');
      await page.locator('[name="totalA"]').fill('20');
      await page.locator('[name="removedA"]').fill('5');
      await page.locator('[name="matched"]').check();
      assert.match(await result.innerText(), /Group A: 25%/);
      assert.match(await result.innerText(), /15 percentage points/);
      await page.locator('[name="removedA"]').fill('21');
      assert.match(await result.innerText(), /cannot exceed/i);
      await assertFits(page, 'Rate comparison at ' + width);

      await page.goto(url('google-review-appeal-brief-builder.html'));
      await page.locator('[name="status"]').selectOption('eligible');
      await page.locator('[name="ground"]').selectOption('Harassment');
      await page.getByLabel('Decision notice', { exact: true }).check();
      assert.match(await result.innerText(), /one-time appeal/i);
      const downloadEvent = page.waitForEvent('download');
      await page.locator('[data-save]').click();
      const download = await downloadEvent;
      assert.equal(download.suggestedFilename(), 'google-review-appeal-brief.txt');
      const brief = await fs.readFile(await download.path(), 'utf8');
      assert.match(brief, /Harassment/);
      assert.match(brief, /Evidence on hand: Decision notice/);
      await assertFits(page, 'Downloaded brief at ' + width);
      await context.close();
      console.log('PASS directory, search, article, calculators and download at ' + width + 'px');
    }

    const { context, page } = await openContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    await page.goto(url('index.html'));
    assert.equal(await page.locator('#kc-query').isVisible(), false);
    await page.locator('#appeals summary').click();
    const firstAppeal = page.locator('#appeals li a').first();
    assert.ok(await firstAppeal.isVisible());
    const destination = new URL(await firstAppeal.getAttribute('href'), page.url()).href;
    await firstAppeal.click();
    await page.waitForURL(destination);
    assert.ok(await page.locator('main h1').isVisible());
    await page.goto(url('google-review-appeal-brief-builder.html'));
    const fallback = page.locator('.kc-tool noscript p');
    assert.ok(await fallback.isVisible(), 'The worksheet fallback is visible with JavaScript disabled');
    assert.match(await fallback.innerText(), /Enable JavaScript/);
    assert.equal(await page.locator('[data-save]').isVisible(), false);
    assert.ok(await page.locator('.article-body section h2').count() > 2);
    await context.close();
    assert.deepEqual(errors, []);
    console.log('PASS native no-JavaScript navigation, worksheet fallback and uncaught browser error checks');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => local.close(resolve));
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
