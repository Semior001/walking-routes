// Web and print checks for the real site in public/, driven by its build manifest so every guide is covered.
import { readFileSync } from 'node:fs';
import { test, expect, expectFitsAndReadable, expectFontsLoaded, expectImagesLoaded, expectMapFits, expectPageRule, expectRouteAfterTOC, expectTargets, iphone, pageBox } from './fixtures.mjs';

const manifest = JSON.parse(readFileSync(new URL('../../public/build-manifest.json', import.meta.url), 'utf8'));

// relative strips the base path, so page.goto resolves the URL against the project baseURL
const relative = (url) => url.slice(manifest.basePath.length);

test('homepage links every guide', async ({ page }) => {
  await page.goto('');
  const hrefs = await page.locator('.card a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
  for (const g of manifest.guides) expect(hrefs).toContain(g.url);
  await expectImagesLoaded(page);
});

for (const g of manifest.guides) {
  const web = relative(g.url);

  test.describe(`${g.slug} web`, () => {
    test.describe('iPhone 13', () => {
      test.use(iphone);

      test('no horizontal overflow and readable text', async ({ page }) => {
        await page.goto(web);
        await expectFitsAndReadable(page, '.guide-body p');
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
      await expectFontsLoaded(page);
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
      await expectPageRule(page, g.format, g.title);
    });

    test('each h2 starts a new page and the credits come last', async ({ page }) => {
      const breaks = await page.locator('.guide-body h2').evaluateAll((hs) => hs.map((h) => getComputedStyle(h).breakBefore));
      expect(breaks.length).toBeGreaterThan(0);
      expect(new Set(breaks)).toEqual(new Set(['page']));
      await expect(page.locator('article > :last-child')).toHaveClass('credits');
      expect(await page.locator('.credits-list li').count()).toBeGreaterThan(0);
    });

    test('the route page follows the TOC, and the title and map fit the page box', async ({ page }) => {
      const box = pageBox(g.format);
      await page.setViewportSize({ width: Math.floor(box.width), height: Math.floor(box.height) });
      await expectRouteAfterTOC(page);
      const map = page.locator('.print-route .route-map');
      // a guide without map.json has the route list alone
      if (await map.count() === 0) return;
      await expectMapFits(map, box);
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
