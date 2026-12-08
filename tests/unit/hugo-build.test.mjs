import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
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

  test('renders web and print output for each guide under ru/, and an English home under en/', () => {
    for (const slug of ['alpha', 'beta']) {
      assert.ok(existsSync(join(site.dest, 'ru', 'guides', slug, 'index.html')), `${slug} index.html`);
      assert.ok(existsSync(join(site.dest, 'ru', 'guides', slug, 'print.html')), `${slug} print.html`);
      assert.ok(!existsSync(join(site.dest, 'guides', slug, 'print.html')), `${slug} print.html outside ru/`);
    }
    const home = readFileSync(join(site.dest, 'ru', 'index.html'), 'utf8');
    assert.match(home, /Альфа - тестовая прогулка/);
    assert.match(home, /Бета - тестовая прогулка/);
    assert.equal(elements(readFileSync(join(site.dest, 'en', 'index.html'), 'utf8'), 'html').map((h) => attrs(h).lang)[0], 'en');
  });

  test('the manifest is written once, at the site root', () => {
    assert.ok(existsSync(join(site.dest, 'build-manifest.json')));
    assert.deepEqual(files(site.dest).filter((f) => f.endsWith('build-manifest.json')), ['build-manifest.json']);
  });

  test('the root index.html is the language picker, not a Hugo redirect', () => {
    const html = readFileSync(join(site.dest, 'index.html'), 'utf8');
    const links = Object.fromEntries(elements(html, 'a').map(attrs).map((a) => [a.hreflang, a.href]));
    assert.deepEqual(links, { ru: './ru/', en: './en/' });
    assert.equal(elements(html, 'script').length, 1);
    assert.ok(!elements(html, 'meta').some((m) => attrs(m)['http-equiv'] !== undefined), 'no meta refresh');
    const urls = ['a', 'link', 'script', 'img'].flatMap((tag) => elements(html, tag).map(attrs).flatMap((a) => [a.href, a.src]))
      .filter(Boolean);
    assert.ok(urls.length > 0);
    for (const url of urls) assert.doesNotMatch(url, /^\//, `root-relative URL ${url}`);
  });

  test('the old guide URL redirects to the Russian page with a relative target', () => {
    const html = readFileSync(join(site.dest, 'guides', 'alpha', 'index.html'), 'utf8');
    const refresh = elements(html, 'meta').map(attrs).find((m) => m['http-equiv'] === 'refresh');
    assert.equal(refresh?.content, '0; url=../../ru/guides/alpha/');
  });

  test('the old section URL redirects to the Russian section with a relative target', () => {
    const html = readFileSync(join(site.dest, 'guides', 'index.html'), 'utf8');
    const refresh = elements(html, 'meta').map(attrs).find((m) => m['http-equiv'] === 'refresh');
    assert.equal(refresh?.content, '0; url=../ru/guides/');
  });

  test('manifest lists every guide of every language with paths, formats and colours', () => {
    const manifest = JSON.parse(readFileSync(join(site.dest, 'build-manifest.json'), 'utf8'));
    assert.deepEqual(manifest, {
      guides: [
        { lang: 'ru', slug: 'alpha', title: 'Альфа - тестовая прогулка', url: 'ru/guides/alpha/', printURL: 'ru/guides/alpha/print.html', pdfPath: 'ru/guides/alpha/alpha-ru.pdf', format: 'A5', color: '#3a7ae0' },
        { lang: 'ru', slug: 'beta', title: 'Бета - тестовая прогулка', url: 'ru/guides/beta/', printURL: 'ru/guides/beta/print.html', pdfPath: 'ru/guides/beta/beta-ru.pdf', format: 'A4', color: '#2a9d6f' },
        { lang: 'en', slug: 'alpha', title: 'Alpha - a test walk', url: 'en/guides/alpha/', printURL: 'en/guides/alpha/print.html', pdfPath: 'en/guides/alpha/alpha-en.pdf', format: 'A5', color: '#3a7ae0' },
      ],
    });
  });

  // alpha has index.en.md with text only: route data, prices, colour and format come from index.md
  describe('English translation', () => {
    const page = (lang, name) => readFileSync(join(site.dest, lang, 'guides', 'alpha', name), 'utf8');
    // the UI strings and the decimal separator of a language may differ, the numbers may not
    const numbers = (html, tag, cls) => byClass(html, tag, cls).map((e) => text(e).match(/\d+([.,]\d+)?/g).map((n) => n.replace(',', '.')));

    test('shows the price and walk times from the Russian front matter', () => {
      for (const [tag, cls] of [['p', 'route-totals'], ['p', 'stop-meta'], ['span', 'route-leg'], ['ul', 'cover-facts']]) {
        const want = numbers(page('ru', 'index.html'), tag, cls);
        assert.ok(want.length > 0, `${cls} in ru`);
        assert.deepEqual(numbers(page('en', 'index.html'), tag, cls), want, cls);
      }
      assert.match(text(byClass(page('en', 'index.html'), 'p', 'route-totals')[0]), /1400/);
    });

    test('carries the Russian colour and PDF format', () => {
      for (const name of ['index.html', 'print.html']) {
        assert.deepEqual(byClass(page('en', name), 'article', 'guide').map((a) => attrs(a).style), ['--c: #3a7ae0'], name);
      }
      assert.deepEqual(byClass(readFileSync(join(site.dest, 'en', 'index.html'), 'utf8'), 'li', 'card').map((c) => attrs(c).style), ['--c: #3a7ae0']);
      const { guides } = JSON.parse(readFileSync(join(site.dest, 'build-manifest.json'), 'utf8'));
      const pick = (lang) => guides.filter((g) => g.lang === lang && g.slug === 'alpha').map(({ color, format }) => ({ color, format }));
      assert.deepEqual(pick('en'), pick('ru'));
    });

    test('renders its own text fields and stop dates, with the Russian local name', () => {
      const html = page('en', 'index.html');
      assert.deepEqual(byClass(html, 'p', 'cover-place').map(text), ['Alpha, Test country']);
      assert.deepEqual(byClass(html, 'p', 'cover-subtitle').map(text), ['The first test route']);
      assert.deepEqual(byClass(html, 'p', 'stop-subtitle').map(text), ['Első megálló · AD 1900', 'Második megálló · AD 1950']);
    });

    test('writes English quotes and a decimal point; Russian keeps guillemets and a decimal comma', () => {
      const para = (lang) => elements(page(lang, 'index.html'), 'p').map(text).find((t) => /^(The text of|Текст) /.test(t));
      assert.equal(para('en'), 'The text of the \u201cfirst\u201d stop.');
      assert.equal(para('ru'), 'Текст \u00abпервой\u00bb остановки.');
      assert.match(text(byClass(page('en', 'index.html'), 'p', 'route-totals')[0]), /^On foot: 1\.2 km, 19 min;/);
      assert.match(text(byClass(page('ru', 'index.html'), 'p', 'route-totals')[0]), /^Пешком: 1,2 км, 19 мин;/);
    });

    test('the TOC and the route list show a typographer apostrophe in a heading once escaped', () => {
      for (const name of ['index.html', 'print.html']) {
        const links = [...byClass(page('en', name), 'ol', 'toc-list'), ...byClass(page('en', name), 'ol', 'route-list')].flatMap((l) => elements(l, 'a')).map(text);
        assert.ok(links.filter((t) => t.includes('keeper')).length >= 2, `${name}: ${links.join('; ')}`);
        for (const t of links.filter((l) => l.includes('keeper'))) assert.match(t, /keeper\u2019s stop$/, name);
      }
    });

    test('renders the English caption and alt, with the shared attribution', () => {
      const html = page('en', 'index.html');
      const figure = elements(html, 'figure').find((f) => elements(f, 'img').some((i) => /alpha_/.test(attrs(i).src)));
      assert.equal(attrs(elements(figure, 'img')[0]).alt, 'A red rectangle');
      assert.equal(text(elements(figure, 'figcaption')[0]), 'A test square Fortepan / Test, CC BY-SA 3.0');
      const credits = byClass(page('en', 'print.html'), 'ol', 'credits-list').flatMap((l) => elements(l, 'li')).map(text);
      assert.deepEqual(credits, ['A test square. Fortepan / Test, CC BY-SA 3.0', 'A wide image. Wikimedia Commons, CC0', 'A plan of the square. Test project, CC BY 4.0']);
    });
  });

  describe('language switch in the header', () => {
    const switchLink = (path) => {
      const links = byClass(readFileSync(join(site.dest, ...path, 'index.html'), 'utf8'), 'a', 'language-switch').map(attrs);
      assert.equal(links.length, 1, path.join('/'));
      return links[0];
    };
    const cases = [
      ['the Russian guide links to its English page', ['ru', 'guides', 'alpha'], { href: '../../../en/guides/alpha/', hreflang: 'en', lang: 'en' }],
      ['the English guide links back to its Russian page', ['en', 'guides', 'alpha'], { href: '../../../ru/guides/alpha/', hreflang: 'ru', lang: 'ru' }],
      ['an untranslated guide links to the other home', ['ru', 'guides', 'beta'], { href: '../../../en/', hreflang: 'en', lang: 'en' }],
      ['the Russian home links to the English home', ['ru'], { href: '../en/', hreflang: 'en', lang: 'en' }],
      ['the English home links to the Russian home', ['en'], { href: '../ru/', hreflang: 'ru', lang: 'ru' }],
    ];
    for (const [name, path, want] of cases) {
      test(name, () => {
        const { href, hreflang, lang } = switchLink(path);
        assert.deepEqual({ href, hreflang, lang }, want);
      });
    }
  });

  test('route totals of a guide without transit show the walk only', () => {
    const html = readFileSync(join(site.dest, 'ru', 'guides', 'alpha', 'index.html'), 'utf8');
    // 1200 m up 30 m: ceil(1200 / 75 + 30 / 10) = 19; with 2 stops of 5 min: 29, rounded to 30
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 1,2 км, 19 мин; подъём 30 м, спуск 10 м; всего около 30 мин; билеты и проезд: около 1400 форинтов']);
  });

  test('web page links to the guide PDF of its language', () => {
    for (const lang of ['ru', 'en']) {
      const html = readFileSync(join(site.dest, lang, 'guides', 'alpha', 'index.html'), 'utf8');
      const want = `../../../${lang}/guides/alpha/alpha-${lang}.pdf`;
      assert.ok(elements(html, 'a').some((a) => attrs(a).href === want), `${lang} links ${want}`);
    }
  });

  test('the guide colour is set as --c on the guide article and on each home card', () => {
    const colours = { alpha: '#3a7ae0', beta: '#2a9d6f' };
    for (const [slug, colour] of Object.entries(colours)) {
      for (const page of ['index.html', 'print.html']) {
        const html = readFileSync(join(site.dest, 'ru', 'guides', slug, page), 'utf8');
        assert.deepEqual(byClass(html, 'article', 'guide').map((a) => attrs(a).style), [`--c: ${colour}`], `${slug} ${page}`);
      }
    }
    const home = readFileSync(join(site.dest, 'ru', 'index.html'), 'utf8');
    // the cards and their titles come in the same order
    const titles = byClass(home, 'h2', 'card-title').map(text);
    const cards = byClass(home, 'li', 'card').map((c, i) => [titles[i], attrs(c).style]);
    assert.deepEqual(cards, [
      ['Альфа - тестовая прогулка', `--c: ${colours.alpha}`],
      ['Бета - тестовая прогулка', `--c: ${colours.beta}`],
    ]);
  });

  test('factcheck, image manifest and full-size originals are not published in any language', () => {
    const out = files(site.dest);
    for (const slug of ['alpha', 'beta']) {
      const originals = readdirSync(join(fixtures, 'site', 'content', 'guides', slug, 'images'));
      for (const lang of ['ru', 'en']) {
        for (const name of ['factcheck.md', 'images.yaml', 'map.json']) {
          assert.ok(!out.includes(join(lang, 'guides', slug, name)), `${lang} ${slug} ${name}`);
        }
      }
      // an original keeps its file name; a processed copy gets a hash suffix
      assert.deepEqual(out.filter((f) => originals.includes(basename(f))), [], `${slug} original images`);
      assert.ok(out.some((f) => f.startsWith(join('ru', 'guides', slug, 'images', `${slug}_`))), `${slug} processed image`);
    }
  });
});

