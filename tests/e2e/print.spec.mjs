import { test, expect, expectImagesLoaded, expectMapFits, expectPageRule, expectRouteAfterTOC, expectTargets, pageBox, pageRules } from './fixtures.mjs';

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
      await expectImagesLoaded(page);
    });

    test('TOC links resolve to ids in the page', async ({ page }) => {
      await expectTargets(page, '.print-toc a');
    });

    test(`page rule has size ${g.format} and the title header`, async ({ page }) => {
      await expectPageRule(page, g.format, g.title);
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
  const order = (await pageRules(page)).map((r) => (r.selector === ':first' ? 'first' : r.css.includes('Альфа') ? 'title' : 'other'));
  expect(order.indexOf('title')).toBeGreaterThanOrEqual(0);
  expect(order.lastIndexOf('first')).toBeGreaterThan(order.indexOf('title'));
});

test.describe('route page', () => {
  // alpha is A5
  const box = pageBox('A5');

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: Math.floor(box.width), height: Math.floor(box.height) });
    await page.goto('guides/alpha/print.html');
  });

  test('follows the TOC and starts on its own page', async ({ page }) => {
    await expectRouteAfterTOC(page);
    await expect(page.locator('.guide-body h2').first()).toHaveCSS('break-before', 'page');
  });

  test('map fits within the page box and is not split', async ({ page }) => {
    const map = page.locator('.print-route .route-map');
    await expect(map).toHaveCount(1);
    await expectMapFits(map, box);
  });

  test('map has the route, the markers and the attribution', async ({ page }) => {
    await expect(page.locator('.route-map .map-walk')).toHaveCount(1);
    await expect(page.locator('.route-map .map-marker')).toHaveText(['1', '2']);
    await expect(page.locator('.map-attribution')).toHaveText('© участники OpenStreetMap');
  });
});

test.describe('layout regressions found in the visual review', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('guides/alpha/print.html');
  });

  test('page box carries the paper color, so the margins are not white', async ({ page }) => {
    const backgrounds = (await pageRules(page)).filter((r) => r.selector === '').map((r) => r.background).filter(Boolean);
    // the page box resolves var() against the root element, so a probe in the document gives the painted color
    const colors = await page.evaluate((values) => values.map((v) => {
      const probe = document.createElement('div');
      probe.style.backgroundColor = v;
      document.body.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    }), backgrounds);
    expect(colors).toContain('rgb(251, 247, 238)');
  });

  test('timeline dots stay inside the content box, which print clips', async ({ page }) => {
    const lefts = await page.locator('.timeline li').evaluateAll((lis) => lis.map((li) => {
      const dot = getComputedStyle(li, '::before');
      return li.getBoundingClientRect().left + parseFloat(dot.left) - document.body.getBoundingClientRect().left;
    }));
    expect(lefts.length).toBeGreaterThan(0);
    for (const left of lefts) expect(left).toBeGreaterThanOrEqual(0);
  });

  test('a sources block is not split from its label', async ({ page }) => {
    await expect(page.locator('.sources').first()).toHaveCSS('break-inside', 'avoid');
  });

  test('gallery images share one height', async ({ page }) => {
    const heights = await page.locator('.gallery').evaluateAll((gs) => gs.map((g) => [...g.querySelectorAll('img')].map((i) => i.getBoundingClientRect().height)));
    expect(heights.length).toBeGreaterThan(0);
    for (const h of heights) expect(Math.max(...h) - Math.min(...h)).toBeLessThanOrEqual(1);
  });

  test('a caption is as wide as its image', async ({ page }) => {
    const widths = await page.locator('.figure').evaluateAll((fs) => fs.map((f) => [f.querySelector('img').getBoundingClientRect().width, f.querySelector('figcaption').getBoundingClientRect().width]));
    expect(widths.length).toBeGreaterThan(0);
    for (const [img, caption] of widths) expect(Math.abs(img - caption)).toBeLessThanOrEqual(1);
  });

  test('orphans + widows fit a 4-line paragraph', async ({ page }) => {
    // Chromium drops both rules for a paragraph shorter than orphans + widows and leaves a single widow line
    const { orphans, widows } = await page.locator('.guide-body p').first().evaluate((p) => getComputedStyle(p));
    expect(Number(orphans) + Number(widows)).toBeLessThanOrEqual(4);
  });
});

test('footer shows page N / M', async ({ page }) => {
  await page.goto('guides/alpha/print.html');
  const css = (await pageRules(page)).map((r) => r.css).join('\n');
  expect(css).toContain('counter(page) " / " counter(pages)');
});
