import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, root } from '../lib/hugo.mjs';

const check = (dir) => spawnSync('node', [join(root, 'scripts', 'check-site.mjs'), dir], { encoding: 'utf8' });

describe('check-site', () => {
  let site;
  before(() => {
    // minified under a subpath: attribute quotes are dropped and every internal URL carries /sub/
    site = build('site', '--minify', '--baseURL', '/sub/');
    assert.equal(site.status, 0, site.stderr);
    // the check only needs the PDFs to exist, so placeholders save a Chromium run
    for (const slug of ['alpha', 'beta']) writeFileSync(join(site.dest, 'guides', slug, `${slug}.pdf`), '%PDF-1.7');
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('passes on the fixture site', () => {
    const res = check(site.dest);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /2 PDFs: ok/);
  });

  // broken copies the site, applies change and returns the check result
  const broken = (t, change) => {
    const copy = mkdtempSync(join(tmpdir(), 'check-site-'));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    cpSync(site.dest, copy, { recursive: true });
    change(copy);
    const res = check(copy);
    assert.equal(res.status, 1, res.stdout);
    return res.stderr;
  };
  const inject = (copy, html) => {
    const path = join(copy, 'guides', 'alpha', 'index.html');
    writeFileSync(path, readFileSync(path, 'utf8').replace('</main>', `${html}</main>`));
  };

  const cases = [
    {
      name: 'broken internal link',
      html: '<a href=/sub/guides/missing/>x</a>',
      want: /guides\/alpha\/index\.html: <a href="\/sub\/guides\/missing\/">: no such file/,
    },
    {
      name: 'link outside the base path',
      html: '<a href=/guides/alpha/>x</a>',
      want: /<a href="\/guides\/alpha\/">: outside base path \/sub\//,
    },
    {
      name: 'broken anchor on the same page',
      html: '<a href=#nowhere>x</a>',
      want: /<a href="#nowhere">: no element with id nowhere in guides\/alpha\/index\.html/,
    },
    {
      name: 'broken anchor on another page',
      html: '<a href="/sub/guides/beta/#nowhere">x</a>',
      want: /no element with id nowhere in guides\/beta\/index\.html/,
    },
    {
      name: 'remote image src',
      html: '<img src=https://example.com/a.jpg alt=x>',
      want: /<img src="https:\/\/example\.com\/a\.jpg">: remote image/,
    },
    {
      name: 'remote image in srcset',
      html: '<img src=/sub/css/x.jpg srcset="https://example.com/a.jpg 480w" alt=x>',
      want: /<img srcset="https:\/\/example\.com\/a\.jpg">: remote image/,
    },
    {
      name: 'remote stylesheet',
      html: '<link rel=stylesheet href=https://fonts.example.com/x.css>',
      want: /<link href="https:\/\/fonts\.example\.com\/x\.css">: remote resource/,
    },
    {
      name: 'remote script',
      html: '<script src=https://example.com/x.js></script>',
      want: /<script src="https:\/\/example\.com\/x\.js">: remote resource/,
    },
    {
      name: 'malformed percent-encoding',
      html: '<a href=/sub/guides/%zz/>x</a>',
      want: /<a href="\/sub\/guides\/%zz\/">: malformed percent-encoding/,
    },
    {
      name: 'invalid URL',
      html: '<a href="http://">x</a>',
      want: /<a href="http:\/\/">: invalid URL/,
    },
    {
      name: 'missing srcset candidate',
      html: '<picture><source srcset="/sub/missing-1.jpg 1x, /sub/missing-2.jpg 2x"></picture>',
      want: /<source srcset="\/sub\/missing-2\.jpg">: no such file/,
    },
  ];
  for (const c of cases) {
    test(c.name, (t) => {
      assert.match(broken(t, (copy) => inject(copy, c.html)), c.want);
    });
  }

  test('external links, named anchors and directories without a slash are allowed', (t) => {
    const copy = mkdtempSync(join(tmpdir(), 'check-site-'));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    cpSync(site.dest, copy, { recursive: true });
    inject(copy, [
      '<a href=https://example.com/#x>x</a><a href=mailto:a@example.com>m</a>',
      '<a name=named></a><a href=#named>n</a><a href=/sub/guides/beta>b</a>',
    ].join(''));
    const res = check(copy);
    assert.equal(res.status, 0, res.stderr);
  });

  test('encoded traversal does not resolve to a file outside the site', (t) => {
    // the site sits one level below a dir holding outside.html, which a missing guard would find
    const parent = mkdtempSync(join(tmpdir(), 'check-site-'));
    t.after(() => rmSync(parent, { recursive: true, force: true }));
    const copy = join(parent, 'public');
    cpSync(site.dest, copy, { recursive: true });
    writeFileSync(join(parent, 'outside.html'), '<p>outside</p>');
    inject(copy, '<a href=/sub/..%2foutside.html>x</a>');
    const res = check(copy);
    assert.equal(res.status, 1, res.stdout);
    assert.match(res.stderr, /<a href="\/sub\/\.\.%2foutside\.html">: no such file/);
  });

  test('missing PDF', (t) => {
    const stderr = broken(t, (copy) => rmSync(join(copy, 'guides', 'beta', 'beta.pdf')));
    assert.match(stderr, /build-manifest\.json: beta: missing PDF guides\/beta\/beta\.pdf/);
  });
});
