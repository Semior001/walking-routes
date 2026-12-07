import { test as base, expect, devices } from '@playwright/test';
import { localHosts } from '../../scripts/lib/serve.mjs';

// Every page must load without console errors, failed requests or requests to other hosts.
// A test of a page that navigates away on load sets redirects: a request the navigation cancels is no failure.
export const test = base.extend({
  redirects: [false, { option: true }],
  page: async ({ page, redirects }, use) => {
    const errors = [];
    const external = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => {
      const reason = r.failure()?.errorText;
      if (redirects && reason === 'net::ERR_ABORTED') return;
      errors.push(`${r.url()}: ${reason}`);
    });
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

// colours of the fixture site: the guide colour of each fixture guide and --night
export const fixtureColors = { alpha: '#3a7ae0', beta: '#2a9d6f', night: '#2a1d14' };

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
  expect(families).toContain('fira sans');
  expect(families).toContain('fira sans condensed');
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

const mm = 96 / 25.4;

// paper returns the paper size of a format in CSS px
export const paper = (format) => {
  const [width, height] = { A4: [210, 297], A5: [148, 210] }[format];
  return { width: width * mm, height: height * mm };
};

// pageBox returns the page area of a paper format in CSS px: the paper size less the margins of the @page rule
// in print.css, 14 mm at the sides, 16 mm at the top and 18 mm at the bottom
export const pageBox = (format) => {
  const { width, height } = paper(format);
  return { width: width - 28 * mm, height: height - 34 * mm };
};

// expectCoverFits checks that the print cover, as wide as the paper, shows all its content: it is as tall as the
// paper and clips what overflows, so a tall photo would hide its caption
export const expectCoverFits = async (page, format) => {
  const { width } = paper(format);
  await page.setViewportSize({ width: Math.round(width), height: 800 });
  await page.evaluate(() => document.fonts.ready);
  const { scroll, client, bottom, parts, text, facts } = await page.locator('.cover').evaluate((c) => {
    const t = c.querySelector('.cover-text').getBoundingClientRect();
    return {
      scroll: c.scrollHeight,
      client: c.clientHeight,
      bottom: c.getBoundingClientRect().bottom,
      parts: [...c.querySelectorAll('.cover-text, .figure, figcaption')].map((el) => el.getBoundingClientRect().bottom),
      text: { left: t.left, right: t.right },
      // getClientRects, so a fact that wraps inside itself is checked line by line
      facts: [...c.querySelectorAll('.cover-facts li')].flatMap((li) => [...li.getClientRects()].map((r) => ({ left: r.left, right: r.right }))),
    };
  });
  expect(client).toBeGreaterThan(0);
  expect(scroll).toBeLessThanOrEqual(client);
  for (const b of parts) expect(b).toBeLessThanOrEqual(bottom + 0.5);
  expect(facts.length).toBeGreaterThan(0);
  for (const f of facts) {
    expect(f.left).toBeGreaterThanOrEqual(text.left - 0.5);
    expect(f.right).toBeLessThanOrEqual(text.right + 0.5);
  }
};

// expectRouteAfterTOC checks that the print route page follows the TOC, which ends with a page break
export const expectRouteAfterTOC = async (page) => {
  const prev = await page.locator('.print-route').evaluate((s) => {
    const el = s.previousElementSibling;
    return [el.className, getComputedStyle(el).breakAfter];
  });
  expect(prev).toEqual(['print-toc', 'page']);
};

// expectMapFits checks that the route map is not split and that the route page title and map together fit box
export const expectMapFits = async (map, box) => {
  await expect(map).toHaveCSS('break-inside', 'avoid');
  const { width, bottom } = await map.evaluate((f) => {
    const r = f.getBoundingClientRect();
    return { width: r.width, bottom: r.bottom - f.closest('.print-route').getBoundingClientRect().top };
  });
  expect(width).toBeGreaterThan(0);
  expect(width).toBeLessThanOrEqual(box.width);
  expect(bottom).toBeLessThanOrEqual(box.height);
};

// rgb resolves the CSS colours to [r, g, b]: a probe element computes a color-mix() to oklab(), which tests cannot
// compare to a hex colour, so a canvas paints the computed value and reads the pixel back. Both ignore a value they
// cannot parse and keep the previous one, so each colour starts from a reset, and a colour that does not parse or
// is not opaque throws instead of passing as the previous colour or as black.
export const rgb = (page, colors) => page.evaluate((cs) => {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const probe = document.body.appendChild(document.createElement('div'));
  try {
    return cs.map((c) => {
      probe.style.color = '';
      probe.style.color = c;
      if (!probe.style.color) throw new Error(`rgb: cannot parse colour ${JSON.stringify(c)}`);
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = 'transparent';
      ctx.fillStyle = getComputedStyle(probe).color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a !== 255) throw new Error(`rgb: colour ${JSON.stringify(c)} is not opaque`);
      return [r, g, b];
    });
  } finally {
    probe.remove();
  }
}, colors);

// hexRGB converts #rrggbb to [r, g, b]
export const hexRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// contrast returns the WCAG contrast ratio of two [r, g, b] colours
export const contrast = (a, b) => {
  const lum = (c) => {
    const [r, g, bl] = c.map((v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// expectVisitLineLikeLeg checks on a fixture guide page that the visit line is styled like the leg line and
// returns the computed styles
export const expectVisitLineLikeLeg = async (page) => {
  // alpha's first stop has a subtitle then the visit line, the second a leg line; a leg line is put before the
  // visit line too, as on a stop with both
  const meta = await page.evaluate(() => {
    const visit = document.querySelector('.stop-meta');
    const leg = document.querySelector('.stop-leg');
    const subtitle = visit.previousElementSibling;
    const before = [subtitle, visit, leg].map((el) => getComputedStyle(el));
    const out = {
      subtitle: subtitle.className, subtitleBottom: parseFloat(before[0].marginBottom),
      visit: { color: before[1].color, fontSize: before[1].fontSize, marginBottom: before[1].marginBottom, breakAfter: before[1].breakAfter },
      leg: { color: before[2].color, fontSize: before[2].fontSize, marginBottom: before[2].marginBottom, breakAfter: before[2].breakAfter },
    };
    const pair = leg.cloneNode(true);
    visit.before(pair);
    out.legBeforeVisit = getComputedStyle(pair).marginBottom;
    return out;
  });
  expect(meta.subtitle).toBe('stop-subtitle');
  // the visit line looks like the leg line, and the gap before the text comes once, after the last meta line
  expect(meta.visit).toEqual(meta.leg);
  expect(meta.subtitleBottom).toBeLessThan(parseFloat(meta.visit.marginBottom));
  expect(meta.legBeforeVisit).toBe('0px');
  return meta;
};
