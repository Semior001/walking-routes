import { test, expect, expectFitsAndReadable, expectFontsLoaded, expectImagesLoaded, expectVisitLineLikeLeg, fixtureColors, hexRGB, iphone, rgb } from './fixtures.mjs';

const pages = ['ru/', 'ru/guides/alpha/', 'ru/guides/beta/'];

test.describe('iPhone 13', () => {
  test.use(iphone);

  for (const path of pages) {
    test(`/${path} has no horizontal overflow and readable text`, async ({ page }) => {
      await page.goto(path);
      await expectFitsAndReadable(page, '.guide-body p, .card-subtitle');
    });
  }

  test('stop photos come below the stop text', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const stop = page.locator('section.stop', { has: page.locator('#first') });
    const text = await stop.locator('.stop-text').boundingBox();
    const pics = await stop.locator('.stop-pics').boundingBox();
    expect(pics.y).toBeGreaterThanOrEqual(text.y + text.height);
  });

  test('diagram is no wider than the viewport', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const svg = await page.locator('.diagram svg').boundingBox();
    expect(svg.width).toBeGreaterThan(0);
    expect(svg.x).toBeGreaterThanOrEqual(0);
    expect(svg.x + svg.width).toBeLessThanOrEqual(page.viewportSize().width);
  });

  test('route map comes above the route list', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const map = await page.locator('.route .route-map').boundingBox();
    const list = await page.locator('.route-list').boundingBox();
    expect(list.y).toBeGreaterThanOrEqual(map.y + map.height);
  });

  test('cover photo comes below the cover text', async ({ page }) => {
    await page.goto('ru/guides/beta/');
    const text = await page.locator('.cover-text').boundingBox();
    const figure = await page.locator('.cover .figure').boundingBox();
    expect(figure.y).toBeGreaterThanOrEqual(text.y + text.height);
  });
});

test.describe('desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('text columns have a capped measure', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const measures = await page.locator('.stop-text > p:not(.stop-subtitle, .stop-leg, .stop-meta)').evaluateAll((ps) => ps.map((el) => el.getBoundingClientRect().width / parseFloat(getComputedStyle(el).fontSize)));
    expect(measures.length).toBeGreaterThan(0);
    // a stop beside its photos is narrower than an intro or a stop without photos
    for (const m of measures) {
      expect(m).toBeLessThanOrEqual(46);
      expect(m).toBeGreaterThan(25);
    }
  });

  test('cover band is the guide colour, with the cover photo right of the text', async ({ page }) => {
    await page.goto('ru/guides/beta/');
    const bg = await page.locator('.cover').evaluate((el) => getComputedStyle(el).backgroundColor);
    expect((await rgb(page, [bg]))[0]).toEqual(hexRGB(fixtureColors.beta));
    const text = await page.locator('.cover-text').boundingBox();
    const figure = await page.locator('.cover .figure').boundingBox();
    expect(figure.x).toBeGreaterThanOrEqual(text.x + text.width);
  });

  test('route map is sticky beside the route list', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const map = page.locator('.route .route-map');
    await expect(map).toBeVisible();
    await expect(map).toHaveCSS('position', 'sticky');
    const list = await page.locator('.route-list').boundingBox();
    const box = await map.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(list.x + list.width);
    expect(box.y).toBeLessThan(list.y + list.height);
  });

  test('stop photos are right of the stop text, in source order', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const stop = page.locator('section.stop', { has: page.locator('#first') });
    const text = await stop.locator('.stop-text').boundingBox();
    const pics = await stop.locator('.stop-pics').boundingBox();
    expect(pics.x).toBeGreaterThanOrEqual(text.x + text.width);
    const tops = await stop.locator('.stop-pics > *').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    expect(tops).toEqual([...tops].sort((a, b) => a - b));
  });

  test('stop number is a disc in the guide colour', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const disc = page.locator('#first .stop-number');
    const { bg, radius, width, height } = await disc.evaluate((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { bg: s.backgroundColor, radius: s.borderRadius, width: r.width, height: r.height };
    });
    expect((await rgb(page, [bg]))[0]).toEqual(hexRGB(fixtureColors.alpha));
    expect(radius).toBe('50%');
    expect(Math.abs(width - height)).toBeLessThanOrEqual(0.5);
  });

  test('cover without a photo has the text across the colour band', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    await expect(page.locator('.cover .figure')).toHaveCount(0);
    await expect(page.locator('.cover-text')).toBeVisible();
    const { bg, inner, text } = await page.locator('.cover').evaluate((el) => {
      const s = getComputedStyle(el);
      return {
        bg: s.backgroundColor,
        inner: el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight),
        text: el.querySelector('.cover-text').getBoundingClientRect().width,
      };
    });
    expect((await rgb(page, [bg]))[0]).toEqual(hexRGB(fixtureColors.alpha));
    expect(Math.abs(text - inner)).toBeLessThanOrEqual(1);
  });

  test('stop photos are not sticky, so a column taller than the viewport scrolls with the text', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    await expect(page.locator('.stop-pics').first()).toHaveCSS('position', 'static');
  });

  test('gallery images share one height', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    const heights = await page.locator('.gallery').evaluateAll((gs) => gs.map((g) => [...g.querySelectorAll('img')].map((i) => i.getBoundingClientRect().height)));
    expect(heights.length).toBeGreaterThan(0);
    for (const h of heights) expect(Math.max(...h) - Math.min(...h)).toBeLessThanOrEqual(1);
  });
});

