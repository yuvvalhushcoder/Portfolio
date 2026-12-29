const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await page.route('http://portfolio.test/**', async route => {
        const pathname = new URL(route.request().url()).pathname;
        const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
        if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
        return route.fulfill({ path: file, contentType: mime[path.extname(file)] || 'application/octet-stream' });
      });
      await page.goto('http://portfolio.test/');
      await page.getByRole('heading', { name: 'Yuvval Bhasin' }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'horizontal overflow at ' + width);
      const demo = page.getByRole('button', { name: 'git merge feature' });
      await demo.focus();
      await page.keyboard.press('Enter');
      await page.getByText('The merge commit connects both branches.').waitFor();
      await page.getByRole('button', { name: 'Reset demo' }).click();
      await page.getByRole('button', { name: 'git merge feature' }).waitFor();
      if (width <= 700) {
        const menu = page.getByRole('button', { name: 'Menu' });
        await menu.click();
        await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projects' }).focus();
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'), 'false');
        await menu.click();
      }
      await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projects' }).click();
      assert.equal(new URL(page.url()).hash, '#projects');
      assert.equal(await page.locator('.project-card').count(), 4);
      for (const link of await page.locator('a[href^="#"]').all()) {
        const href = await link.getAttribute('href');
        assert.equal(await page.locator(href).count(), 1, 'missing target ' + href);
      }
      assert.deepEqual(errors, []);
      if (process.env.SCREENSHOT_DIR) {
        fs.mkdirSync(process.env.SCREENSHOT_DIR, { recursive: true });
        await page.screenshot({ path: path.join(process.env.SCREENSHOT_DIR, 'portfolio-' + width + '.png'), fullPage: true });
      }
      console.log('PASS', width + 'px', 'layout, navigation, keyboard, demo, anchors, console');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
