import { test as base, expect, devices } from '@playwright/test';

// The iPhone descriptor defaults to WebKit; only its viewport and touch settings are used, in Chromium.
const { defaultBrowserType: _, ...iphone } = devices['iPhone 13'];

const pages = ['', 'guides/alpha/', 'guides/beta/'];

// Every page must load without console errors, failed requests or requests to other hosts.
const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    const external = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`${r.url()}: ${r.failure()?.errorText}`));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.route((url) => !['127.0.0.1', 'localhost'].includes(url.hostname), (route) => {
      external.push(route.request().url());
      return route.abort();
    });
    await use(page);
    expect(external, 'requests to other hosts').toEqual([]);
    expect(errors, 'console errors and failed requests').toEqual([]);
  },
});

test.describe('iPhone 13', () => {
  test.use(iphone);

  for (const path of pages) {
    test(`/${path} has no horizontal overflow and readable text`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const { scrollWidth, width } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        width: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(width);
      const size = await page.locator('.guide-body p, .card-subtitle').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(size).toBeGreaterThanOrEqual(16);
    });
  }
});

test.describe('desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('text column has a capped measure', async ({ page }) => {
    await page.goto('guides/alpha/');
    const { width, em } = await page.locator('.guide-body p').first().evaluate((el) => ({
      width: el.getBoundingClientRect().width,
      em: parseFloat(getComputedStyle(el).fontSize),
    }));
    expect(width / em).toBeLessThanOrEqual(36);
    expect(width / em).toBeGreaterThan(25);
  });
});

test('TOC links scroll to their targets', async ({ page }) => {
  await page.goto('guides/alpha/');
  const toc = page.locator('nav.toc');
  await toc.locator('summary').click();
  const links = toc.locator('a');
  await expect(links).toHaveText(['1. Первая остановка', '2. Вторая остановка', 'Хронология']);
  await links.filter({ hasText: 'Хронология' }).click();
  await expect(page).toHaveURL(/#timeline$/);
  await expect(page.locator('#timeline')).toBeInViewport();
});

test('route list links every stop to its heading', async ({ page }) => {
  await page.goto('guides/alpha/');
  const items = page.locator('.route-list li');
  await expect(items).toHaveCount(2);
  await expect(items.first()).toContainText('Első megálló · 1900');
  for (const href of await page.locator('.route-list a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
});

test('download link points to the guide PDF under the base path', async ({ page }) => {
  await page.goto('guides/alpha/');
  const link = page.locator('a.download-link');
  await expect(link).toHaveAttribute('download', '');
  const href = await link.evaluate((a) => new URL(a.href).pathname);
  expect(href).toBe('/sub/guides/alpha/alpha.pdf');
});

test('cover facts and homepage cards come from front matter', async ({ page }) => {
  await page.goto('guides/alpha/');
  await expect(page.locator('.cover-facts li')).toHaveText(['2,5 км', '1-2 часа', '2 остановки']);
  await page.goto('');
  const cards = page.locator('.card');
  await expect(cards).toHaveCount(2);
  await expect(cards.first().locator('.card-facts li')).toHaveText(['Альфа', '2,5 км', '1-2 часа']);
  await expect(cards.nth(1).locator('img')).toHaveCount(1);
  await expect(cards.first().locator('img')).toHaveCount(0);
});

test('both font families are loaded', async ({ page }) => {
  await page.goto('guides/alpha/');
  const families = await page.evaluate(async () => {
    await document.fonts.ready;
    // the minifier lowercases font-family names
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '').toLowerCase());
  });
  expect(families).toContain('literata');
  expect(families).toContain('playfair display');
});

test('skip link becomes visible on focus', async ({ page }) => {
  await page.goto('guides/alpha/');
  await page.keyboard.press('Tab');
  const skip = page.locator('a.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

for (const path of pages) {
  test(`all images on /${path} load`, async ({ page }) => {
    await page.goto(path);
    const imgs = await page.locator('img').all();
    for (const img of imgs) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });
}
