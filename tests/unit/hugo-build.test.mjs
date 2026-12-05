import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, fixtures, root } from '../lib/hugo.mjs';
import { attrs, elements } from '../lib/html.mjs';

function files(dir, prefix = '') {
  return readdirSync(join(dir, prefix), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(dir, join(prefix, e.name)) : [join(prefix, e.name)]);
}

describe('fixture site', () => {
  let site;
  before(() => {
    site = build('site');
    assert.equal(site.status, 0, site.stderr);
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('renders web and print output for each guide', () => {
    for (const slug of ['alpha', 'beta']) {
      assert.ok(existsSync(join(site.dest, 'guides', slug, 'index.html')), `${slug} index.html`);
      assert.ok(existsSync(join(site.dest, 'guides', slug, 'print.html')), `${slug} print.html`);
    }
    const home = readFileSync(join(site.dest, 'index.html'), 'utf8');
    assert.match(home, /Альфа - тестовая прогулка/);
    assert.match(home, /Бета - тестовая прогулка/);
  });

  test('manifest lists both guides with paths and formats', () => {
    const manifest = JSON.parse(readFileSync(join(site.dest, 'build-manifest.json'), 'utf8'));
    assert.deepEqual(manifest, {
      basePath: '/',
      guides: [
        { slug: 'alpha', title: 'Альфа - тестовая прогулка', url: '/guides/alpha/', printURL: '/guides/alpha/print.html', pdfPath: 'guides/alpha/alpha.pdf', format: 'A5' },
        { slug: 'beta', title: 'Бета - тестовая прогулка', url: '/guides/beta/', printURL: '/guides/beta/print.html', pdfPath: 'guides/beta/beta.pdf', format: 'A4' },
      ],
    });
  });

  test('web page links to the guide PDF', () => {
    const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
    assert.ok(elements(html, 'a').some((a) => attrs(a).href === '/guides/alpha/alpha.pdf'));
  });

  test('factcheck, image manifest and full-size originals are not published', () => {
    const out = files(site.dest);
    for (const slug of ['alpha', 'beta']) {
      assert.ok(!out.includes(join('guides', slug, 'factcheck.md')), `${slug} factcheck.md`);
      assert.ok(!out.includes(join('guides', slug, 'images.yaml')), `${slug} images.yaml`);
      assert.ok(!out.includes(join('guides', slug, 'images', `${slug}.jpg`)), `${slug} original image`);
      assert.ok(!out.includes(join('guides', slug, 'images', 'wide.jpg')), `${slug} original wide image`);
      assert.ok(out.some((f) => f.startsWith(join('guides', slug, 'images', `${slug}_`))), `${slug} processed image`);
    }
  });
});

test('build under a subpath prefixes all URLs', (t) => {
  const site = build('site', '--baseURL', 'https://example.org/sub/');
  t.after(() => rmSync(site.dest, { recursive: true, force: true }));
  assert.equal(site.status, 0, site.stderr);

  const manifest = JSON.parse(readFileSync(join(site.dest, 'build-manifest.json'), 'utf8'));
  assert.equal(manifest.basePath, '/sub/');
  assert.equal(manifest.guides[0].url, '/sub/guides/alpha/');
  assert.equal(manifest.guides[0].printURL, '/sub/guides/alpha/print.html');
  assert.equal(manifest.guides[0].pdfPath, 'guides/alpha/alpha.pdf');

  const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
  assert.ok(elements(html, 'a').some((a) => attrs(a).href === '/sub/guides/alpha/alpha.pdf'));
  assert.ok(elements(html, 'img').some((img) => /^\/sub\/guides\/alpha\/images\/alpha_[^/]+\.jpg$/.test(attrs(img).src)));
});

describe('broken guides fail the build', () => {
  const cases = [
    ['broken-missing-title', /missing required front matter field "title"/],
    ['broken-unknown-stop', /stop "stop" has no heading with that id/],
    ['broken-no-attribution', /images\.yaml entry "images\/a\.jpg": missing required field "attribution"/],
    ['broken-missing-image', /images\.yaml entry "images\/missing\.jpg": file does not exist/],
    // validate.html prefixes its messages with "guide", the image hook does not
    ['broken-orphan-image', /ERROR guide guides\/g\/index\.md: image "images\/orphan\.jpg" is not listed in images\.yaml/],
    ['broken-no-factcheck', /missing factcheck\.md/],
    ['broken-bad-license', /license "All rights reserved" is not allowed/],
    ['broken-stop-without-image', /stop "bare" has no image and is not in image_exempt/],
    ['broken-pdf-format', /pdf\.format "Letter" is not supported, want A4 or A5/],
    ['broken-missing-cover', /cover "images\/cover\.jpg" is not listed in images\.yaml/],
    ['broken-stop-without-id', /stop without id/],
    ['broken-duplicate-stop', /stop "stop" is listed twice/],
    ['broken-unknown-exempt', /image_exempt "stp" is not a stop id/],
    ['broken-unknown-section', /images\.yaml entry "images\/a\.jpg": section "nowhere" has no heading with that id/],
    ['broken-unused-image', /images\.yaml entry "images\/a\.jpg": not used in the guide text or as the cover/],
    ['broken-unlisted-body-image', /ERROR guides\/g\/index\.md: image "b\.jpg" is not listed in images\.yaml/],
    ['broken-missing-body-image', /ERROR guides\/g\/index\.md: image "images\/missing\.jpg" not found in the page bundle/],
  ];
  for (const [fixture, message] of cases) {
    test(fixture, (t) => {
      const res = build(fixture);
      t.after(() => rmSync(res.dest, { recursive: true, force: true }));
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }
});

// buildVariant copies the base fixture (by default a one-stop guide with one image) and applies change
// to its bundle dir g
const buildVariant = (t, change, base = 'broken-bad-license') => {
  const dir = mkdtempSync(join(tmpdir(), 'hugo-variant-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(fixtures, base), dir, { recursive: true });
  change(join(dir, 'content', 'guides', 'g'));
  const res = build(dir);
  t.after(() => rmSync(res.dest, { recursive: true, force: true }));
  return res;
};

test('legs fixture builds', (t) => {
  const res = build('legs');
  t.after(() => rmSync(res.dest, { recursive: true, force: true }));
  assert.equal(res.status, 0, res.stderr);
});

describe('invalid next fails the build', () => {
  // each case replaces one line of the legs guide front matter
  const cases = [
    ['next on the last stop', '    coords: [47.5070, 19.0460]', '    coords: [47.5070, 19.0460]\n    next: { mode: walk }',
      /stop "s6": next on the last stop/],
    ['next is not a map', '    next: { mode: none }', '    next: none',
      /stop "s3": next must be a map with mode/],
    ['unknown mode', '    next: { mode: walk, minutes: 15 }', '    next: { mode: taxi, minutes: 15 }',
      /stop "s2": next\.mode "taxi" is unknown/],
    ['missing mode', '    next: { mode: walk, minutes: 15 }', '    next: { minutes: 15 }',
      /stop "s2": next\.mode "" is unknown/],
    ['transit without minutes', '    next: { mode: tram, line: "2", minutes: 10 }', '    next: { mode: tram, line: "2" }',
      /stop "s4": next\.minutes is required with mode tram/],
    ['zero minutes', '    next: { mode: tram, line: "2", minutes: 10 }', '    next: { mode: tram, line: "2", minutes: 0 }',
      /stop "s4": next\.minutes 0 is not a positive integer/],
    ['negative minutes', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, minutes: -5 }',
      /stop "s2": next\.minutes -5 is not a positive integer/],
    ['fractional minutes', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, minutes: 1.5 }',
      /stop "s2": next\.minutes 1\.5 is not a positive integer/],
    ['string minutes', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, minutes: "15" }',
      /stop "s2": next\.minutes 15 is not a positive integer/],
    ['minutes with none', '    next: { mode: none }', '    next: { mode: none, minutes: 2 }',
      /stop "s3": next\.minutes and next\.line are not allowed with mode none/],
    ['line with none', '    next: { mode: none }', '    next: { mode: none, line: "2" }',
      /stop "s3": next\.minutes and next\.line are not allowed with mode none/],
    ['line with walk', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, line: "2" }',
      /stop "s2": next\.line is not allowed with mode walk/],
  ];
  for (const [name, from, to, message] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => {
        const path = join(g, 'index.md');
        const src = readFileSync(path, 'utf8');
        assert.ok(src.includes(from), `fixture has ${from}`);
        writeFileSync(path, src.replace(from, to));
      }, 'legs');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }
});

describe('image license allowlist', () => {
  const cases = [
    ['Public domain', true],
    ['CC0', true],
    ['CC0 1.0', true],
    ['CC BY', true],
    ['CC BY 4.0', true],
    ['CC BY 2.5', true],
    ['CC BY-SA 3.0', true],
    ['CC BY-SA 3.0 DE', true],
    ['CC BY-SA 3.0 IGO', true],
    ['CC BY-NC 4.0', false],
    ['CC BY-SA 5.0', false],
    ['CC BY-SA 3.0 de', false],
    ['All rights reserved', false],
  ];
  for (const [license, ok] of cases) {
    test(`${license}: ${ok ? 'allowed' : 'rejected'}`, (t) => {
      const res = buildVariant(t, (g) => {
        const path = join(g, 'images.yaml');
        writeFileSync(path, readFileSync(path, 'utf8').replace('All rights reserved', license));
      });
      if (ok) return assert.equal(res.status, 0, res.stderr);
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, new RegExp(`license "${license}" is not allowed`));
    });
  }
});