test("the stylesheet's font url() resolves relative to the stylesheet to a published font", (t) => {
  const site = build('site', '--minify');
  t.after(() => rmSync(site.dest, { recursive: true, force: true }));
  assert.equal(site.status, 0, site.stderr);

  // the pages are resolved under a subpath, so a root-relative url() would land outside it
  const base = new URL(subPath, 'http://site.invalid');
  for (const page of ['ru/guides/alpha/index.html', 'ru/guides/alpha/print.html']) {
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
// and builds it with the extra hugo args
const buildVariant = (t, change, base = 'broken-bad-license', ...args) => {
  const dir = mkdtempSync(join(tmpdir(), 'hugo-variant-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(fixtures, base), dir, { recursive: true });
  change(join(dir, 'content', 'guides', 'g'));
  const res = build(dir, ...args);
  t.after(() => rmSync(res.dest, { recursive: true, force: true }));
  return res;
};

// items returns the li children of a list element
const items = (list) => list.childNodes.filter((n) => n.tagName === 'li');

// the legs guide: s1 walk 600 m up 30 m, s2 (visit 60 min, ticket 1400) walk 900 m up 4 m down 12 m with a 15 min
// override, s3 none, s4 tram 2 for 10 min with a 450 fare, s5 none; the other stops take the default 5 min visit
describe('legs fixture', () => {
  let site;
  const page = (name) => readFileSync(join(site.dest, 'ru', 'guides', 'g', name), 'utf8');
  before(() => {
    site = build('legs');
    assert.equal(site.status, 0, site.stderr);
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  test('route list shows the leg to the next stop', () => {
    const legs = items(byClass(page('index.html'), 'ol', 'route-list')[0]).map((li) => li.childNodes.filter((n) => n.tagName === 'span' && attrs(n).class === 'route-leg').map(text).join(''));
    // s1: ceil(600 / 75 + 30 / 10) = 11
    assert.deepEqual(legs, ['11 мин пешком, подъём 30 м', '15 мин пешком', '', '10 мин, трамвай 2', '', '']);
    assert.equal(byClass(page('index.html'), 'svg', 'route-arrow').length, 3);
  });

  // total: 26 walk + 10 transit + 85 visits = 121, rounded to 120
  const totals = 'Пешком: 1,5 км, 26 мин; на транспорте: 10 мин; подъём 34 м, спуск 12 м; всего около 2 ч; билеты и проезд: около 1850 форинтов';

  test('route totals sum walk meters and minutes, transit apart, climb, total time and price', () => {
    for (const name of ['index.html', 'print.html']) {
      assert.deepEqual(byClass(page(name), 'p', 'route-totals').map(text), [totals], name);
    }
  });

  test('stop meta shows the visit time and the ticket price of a stop that sets them', () => {
    for (const name of ['index.html', 'print.html']) {
      const visits = byClass(page(name), 'p', 'stop-meta');
      assert.deepEqual(visits.map(text), ['около 1 ч, билет 1400 форинтов'], name);
      // after the leg line of the s2 heading
      const siblings = visits[0].parentNode.childNodes.filter((n) => n.tagName);
      const i = siblings.indexOf(visits[0]);
      assert.equal(attrs(siblings[i - 1]).class, 'stop-leg', name);
      assert.equal(attrs(siblings[i - 3]).id, 's2', name);
    }
    // on the web, in the text column, not with the photos
    assert.equal(attrs(byClass(page('index.html'), 'p', 'stop-meta')[0].parentNode).class, 'stop-text');
  });

  test('home card facts show the distance and the total time only', () => {
    const html = readFileSync(join(site.dest, 'ru', 'index.html'), 'utf8');
    assert.deepEqual(items(byClass(html, 'ul', 'card-facts')[0]).map(text), ['Город', '1,5 км', 'около 2 ч']);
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
        'от предыдущей точки: 11 мин пешком, подъём 30 м',
        'от предыдущей точки: 15 мин пешком',
        '',
        'от предыдущей точки: 10 мин, трамвай 2',
        '',
      ], name);
    }
  });

  test('cover shows the distance, climb, total time and price computed from map.json and front matter', () => {
    for (const name of ['index.html', 'print.html']) {
      const facts = items(byClass(page(name), 'ul', 'cover-facts')[0]).map(text);
      assert.deepEqual(facts, ['1,5 км', 'подъём 34 м, спуск 12 м', 'около 2 ч', 'около 1850 форинтов', '6 остановок'], name);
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
      assert.equal(text(attribution[0]), '© участники OpenStreetMap, высоты: Open-Meteo, produced using Copernicus WorldDEM-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved', name);
      const links = attribution[0].childNodes.filter((n) => n.tagName === 'a').map((a) => attrs(a).href);
      // Open-Meteo asks for a credit to the Copernicus programme, whose DEM it serves
      assert.deepEqual(links, ['https://www.openstreetmap.org/copyright', 'https://open-meteo.com/', 'https://doi.org/10.5270/ESA-c5d3d65'], name);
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
  const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
  // legs: ceil(610 / 75 + 30 / 10) = 12 and ceil(910 / 75 + 4 / 10) = 13; total: 25, while one leg of 1520 m up 34 m
  // would give ceil(1520 / 75 + 34 / 10) = 24
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['12 мин пешком, подъём 30 м', '13 мин пешком', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text)[0].split('; ').slice(0, 2), ['Пешком: 1,5 км, 25 мин', 'на транспорте: 10 мин']);
});

describe('walk leg time adds 1 min per 10 m of climb, the text names a climb from 10 m', () => {
  // each case rewrites the climb of s1 (600 m) and s2 (900 m, 15 min override)
  const cases = [
    ['climb of 10 m is named', '"up": 30', '"up": 10', 0, '9 мин пешком, подъём 10 м'],
    ['climb of 9 m is not named', '"up": 30', '"up": 9', 0, '9 мин пешком'],
    ['no climb gives the flat pace', '"up": 30', '"up": 0', 0, '8 мин пешком'],
    ['minutes override wins over the climb', '"up": 4', '"up": 12', 1, '15 мин пешком, подъём 12 м'],
  ];
  for (const [name, from, to, i, want] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => rewrite(g, 'map.json', from, to), 'legs');
      assert.equal(res.status, 0, res.stderr);
      const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
      assert.equal(byClass(html, 'span', 'route-leg').map(text)[i], want);
    });
  }
});

test('next.up and next.down replace the map.json climb in the leg text, the leg time and the totals', (t) => {
  const res = buildVariant(t, (g) => rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, up: 20, down: 0 }'), 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
  // s2: ceil(900 / 75 + 20 / 10) = 14, map.json has up 4 and down 12
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['11 мин пешком, подъём 30 м', '14 мин пешком, подъём 20 м', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text)[0].split('; ').slice(0, 3), ['Пешком: 1,5 км, 25 мин', 'на транспорте: 10 мин', 'подъём 50 м']);
  assert.equal(items(byClass(html, 'ul', 'cover-facts')[0]).map(text)[1], 'подъём 50 м');
});

describe('invalid next.up or next.down fails the build', () => {
  // each case replaces one line of the legs guide front matter
  const cases = [
    ['up with none', '    next: { mode: none }', '    next: { mode: none, up: 0 }',
      /stop "s3": next\.up and next\.down are allowed only with mode walk/],
    ['down with tram', 'minutes: 10, price: 450 }', 'minutes: 10, price: 450, down: 0 }',
      /stop "s4": next\.up and next\.down are allowed only with mode walk/],
    ['negative up', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, up: -5 }',
      /stop "s2": next\.up -5 is not a non-negative integer/],
    ['fractional down', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, down: 2.5 }',
      /stop "s2": next\.down 2\.5 is not a non-negative integer/],
    ['string up', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, up: "5" }',
      /stop "s2": next\.up 5 is not a non-negative integer/],
  ];
  for (const [name, from, to, message] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => rewrite(g, 'index.md', from, to), 'legs');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }

  test('without map.json', (t) => {
    const res = buildVariant(t, (g) => {
      rmSync(join(g, 'map.json'));
      rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, up: 0 }');
    }, 'legs');
    assert.notEqual(res.status, 0, 'build must fail');
    assert.match(res.stderr, /stop "s2": next\.up and next\.down correct map\.json and are not allowed without it/);
  });
});

