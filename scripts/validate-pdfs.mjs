// Checks every PDF listed in build-manifest.json: page size, header and footer, outline, links and fonts.
// Usage: node scripts/validate-pdfs.mjs [publicDir]
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';

// Page sizes in pt; Chromium rounds them, for example A5 is written as 420 x 594.96.
const sizes = { A4: [595.28, 841.89], A5: [419.53, 595.28] };
const fontFamilies = new Set(['FiraSans', 'FiraSansCondensed']);
const tolerance = 1;

const dir = process.argv[2] ?? 'public';
const manifest = JSON.parse(await readFile(join(dir, 'build-manifest.json'), 'utf8'));
let failed = false;
for (const guide of manifest.guides) {
  const path = join(dir, guide.pdfPath);
  const problems = await validate(path, guide).catch((err) => [`read pdf: ${err.message}`]);
  if (problems.length) {
    failed = true;
    console.error(`${guide.lang}/${guide.slug}: ${path}`);
    for (const p of problems) console.error(`  ${p}`);
    continue;
  }
  console.log(`${guide.lang}/${guide.slug}: ok`);
}
if (failed) process.exit(1);

async function validate(path, guide) {
  const data = new Uint8Array(await readFile(path));
  if (Buffer.from(data.subarray(0, 5)).toString('latin1') !== '%PDF-') return ['file does not start with %PDF'];
  const task = getDocument({ data, fontExtraProperties: true, verbosity: 0 });
  const doc = await task.promise;
  const problems = [];
  const n = doc.numPages;
  if (n < 2) problems.push(`${n} page(s), want more than 1`);

  const want = sizes[guide.format];
  if (!want) problems.push(`unknown format ${guide.format}`);
  const text = [];
  const fonts = new Set();
  let external = 0;
  let wrongSize = false;
  for (let i = 1; i <= n; i++) {
    const page = await doc.getPage(i);
    const [x0, y0, x1, y1] = page.view;
    const [w, h] = [x1 - x0, y1 - y0];
    if (want && !wrongSize && (Math.abs(w - want[0]) > tolerance || Math.abs(h - want[1]) > tolerance)) {
      wrongSize = true;
      problems.push(`page size ${w.toFixed(2)} x ${h.toFixed(2)} pt on page ${i}, want ${guide.format} ${want.join(' x ')} pt`);
    }
    const content = await page.getTextContent();
    // a line break inside a wrapped title has no space item, only hasEOL
    text.push(content.items.map((t) => (t.hasEOL ? `${t.str} ` : t.str)).join('').replace(/\s+/g, ' '));
    const ops = await page.getOperatorList();
    ops.fnArray.forEach((fn, j) => {
      if (fn === OPS.setFont) fonts.add(page.commonObjs.get(ops.argsArray[j][0]).name);
    });
    const annots = await page.getAnnotations();
    external += annots.filter((a) => a.subtype === 'Link' && /^https?:/.test(a.url ?? '')).length;
    if (i === 2) {
      const internal = annots.filter((a) => a.subtype === 'Link' && a.dest);
      if (!internal.length) problems.push('page 2 (TOC) has no internal links');
      for (const a of internal) {
        const dest = typeof a.dest === 'string' ? await doc.getDestination(a.dest) : a.dest;
        if (!dest) problems.push(`page 2 (TOC) link to unknown destination ${JSON.stringify(a.dest)}`);
      }
    }
  }

  const footer = (i) => new RegExp(`(^|\\D)${i} / ${n}(\\D|$)`);
  if (!text[0]?.includes(guide.title)) problems.push('page 1 (cover) has no title');
  if (/(^|\D)1 \/ \d+(\D|$)/.test(text[0] ?? '')) problems.push('page 1 (cover) has a page number footer');
  if (n >= 2 && !text[1].includes(guide.title)) problems.push('page 2 has no title header');
  if (n >= 2 && !footer(2).test(text[1])) problems.push(`page 2 has no "2 / ${n}" footer`);

  const outline = await doc.getOutline();
  if (!outline?.length) problems.push('outline is empty');
  // the cover title is the top outline entry; a title that wraps on the cover must keep its spaces there
  const top = outline?.[0]?.title.replace(/\s+/g, ' ').trim();
  if (top && top !== guide.title) problems.push(`outline starts with "${top}", want the title "${guide.title}"`);
  if (!external) problems.push('no external link annotations');

  // embedded subsets are named like ABCDEF+FiraSans-Italic
  const unexpected = [...fonts].filter((f) => !fontFamilies.has(f.replace(/^[A-Z]{6}\+/, '').split('-')[0]));
  if (unexpected.length) problems.push(`unexpected fonts: ${unexpected.sort().join(', ')}`);
  await task.destroy();
  return problems;
}
