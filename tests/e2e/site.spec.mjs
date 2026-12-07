// Web and print checks for the real site in public/, driven by its build manifest so every guide is covered.
import { readFileSync } from 'node:fs';
import { subPath } from '../../scripts/lib/serve.mjs';
import { test, expect, contrast, expectCoverFits, expectFitsAndReadable, expectFontsLoaded, expectImagesLoaded, expectMapFits, expectPageRule, expectRouteAfterTOC, expectTargets, hexRGB, iphone, pageBox, rgb } from './fixtures.mjs';

const manifest = JSON.parse(readFileSync(new URL('../../public/build-manifest.json', import.meta.url), 'utf8'));

test('homepage links every guide', async ({ page }) => {
  await page.goto('');
  const hrefs = await page.locator('.card a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
  for (const g of manifest.guides) expect(hrefs).toContain(subPath + g.url);
  await expectImagesLoaded(page);
});

for (const g of manifest.guides) {
  test.describe(`${g.slug} web`, () => {
    test.describe('iPhone 13', () => {
      test.use(iphone);

      test('no horizontal overflow and readable text', async ({ page }) => {
        await page.goto(g.url);
        await expectFitsAndReadable(page, '.guide-body p');
      });
    });

    test.describe('desktop', () => {
      test.use({ viewport: { width: 1280, height: 900 } });

      test('a figure fits the viewport with its caption', async ({ page }) => {
        await page.goto(g.url);
        const bottoms = await page.locator('.guide-body .figure').evaluateAll((fs) => fs.map((f) => {
          const img = f.querySelector('img').getBoundingClientRect();
          return f.querySelector('figcaption').getBoundingClientRect().bottom - img.top;
        }));
        expect(bottoms.length).toBeGreaterThan(0);
        for (const b of bottoms) expect(b).toBeLessThanOrEqual(900);
      });
    });

    test('a guide with a route map shows the distance, climb and total time of its route totals in the facts', async ({ page }) => {
      await page.goto(g.url);
      // a guide without map.json has no computed totals
      if (await page.locator('.route-map').count() === 0) return;
      // a flat guide has no climb and a guide without walks no distance, so the facts follow the totals, not fixed data
      const totals = (await page.locator('.route-totals').textContent()).split('; ');
      const total = totals.find((p) => p.startsWith('всего около '));
      expect(total, totals.join('; ')).toBeTruthy();
      const climb = totals.find((p) => /^(подъём|спуск) \d+ м/.test(p));
      // a rerun of task map that loses the climb drops it from the totals while a leg still names one
      const legs = await page.locator('.route-leg').allTextContents();
      if (legs.some((l) => /подъём \d+ м/.test(l))) expect(climb, totals.join('; ')).toMatch(/^подъём \d+ м/);
      const km = totals.map((p) => p.match(/^Пешком: (\d+,\d) км/)?.[1]).find((k) => k && k !== '0,0');
      const want = [km && `${km} км`, climb, total.replace('всего ', '')].filter(Boolean);
      const facts = await page.locator('.cover-facts li').allTextContents();
      expect(facts.slice(0, want.length)).toEqual(want);
    });

    test('cover band is the guide colour and its text, the download link and the accent text read', async ({ page }) => {
      await page.goto(g.url);
      const { bg, ink, link, linkBg } = await page.locator('.cover').evaluate((el) => {
        const a = getComputedStyle(el.querySelector('.download-link'));
        return { bg: getComputedStyle(el).backgroundColor, ink: getComputedStyle(el.querySelector('.cover-place')).color, link: a.color, linkBg: a.backgroundColor };
      });
      const [cover, text, download, downloadBg] = await rgb(page, [bg, ink, link, linkBg]);
      expect(cover).toEqual(hexRGB(g.color));
      expect(contrast(text, cover)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(download, downloadBg)).toBeGreaterThanOrEqual(4.5);
      // the accent is drawn on white and on the tinted even sections
      const accents = await page.locator('.guide-body a, .aside-label').evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
      expect(accents.length).toBeGreaterThan(0);
      const card = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--card'));
      const [white, tint, ...colors] = await rgb(page, ['#ffffff', card, ...new Set(accents)]);
      for (const c of colors) {
        expect(contrast(c, white)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(c, tint)).toBeGreaterThanOrEqual(4.5);
      }
    });

    test('all images load', async ({ page }) => {
      await page.goto(g.url);
      await expectImagesLoaded(page);
    });

    test('TOC and route list links resolve', async ({ page }) => {
      await page.goto(g.url);
      await expectTargets(page, 'nav.toc a');
      await expectTargets(page, '.route-list a');
    });

    test('download link fetches the PDF', async ({ page }) => {
      await page.goto(g.url);
      const href = await page.locator('a.download-link').evaluate((a) => a.href);
      expect(new URL(href).pathname).toBe(subPath + g.pdfPath);
      const res = await page.request.get(href);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toBe('application/pdf');
      expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });

    test('both font families are loaded', async ({ page }) => {
      await page.goto(g.url);
      await expectFontsLoaded(page);
    });
  });

  test.describe(`${g.slug} print`, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ media: 'print' });
      await page.goto(g.printURL);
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

    test('cover text, photo and caption fit the cover page', async ({ page }) => {
      await expectCoverFits(page, g.format);
    });

    test('the TOC fits one page box', async ({ page }) => {
      // a TOC a few lines too tall leaves an almost empty page before the route page
      const box = pageBox(g.format);
      await page.setViewportSize({ width: Math.floor(box.width), height: Math.floor(box.height) });
      const height = await page.locator('.print-toc').evaluate((s) => s.getBoundingClientRect().height);
      expect(height).toBeLessThanOrEqual(box.height);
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