test('a guide without images builds without image_exempt', (t) => {
  const res = buildVariant(t, (g) => {
    rmSync(join(g, 'images.yaml'));
    rmSync(join(g, 'images'), { recursive: true });
    const path = join(g, 'index.md');
    writeFileSync(path, readFileSync(path, 'utf8').replace('![](images/a.jpg)', 'Текст.'));
  });
  assert.equal(res.status, 0, res.stderr);
});

test('print running title keeps a title with ":", quotes and "<" as a CSS string', (t) => {
  const res = buildVariant(t, (g) => {
    const path = join(g, 'index.md');
    writeFileSync(path, readFileSync(path, 'utf8').replace(/^title: .*$/m, `title: 'Город: "холм" <\\ b'`));
    const images = join(g, 'images.yaml');
    writeFileSync(images, readFileSync(images, 'utf8').replace('All rights reserved', 'CC0'));
  });
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'guides', 'g', 'print.html'), 'utf8');
  const style = elements(html, 'style').map((e) => e.childNodes.map((n) => n.value).join('')).find((s) => s.includes('@page'));
  assert.ok(style, 'print.html has the @page style');
  assert.ok(style.includes('content: "Город: \\"холм\\" \\3c \\\\ b"'), style);
});

test('guide archetype creates a complete bundle', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'hugo-new-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const f of ['hugo.toml', 'archetypes', 'layouts', 'i18n']) cpSync(join(root, f), join(dir, f), { recursive: true });
  mkdirSync(join(dir, 'content', 'guides'), { recursive: true });

  const res = spawnSync('hugo', ['new', 'content', 'guides/test-walk', '--noBuildLock'], { cwd: dir, encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  const bundle = join(dir, 'content', 'guides', 'test-walk');
  assert.deepEqual(readdirSync(bundle).sort(), ['factcheck.md', 'images.yaml', 'index.md']);
  assert.match(readFileSync(join(bundle, 'index.md'), 'utf8'), /^title: "Test Walk"$/m);
});
