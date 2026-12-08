import { test, expect, expectCoverFits, expectImagesLoaded, expectMapFits, expectPageRule, expectRouteAfterTOC, expectTargets, expectVisitLineLikeLeg, fixtureColors, hexRGB, pageBox, pageRules, paper, rgb } from './fixtures.mjs';

const guides = [
  { slug: 'alpha', title: 'Альфа - тестовая прогулка', format: 'A5', credits: 3, color: fixtureColors.alpha },
  { slug: 'beta', title: 'Бета - тестовая прогулка', format: 'A4', credits: 1, color: fixtureColors.beta },
];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ media: 'print' });
});

for (const g of guides) {
  test.describe(g.slug, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`ru/guides/${g.slug}/print.html`);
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

    test('cover fills the first page in the guide colour', async ({ page }) => {
      // the first page has no margins, so with the viewport at the paper width the cover box is the page
      const { width, height } = paper(g.format);
      await page.setViewportSize({ width: Math.round(width), height: Math.round(height) });
      const first = (await pageRules(page)).filter((r) => r.selector === ':first');
      expect(first.map((r) => r.css).join('\n')).toMatch(/margin: 0px/);
      const box = await page.locator('.cover').evaluate((c) => {
        const r = c.getBoundingClientRect();
        return { top: r.top, left: r.left, width: r.width, height: r.height, bg: getComputedStyle(c).backgroundColor };
      });
      expect(box.top).toBe(0);
      expect(box.left).toBe(0);
      expect(Math.abs(box.width - Math.round(width))).toBeLessThanOrEqual(1);
      expect(Math.abs(box.height - height)).toBeLessThanOrEqual(1);
      expect(await rgb(page, [box.bg])).toEqual([hexRGB(g.color)]);
    });

    test('cover text, photo and caption fit the cover page', async ({ page }) => {
      await expectCoverFits(page, g.format);
    });

    test('each stop heading has a colour bar and a number disc in the guide colour', async ({ page }) => {
      const stops = await page.locator('.guide-body h2:has(.stop-number)').evaluateAll((hs) => hs.map((h) => {
        const s = getComputedStyle(h);
        const disc = h.querySelector('.stop-number');
        const d = getComputedStyle(disc);
        const r = disc.getBoundingClientRect();
        return { breakBefore: s.breakBefore, border: s.borderTopWidth, bar: s.borderTopColor, disc: d.backgroundColor, radius: d.borderRadius, width: r.width, height: r.height };
      }));
      expect(stops.length).toBeGreaterThan(0);
      const want = hexRGB(g.color);
      for (const s of stops) {
        expect(s.breakBefore).toBe('page');
        expect(parseFloat(s.border)).toBeGreaterThan(0);
        expect(await rgb(page, [s.bar, s.disc])).toEqual([want, want]);
        expect(s.radius).toBe('50%');
        expect(s.width).toBeGreaterThan(0);
        expect(Math.abs(s.width - s.height)).toBeLessThanOrEqual(0.5);
      }
    });

    test('ends with an image credit per images.yaml entry', async ({ page }) => {
      await expect(page.locator('article > :last-child')).toHaveClass('credits');
      await expect(page.locator('.credits-list li')).toHaveCount(g.credits);
      await expect(page.locator('.credits-list a').first()).toHaveAttribute('href', /^https:\/\//);
    });
  });
}

test('a portrait cover photo leaves its caption on the cover page', async ({ page }) => {
  // beta has a landscape cover; the photo is made portrait, and the paper A5 as well as A4
  await page.goto('ru/guides/beta/print.html');
  for (const format of ['A4', 'A5']) {
    await page.locator('.cover').evaluate((c, height) => {
      c.style.setProperty('--h', height);
      c.querySelector('.figure').style.setProperty('--ar', '0.5');
      c.querySelector('.figure img').style.aspectRatio = '0.5';
    }, `${paper(format).height}px`);
    await expectCoverFits(page, format);
  }
});

test('cover facts and route totals show climb, total time and price', async ({ page }) => {
  await page.goto('ru/guides/alpha/print.html');
  await expect(page.locator('.cover-facts li')).toHaveText(['1,2 км', 'подъём 30 м, спуск 10 м', 'около 30 мин', 'около 1400 форинтов', '2 остановки']);
  await expect(page.locator('.print-route .route-totals')).toHaveText('Пешком: 1,2 км, 19 мин; подъём 30 м, спуск 10 м; всего около 30 мин; билеты и проезд: около 1400 форинтов');
});

