import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { subPath } from '../../scripts/lib/serve.mjs';
import { build, fixtures, root } from '../lib/hugo.mjs';

const script = (name, dir) => spawnSync('node', [join(root, 'scripts', name), dir], { encoding: 'utf8' });

// pageTexts returns the text of every page of a PDF
const pageTexts = async (path) => {
  const task = getDocument({ data: new Uint8Array(readFileSync(path)), verbosity: 0 });
  const doc = await task.promise;
  const texts = [];
  for (let i = 1; i <= doc.numPages; i++) {
    texts.push((await (await doc.getPage(i)).getTextContent()).items.map((t) => t.str).join(''));
  }
  await task.destroy();
  return texts;
};

// outlineTitles returns the titles of the top two outline levels of a PDF, with whitespace collapsed
const outlineTitles = async (path) => {
  const task = getDocument({ data: new Uint8Array(readFileSync(path)), verbosity: 0 });
  const outline = (await (await task.promise).getOutline()).flatMap((o) => [o, ...o.items]);
  await task.destroy();
  return outline.map((o) => o.title.replace(/\s+/g, ' ').trim());
};

describe('generated fixture PDFs', () => {
  let site;
  let gen;
  before(() => {
    // the generator serves the site under a subpath, so a root-relative URL in the output fails as a 404
    site = build('site', '--minify');
    assert.equal(site.status, 0, site.stderr);
    gen = script('generate-pdfs.mjs', site.dest);
    assert.equal(gen.status, 0, gen.stderr);
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));
  const pdfPath = (lang, slug) => join(site.dest, lang, 'guides', slug, `${slug}-${lang}.pdf`);

  test('generator writes a PDF per guide and reports pages and format', () => {
    for (const slug of ['alpha', 'beta']) {
      const pdf = readFileSync(pdfPath('ru', slug));
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    }
    assert.match(gen.stdout, /ru\/alpha: .*alpha-ru\.pdf, \d+ pages, A5, \d+ KiB/);
    assert.match(gen.stdout, /ru\/beta: .*beta-ru\.pdf, \d+ pages, A4, \d+ KiB/);
    assert.equal(readFileSync(pdfPath('en', 'alpha')).subarray(0, 5).toString(), '%PDF-');
    assert.match(gen.stdout, /en\/alpha: .*alpha-en\.pdf, \d+ pages, A5, \d+ KiB/);
  });

  test('generator output is byte-identical across runs', async () => {
    const path = pdfPath('ru', 'alpha');
    const first = readFileSync(path);
    assert.doesNotMatch(first.toString('latin1'), /\/(CreationDate|ModDate)/);
    // Chromium stamps dates with second precision, so a later second would show in an unblanked PDF.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    const again = script('generate-pdfs.mjs', site.dest);
    assert.equal(again.status, 0, again.stderr);
    assert.ok(readFileSync(path).equals(first), 'regenerated PDF differs');
  });

  test('validation passes for A5 and A4 guides', () => {
    const res = script('validate-pdfs.mjs', site.dest);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /alpha: ok/);
    assert.match(res.stdout, /beta: ok/);
    assert.match(res.stdout, /en\/alpha: ok/);
  });

  test('Cyrillic and Hungarian text is extractable', async () => {
    const text = (await pageTexts(pdfPath('ru', 'alpha'))).join(' ');
    assert.match(text, /Первая остановка/);
    assert.match(text, /Első megálló/);
  });

  test('outline keeps the dot after the stop number', async () => {
    const titles = await outlineTitles(pdfPath('ru', 'alpha'));
    assert.ok(titles.includes('1. Первая остановка'), titles.join('\n'));
    assert.ok(titles.includes('2. Вторая остановка'), titles.join('\n'));
  });

  test('outline has each heading at the top of a page once', async () => {
    // Chromium wrote "СодержаниеСодержание" when a page-top heading had a line-height below the font's own
    const headings = { ru: ['Содержание', 'Маршрут', 'Иллюстрации'], en: ['Contents', 'Route', 'Illustrations'] };
    for (const [lang, slug] of [['ru', 'alpha'], ['ru', 'beta'], ['en', 'alpha']]) {
      const titles = await outlineTitles(pdfPath(lang, slug));
      for (const want of headings[lang]) {
        assert.equal(titles.filter((t) => t === want).length, 1, `${lang}/${slug}: ${want} in\n${titles.join('\n')}`);
      }
    }
  });

  test('the English PDF has English text and outline titles', async () => {
    const path = pdfPath('en', 'alpha');
    const texts = await pageTexts(path);
    assert.match(texts[1], /Contents/, `page 2: ${texts[1]}`);
    assert.match(texts.join(' '), /The first stop/);
    const titles = await outlineTitles(path);
    assert.ok(titles.includes('1. The first stop'), titles.join('\n'));
  });

  test('review images are named by guide and language, with a home per language', (t) => {
    const out = mkdtempSync(join(tmpdir(), 'review-'));
    t.after(() => rmSync(out, { recursive: true, force: true }));
    // the script finds pdf.js under node_modules of the working dir
    const res = spawnSync('node', [join(root, 'scripts', 'render-pdf-pages.mjs'), site.dest, out], { cwd: root, encoding: 'utf8' });
    assert.equal(res.status, 0, res.stderr);
    const pdf = readdirSync(join(out, 'pdf'));
    for (const prefix of ['alpha-ru-p001-cover', 'alpha-en-p001-cover', 'beta-ru-p001-cover']) {
      assert.ok(pdf.includes(`${prefix}.png`), `${prefix}.png in ${pdf.join(', ')}`);
    }
    const web = readdirSync(join(out, 'web'));
    for (const name of ['home-ru-iphone', 'home-en-iphone', 'home-ru-desktop', 'home-en-desktop', 'alpha-en-desktop-top']) {
      assert.ok(web.includes(`${name}.png`), `${name}.png in ${web.join(', ')}`);
    }
  });

  test('the cover is one page and the TOC is page 2', async () => {
    // a cover a little taller than the paper would add a page 2 that still has the header and footer
    for (const slug of ['alpha', 'beta']) {
      const texts = await pageTexts(pdfPath('ru', slug));
      assert.match(texts[1], /Содержание/, `${slug} page 2: ${texts[1]}`);
    }
  });

  // siteCopy copies the generated site, applies change to the copy and returns the copy dir
  const siteCopy = (t, change) => {
    const copy = mkdtempSync(join(tmpdir(), 'pdf-variant-'));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    cpSync(site.dest, copy, { recursive: true });
    change(copy);
    return copy;
  };
  // regenerate rewrites alpha's print page with edit and builds the PDFs again
  const regenerate = (copy, edit) => {
    const path = join(copy, 'ru', 'guides', 'alpha', 'print.html');
    writeFileSync(path, edit(readFileSync(path, 'utf8')));
    const gen = script('generate-pdfs.mjs', copy);
    assert.equal(gen.status, 0, gen.stderr);
  };
  // the injected style comes after print.css, so it wins over the rules it replaces
  const style = (css) => (html) => html.replace('</head>', `<style>${css}</style></head>`);

  test('validation accepts a cover title that wraps onto several lines', async (t) => {
    const copy = siteCopy(t, (copy) => regenerate(copy, style('.cover-title { width: min-content; }')));
    const cover = await getDocument({ data: new Uint8Array(readFileSync(join(copy, 'ru', 'guides', 'alpha', 'alpha-ru.pdf'))), verbosity: 0 })
      .promise.then((doc) => doc.getPage(1)).then((page) => page.getTextContent());
    assert.ok(cover.items.filter((i) => i.hasEOL).length > 1, 'cover title wraps');
    const res = script('validate-pdfs.mjs', copy);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /alpha: ok/);
  });

  describe('validation failures', () => {
    const cases = [
      {
        name: 'fallback font',
        change: (copy) => regenerate(copy, style('.guide-body p { font-family: serif; }')),
        want: /alpha: .*\n {2}unexpected fonts: [A-Z]{6}\+\w+/,
      },
      {
        name: 'cover title wraps without its spaces in the outline',
        change: (copy) => regenerate(copy, style('.cover-title { width: min-content; white-space: normal; }')),
        want: /outline starts with "Альфа -тестоваяпрогулка", want the title "Альфа - тестовая прогулка"/,
      },
      {
        name: 'page number footer on the cover',
        // the cover page has no margins, so the injected footer needs a bottom margin to be painted
        change: (copy) => regenerate(copy, style('@page :first { margin-bottom: 18mm; @bottom-center { content: counter(page) " / " counter(pages); } }')),
        want: /page 1 \(cover\) has a page number footer/,
      },
      {
        name: 'page 2 without header and footer',
        change: (copy) => regenerate(copy, style('@page { @top-center { content: none; } @bottom-center { content: none; } }')),
        want: /page 2 has no title header\n {2}page 2 has no "2 \/ \d+" footer/,
      },
      {
        name: 'TOC without links',
        change: (copy) => regenerate(copy, (html) => html.replaceAll('href=#', 'data-href=#')),
        want: /page 2 \(TOC\) has no internal links/,
      },
      {
        name: 'no external links',
        change: (copy) => regenerate(copy, (html) => html.replace(/href=("?)https?:/g, 'data-href=$1https:')),
        want: /no external link annotations/,
      },
      {
        name: 'truncated file',
        change: (copy) => {
          const path = join(copy, 'ru', 'guides', 'alpha', 'alpha-ru.pdf');
          writeFileSync(path, readFileSync(path).subarray(0, 2000));
        },
        want: /ru\/alpha: .*alpha-ru\.pdf\n {2}read pdf: /,
      },
      {
        name: 'not a PDF',
        change: (copy) => writeFileSync(join(copy, 'ru', 'guides', 'alpha', 'alpha-ru.pdf'), '<html>'),
        want: /ru\/alpha: .*alpha-ru\.pdf\n {2}file does not start with %PDF/,
      },
      {
        name: 'wrong page size',
        // the A4 beta PDF in place of the A5 alpha PDF
        change: (copy) => copyFileSync(join(copy, 'ru', 'guides', 'beta', 'beta-ru.pdf'), join(copy, 'ru', 'guides', 'alpha', 'alpha-ru.pdf')),
        want: /page size 594\.96 x 841\.92 pt on page 1, want A5/,
      },
      {
        name: 'unknown format',
        change: (copy) => {
          const path = join(copy, 'build-manifest.json');
          writeFileSync(path, readFileSync(path, 'utf8').replace('"A5"', '"Letter"'));
        },
        want: /alpha: .*\n {2}unknown format Letter/,
      },
    ];
    for (const c of cases) {
      test(c.name, (t) => {
        const res = script('validate-pdfs.mjs', siteCopy(t, c.change));
        assert.equal(res.status, 1, res.stdout);
        assert.match(res.stderr, c.want);
        assert.doesNotMatch(res.stderr, /beta:/);
      });
    }

    test('missing file', (t) => {
      const res = script('validate-pdfs.mjs', siteCopy(t, (copy) => rmSync(join(copy, 'ru', 'guides', 'beta', 'beta-ru.pdf'))));
      assert.equal(res.status, 1);
      assert.match(res.stderr, /beta: .*\n {2}read pdf: ENOENT/);
    });
  });
});

describe('generator fails on a broken print page', () => {
  for (const [name, cause] of [
    ['broken-print-image', new RegExp(`broken image: http://127\\.0\\.0\\.1:\\d+${subPath}guides/g/missing\\.jpg`)],
    ['broken-print-external', /external request: https:\/\/fonts\.example\.com\/font\.css/],
    ['broken-print-console', /console error: boom from print page/],
    ['broken-print-font', /failed request: 404 http:\/\/127\.0\.0\.1:\d+\/fonts\/f\.woff2/],
  ]) {
    test(name, (t) => {
      const dir = mkdtempSync(join(tmpdir(), `${name}-`));
      t.after(() => rmSync(dir, { recursive: true, force: true }));
      cpSync(join(fixtures, name), dir, { recursive: true });
      const res = script('generate-pdfs.mjs', dir);
      assert.equal(res.status, 1, res.stdout);
      assert.match(res.stderr, cause);
      assert.throws(() => readFileSync(join(dir, 'guides', 'g', 'g.pdf')), { code: 'ENOENT' });
    });
  }
});