test('TOC links scroll to their targets', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  const toc = page.locator('nav.toc');
  await toc.locator('summary').click();
  const links = toc.locator('a');
  await expect(links).toHaveText(['1. Первая остановка', '2. Вторая остановка', 'Хронология']);
  await links.filter({ hasText: 'Хронология' }).click();
  await expect(page).toHaveURL(/#timeline$/);
  await expect(page.locator('#timeline')).toBeInViewport();
});

test('route list links every stop to its heading', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  const items = page.locator('.route-list li');
  await expect(items).toHaveCount(2);
  await expect(items.first()).toContainText('Első megálló · 1900');
  for (const href of await page.locator('.route-list a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
});

test('download link points to the guide PDF under a subpath', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  const link = page.locator('a.download-link');
  await expect(link).toHaveAttribute('download', '');
  const href = await link.evaluate((a) => new URL(a.href).pathname);
  expect(href).toBe('/sub/ru/guides/alpha/alpha-ru.pdf');
});

test('the visit line is styled like the leg line', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  await expectVisitLineLikeLeg(page);
});

test('cover facts, route totals and homepage cards come from map.json and front matter', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  await expect(page.locator('.cover-facts li')).toHaveText(['1,2 км', 'подъём 30 м, спуск 10 м', 'около 30 мин', 'около 1400 форинтов', '2 остановки']);
  await expect(page.locator('.route-totals')).toHaveText('Пешком: 1,2 км, 19 мин; подъём 30 м, спуск 10 м; всего около 30 мин; билеты и проезд: около 1400 форинтов');
  await page.goto('ru/');
  const cards = page.locator('.card');
  await expect(cards).toHaveCount(2);
  // the card keeps the distance and the time; climb and price stay on the guide page
  await expect(cards.first().locator('.card-facts li')).toHaveText(['Альфа', '1,2 км', 'около 30 мин']);
  await expect(cards.nth(1).locator('img')).toHaveCount(1);
  await expect(cards.first().locator('img')).toHaveCount(0);
  await expect(page.locator('.home-title')).toHaveText('Исторические прогулки');
  await expect(page.locator('.home-lead')).toHaveText(/^Карманные путеводители по Будапешту/);
});

test('homepage title sits in a dark band', async ({ page }) => {
  await page.goto('ru/');
  const [title, lead] = await page.locator('.home-title, .home-lead').evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
  const [titleRGB, leadRGB] = await rgb(page, [title, lead]);
  expect(titleRGB).toEqual(hexRGB(fixtureColors.night));
  expect(leadRGB).toEqual(titleRGB);
});

test('homepage card title band is the guide colour, above the image', async ({ page }) => {
  await page.goto('ru/');
  const expected = [fixtureColors.alpha, fixtureColors.beta];
  const cards = page.locator('.card');
  await expect(cards).toHaveCount(expected.length);
  for (const [i, hex] of expected.entries()) {
    const title = cards.nth(i).locator('.card-title');
    const bg = await title.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect((await rgb(page, [bg]))[0]).toEqual(hexRGB(hex));
  }
  const title = await cards.nth(1).locator('.card-title').boundingBox();
  const image = await cards.nth(1).locator('.card-image').boundingBox();
  const facts = await cards.nth(1).locator('.card-facts').boundingBox();
  expect(image.y).toBeGreaterThanOrEqual(title.y + title.height - 1);
  expect(facts.y).toBeGreaterThanOrEqual(image.y + image.height - 1);
});

test('homepage card link covers the whole card', async ({ page }) => {
  await page.goto('ru/');
  const cards = page.locator('.card');
  await expect(cards).toHaveCount(2);
  // points on the image (alpha has none), the subtitle and the facts hit the title link
  for (const card of await cards.all()) {
    const href = await card.locator('.card-title a').getAttribute('href');
    for (const sel of ['.card-image', '.card-subtitle', '.card-facts']) {
      if (await card.locator(sel).count() === 0) continue;
      await card.locator(sel).scrollIntoViewIfNeeded();
      const b = await card.locator(sel).boundingBox();
      const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'), [b.x + b.width / 2, b.y + b.height / 2]);
      expect(hit, `${href} ${sel}`).toBe(href);
    }
  }
  const card = cards.nth(1);
  // the image itself cannot take the click: the link overlay covers it
  await card.locator('.card-image').scrollIntoViewIfNeeded();
  const img = await card.locator('.card-image').boundingBox();
  await page.mouse.click(img.x + img.width / 2, img.y + img.height / 2);
  await expect(page).toHaveURL(/\/sub\/ru\/guides\/beta\/$/);
});

test('both font families are loaded', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  await expectFontsLoaded(page);
});

test('rgb rejects a colour that does not parse or is not opaque', async ({ page }) => {
  await page.goto('ru/');
  expect(await rgb(page, ['#3a7ae0', '#2a9d6f'])).toEqual([hexRGB('#3a7ae0'), hexRGB('#2a9d6f')]);
  // a bad value after a good one must not come back as the good one
  await expect(rgb(page, ['#3a7ae0', 'not-a-colour'])).rejects.toThrow(/cannot parse colour "not-a-colour"/);
  await expect(rgb(page, ['#3a7ae0', 'transparent'])).rejects.toThrow(/"transparent" is not opaque/);
  await expect(rgb(page, [''])).rejects.toThrow(/cannot parse colour ""/);
});

test('skip link becomes visible on focus', async ({ page }) => {
  await page.goto('ru/guides/alpha/');
  await page.keyboard.press('Tab');
  const skip = page.locator('a.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

for (const path of pages) {
  test(`all images on /${path} load`, async ({ page }) => {
    await page.goto(path);
    await expectImagesLoaded(page);
  });
}