test('the visit line is styled like the leg line and stays with the text after it', async ({ page }) => {
  await page.goto('ru/guides/alpha/print.html');
  const meta = await expectVisitLineLikeLeg(page);
  expect(meta.visit.breakAfter).toBe('avoid');
});

test('route totals are not hyphenated', async ({ page }) => {
  // "би-леты" broke at a line end in a real guide's route totals
  await page.goto('ru/guides/alpha/print.html');
  await expect(page.locator('.print-route .route-totals')).toHaveCSS('hyphens', 'manual');
});

test('cover facts longer than one line stay inside the cover text', async ({ page }) => {
  await page.goto('ru/guides/alpha/print.html');
  // the real guides have longer facts than alpha; a long list must wrap, not overflow the narrow A5 cover.
  // The facts are synthetic stress input, not the values of a real guide
  await page.locator('.cover-facts li').first().evaluate((li) => {
    for (const t of ['подъём 126 м, спуск 104 м', 'около 3 ч 15 мин', 'около 7700 форинтов']) li.after(Object.assign(document.createElement('li'), { textContent: t }));
  });
  await expectCoverFits(page, 'A5');
  // the list wraps between facts, never inside one: "около 7700 / форинтов" on two lines reads as two facts
  const lines = await page.locator('.cover-facts li').evaluateAll((lis) => lis.map((li) => new Set([...li.getClientRects()].map((r) => Math.round(r.top))).size));
  expect(lines.every((n) => n === 1), `lines per fact: ${lines}`).toBe(true);
});

test('cover page rule comes after the title header rule', async ({ page }) => {
  // Chromium resolves margin boxes by source order, so @page :first must follow the inline title rule to hide it on the cover
  await page.goto('ru/guides/alpha/print.html');
  const order = (await pageRules(page)).map((r) => (r.selector === ':first' ? 'first' : r.css.includes('Альфа') ? 'title' : 'other'));
  expect(order.indexOf('title')).toBeGreaterThanOrEqual(0);
  expect(order.lastIndexOf('first')).toBeGreaterThan(order.indexOf('title'));
});

test.describe('route page', () => {
  // alpha is A5
  const box = pageBox('A5');

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: Math.floor(box.width), height: Math.floor(box.height) });
    await page.goto('ru/guides/alpha/print.html');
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
    await expect(page.locator('.map-attribution')).toHaveText('© участники OpenStreetMap, высоты: Open-Meteo, produced using Copernicus WorldDEM-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved');
  });
});

test('diagram fits within the page content box and keeps its caption on the same page', async ({ page }) => {
  // alpha is A5
  const box = pageBox('A5');
  await page.setViewportSize({ width: Math.floor(box.width), height: Math.floor(box.height) });
  await page.goto('ru/guides/alpha/print.html');
  const svg = await page.locator('.diagram svg').boundingBox();
  expect(svg.width).toBeGreaterThan(0);
  expect(svg.x).toBeGreaterThanOrEqual(0);
  expect(svg.x + svg.width).toBeLessThanOrEqual(box.width);
  expect(svg.height).toBeLessThanOrEqual(box.height);
  // break-inside keeps the figure whole, so the figure with its caption must fit one page
  await expect(page.locator('.diagram')).toHaveCSS('break-inside', 'avoid');
  const figure = await page.locator('.diagram').boundingBox();
  const caption = await page.locator('.diagram figcaption').boundingBox();
  expect(caption.y + caption.height).toBeLessThanOrEqual(figure.y + figure.height);
  expect(figure.height).toBeLessThanOrEqual(box.height);
});

test.describe('layout regressions found in the visual review', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('ru/guides/alpha/print.html');
  });

  test('pages are white, only the cover has the guide colour', async ({ page }) => {
    // no @page rule paints the page box, so the margins stay white around the white html background
    const backgrounds = (await pageRules(page)).map((r) => r.background).filter(Boolean);
    expect(backgrounds).toEqual([]);
    const [html, body, article] = await page.evaluate(() => [document.documentElement, document.body, document.querySelector('article.guide')]
      .map((el) => getComputedStyle(el).backgroundColor));
    expect(await rgb(page, [html])).toEqual([[255, 255, 255]]);
    expect([body, article]).toEqual(['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)']);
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
  await page.goto('ru/guides/alpha/print.html');
  const css = (await pageRules(page)).map((r) => r.css).join('\n');
  expect(css).toContain('counter(page) " / " counter(pages)');
});