describe('total time adds visits to the walk and transit minutes and rounds to the nearest 15 min', () => {
  // the legs guide: 26 walk + 10 transit + 25 default visits + the s2 visit
  const visit = (n) => (g) => rewrite(g, 'index.md', '    visit: 60', `    visit: ${n}`);
  const cases = [
    ['whole hours', visit(60), 'около 2 ч'], // 121 -> 120
    ['hours and minutes, rounded up', visit(70), 'около 2 ч 15 мин'], // 131 -> 135
    ['hours and minutes, rounded down', visit(80), 'около 2 ч 15 мин'], // 141 -> 135
    ['7 min over rounds down', visit(66), 'около 2 ч'], // 127 -> 120
    ['8 min over rounds up', visit(67), 'около 2 ч 15 мин'], // 128 -> 135
    ['an explicit visit of 0', visit(0), 'около 1 ч'], // 61 -> 60
    ['minutes only, at least 15', (g) => {
      // 0 walk + 1 transit + 0 visits
      rewrite(g, 'index.md', '    visit: 60\n', '');
      rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }\n', '');
      rewrite(g, 'index.md', 'minutes: 10, price', 'minutes: 1, price');
      const md = join(g, 'index.md');
      writeFileSync(md, readFileSync(md, 'utf8').replaceAll('    coords:', '    visit: 0\n    coords:'));
      rewrite(g, 'map.json', '"meters": 600', '"meters": 0');
      rewrite(g, 'map.json', '"meters": 900', '"meters": 0');
    }, 'около 15 мин'],
  ];
  for (const [name, change, want] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, change, 'legs');
      assert.equal(res.status, 0, res.stderr);
      const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
      // the facts end with the time, the price and the stop count
      assert.equal(items(byClass(html, 'ul', 'cover-facts')[0]).map(text).at(-3), want);
    });
  }
});

