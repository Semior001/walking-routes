import { test as base, expect, devices } from '@playwright/test';
import { localHosts } from '../../scripts/lib/serve.mjs';

// Every page must load without console errors, failed requests or requests to other hosts.
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    const external = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`${r.url()}: ${r.failure()?.errorText}`));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.route((url) => !localHosts.has(url.hostname), (route) => {
      external.push(route.request().url());
      return route.abort();
    });
    await use(page);
    expect(external, 'requests to other hosts').toEqual([]);
    expect(errors, 'console errors and failed requests').toEqual([]);
  },
});

export { expect };

// The iPhone descriptor defaults to WebKit; only its viewport and touch settings are used, in Chromium.
const { defaultBrowserType: _, ...iphone } = devices['iPhone 13'];
export { iphone };

// expectTargets checks that every fragment link matched by selector has exactly one target on the page
export const expectTargets = async (page, selector) => {
  const hrefs = await page.locator(selector).evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href).toMatch(/^#./);
    await expect(page.locator(`[id="${decodeURIComponent(href.slice(1))}"]`)).toHaveCount(1);
  }
};

export const expectImagesLoaded = async (page) => {
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
};

// expectFitsAndReadable checks that the page does not scroll sideways and the first text element
// matched by selector is at least 16px
export const expectFitsAndReadable = async (page, selector) => {
  await page.evaluate(() => document.fonts.ready);
  const { scrollWidth, width } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    width: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(width);
  const size = await page.locator(selector).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(size).toBeGreaterThanOrEqual(16);
};

export const expectFontsLoaded = async (page) => {
  const families = await page.evaluate(async () => {
    await document.fonts.ready;
    // the minifier lowercases font-family names
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '').toLowerCase());
  });
  expect(families).toContain('literata');
  expect(families).toContain('playfair display');
};

// pageRules lists the @page rules of all style sheets in source order
export const pageRules = (page) => page.evaluate(() => [...document.styleSheets]
  .flatMap((s) => [...s.cssRules])
  .filter((r) => r instanceof CSSPageRule)
  .map((r) => ({
    selector: r.selectorText,
    size: r.style.getPropertyValue('size'),
    background: r.style.getPropertyValue('background-color'),
    css: r.cssText,
  })));

// expectPageRule checks that a page rule for all pages sets the format and shows the title in a margin box
export const expectPageRule = async (page, format, title) => {
  const rules = (await pageRules(page)).filter((r) => r.selector === '');
  // Chromium serializes page size keywords in lowercase
  expect(rules.map((r) => r.size)).toContain(format.toLowerCase());
  expect(rules.some((r) => r.css.includes(`"${title}"`))).toBe(true);
};
