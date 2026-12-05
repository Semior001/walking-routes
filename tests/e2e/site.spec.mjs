// Web and print checks for the real site in public/, driven by its build manifest so every guide is covered.
import { readFileSync } from 'node:fs';
import { devices } from '@playwright/test';
import { test, expect } from './fixtures.mjs';

const manifest = JSON.parse(readFileSync(new URL('../../public/build-manifest.json', import.meta.url), 'utf8'));
const { defaultBrowserType: _, ...iphone } = devices['iPhone 13'];

// relative strips the base path, so page.goto resolves the URL against the project baseURL
const relative = (url) => url.slice(manifest.basePath.length);

// expectTargets checks that every fragment link matched by selector has exactly one target on the page
const expectTargets = async (page, selector) => {
  const hrefs = await page.locator(selector).evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href).toMatch(/^#./);
    await expect(page.locator(`[id="${decodeURIComponent(href.slice(1))}"]`)).toHaveCount(1);
  }
};

const expectImagesLoaded = async (page) => {
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
};

test('homepage links every guide', async ({ page }) => {
  await page.goto('');
  const hrefs = await page.locator('.card a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
  for (const g of manifest.guides) expect(hrefs).toContain(`${manifest.basePath}guides/${g.slug}/`);
  await expectImagesLoaded(page);
});

for (const g of manifest.guides) {
  const web = `guides/${g.slug}/`;

  test.describe(`${g.slug} web`, () => {
    test.describe('iPhone 13', () => {
      test.use(iphone);

      test('no horizontal overflow and readable text', async ({ page }) => {
        await page.goto(web);
        await page.evaluate(() => document.fonts.ready);
        const { scrollWidth, width } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          width: window.innerWidth,
        }));
        expect(scrollWidth).toBeLessThanOrEqual(width);
        const size = await page.locator('.guide-body p').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
        expect(size).toBeGreaterThanOrEqual(16);
      });
    });

    test.describe('desktop', () => {
      test.use({ viewport: { width: 1280, height: 900 } });

      test('a figure fits the viewport with its caption', async ({ page }) => {
        await page.goto(web);
        const bottoms = await page.locator('.guide-body .figure').evaluateAll((fs) => fs.map((f) => {
          const img = f.querySelector('img').getBoundingClientRect();
          return f.querySelector('figcaption').getBoundingClientRect().bottom - img.top;
        }));
        expect(bottoms.length).toBeGreaterThan(0);
        for (const b of bottoms) expect(b).toBeLessThanOrEqual(900);
      });
    });

    test('all images load', async ({ page }) => {
      await page.goto(web);
      await expectImagesLoaded(page);
    });

    test('TOC and route list links resolve', async ({ page }) => {
      await page.goto(web);
      await expectTargets(page, 'nav.toc a');
      await expectTargets(page, '.route-list a');
    });

    test('download link fetches the PDF', async ({ page }) => {
      await page.goto(web);
      const href = await page.locator('a.download-link').evaluate((a) => a.href);
      expect(new URL(href).pathname).toBe(`${manifest.basePath}${g.pdfPath}`);
      const res = await page.request.get(href);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toBe('application/pdf');
      expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });

    test('both font families are loaded', async ({ page }) => {
      await page.goto(web);
      const families = await page.evaluate(async () => {
        await document.fonts.ready;
        // the minifier lowercases font-family names
        return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '').toLowerCase());
      });
      expect(families).toContain('literata');
      expect(families).toContain('playfair display');
    });
  });

  test.describe(`${g.slug} print`, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ media: 'print' });
      await page.goto(relative(g.printURL));
    });

    test('starts with the cover and has no site navigation', async ({ page }) => {
      await expect(page.locator('body > article > :first-child')).toHaveClass('cover');
      await expect(page.locator('.cover-title')).toHaveText(g.title);
      await expect(page.locator('nav, .site-header, .skip-link, .download-link, a[download]')).toHaveCount(0);
    });

    test('all images are eager and loaded', async ({ page }) => {
      await expect(page.locator('img[loading]')).toHaveCount(0);
      await expectImagesLoaded(page);
    });

    test('TOC links resolve', async ({ page }) => {
      await expectTargets(page, '.print-toc a');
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

    test('each h2 starts a new page and the credits come last', async ({ page }) => {
      const breaks = await page.locator('.guide-body h2').evaluateAll((hs) => hs.map((h) => getComputedStyle(h).breakBefore));
      expect(breaks.length).toBeGreaterThan(0);
      expect(new Set(breaks)).toEqual(new Set(['page']));
      await expect(page.locator('article > :last-child')).toHaveClass('credits');
      expect(await page.locator('.credits-list li').count()).toBeGreaterThan(0);
    });

    test('credit numbers fit in the list indent, which print clips', async ({ page }) => {
      const { marker, indent } = await page.locator('.credits-list').evaluate((ol) => {
        const li = ol.lastElementChild;
        const probe = document.createElement('span');
        probe.textContent = `${ol.children.length}. `;
        probe.style.whiteSpace = 'pre';
        li.prepend(probe);
        const width = probe.getBoundingClientRect().width;
        probe.remove();
        return { marker: width, indent: parseFloat(getComputedStyle(ol).paddingLeft) };
      });
      expect(marker).toBeLessThanOrEqual(indent);
    });
  });
}
