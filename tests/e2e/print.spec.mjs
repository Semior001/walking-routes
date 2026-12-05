import { test, expect } from './fixtures.mjs';

const guides = [
  { slug: 'alpha', title: 'Альфа - тестовая прогулка', format: 'A5', credits: 2 },
  { slug: 'beta', title: 'Бета - тестовая прогулка', format: 'A4', credits: 1 },
];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ media: 'print' });
});

for (const g of guides) {
  test.describe(g.slug, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`guides/${g.slug}/print.html`);
    });

    test('starts with the cover', async ({ page }) => {
      const first = await page.evaluate(() => {
        const el = document.querySelector('body > *');
        return [el.tagName, el.firstElementChild.className];
      });
      expect(first).toEqual(['ARTICLE', 'cover']);
      await expect(page.locator('.cover-title')).toHaveText(g.title);
      await expect(page.locator('.cover')).toHaveCSS('break-after', 'page');
    });

    test('has no site navigation or download link', async ({ page }) => {
      await expect(page.locator('nav')).toHaveCount(0);
      await expect(page.locator('.site-header, .skip-link, .download-link, a[download]')).toHaveCount(0);
    });

    test('all images are eager and loaded', async ({ page }) => {
      const imgs = page.locator('img');
      expect(await imgs.count()).toBeGreaterThan(0);
      await expect(page.locator('img[loading]')).toHaveCount(0);
      for (const img of await imgs.all()) {
        await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
    });

    test('TOC links resolve to ids in the page', async ({ page }) => {
      const hrefs = await page.locator('.print-toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        expect(href).toMatch(/^#/);
        await expect(page.locator(href)).toHaveCount(1);
      }
    });

    test(`page rule has size ${g.format} and the title header`, async ({ page }) => {
      const rules = await page.evaluate(() => [...document.styleSheets]
        .flatMap((s) => [...s.cssRules])
        .filter((r) => r instanceof CSSPageRule && r.selectorText === '')
        .map((r) => ({ size: r.style.getPropertyValue('size'), css: r.cssText })));
      // Chromium serializes page size keywords in lowercase
      expect(rules.map((r) => r.size)).toContain(g.format.toLowerCase());
      expect(rules.some((r) => r.css.includes(`"${g.title}"`))).toBe(true);
    });

    test('each stop starts on a new page', async ({ page }) => {
      const breaks = await page.locator('.guide-body h2').evaluateAll((hs) => hs.map((h) => getComputedStyle(h).breakBefore));
      expect(breaks.length).toBeGreaterThan(0);
      expect(new Set(breaks)).toEqual(new Set(['page']));
    });

    test('ends with an image credit per images.yaml entry', async ({ page }) => {
      await expect(page.locator('article > :last-child')).toHaveClass('credits');
      await expect(page.locator('.credits-list li')).toHaveCount(g.credits);
      await expect(page.locator('.credits-list a').first()).toHaveAttribute('href', /^https:\/\//);
    });
  });
}

test('cover page rule comes after the title header rule', async ({ page }) => {
  // Chromium resolves margin boxes by source order, so @page :first must follow the inline title rule to hide it on the cover
  await page.goto('guides/alpha/print.html');
  const order = await page.evaluate(() => [...document.styleSheets]
    .flatMap((s) => [...s.cssRules])
    .filter((r) => r instanceof CSSPageRule)
    .map((r) => (r.selectorText === ':first' ? 'first' : r.cssText.includes('Альфа') ? 'title' : 'other')));
  expect(order.indexOf('title')).toBeGreaterThanOrEqual(0);
  expect(order.lastIndexOf('first')).toBeGreaterThan(order.indexOf('title'));
});

test('footer shows page N / M', async ({ page }) => {
  await page.goto('guides/alpha/print.html');
  const css = await page.evaluate(() => [...document.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => r instanceof CSSPageRule).map((r) => r.cssText).join('\n'));
  expect(css).toContain('counter(page) " / " counter(pages)');
});
