// Renders review PNGs for every guide in build-manifest.json: selected PDF pages through pdf.js in Chromium,
// and web screenshots at iPhone and desktop widths. Output goes to .review/ for visual inspection.
// Usage: node scripts/render-pdf-pages.mjs [publicDir] [outDir]
import { mkdir, readFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { chromium, devices } from '@playwright/test';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { serve } from './lib/serve.mjs';

const dir = process.argv[2] ?? 'public';
const out = process.argv[3] ?? '.review';
const manifest = JSON.parse(await readFile(join(dir, 'build-manifest.json'), 'utf8'));
// the iPhone descriptor defaults to WebKit; only its viewport and touch settings are used, in Chromium
const { defaultBrowserType: _, ...iphone } = devices['iPhone 13'];
// reduced motion turns off smooth scrolling, so a screenshot right after scrollTo shows the target
const viewports = {
  iphone: { ...iphone, deviceScaleFactor: 2, reducedMotion: 'reduce' },
  desktop: { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' },
};
// pdf.js runs in a page on a fake origin; its module, worker and the PDF are served from disk by a route
const origin = 'http://review.invalid';
const pdfjsDir = resolve('node_modules/pdfjs-dist/build');

// only the subdirs this script writes are cleared, so a mistyped outDir cannot wipe a tree
for (const sub of ['pdf', 'web']) {
  await rm(join(out, sub), { recursive: true, force: true });
  await mkdir(join(out, sub), { recursive: true });
}

const server = await serve(dir);
const browser = await chromium.launch();
try {
  for (const guide of manifest.guides) {
    const pages = await selectPages(guide);
    await renderPdf(guide, pages);
    for (const [name, opts] of Object.entries(viewports)) await screenshotWeb(guide, name, opts);
  }
  // each language has its own home; the root only sends the reader to one of them
  for (const lang of new Set(manifest.guides.map((g) => g.lang))) {
    for (const [name, opts] of Object.entries(viewports)) {
      const page = await browser.newPage(opts);
      await page.goto(`${server.url}${lang}/`, { waitUntil: 'load' });
      await settle(page);
      await page.screenshot({ path: join(out, 'web', `home-${lang}-${name}.png`), fullPage: true });
      await page.close();
    }
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`review images in ${out}/`);

// selectPages picks the pages to review: cover, TOC, the densest text page, the page with the most images,
// the first page of each timeline section, the last body page and every credits page.
async function selectPages(guide) {
  const task = getDocument({ data: new Uint8Array(await readFile(join(dir, guide.pdfPath))), verbosity: 0 });
  const doc = await task.promise;
  const n = doc.numPages;
  const stats = [];
  for (let i = 1; i <= n; i++) {
    const page = await doc.getPage(i);
    const text = (await page.getTextContent()).items.map((t) => t.str).join('');
    const ops = await page.getOperatorList();
    const images = ops.fnArray.filter((fn) => fn === OPS.paintImageXObject).length;
    stats.push({ i, chars: text.length, images });
  }

  // titles are compared without whitespace, so a line wrap in a heading cannot break the match
  const key = (s) => s.replace(/\s+/g, '');
  const outline = (await doc.getOutline()).flatMap((o) => [o, ...o.items]);
  const pageOf = async (title) => {
    const item = outline.find((o) => key(o.title) === key(title));
    if (!item) return null;
    const dest = typeof item.dest === 'string' ? await doc.getDestination(item.dest) : item.dest;
    return (await doc.getPageIndex(dest[0])) + 1;
  };

  const browserPage = await browser.newPage();
  await browserPage.goto(server.url + guide.printURL, { waitUntil: 'load' });
  const { timelines, credits } = await browserPage.evaluate(() => {
    const heading = (el) => {
      for (let e = el.previousElementSibling; e; e = e.previousElementSibling) if (e.tagName === 'H2') return e.textContent;
      return null;
    };
    return {
      timelines: [...document.querySelectorAll('.guide-body .timeline')].map(heading).filter(Boolean),
      credits: document.querySelector('.credits h2')?.textContent ?? null,
    };
  });
  await browserPage.close();

  const creditsPage = credits ? await pageOf(credits) : null;
  const body = stats.filter((s) => s.i > 2 && (!creditsPage || s.i < creditsPage));
  const most = (field) => body.reduce((a, b) => (b[field] > a[field] ? b : a)).i;
  const picks = new Map([[1, 'cover'], [2, 'toc']]);
  const add = (i, label) => i && !picks.has(i) && picks.set(i, label);
  add(most('chars'), 'text');
  add(most('images'), 'images');
  for (const [j, t] of timelines.entries()) add(await pageOf(t), `timeline${j + 1}`);
  add(body.at(-1)?.i, 'last-body');
  if (creditsPage) for (let i = creditsPage; i <= n; i++) add(i, 'credits');
  await task.destroy();
  return [...picks].sort(([a], [b]) => a - b);
}

async function renderPdf(guide, pages) {
  const page = await browser.newPage();
  await page.route(`${origin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><body style="margin:0"></body>' });
    if (pathname === '/guide.pdf') return route.fulfill({ path: join(dir, guide.pdfPath), contentType: 'application/pdf' });
    if (pathname.startsWith('/pdfjs/')) return route.fulfill({ path: join(pdfjsDir, pathname.slice(7)), contentType: 'text/javascript' });
    return route.fulfill({ status: 404 });
  });
  await page.goto(`${origin}/`);
  await page.evaluate(async () => {
    const pdfjs = await import('/pdfjs/pdf.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.mjs';
    window.doc = await pdfjs.getDocument({ url: '/guide.pdf' }).promise;
  });
  for (const [i, label] of pages) {
    await page.evaluate(async (num) => {
      const p = await window.doc.getPage(num);
      const vp = p.getViewport({ scale: 2 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      document.body.replaceChildren(canvas);
      await p.render({ canvas, viewport: vp }).promise;
    }, i);
    const file = join(out, 'pdf', `${guide.slug}-${guide.lang}-p${String(i).padStart(3, '0')}-${label}.png`);
    await page.locator('canvas').screenshot({ path: file });
  }
  await page.close();
  console.log(`${guide.lang}/${guide.slug}: pdf pages ${pages.map(([i, l]) => `${i} (${l})`).join(', ')}`);
}

async function screenshotWeb(guide, name, opts) {
  const page = await browser.newPage(opts);
  await page.goto(server.url + guide.url, { waitUntil: 'load' });
  await settle(page);
  const shot = (label) => page.screenshot({ path: join(out, 'web', `${guide.slug}-${guide.lang}-${name}-${label}.png`) });
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot('top');
  await page.evaluate(() => document.querySelector('nav.toc details')?.setAttribute('open', ''));
  const targets = {
    toc: 'nav.toc',
    route: '.route',
    figure: '.guide-body .figure',
    compare: '.guide-body .gallery-compare',
    legend: '.guide-body .aside-legend',
    timeline: '.guide-body .timeline',
    sources: '.guide-body .sources',
  };
  for (const [label, selector] of Object.entries(targets)) {
    const found = await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return false;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 16);
      return true;
    }, selector);
    if (found) await shot(label);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await shot('end');
  await page.close();
}

// settle waits for fonts and decodes every image, so screenshots show no blank boxes
async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => {
      img.loading = 'eager';
      return img.decode().catch(() => {});
    }));
  });
}
