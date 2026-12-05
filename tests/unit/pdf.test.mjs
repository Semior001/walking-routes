import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, fixtures, root } from '../lib/hugo.mjs';

const script = (name, dir) => spawnSync('node', [join(root, 'scripts', name), dir], { encoding: 'utf8' });

describe('generated fixture PDFs', () => {
  let site;
  let gen;
  before(() => {
    // a subpath build checks that the generator serves the site under the manifest base path
    site = build('site', '--minify', '--baseURL', '/sub/');
    assert.equal(site.status, 0, site.stderr);
    gen = script('generate-pdfs.mjs', site.dest);
    assert.equal(gen.status, 0, gen.stderr);
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('generator writes a PDF per guide and reports pages and format', () => {
    for (const slug of ['alpha', 'beta']) {
      const pdf = readFileSync(join(site.dest, 'guides', slug, `${slug}.pdf`));
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    }
    assert.match(gen.stdout, /alpha: .*alpha\.pdf, \d+ pages, A5, \d+ KiB/);
    assert.match(gen.stdout, /beta: .*beta\.pdf, \d+ pages, A4, \d+ KiB/);
  });

  test('validation passes for A5 and A4 guides', () => {
    const res = script('validate-pdfs.mjs', site.dest);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /alpha: ok/);
    assert.match(res.stdout, /beta: ok/);
  });

  test('validation finds a title that wraps on the cover', (t) => {
    const copy = mkdtempSync(join(tmpdir(), 'pdf-wrap-'));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    cpSync(site.dest, copy, { recursive: true });
    const path = join(copy, 'guides', 'alpha', 'print.html');
    writeFileSync(path, readFileSync(path, 'utf8').replace('</head>', '<style>.cover-title { width: min-content; }</style></head>'));
    const gen = script('generate-pdfs.mjs', copy);
    assert.equal(gen.status, 0, gen.stderr);
    const res = script('validate-pdfs.mjs', copy);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /alpha: ok/);
  });

  describe('validation failures', () => {
    let copy;
    before(() => {
      copy = mkdtempSync(join(tmpdir(), 'pdf-broken-'));
      cpSync(site.dest, copy, { recursive: true });
    });
    after(() => rmSync(copy, { recursive: true, force: true }));

    test('fallback font', () => {
      const path = join(copy, 'guides', 'alpha', 'print.html');
      writeFileSync(path, readFileSync(path, 'utf8').replace('</head>', '<style>.guide-body p { font-family: serif; }</style></head>'));
      const gen = script('generate-pdfs.mjs', copy);
      assert.equal(gen.status, 0, gen.stderr);
      const res = script('validate-pdfs.mjs', copy);
      assert.equal(res.status, 1);
      assert.match(res.stderr, /alpha: .*\n {2}unexpected fonts: [A-Z]{6}\+\w+/);
      assert.doesNotMatch(res.stderr, /beta:/);
    });

    test('truncated file', () => {
      const path = join(copy, 'guides', 'alpha', 'alpha.pdf');
      writeFileSync(path, readFileSync(path).subarray(0, 2000));
      const res = script('validate-pdfs.mjs', copy);
      assert.equal(res.status, 1);
      assert.match(res.stderr, /alpha: .*alpha\.pdf\n {2}read pdf: /);
    });

    test('wrong page size', () => {
      // the A4 beta PDF in place of the A5 alpha PDF
      copyFileSync(join(copy, 'guides', 'beta', 'beta.pdf'), join(copy, 'guides', 'alpha', 'alpha.pdf'));
      const res = script('validate-pdfs.mjs', copy);
      assert.equal(res.status, 1);
      assert.match(res.stderr, /page size 594\.96 x 841\.92 pt on page 1, want A5/);
      assert.doesNotMatch(res.stderr, /beta:/);
    });

    test('missing file', () => {
      rmSync(join(copy, 'guides', 'beta', 'beta.pdf'));
      const res = script('validate-pdfs.mjs', copy);
      assert.equal(res.status, 1);
      assert.match(res.stderr, /beta: .*\n {2}read pdf: ENOENT/);
    });
  });
});

describe('generator fails on a broken print page', () => {
  for (const [name, cause] of [
    ['broken-print-image', /broken image: http:\/\/127\.0\.0\.1:\d+\/guides\/g\/missing\.jpg/],
    ['broken-print-external', /external request: https:\/\/fonts\.example\.com\/font\.css/],
    ['broken-print-console', /console error: boom from print page/],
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
