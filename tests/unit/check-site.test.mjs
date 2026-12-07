import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { subPath } from '../../scripts/lib/serve.mjs';
import { build, root } from '../lib/hugo.mjs';

const check = (dir) => spawnSync('node', [join(root, 'scripts', 'check-site.mjs'), dir], { encoding: 'utf8' });

describe('check-site', () => {
  let site;
  before(() => {
    // minified, so attribute quotes are dropped; check-site resolves the relative URLs under /sub/
    site = build('site', '--minify');
    assert.equal(site.status, 0, site.stderr);
    // the check only needs the PDFs to exist, so placeholders save a Chromium run
    const { guides } = JSON.parse(readFileSync(join(site.dest, 'build-manifest.json'), 'utf8'));
    for (const g of guides) writeFileSync(join(site.dest, g.pdfPath), '%PDF-1.7');
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('passes on the fixture site', () => {
    const res = check(site.dest);
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /3 PDFs: ok/);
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
    const path = join(copy, 'ru', 'guides', 'alpha', 'index.html');
    writeFileSync(path, readFileSync(path, 'utf8').replace('</main>', `${html}</main>`));
  };

  const cases = [
    {
      name: 'broken internal link',
      html: '<a href=../missing/>x</a>',
      want: /guides\/alpha\/index\.html: <a href="\.\.\/missing\/">: no such file/,
    },
    {
      name: 'link outside the subpath',
      html: '<a href=/guides/alpha/>x</a>',
      want: new RegExp(`<a href="/guides/alpha/">: outside subpath ${subPath}`),
    },
    {
      // an alias page that redirects to a root-relative URL leaves the subpath
      name: 'root-relative meta refresh target',
      html: '<meta http-equiv=refresh content="0; url=/ru/guides/alpha/">',
      want: new RegExp(`<meta content="/ru/guides/alpha/">: outside subpath ${subPath}`),
    },
    {
      name: 'broken meta refresh target',
      html: '<meta http-equiv=Refresh content="0; URL=../missing/">',
      want: /<meta content="\.\.\/missing\/">: no such file/,
    },
    {
      // the server serves beta's index.html at ../beta, where its relative URLs resolve one level too high
      name: 'directory without a trailing slash',
      html: '<a href=../beta>b</a>',
      want: /<a href="\.\.\/beta">: directory without trailing slash/,
    },
    {
      name: 'broken anchor on the same page',
      html: '<a href=#nowhere>x</a>',
      want: /<a href="#nowhere">: no element with id nowhere in ru\/guides\/alpha\/index\.html/,
    },
    {
      name: 'broken anchor on another page',
      html: '<a href="../beta/#nowhere">x</a>',
      want: /no element with id nowhere in ru\/guides\/beta\/index\.html/,
    },
    {
      name: 'remote image src',
      html: '<img src=https://example.com/a.jpg alt=x>',
      want: /<img src="https:\/\/example\.com\/a\.jpg">: remote image/,
    },
    {
      name: 'remote image in srcset',
      html: '<img src=../../css/x.jpg srcset="https://example.com/a.jpg 480w" alt=x>',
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
      html: '<a href=../%zz/>x</a>',
      want: /<a href="\.\.\/%zz\/">: malformed percent-encoding/,
    },
    {
      name: 'invalid URL',
      html: '<a href="http://">x</a>',
      want: /<a href="http:\/\/">: invalid URL/,
    },
    {
      name: 'missing srcset candidate',
      html: '<picture><source srcset="../../missing-1.jpg 1x, ../../missing-2.jpg 2x"></picture>',
      want: /<source srcset="\.\.\/\.\.\/missing-2\.jpg">: no such file/,
    },
  ];
  for (const c of cases) {
    test(c.name, (t) => {
      assert.match(broken(t, (copy) => inject(copy, c.html)), c.want);
    });
  }

  test('external links, named anchors and directories with a slash are allowed', (t) => {
    const copy = mkdtempSync(join(tmpdir(), 'check-site-'));
    t.after(() => rmSync(copy, { recursive: true, force: true }));
    cpSync(site.dest, copy, { recursive: true });
    inject(copy, [
      '<a href=https://example.com/#x>x</a><a href=mailto:a@example.com>m</a>',
      '<a name=named></a><a href=#named>n</a><a href=../beta/>b</a>',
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
    inject(copy, '<a href=../../..%2foutside.html>x</a>');
    const res = check(copy);
    assert.equal(res.status, 1, res.stdout);
    assert.match(res.stderr, /<a href="\.\.\/\.\.\/\.\.%2foutside\.html">: no such file/);
  });

  test('missing PDF', (t) => {
    const stderr = broken(t, (copy) => rmSync(join(copy, 'ru', 'guides', 'beta', 'beta-ru.pdf')));
    assert.match(stderr, /build-manifest\.json: ru\/beta: missing PDF ru\/guides\/beta\/beta-ru\.pdf/);
  });
});
