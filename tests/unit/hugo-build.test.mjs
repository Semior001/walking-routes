import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, fixtures, root } from '../lib/hugo.mjs';
import { attrs, byClass, elements, text } from '../lib/html.mjs';
import { subPath } from '../../scripts/lib/serve.mjs';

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
      guides: [
        { slug: 'alpha', title: 'Альфа - тестовая прогулка', url: 'guides/alpha/', printURL: 'guides/alpha/print.html', pdfPath: 'guides/alpha/alpha.pdf', format: 'A5' },
        { slug: 'beta', title: 'Бета - тестовая прогулка', url: 'guides/beta/', printURL: 'guides/beta/print.html', pdfPath: 'guides/beta/beta.pdf', format: 'A4' },
      ],
    });
  });

  test('route totals of a guide without transit show the walk only', () => {
    const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
    // 1200 m: ceil(1200 / 75) = 16
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 1,2 км, 16 мин']);
  });

  test('web page links to the guide PDF', () => {
    const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
    assert.ok(elements(html, 'a').some((a) => attrs(a).href === '../../guides/alpha/alpha.pdf'));
  });

  test('factcheck, image manifest and full-size originals are not published', () => {
    const out = files(site.dest);
    for (const slug of ['alpha', 'beta']) {
      assert.ok(!out.includes(join('guides', slug, 'factcheck.md')), `${slug} factcheck.md`);
      assert.ok(!out.includes(join('guides', slug, 'images.yaml')), `${slug} images.yaml`);
      assert.ok(!out.includes(join('guides', slug, 'map.json')), `${slug} map.json`);
      assert.ok(!out.includes(join('guides', slug, 'images', `${slug}.jpg`)), `${slug} original image`);
      assert.ok(!out.includes(join('guides', slug, 'images', 'wide.jpg')), `${slug} original wide image`);
      assert.ok(out.some((f) => f.startsWith(join('guides', slug, 'images', `${slug}_`))), `${slug} processed image`);
    }
  });
});

