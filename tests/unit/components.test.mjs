import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { build } from '../lib/hugo.mjs';
import { parse } from 'parse5';
import { attrs, byClass, elements, text } from '../lib/html.mjs';

describe('components in the fixture site', () => {
  let site, web, print;
  before(() => {
    site = build('site');
    assert.equal(site.status, 0, site.stderr);
    const read = (name) => readFileSync(join(site.dest, 'ru', 'guides', 'alpha', name), 'utf8');
    web = read('index.html');
    print = read('print.html');
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  const imgs = (html) => elements(html, 'img').map(attrs);

  test('web images have srcset, size attributes and lazy loading', () => {
    const all = imgs(web);
    assert.equal(all.length, 7);
    for (const img of all) {
      assert.ok(img.srcset, 'srcset');
      assert.match(img.width, /^\d+$/);
      assert.match(img.height, /^\d+$/);
      assert.equal(img.loading, 'lazy');
    }
    const wide = all.find((i) => i.alt === 'Синий прямоугольник');
    assert.match(wide.srcset, /^\S+ 480w, \S+ 800w, \S+ 1200w, \S+ 1600w$/);
    assert.deepEqual([wide.width, wide.height], ['1600', '800']);
    const small = all.find((i) => i.alt === 'Красный прямоугольник');
    assert.match(small.srcset, /^\S+ 8w$/, 'no upscaled candidates');
  });

  test('print images have a single src capped at 1600px', () => {
    const all = imgs(print);
    assert.equal(all.length, 7);
    for (const img of all) {
      assert.equal(img.srcset, undefined);
      assert.equal(img.loading, undefined);
      assert.match(img.src, /^\.\.\/\.\.\/\.\.\/ru\/guides\/alpha\/images\/./);
    }
    const wide = all.find((i) => i.alt === 'Синий прямоугольник');
    assert.deepEqual([wide.width, wide.height], ['1600', '800']);
    const small = all.find((i) => i.alt === 'Красный прямоугольник');
    assert.deepEqual([small.width, small.height], ['8', '6']);
  });

  test('figures carry the image aspect ratio for CSS sizing', () => {
    for (const html of [web, print]) {
      // each figure as its class, its style and the tag and alt of its first element child
      const figures = elements(html, 'figure').map((f) => {
        const first = f.childNodes.find((c) => c.tagName);
        return [attrs(f).class, attrs(f).style, first.tagName, attrs(first).alt].join(' | ');
      });
      assert.ok(figures.includes('figure | --ar: 2.0000 | img | Синий прямоугольник'), figures.join('\n'));
      assert.ok(figures.includes('figure | --ar: 1.3333 | img | Красный прямоугольник'), figures.join('\n'));
    }
  });

  test('figures carry caption and linked attribution from images.yaml', () => {
    for (const html of [web, print]) {
      assert.match(html, /<figcaption>Тестовая площадь <span class="credit"><a href="https:\/\/fortepan\.hu\/en\/photos\/\?id=1" rel="noopener">Fortepan \/ Test<\/a>, <span class="license">CC BY-SA 3\.0<\/span><\/span><\/figcaption>/);
      assert.match(html, /alt="Красный прямоугольник"/);
    }
  });

  test('stop headings get a number and a subtitle outside the heading', () => {
    for (const html of [web, print]) {
      assert.match(html, /<h2 id="first"><span class="stop-number">1<span class="visually-hidden">\.<\/span><\/span> Первая остановка<\/h2>\s*<p class="stop-subtitle">Első megálló · 1900<\/p>/);
      assert.match(html, /<h2 id="second"><span class="stop-number">2<span class="visually-hidden">\.<\/span><\/span> Вторая остановка<\/h2>/);
      assert.match(html, /<h2 id="timeline">Хронология<\/h2>/, 'non-stop heading keeps id, no number');
      assert.match(html, /<h3 id="details">Подробности<\/h3>/);
    }
  });

  // sections returns the sections of the web guide body as class, aria-labelledby, the .stop-text element and the
  // classes of the .stop-pics children
  const sections = () => byClass(parse(web), 'div', 'guide-body')[0].childNodes.filter((n) => n.tagName).map((s) => {
    const inner = s.childNodes.find((n) => n.tagName);
    const part = (name) => inner.childNodes.find((n) => n.tagName && attrs(n).class === name);
    const pics = part('stop-pics');
    return {
      tag: s.tagName,
      el: s,
      cls: attrs(s).class,
      labelledBy: attrs(s)['aria-labelledby'],
      textEl: part('stop-text'),
      pics: pics && pics.childNodes.filter((n) => n.tagName).map((n) => attrs(n).class),
    };
  });

  test('web body is split into stop and extra sections', () => {
    assert.deepEqual(sections().map(({ tag, cls, labelledBy }) => [tag, cls, labelledBy]), [
      ['section', 'extra no-pics', undefined],
      ['section', 'stop', 'first'],
      ['section', 'stop no-pics', 'second'],
      ['section', 'extra no-pics', 'timeline'],
    ]);
  });

  test('stop sections hold the heading in the text and top-level figures and galleries in the pics, in order', () => {
    const [, first, second] = sections();
    for (const [s, id] of [[first, 'first'], [second, 'second']]) {
      assert.equal(attrs(s.textEl.childNodes.find((n) => n.tagName === 'h2')).id, id);
    }
    assert.deepEqual(first.pics, ['figure', 'figure', 'gallery', 'gallery gallery-compare']);
    assert.equal(second.pics, undefined, 'a stop without images has no pics column');
  });

  test('intro and non-stop sections keep their content whole and have no pics', () => {
    const [intro, , , timeline] = sections();
    assert.equal(intro.pics, undefined);
    assert.equal(text(intro.textEl), 'Вступление перед первой остановкой.');
    assert.equal(timeline.pics, undefined);
    assert.equal(attrs(timeline.textEl.childNodes.find((n) => n.tagName === 'h2')).id, 'timeline');
    assert.equal(byClass(timeline.textEl, 'div', 'timeline').length, 1);
    assert.equal(byClass(timeline.textEl, 'div', 'sources').length, 1);
  });

  test('a figure inside an aside stays in the stop text', () => {
    const [, first] = sections();
    const aside = byClass(first.el, 'aside', 'aside-context')[0];
    assert.equal(elements(aside, 'figure').length, 1);
    assert.ok(first.textEl.childNodes.includes(aside), 'context aside is a direct child of the stop text');
  });

  test('a diagram inlines its SVG in a figure with caption, alt and attribution', () => {
    const en = readFileSync(join(site.dest, 'en', 'guides', 'alpha', 'index.html'), 'utf8');
    for (const [html, caption, alt] of [
      [web, 'План площади', 'Два круга с номерами $1 и $2 в прямоугольнике'],
      [print, 'План площади', 'Два круга с номерами $1 и $2 в прямоугольнике'],
      [en, 'A plan of the square', 'Two circles numbered $1 and $2 in a rectangle'],
    ]) {
      assert.doesNotMatch(html, /<\?xml/, 'the XML declaration is dropped');
      const [figure, ...rest] = byClass(html, 'figure', 'diagram');
      assert.equal(rest.length, 0, 'one diagram');
      assert.equal(attrs(figure).class, 'diagram', 'never class figure, so it is not moved to the pics');
      const [svg] = figure.childNodes.filter((n) => n.tagName);
      assert.equal(svg.tagName, 'svg');
      assert.deepEqual([attrs(svg).role, attrs(svg)['aria-label']], ['img', alt]);
      assert.equal(elements(svg, 'text').length, 4, 'text with url( and href= in it stays');
      const [cap] = elements(figure, 'figcaption');
      assert.equal(text(cap), `${caption} Test project, CC BY 4.0`);
      assert.equal(attrs(elements(cap, 'a')[0]).href, 'https://example.org/alpha/plan.svg');
    }
  });

  test('a diagram stays in the stop text, not in the pics', () => {
    const [, , second] = sections();
    assert.equal(byClass(second.textEl, 'figure', 'diagram').length, 1);
    assert.equal(second.pics, undefined);
  });

  test('web body has as many figures per image as the print body', () => {
    const counts = (html) => {
      const body = byClass(html, 'div', 'guide-body')[0];
      const n = {};
      for (const img of elements(body, 'img')) n[attrs(img).alt] = (n[attrs(img).alt] ?? 0) + 1;
      return n;
    };
    const want = counts(print);
    assert.equal(Object.values(want).reduce((a, b) => a + b, 0), 7);
    assert.deepEqual(counts(web), want);
  });

  test('cover text is wrapped and holds the download link only on the web', () => {
    for (const [html, links] of [[web, 1], [print, 0]]) {
      const cover = elements(html, 'header').find((h) => attrs(h).class === 'cover');
      const wrap = byClass(cover, 'div', 'cover-text');
      assert.equal(wrap.length, 1);
      assert.deepEqual([['p', 'cover-place'], ['h1', 'cover-title'], ['ul', 'cover-facts']].map(([t, c]) => byClass(wrap[0], t, c).length), [1, 1, 1]);
      assert.equal(byClass(wrap[0], 'a', 'download-link').length, links);
    }
    assert.equal(byClass(web, 'a', 'download-link').length, 1, 'one download link on the page');
  });

  test('links: external get rel=noopener, internal stay plain', () => {
    for (const html of [web, print]) {
      assert.match(html, /<a href="https:\/\/www\.example\.org\/wiki\/Alpha\/" rel="noopener">Энциклопедия<\/a>/);
      assert.match(html, /<a href="#first">первую<\/a>/);
    }
  });

  test('a link to another guide is a link on the web and plain text in print', () => {
    const hrefs = (html) => elements(html, 'a').map((a) => attrs(a).href);
    assert.ok(hrefs(web).includes('../beta/'), 'web link');
    assert.match(web, /<a href="\.\.\/beta\/">бета<\/a>/);
    assert.ok(!hrefs(print).includes('../beta/'), 'no print link');
    assert.match(print, /<p>Продолжение в путеводителе бета\.<\/p>/);
    // external and fragment links stay links in print
    assert.ok(hrefs(print).includes('https://www.example.org/wiki/Alpha/'));
    assert.ok(hrefs(print).includes('#first'));
  });

  test('aside renders Markdown inside with a typed label', () => {
    for (const html of [web, print]) {
      assert.match(html, /<aside class="aside aside-observe">\s*<p class="aside-label">Что показать на месте<\/p>\s*<p>Посмотрите на <strong>фасад<\/strong>:<\/p>\s*<ul>\s*<li>левое крыло<\/li>/);
      assert.match(html, /<aside class="aside aside-legend">\s*<p class="aside-label">Легенда<\/p>\s*<p>Говорят, что здесь <em>ночевал<\/em> король\.<\/p>/);
    }
  });

  test('gallery and compare wrap rendered figures', () => {
    for (const html of [web, print]) {
      assert.match(html, /<div class="gallery">\s*<figure class="figure"[^>]*>[\s\S]*?<\/figure><figure class="figure"[^>]*>[\s\S]*?<\/figure>\s*<\/div>/);
      assert.match(html, /<div class="gallery gallery-compare">\s*<figure class="figure"/);
    }
  });

  test('timeline wraps a rendered list', () => {
    for (const html of [web, print]) {
      assert.match(html, /<div class="timeline">\s*<ul>\s*<li><strong>1900<\/strong> - открытие<\/li>/);
    }
  });

  test('sources show short URLs only in print', () => {
    assert.match(web, /<div class="sources">\s*<ul>/);
    assert.doesNotMatch(web, /source-url/);
    assert.match(print, /<a href="https:\/\/www\.example\.org\/wiki\/Alpha\/" rel="noopener">Энциклопедия<\/a> <span class="source-url">example\.org\/wiki\/Alpha<\/span>/);
    assert.match(print, /Архив<\/a> <span class="source-url">archive\.example\.com\/item\?id=1&amp;lang=ru<\/span>/);
    // the cut at 50 characters falls on the & and keeps the entity whole
    assert.match(print, /Каталог<\/a> <span class="source-url">catalog\.example\.com\/search\/items\?collection=1234&amp;p…<\/span>/);
  });

  test('pagebreak renders only in print', () => {
    assert.doesNotMatch(web, /pagebreak/);
    assert.match(print, /<div class="pagebreak" style="break-after: page"><\/div>/);
  });
});

describe('broken components fail the build', () => {
  const cases = [
    ['broken-aside-type', /aside: unknown type "warning"/],
    ['broken-compare-count', /gallery class="compare" needs exactly 2 images, got 1/],
    ['broken-diagram-missing', /diagram "images\/none\.svg" not found in the page bundle/],
    ['broken-diagram-unlisted', /diagram "d\.svg" is not listed in images\.yaml/],
    ['broken-diagram-not-svg', /diagram "images\/d\.jpg" is image\/jpeg, want image\/svg\+xml/],
    ['broken-diagram-script', /diagram "images\/d\.svg" has a <script>/],
    ['broken-diagram-handler', /diagram "images\/d\.svg" has an on\* event handler attribute/],
    ['broken-diagram-href', /diagram "images\/d\.svg" has an external href/],
    ['broken-diagram-href-space', /diagram "images\/d\.svg" has an external href/],
    ['broken-diagram-style', /diagram "images\/d\.svg" has a <style>/],
    ['broken-diagram-url', /diagram "images\/d\.svg" has an external url\(\)/],
    ['broken-diagram-foreign-object', /diagram "images\/d\.svg" has a <foreignObject>/],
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