test('a climb of 0 and a price of 0 are hidden', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'map.json', '"up": 30', '"up": 0');
    rewrite(g, 'map.json', '"up": 4', '"up": 0');
    rewrite(g, 'map.json', '"down": 12', '"down": 0');
    rewrite(g, 'index.md', '    price: 1400', '    price: 0');
    rewrite(g, 'index.md', 'price: 450', 'price: 0');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  for (const name of ['index.html', 'print.html']) {
    const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', name), 'utf8');
    // total: 23 + 10 + 85 = 118, rounded to 120
    assert.deepEqual(items(byClass(html, 'ul', 'cover-facts')[0]).map(text), ['1,5 км', 'около 2 ч', '6 остановок'], name);
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 1,5 км, 23 мин; на транспорте: 10 мин; всего около 2 ч'], name);
    assert.deepEqual(byClass(html, 'p', 'stop-meta').map(text), ['около 1 ч'], name);
  }
});

test('a climb of 0 with a descent shows the descent alone', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'map.json', '"up": 30', '"up": 0');
    rewrite(g, 'map.json', '"up": 4', '"up": 0');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  for (const name of ['index.html', 'print.html']) {
    const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', name), 'utf8');
    assert.equal(items(byClass(html, 'ul', 'cover-facts')[0]).map(text)[1], 'спуск 12 м', name);
    assert.equal(byClass(html, 'p', 'route-totals').map(text)[0].split('; ')[2], 'спуск 12 м', name);
  }
});

describe('stop meta writes the visit time like the total time', () => {
  // each case rewrites the visit of s2, which has a ticket of 1400
  const cases = [
    ['minutes', '    visit: 60', '    visit: 45', 'около 45 мин, билет 1400 форинтов'],
    ['hours and minutes', '    visit: 60', '    visit: 90', 'около 1 ч 30 мин, билет 1400 форинтов'],
    ['a ticket without visit shows no default time', '    visit: 60\n', '', 'билет 1400 форинтов'],
  ];
  for (const [name, from, to, want] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => rewrite(g, 'index.md', from, to), 'legs');
      assert.equal(res.status, 0, res.stderr);
      const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
      assert.deepEqual(byClass(html, 'p', 'stop-meta').map(text), [want]);
    });
  }
});

describe('transit leg text names the mode and the line', () => {
  const cases = [
    ['bus with a line', 'bus', '{ mode: bus, line: "16", minutes: 10 }', '10 мин, автобус 16'],
    ['metro without a line', 'metro', '{ mode: metro, minutes: 4 }', '4 мин, метро'],
    ['funicular without a line', 'funicular', '{ mode: funicular, minutes: 3 }', '3 мин, фуникулёр'],
    ['taxi', 'taxi', '{ mode: taxi, minutes: 10 }', '10 мин, такси'],
  ];
  for (const [name, mode, next, want] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => {
        rewrite(g, 'index.md', '{ mode: tram, line: "2", minutes: 10, price: 450 }', next);
        rewrite(g, 'map.json', '"mode": "tram"', `"mode": "${mode}"`);
      }, 'legs');
      assert.equal(res.status, 0, res.stderr);
      const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
      assert.equal(byClass(html, 'span', 'route-leg').map(text)[2], want);
    });
  }
});