test("the stylesheet's font url() resolves relative to the stylesheet to a published font", (t) => {
  const site = build('site', '--minify');
  t.after(() => rmSync(site.dest, { recursive: true, force: true }));
  assert.equal(site.status, 0, site.stderr);

  // the pages are resolved under a subpath, so a root-relative url() would land outside it
  const base = new URL(subPath, 'http://site.invalid');
  for (const page of ['guides/alpha/index.html', 'guides/alpha/print.html']) {
    const html = readFileSync(join(site.dest, page), 'utf8');
    const link = elements(html, 'link').find((l) => attrs(l).rel === 'stylesheet');
    assert.ok(link, `${page}: stylesheet link`);
    const sheet = new URL(attrs(link).href, new URL(page, base));
    assert.ok(sheet.pathname.startsWith(`${subPath}css/`), `${page}: stylesheet ${sheet.pathname}`);
    const css = readFileSync(join(site.dest, sheet.pathname.slice(subPath.length)), 'utf8');
    const urls = [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((m) => m[1]);
    assert.ok(urls.some((u) => u.endsWith('.woff2')), `${page}: font url() in ${sheet.pathname}`);
    for (const u of urls) {
      assert.ok(!u.startsWith('/'), `${page}: root-relative url(${u})`);
      const font = new URL(u, sheet);
      assert.ok(font.pathname.startsWith(`${subPath}fonts/`), `${page}: url(${u}) resolves to ${font.pathname}`);
      assert.ok(existsSync(join(site.dest, font.pathname.slice(subPath.length))), `${page}: url(${u}) is not published`);
    }
  }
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

// items returns the li children of a list element
const items = (list) => list.childNodes.filter((n) => n.tagName === 'li');

// the legs guide: s1 walk 600 m, s2 walk 900 m with a 15 min override, s3 none, s4 tram 2 for 10 min, s5 none
describe('legs fixture', () => {
  let site;
  const page = (name) => readFileSync(join(site.dest, 'guides', 'g', name), 'utf8');
  before(() => {
    site = build('legs');
    assert.equal(site.status, 0, site.stderr);
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('route list shows the leg to the next stop', () => {
    const legs = items(byClass(page('index.html'), 'ol', 'route-list')[0]).map((li) => li.childNodes.filter((n) => n.tagName === 'span' && attrs(n).class === 'route-leg').map(text).join(''));
    assert.deepEqual(legs, ['8 мин пешком', '15 мин пешком', '', '10 мин, трамвай 2', '', '']);
    assert.equal(byClass(page('index.html'), 'svg', 'route-arrow').length, 3);
  });

  test('route totals sum walk meters and minutes, transit apart', () => {
    assert.deepEqual(byClass(page('index.html'), 'p', 'route-totals').map(text), ['Пешком: 1,5 км, 23 мин; на транспорте: 10 мин']);
  });

  test('stop headings show the leg from the previous stop, except the first and after none', () => {
    for (const name of ['index.html', 'print.html']) {
      const html = page(name);
      // the leg line, when present, is the second element after the heading, after the subtitle
      const legs = elements(html, 'h2').filter((h) => /^s\d$/.test(attrs(h).id)).map((h) => {
        const siblings = h.parentNode.childNodes.filter((n) => n.tagName);
        const leg = siblings[siblings.indexOf(h) + 2];
        return attrs(leg).class === 'stop-leg' ? text(leg) : '';
      });
      assert.deepEqual(legs, [
        '',
        'от предыдущей точки: 8 мин пешком',
        'от предыдущей точки: 15 мин пешком',
        '',
        'от предыдущей точки: 10 мин, трамвай 2',
        '',
      ], name);
    }
  });

  test('cover shows the distance computed from map.json', () => {
    for (const name of ['index.html', 'print.html']) {
      const facts = items(byClass(page(name), 'ul', 'cover-facts')[0]).map(text);
      assert.deepEqual(facts, ['1,5 км', '6 остановок'], name);
    }
  });

  test('map.json is not published', () => {
    assert.ok(!files(site.dest).includes(join('guides', 'g', 'map.json')));
  });

  test('route map draws walk paths, a dashed transit line and merged markers', () => {
    for (const name of ['index.html', 'print.html']) {
      const html = page(name);
      const svgs = byClass(html, 'svg', 'route-map-svg');
      assert.equal(svgs.length, 1, name);
      assert.equal(attrs(svgs[0]).viewBox, '0 0 1000 700', name);
      assert.equal(byClass(html, 'path', 'map-walk').length, 2, name);
      // s4 -> s5 is the tram leg; s3 and s4 share a marker, so does s5 with s6
      assert.deepEqual(byClass(html, 'line', 'map-transit').map((l) => attrs(l)), [{ class: 'map-transit', x1: '419.4', y1: '593.6', x2: '384.8', y2: '388.5' }], name);
      assert.deepEqual(byClass(html, 'g', 'map-marker').map(text), ['1', '2', '3-4', '5-6'], name);
      const attribution = byClass(html, 'figcaption', 'map-attribution');
      assert.equal(text(attribution[0]), '© участники OpenStreetMap', name);
      assert.equal(attrs(attribution[0].childNodes.find((n) => n.tagName === 'a')).href, 'https://www.openstreetmap.org/copyright', name);
    }
  });

  test('route map follows the route list, on the web and on the print route page', () => {
    const order = (html, section) => byClass(html, 'section', section)[0].childNodes.filter((n) => n.tagName).map((n) => attrs(n).class);
    assert.deepEqual(order(page('index.html'), 'route'), ['route-title', 'route-list', 'route-totals', 'route-map']);
    assert.deepEqual(order(page('print.html'), 'print-route'), ['route-title', 'route-map', 'route-list', 'route-totals']);
  });
});

// rewrite replaces from with to in file name of the bundle g, asserting the fixture has from
const rewrite = (g, name, from, to) => {
  const path = join(g, name);
  const src = readFileSync(path, 'utf8');
  assert.ok(src.includes(from), `${name} has ${from}`);
  writeFileSync(path, src.replace(from, to));
};

test('total walk time is the sum of the leg minutes shown', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }\n', '');
    rewrite(g, 'map.json', '"meters": 600', '"meters": 610');
    rewrite(g, 'map.json', '"meters": 900', '"meters": 910');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'guides', 'g', 'index.html'), 'utf8');
  // legs: ceil(610 / 75) = 9 and ceil(910 / 75) = 13; total: 22, while ceil(1520 / 75) would give 21
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['9 мин пешком', '13 мин пешком', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 1,5 км, 22 мин; на транспорте: 10 мин']);
});

describe('transit leg text names the mode and the line', () => {
  const cases = [
    ['bus with a line', 'bus', '{ mode: bus, line: "16", minutes: 10 }', '10 мин, автобус 16'],
    ['metro without a line', 'metro', '{ mode: metro, minutes: 4 }', '4 мин, метро'],
    ['funicular without a line', 'funicular', '{ mode: funicular, minutes: 3 }', '3 мин, фуникулёр'],
  ];
  for (const [name, mode, next, want] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => {
        rewrite(g, 'index.md', '{ mode: tram, line: "2", minutes: 10 }', next);
        rewrite(g, 'map.json', '"mode": "tram"', `"mode": "${mode}"`);
      }, 'legs');
      assert.equal(res.status, 0, res.stderr);
      const html = readFileSync(join(res.dest, 'guides', 'g', 'index.html'), 'utf8');
      assert.equal(byClass(html, 'span', 'route-leg').map(text)[2], want);
    });
  }
});

test('a walk of 0 meters shows no time and adds nothing to the total', (t) => {
  const res = buildVariant(t, (g) => rewrite(g, 'map.json', '"meters": 600', '"meters": 0'), 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'guides', 'g', 'index.html'), 'utf8');
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['пешком', '15 мин пешком', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 0,9 км, 15 мин; на транспорте: 10 мин']);
});

