// Renders the print page of every guide in build-manifest.json to a PDF with Chromium.
// Usage: node scripts/generate-pdfs.mjs [publicDir]
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { localHosts, serve } from './lib/serve.mjs';

const dir = process.argv[2] ?? 'public';
const manifest = JSON.parse(await readFile(join(dir, 'build-manifest.json'), 'utf8'));

const server = await serve(dir);
const browser = await chromium.launch();
let failed = false;
try {
  for (const guide of manifest.guides) {
    const problems = await render(guide);
    if (problems.length) {
      failed = true;
      console.error(`${guide.lang}/${guide.slug}: ${problems.length} problem(s) in ${guide.printURL}`);
      for (const p of problems) console.error(`  ${p}`);
    }
  }
} finally {
  await browser.close();
  await server.close();
}
if (failed) process.exit(1);

// render prints one guide and returns the problems found; the PDF is written only when there are none.
async function render(guide) {
  const page = await browser.newPage();
  const problems = [];
  const external = new Set();
  page.on('console', (m) => m.type() === 'error' && problems.push(`console error: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('requestfailed', (r) => {
    if (!external.has(r.url())) problems.push(`failed request: ${r.url()} (${r.failure()?.errorText})`);
  });
  page.on('response', (r) => r.status() >= 400 && problems.push(`failed request: ${r.status()} ${r.url()}`));
  await page.route((url) => !localHosts.has(url.hostname), (route) => {
    const url = route.request().url();
    external.add(url);
    problems.push(`external request: ${url}`);
    return route.abort();
  });
  try {
    await page.emulateMedia({ media: 'print' });
    await page.goto(server.url + guide.printURL, { waitUntil: 'load' });
    // Chromium loads a font face only when body text uses it, not for @page margin boxes,
    // so a header in a face unused elsewhere would fall back to a system font.
    // A face that fails to load is reported by its failed request, so the rejection is dropped here.
    await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load().catch(() => {}))).then(() => document.fonts.ready));
    const broken = await page.$$eval('img', (imgs) => Promise.all(imgs.map(async (img) => {
      // decode() waits for images still loading and rejects for broken ones
      await img.decode().catch(() => {});
      return img.complete && img.naturalWidth > 0 ? null : img.currentSrc || img.src;
    })));
    for (const src of broken.filter(Boolean)) problems.push(`broken image: ${src}`);
    if (problems.length) return problems;

    const path = join(dir, guide.pdfPath);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
    // The built site is committed, so an unchanged guide must give the same bytes. The creation and
    // modification dates are the only varying part; blanking them with spaces keeps the xref offsets valid.
    const text = pdf.toString('latin1').replace(/\/(CreationDate|ModDate) \(D:[^)]*\)/g, (m) => ' '.repeat(m.length));
    await writeFile(path, Buffer.from(text, 'latin1'));
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    console.log(`${guide.lang}/${guide.slug}: ${path}, ${pages} pages, ${guide.format}, ${(pdf.length / 1024).toFixed(0)} KiB`);
    return problems;
  } finally {
    await page.close();
  }
}