describe('taxi leg', () => {
  const taxi = (minutes) => (g) => {
    rewrite(g, 'index.md', '{ mode: tram, line: "2", minutes: 10, price: 450 }', `{ mode: taxi, minutes: ${minutes} }`);
    rewrite(g, 'map.json', '"mode": "tram"', '"mode": "taxi"');
  };

  test('adds its minutes to the transit and total time', (t) => {
    const res = buildVariant(t, taxi(20), 'legs');
    assert.equal(res.status, 0, res.stderr);
    const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
    // total: 26 walk + 20 taxi + 85 visits = 131, rounded to 135
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 1,5 км, 26 мин; на транспорте: 20 мин; подъём 34 м, спуск 12 м; всего около 2 ч 15 мин; билеты и проезд: около 1400 форинтов']);
    assert.equal(byClass(html, 'p', 'stop-leg').map(text).at(-1), 'от предыдущей точки: 20 мин, такси');
  });

  test('the English page names the mode', (t) => {
    const res = buildVariant(t, (g) => {
      const alpha = join(g, '..', 'alpha');
      rmSync(join(alpha, 'map.json'));
      rewrite(alpha, 'index.md', '    price: 1400\n', '    price: 1400\n    next: { mode: taxi, minutes: 10 }\n');
    }, 'site');
    assert.equal(res.status, 0, res.stderr);
    const en = readFileSync(join(res.dest, 'en', 'guides', 'alpha', 'index.html'), 'utf8');
    assert.deepEqual(byClass(en, 'span', 'route-leg').map(text), ['10 min, taxi']);
  });
});

test('a walk of 0 meters shows no time and adds nothing to the total', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'map.json', '"meters": 600', '"meters": 0');
    rewrite(g, 'map.json', '"up": 30', '"up": 0');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['пешком', '15 мин пешком', '10 мин, трамвай 2']);
  // total: 15 + 10 + 85 = 110, rounded to 105
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['Пешком: 0,9 км, 15 мин; на транспорте: 10 мин; подъём 4 м, спуск 12 м; всего около 1 ч 45 мин; билеты и проезд: около 1850 форинтов']);
});

test('a map.json without walk meters shows no distance on the cover and no walk total', (t) => {
  const res = buildVariant(t, (g) => {
    rewrite(g, 'index.md', '    next: { mode: walk, minutes: 15 }\n', '');
    rewrite(g, 'map.json', '"meters": 600', '"meters": 0');
    rewrite(g, 'map.json', '"meters": 900', '"meters": 0');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  for (const name of ['index.html', 'print.html']) {
    const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', name), 'utf8');
    // total: 0 + 10 + 85 = 95, rounded to 90
    assert.deepEqual(items(byClass(html, 'ul', 'cover-facts')[0]).map(text), ['подъём 34 м, спуск 12 м', 'около 1 ч 30 мин', 'около 1850 форинтов', '6 остановок'], name);
    assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['на транспорте: 10 мин; подъём 34 м, спуск 12 м; всего около 1 ч 30 мин; билеты и проезд: около 1850 форинтов'], name);
  }
});

test('a guide without map.json shows walk legs without time, route.duration and price, no computed totals and no map', (t) => {
  const res = buildVariant(t, (g) => {
    rmSync(join(g, 'map.json'));
    rewrite(g, 'index.md', 'country: Страна\n', 'country: Страна\nroute:\n  duration: "1-2 часа"\n');
  }, 'legs');
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'index.html'), 'utf8');
  assert.deepEqual(byClass(html, 'span', 'route-leg').map(text), ['пешком', '15 мин пешком', '10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'stop-leg').map(text), ['от предыдущей точки: пешком', 'от предыдущей точки: 15 мин пешком', 'от предыдущей точки: 10 мин, трамвай 2']);
  assert.deepEqual(byClass(html, 'p', 'route-totals').map(text), ['билеты и проезд: около 1850 форинтов']);
  assert.deepEqual(items(byClass(html, 'ul', 'cover-facts')[0]).map(text), ['1-2 часа', 'около 1850 форинтов', '6 остановок']);
  const home = readFileSync(join(res.dest, 'ru', 'index.html'), 'utf8');
  assert.deepEqual(items(byClass(home, 'ul', 'card-facts')[0]).map(text), ['Город', '1-2 часа']);
  for (const name of ['index.html', 'print.html']) {
    const out = readFileSync(join(res.dest, 'ru', 'guides', 'g', name), 'utf8');
    assert.deepEqual(byClass(out, 'svg', 'route-map-svg'), [], name);
    assert.deepEqual(byClass(out, 'figure', 'route-map'), [], name);
  }
  // the print route page stays, with the route list and the price alone
  const print = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'print.html'), 'utf8');
  assert.deepEqual(byClass(print, 'section', 'print-route')[0].childNodes.filter((n) => n.tagName).map((n) => attrs(n).class), ['route-title', 'route-list', 'route-totals']);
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

describe('a walk leg in map.json without a climb or descent fails the build', () => {
  const cases = [
    ['no climb', '"up": 30,', /map\.json is stale: walk leg from "s1" has no climb or descent, run task map/],
    ['no descent', ',\n      "down": 12', /map\.json is stale: walk leg from "s2" has no climb or descent, run task map/],
  ];
  for (const [name, from, message] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => rewrite(g, 'map.json', from, ''), 'legs');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }
});