test('a map.json without walk meters shows no distance on the cover and no walk total', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }\n', '');
    rewrite(g, 'map.json', '"meters": 600', '"meters": 0');
    rewrite(g, 'map.json', '"meters": 900', '"meters": 0');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  for (const name of ['index.html', 'print.html']) {
    const html = readFileSync(join(res.dest, 'guides', 'g', name), 'utf8');
    assert.deepEqual(items(byClass(html, 'ul', 'cover-facts')[0]).map(text), ['6 остановок'], name);
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['на транспорте: 10 мин'], name);
  }
});

test('a guide without map.json shows walk legs without time, no totals and no map', (t) => {
  const res = buildVariant(t, (g) => rmSync(join(g, 'map.json')), 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'guides', 'g', 'index.html'), 'utf8');
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['пешком', '15 мин пешком', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'stop-leg').map(text), ['от предыдущей точки: пешком', 'от предыдущей точки: 15 мин пешком', 'от предыдущей точки: 10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals'), []);
  assert.deepEqual(items(byClass(html, 'ul', 'cover-facts')[0]).map(text), ['6 остановок']);
  for (const name of ['index.html', 'print.html']) {
    const out = readFileSync(join(res.dest, 'guides', 'g', name), 'utf8');
    assert.deepEqual(byClass(out, 'svg', 'route-map-svg'), [], name);
    assert.deepEqual(byClass(out, 'figure', 'route-map'), [], name);
  }
  // the print route page stays, with the route list alone
  const print = readFileSync(join(res.dest, 'guides', 'g', 'print.html'), 'utf8');
  assert.deepEqual(byClass(print, 'section', 'print-route')[0].childNodes.filter((n) => n.tagName).map((n) => attrs(n).class), ['route-title', 'route-list']);
});

describe('stale map.json fails the build', () => {
  const cases = [
    ['moved stop', '    coords: [47.5070, 19.0460]', '    coords: [47.5071, 19.0460]',
      /map\.json is stale at stop 6 \(s6 \[47\.5071 19\.046\] walk, map\.json has s6 \[47\.507 19\.046\] walk\), run task map/],
    ['changed mode', '    next: { mode: none }\n  - id: s4', '    next: { mode: walk }\n  - id: s4',
      /map\.json is stale at stop 3 \(s3 \[47\.487 19\.047\] walk, map\.json has s3 \[47\.487 19\.047\] none\), run task map/],
    // extra keeps the guide valid apart from the stale map.json: a stop needs a heading with its id
    ['renamed stop', '  - id: s1\n', '  - id: s0\n', /map\.json is stale at stop 1 \(s0 /,
      (g) => rewrite(g, 'index.md', '{#s1}', '{#s0}')],
    ['added stop', '    coords: [47.5070, 19.0460]', '    coords: [47.5070, 19.0460]\n    next: { mode: walk }\n  - id: s7\n    coords: [47.5080, 19.0460]',
      /map\.json is stale: it has 6 stops, the guide 7, run task map/,
      (g) => appendFileSync(join(g, 'index.md'), '\n## Седьмая {#s7}\n\nТекст.\n')],
  ];
  for (const [name, from, to, message, extra] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => {
        rewrite(g, 'index.md', from, to);
        extra?.(g);
      }, 'legs');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }
});

test('route.distance_km with map.json fails the build', (t) => {
  const res = buildVariant(t, (g) => rewrite(g, 'index.md', 'country: Страна\n', 'country: Страна\nroute:\n  distance_km: 2.5\n'), 'legs');
  assert.notEqual(res.status, 0, 'build must fail');
  assert.match(res.stderr, /route\.distance_km is not allowed with map\.json/);
});

describe('invalid next fails the build', () => {
  // each case replaces one line of the legs guide front matter
  const cases = [
    ['next on the last stop', '    coords: [47.5070, 19.0460]', '    coords: [47.5070, 19.0460]\n    next: { mode: walk }',
      /stop "s6": next on the last stop/],
    ['next is not a map', '    next: { mode: none }', '    next: none',
      /stop "s3": next must be a map with mode/],
    ['unknown mode', '    next: { mode: walk, minutes: 15 }', '    next: { mode: taxi, minutes: 15 }',
      /stop "s2": next\.mode "taxi" is unknown, want walk, none, tram, metro, bus, funicular$/m],
    ['missing mode', '    next: { mode: walk, minutes: 15 }', '    next: { minutes: 15 }',
      /stop "s2": next\.mode "" is unknown/],
    ['empty next', '    next: { mode: walk, minutes: 15 }', '    next: {}',
      /stop "s2": next\.mode "" is unknown/],
    ['false next', '    next: { mode: walk, minutes: 15 }', '    next: false',
      /stop "s2": next must be a map with mode/],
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
      const res = buildVariant(t, (g) => rewrite(g, 'index.md', from, to), 'legs');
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
