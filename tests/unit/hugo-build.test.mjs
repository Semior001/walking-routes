import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const fixtures = join(root, 'tests', 'fixtures');

// builds the repo's templates against a fixture content dir into a fresh temp dir
function build(fixture, ...args) {
  const dest = mkdtempSync(join(tmpdir(), 'hugo-build-'));
  const res = spawnSync('hugo', [
    '--source', root,
    '--contentDir', join(fixtures, fixture, 'content'),
    '--destination', dest,
    '--noBuildLock',
    ...args,
  ], { encoding: 'utf8' });
  return { ...res, dest };
}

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
        { slug: 'alpha', title: 'Альфа - тестовая прогулка', printURL: '/guides/alpha/print.html', pdfPath: 'guides/alpha/alpha.pdf', format: 'A5' },
        { slug: 'beta', title: 'Бета - тестовая прогулка', printURL: '/guides/beta/print.html', pdfPath: 'guides/beta/beta.pdf', format: 'A4' },
      ],
    });
  });

  test('web page links to the guide PDF', () => {
    const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
    assert.match(html, /href="\/guides\/alpha\/alpha\.pdf"/);
  });

  test('factcheck, image manifest and full-size originals are not published', () => {
    const out = files(site.dest);
    for (const slug of ['alpha', 'beta']) {
      assert.ok(!out.includes(join('guides', slug, 'factcheck.md')), `${slug} factcheck.md`);
      assert.ok(!out.includes(join('guides', slug, 'images.yaml')), `${slug} images.yaml`);
      assert.ok(!out.includes(join('guides', slug, 'images', `${slug}.jpg`)), `${slug} original image`);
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
  assert.equal(manifest.guides[0].printURL, '/sub/guides/alpha/print.html');
  assert.equal(manifest.guides[0].pdfPath, 'guides/alpha/alpha.pdf');

  const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
  assert.match(html, /href="\/sub\/guides\/alpha\/alpha\.pdf"/);
  assert.match(html, /src="\/sub\/guides\/alpha\/images\/alpha_[^"]+\.jpg"/);
});

describe('broken guides fail the build', () => {
  const cases = [
    ['broken-missing-title', /missing required front matter field "title"/],
    ['broken-unknown-stop', /stop "stop" has no heading with that id/],
    ['broken-no-attribution', /images\.yaml entry "images\/a\.jpg": missing required field "attribution"/],
    ['broken-missing-image', /images\.yaml entry "images\/missing\.jpg": file does not exist/],
    ['broken-orphan-image', /image "images\/orphan\.jpg" is not listed in images\.yaml/],
    ['broken-no-factcheck', /missing factcheck\.md/],
    ['broken-bad-license', /license "All rights reserved" is not allowed/],
    ['broken-stop-without-image', /stop "bare" has no image and is not in image_exempt/],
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