describe('invalid visit or price fails the build', () => {
  // each case replaces one line of stop s2 in the legs guide front matter
  const cases = [
    ['negative price', '    price: 1400', '    price: -10', /stop "s2": price -10 is not a non-negative integer/],
    ['fractional price', '    price: 1400', '    price: 14.5', /stop "s2": price 14\.5 is not a non-negative integer/],
    ['string price', '    price: 1400', '    price: "1400"', /stop "s2": price 1400 is not a non-negative integer/],
    ['price not divisible by 10', '    price: 1400', '    price: 1401', /stop "s2": price 1401 is not divisible by 10/],
    ['negative visit', '    visit: 60', '    visit: -5', /stop "s2": visit -5 is not a non-negative integer/],
    ['fractional visit', '    visit: 60', '    visit: 7.5', /stop "s2": visit 7\.5 is not a non-negative integer/],
  ];
  for (const [name, from, to, message] of cases) {
    test(name, (t) => {
      const res = buildVariant(t, (g) => rewrite(g, 'index.md', from, to), 'legs');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }
});

describe('EUR prices', () => {
  // eur sets currency: EUR on the legs guide and replaces the s2 ticket (1400) and the s4 tram fare (450)
  const eur = (ticket, fare) => (g) => {
    rewrite(g, 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\ncurrency: EUR\n');
    rewrite(g, 'index.md', '    price: 1400', `    price: ${ticket}`);
    rewrite(g, 'index.md', 'price: 450 }', `price: ${fare} }`);
  };
  const page = (res, name, lang = 'ru', slug = 'g') => readFileSync(join(res.dest, lang, 'guides', slug, name), 'utf8');
  const prices = (html) => ({
    cover: items(byClass(html, 'ul', 'cover-facts')[0]).map(text).at(-2),
    totals: byClass(html, 'p', 'route-totals').map(text)[0].split('; ').at(-1),
    meta: byClass(html, 'p', 'stop-meta').map(text),
  });

  test('show cents with the decimal separator, whole euros without decimals, and add a fare without truncation', (t) => {
    const res = buildVariant(t, eur(10, 2.50), 'legs');
    assert.equal(res.status, 0, res.stderr);
    for (const name of ['index.html', 'print.html']) {
      assert.deepEqual(prices(page(res, name)), {
        cover: 'около 12,50 евро',
        totals: 'билеты и проезд: около 12,50 евро',
        meta: ['около 1 ч, билет 10 евро'],
      }, name);
    }
  });

  test('a whole euro amount need not be divisible by 10', (t) => {
    const res = buildVariant(t, eur(6, 2), 'legs');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(prices(page(res, 'index.html')), {
      cover: 'около 8 евро',
      totals: 'билеты и проезд: около 8 евро',
      meta: ['около 1 ч, билет 6 евро'],
    });
  });

  test('cents below 10 keep the leading zero', (t) => {
    const res = buildVariant(t, eur(12.05, 0.01), 'legs');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(prices(page(res, 'index.html')), {
      cover: 'около 12,06 евро',
      totals: 'билеты и проезд: около 12,06 евро',
      meta: ['около 1 ч, билет 12,05 евро'],
    });
  });

  test('totals add cents exactly', (t) => {
    const res = buildVariant(t, eur(0.10, 0.20), 'legs');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(prices(page(res, 'index.html')), {
      cover: 'около 0,30 евро',
      totals: 'билеты и проезд: около 0,30 евро',
      meta: ['около 1 ч, билет 0,10 евро'],
    });
  });

  test('a price whose cents are not exact in binary passes', (t) => {
    const res = buildVariant(t, eur(0.29, 0.58), 'legs');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(prices(page(res, 'index.html')), {
      cover: 'около 0,87 евро',
      totals: 'билеты и проезд: около 0,87 евро',
      meta: ['около 1 ч, билет 0,29 евро'],
    });
  });

  test('the English page writes the euro sign before the amount', (t) => {
    const res = buildVariant(t, (g) => {
      const alpha = join(g, '..', 'alpha');
      rewrite(alpha, 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\ncurrency: EUR\n');
      rewrite(alpha, 'index.md', '    price: 1400', '    price: 12.5');
    }, 'site');
    assert.equal(res.status, 0, res.stderr);
    const en = page(res, 'index.html', 'en', 'alpha');
    assert.equal(items(byClass(en, 'ul', 'cover-facts')[0]).map(text).find((f) => f.includes('€')), 'about €12.50');
    assert.match(text(byClass(en, 'p', 'route-totals')[0]), /tickets and fares: about €12\.50$/);
    assert.deepEqual(byClass(en, 'p', 'stop-meta').map(text), ['ticket €12.50']);
    assert.deepEqual(byClass(page(res, 'index.html', 'ru', 'alpha'), 'p', 'stop-meta').map(text), ['билет 12,50 евро']);
  });

  test('currency HUF renders the same as no currency', (t) => {
    const huf = buildVariant(t, (g) => rewrite(g, 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\ncurrency: HUF\n'), 'legs');
    const none = buildVariant(t, () => {}, 'legs');
    assert.equal(huf.status, 0, huf.stderr);
    assert.equal(none.status, 0, none.stderr);
    for (const name of ['index.html', 'print.html']) assert.equal(page(huf, name), page(none, name), name);
    assert.deepEqual(byClass(page(huf, 'index.html'), 'p', 'stop-meta').map(text), ['около 1 ч, билет 1400 форинтов']);
  });

  describe('invalid currency or EUR price fails the build', () => {
    const amount = (v) => new RegExp(`stop "s2": price ${v} is not a non-negative EUR amount with at most 2 decimals`);
    const cases = [
      ['unknown currency', (g) => rewrite(g, 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\ncurrency: USD\n'),
        /currency "USD" is unknown, want HUF, EUR/],
      ['3 decimals', eur(12.345, 2), amount('12\\.345')],
      ['negative price', eur(-1, 2), amount('-1')],
      ['string price', eur('"12"', 2), amount('12')],
      ['fare with 3 decimals', eur(10, 2.505),
        /stop "s4": next\.price 2\.505 is not a non-negative EUR amount with at most 2 decimals/],
      ['HUF rule unchanged with currency HUF', (g) => {
        rewrite(g, 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\ncurrency: HUF\n');
        rewrite(g, 'index.md', '    price: 1400', '    price: 14.5');
      }, /stop "s2": price 14\.5 is not a non-negative integer/],
      ['fractional visit with currency EUR', (g) => {
        eur(10, 2)(g);
        rewrite(g, 'index.md', '    visit: 60', '    visit: 1.5');
      }, /stop "s2": visit 1\.5 is not a non-negative integer/],
    ];
    for (const [name, change, message] of cases) {
      test(name, (t) => {
        const res = buildVariant(t, change, 'legs');
        assert.notEqual(res.status, 0, 'build must fail');
        assert.match(res.stderr, message);
      });
    }
  });
});

test('route.duration with map.json fails the build', (t) => {
  const res = buildVariant(t, (g) => rewrite(g, 'index.md', 'country: Страна\n', 'country: Страна\nroute:\n  duration: "1-2 часа"\n'), 'legs');
  assert.notEqual(res.status, 0, 'build must fail');
  assert.match(res.stderr, /route\.duration is not allowed with map\.json/);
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
    ['unknown mode', '    next: { mode: walk, minutes: 15 }', '    next: { mode: boat, minutes: 15 }',
      /stop "s2": next\.mode "boat" is unknown, want walk, none, tram, metro, bus, funicular, taxi$/m],
    ['missing mode', '    next: { mode: walk, minutes: 15 }', '    next: { minutes: 15 }',
      /stop "s2": next\.mode "" is unknown/],
    ['empty next', '    next: { mode: walk, minutes: 15 }', '    next: {}',
      /stop "s2": next\.mode "" is unknown/],
    ['false next', '    next: { mode: walk, minutes: 15 }', '    next: false',
      /stop "s2": next must be a map with mode/],
    ['transit without minutes', '    next: { mode: tram, line: "2", minutes: 10, price: 450 }', '    next: { mode: tram, line: "2" }',
      /stop "s4": next\.minutes is required with mode tram/],
    ['taxi without minutes', '    next: { mode: tram, line: "2", minutes: 10, price: 450 }', '    next: { mode: taxi }',
      /stop "s4": next\.minutes is required with mode taxi/],
    ['line with taxi', '    next: { mode: tram, line: "2", minutes: 10, price: 450 }', '    next: { mode: taxi, line: "2", minutes: 10 }',
      /stop "s4": next\.line is not allowed with mode taxi/],
    ['zero minutes', '    next: { mode: tram, line: "2", minutes: 10, price: 450 }', '    next: { mode: tram, line: "2", minutes: 0 }',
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
    ['price with walk', '    next: { mode: walk, minutes: 15 }', '    next: { mode: walk, minutes: 15, price: 100 }',
      /stop "s2": next\.price is allowed only with a transit mode/],
    ['price with none', '    next: { mode: none }', '    next: { mode: none, price: 100 }',
      /stop "s3": next\.price is allowed only with a transit mode/],
    ['negative fare', 'minutes: 10, price: 450 }', 'minutes: 10, price: -450 }',
      /stop "s4": next\.price -450 is not a non-negative integer/],
    ['fractional fare', 'minutes: 10, price: 450 }', 'minutes: 10, price: 4.5 }',
      /stop "s4": next\.price 4\.5 is not a non-negative integer/],
    ['string fare', 'minutes: 10, price: 450 }', 'minutes: 10, price: "450" }',
      /stop "s4": next\.price 450 is not a non-negative integer/],
    ['fare not divisible by 10', 'minutes: 10, price: 450 }', 'minutes: 10, price: 455 }',
      /stop "s4": next\.price 455 is not divisible by 10/],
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

describe('guide colour', () => {
  const cases = [
    ['missing', '', /guide guides\/g\/index\.md: missing required route field "color"/],
    ['without #', 'color: "e0703a"\n', /guide guides\/g\/index\.md: color "e0703a" must be #rrggbb/],
    ['short', 'color: "#e07"\n', /color "#e07" must be #rrggbb/],
    ['a CSS expression', 'color: "#e0703a; background: red"\n', /color "#e0703a; background: red" must be #rrggbb/],
  ];
  for (const [name, to, message] of cases) {
    test(`${name} fails the build`, (t) => {
      const res = buildVariant(t, (g) => {
        rewrite(g, 'index.md', 'color: "#3a7ae0"\n', to);
        rewrite(g, 'images.yaml', 'All rights reserved', 'CC0');
      });
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }

  test('#rrggbb in either case builds', (t) => {
    const res = buildVariant(t, (g) => {
      rewrite(g, 'index.md', 'color: "#3a7ae0"', 'color: "#3A7AE0"');
      rewrite(g, 'images.yaml', 'All rights reserved', 'CC0');
    });
    assert.equal(res.status, 0, res.stderr);
  });
});

// the web page moves the top-level figures of a stop beside its text, splitting the body by regex
describe('stop sections', () => {
  const variant = (t, body) => buildVariant(t, (g) => {
    rewrite(g, 'index.md', '![](images/a.jpg)', body);
    rewrite(g, 'images.yaml', 'All rights reserved', 'CC0');
  });

  const cases = [
    ['in a paragraph', 'Текст ![](images/a.jpg) дальше.', 'p'],
    ['in a list item', '- пункт\n\n  ![](images/a.jpg)\n\n- ещё пункт', 'li'],
    ['in a quote', '> ![](images/a.jpg)', 'blockquote'],
    ['in a timeline', '{{< timeline >}}\n![](images/a.jpg)\n{{< /timeline >}}', 'div'],
  ];
  for (const [name, body, tag] of cases) {
    test(`an image ${name} fails the build`, (t) => {
      const res = variant(t, body);
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, new RegExp(`guide guides/g/index\\.md: stop "stop": an image inside <${tag}> would be moved out of it`));
    });
  }

  test('a level-2 heading inside an aside fails the build', (t) => {
    const res = variant(t, '![](images/a.jpg)\n\n{{< aside type="context" >}}\n## Внутри\n\nТекст.\n{{< /aside >}}');
    assert.notEqual(res.status, 0, 'build must fail');
    assert.match(res.stderr, /guide guides\/g\/index\.md: a level-2 heading is inside <aside>/);
  });
});

test('the home page has no lead without params.description', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'hugo-config-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const config = join(dir, 'hugo.toml');
  const src = readFileSync(join(root, 'hugo.toml'), 'utf8');
  assert.match(src, /^description = .*\n/m);
  writeFileSync(config, src.replace(/^description = .*\n/m, ''));
  const res = build('site', '--config', config);
  t.after(() => rmSync(res.dest, { recursive: true, force: true }));
  assert.equal(res.status, 0, res.stderr);
  const html = readFileSync(join(res.dest, 'ru', 'index.html'), 'utf8');
  assert.equal(byClass(html, 'h1', 'home-title').length, 1);
  assert.deepEqual(byClass(html, 'p', 'home-lead'), []);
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
  const html = readFileSync(join(res.dest, 'ru', 'guides', 'g', 'print.html'), 'utf8');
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

// a translation sets text only; the fixture site's alpha has index.en.md
describe('English translation', () => {
  const alpha = (g) => join(g, '..', 'alpha');
  const cases = [
    ['a ticket price', (a) => rewrite(a, 'index.en.md', '    dates: "AD 1900"\n', '    dates: "AD 1900"\n    price: 100\n'),
      /guide guides\/alpha\/index\.en\.md: stop "first": field "price" is not translatable/],
    ['a colour', (a) => rewrite(a, 'index.en.md', 'city: Alpha\n', 'city: Alpha\ncolor: "#000000"\n'),
      /guide guides\/alpha\/index\.en\.md: front matter field "color" is not translatable/],
    ['an extra stop id', (a) => rewrite(a, 'index.en.md', '    dates: "AD 1950"\n', '    dates: "AD 1950"\n  - id: third\n'),
      /guide guides\/alpha\/index\.en\.md: stop ids \[first second third\] differ from the default language page \[first second\]/],
    ['the stop ids in another order', (a) => rewrite(a, 'index.en.md', '  - id: first\n    dates: "AD 1900"\n  - id: second\n    dates: "AD 1950"\n',
      '  - id: second\n    dates: "AD 1950"\n  - id: first\n    dates: "AD 1900"\n'),
      /guide guides\/alpha\/index\.en\.md: stop ids \[second first\] differ from the default language page \[first second\]/],
    ['a missing title', (a) => rewrite(a, 'index.en.md', 'title: "Alpha - a test walk"\n', ''),
      /guide guides\/alpha\/index\.en\.md: missing required front matter field "title"/],
    ['a missing subtitle the Russian page sets', (a) => rewrite(a, 'index.en.md', 'subtitle: "The first test route"\n', ''),
      /guide guides\/alpha\/index\.en\.md: missing front matter field "subtitle", the default language page sets it/],
    ['missing stop dates the Russian page sets', (a) => rewrite(a, 'index.en.md', '    dates: "AD 1950"\n', ''),
      /guide guides\/alpha\/index\.en\.md: stop "second": missing field "dates", the default language page sets it/],
    ['a heading without the stop id', (a) => rewrite(a, 'index.en.md', "## The keeper's stop {#second}", "## The keeper's stop"),
      /guide guides\/alpha\/index\.en\.md: stop "second" has no heading with that id/],
    ['an image the English text does not show', (a) => {
      const path = join(a, 'index.en.md');
      writeFileSync(path, readFileSync(path, 'utf8').replaceAll('![](images/wide.jpg)', ''));
    }, /guide guides\/alpha\/index\.en\.md: images\.yaml entry "images\/wide\.jpg": not used in the guide text or as the cover/],
    ['a missing en: caption', (a) => rewrite(a, 'images.yaml', '    caption: "A wide image"\n', ''),
      /guide guides\/alpha\/index\.en\.md: images\.yaml entry "images\/wide\.jpg": missing required field "en\.caption"/],
    ['a missing en: alt', (a) => rewrite(a, 'images.yaml', '    alt: "A blue rectangle"\n', ''),
      /guide guides\/alpha\/index\.en\.md: images\.yaml entry "images\/wide\.jpg": missing required field "en\.alt"/],
    ['no Russian page', (a) => rmSync(join(a, 'index.md')),
      /guide guides\/alpha\/index\.en\.md: no ru page in the bundle/],
  ];
  for (const [name, change, message] of cases) {
    test(`${name} fails the build`, (t) => {
      const res = buildVariant(t, (g) => change(alpha(g)), 'site');
      assert.notEqual(res.status, 0, 'build must fail');
      assert.match(res.stderr, message);
    });
  }

  test('takes the PDF format from the Russian front matter', (t) => {
    const res = buildVariant(t, (g) => rewrite(alpha(g), 'index.md', 'color: "#3a7ae0"\n', 'color: "#3a7ae0"\npdf:\n  format: A4\n'), 'site');
    assert.equal(res.status, 0, res.stderr);
    const { guides } = JSON.parse(readFileSync(join(res.dest, 'build-manifest.json'), 'utf8'));
    assert.deepEqual(guides.filter((g) => g.slug === 'alpha').map((g) => [g.lang, g.format]), [['ru', 'A4'], ['en', 'A4']]);
    assert.match(readFileSync(join(res.dest, 'en', 'guides', 'alpha', 'print.html'), 'utf8'), /@page \{ size: A4;/);
  });
});

describe('draft guide', () => {
  const draft = (lang) => (g) => {
    const name = lang === 'ru' ? 'index.md' : `index.${lang}.md`;
    rewrite(join(g, '..', 'alpha'), name, '---\n', '---\ndraft: true\n');
  };
  const both = (g) => { draft('ru')(g); draft('en')(g); };
  const guides = (res) => JSON.parse(readFileSync(join(res.dest, 'build-manifest.json'), 'utf8')).guides;
  const switchHref = (res) => {
    const links = byClass(readFileSync(join(res.dest, 'ru', 'guides', 'alpha', 'index.html'), 'utf8'), 'a', 'language-switch').map(attrs);
    assert.equal(links.length, 1);
    return links[0].href;
  };

  test('is left out of a build without drafts', (t) => {
    const res = buildVariant(t, both, 'site');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(guides(res).map((g) => [g.lang, g.slug]), [['ru', 'beta']]);
    const all = files(res.dest);
    assert.deepEqual(all.filter((f) => f.includes('alpha')), []);
    // no home card, language switch or other link leads to it
    for (const f of all.filter((f) => f.endsWith('.html'))) {
      const html = readFileSync(join(res.dest, f), 'utf8');
      for (const a of elements(html, 'a').map(attrs)) assert.doesNotMatch(a.href ?? '', /alpha/, `${f}: ${a.href}`);
    }
    assert.deepEqual(byClass(readFileSync(join(res.dest, 'en', 'index.html'), 'utf8'), 'li', 'card'), []);
  });

  test('is built in both languages with --buildDrafts', (t) => {
    const res = buildVariant(t, both, 'site', '--buildDrafts');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(guides(res).filter((g) => g.slug === 'alpha').map((g) => g.lang), ['ru', 'en']);
    for (const lang of ['ru', 'en']) {
      for (const name of ['index.html', 'print.html']) {
        assert.ok(existsSync(join(res.dest, lang, 'guides', 'alpha', name)), `${lang} ${name}`);
      }
    }
    assert.match(switchHref(res), /en\/guides\/alpha\/$/);
  });

  test('a draft translation leaves the published Russian page without a translation', (t) => {
    const res = buildVariant(t, draft('en'), 'site');
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(guides(res).filter((g) => g.slug === 'alpha').map((g) => g.lang), ['ru']);
    assert.ok(!existsSync(join(res.dest, 'en', 'guides', 'alpha')), 'no English page');
    assert.equal(switchHref(res), '../../../en/');
  });

  test('a draft Russian page with a published translation fails the build', (t) => {
    const res = buildVariant(t, draft('ru'), 'site');
    assert.notEqual(res.status, 0, 'build must fail');
    assert.match(res.stderr, /guide guides\/alpha\/index\.en\.md: no ru page in the bundle \(missing or a draft\)/);
  });
});
