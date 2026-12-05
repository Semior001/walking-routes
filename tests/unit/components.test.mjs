import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { build } from '../lib/hugo.mjs';

describe('components in the fixture site', () => {
  let site, web, print;
  before(() => {
    site = build('site');
    assert.equal(site.status, 0, site.stderr);
    const read = (name) => readFileSync(join(site.dest, 'guides', 'alpha', name), 'utf8');
    web = read('index.html');
    print = read('print.html');
  });
  after(() => rmSync(site.dest, { recursive: true, force: true }));

  const imgs = (html) => html.match(/<img [^>]*>/g) ?? [];

  test('web images have srcset, size attributes and lazy loading', () => {
    const all = imgs(web);
    assert.equal(all.length, 6);
    for (const img of all) {
      assert.match(img, / srcset="[^"]+"/);
      assert.match(img, / width="\d+" height="\d+"/);
      assert.match(img, / loading="lazy"/);
    }
    const wide = all.find((i) => i.includes('Синий прямоугольник'));
    assert.match(wide, / srcset="[^"]* 480w, [^"]* 800w, [^"]* 1200w, [^"]* 1600w"/);
    assert.match(wide, / width="1600" height="800"/);
    const small = all.find((i) => i.includes('Красный прямоугольник'));
    assert.match(small, / srcset="[^", ]+ 8w"/, 'no upscaled candidates');
  });

  test('print images have a single src capped at 1600px', () => {
    const all = imgs(print);
    assert.equal(all.length, 6);
    for (const img of all) {
      assert.doesNotMatch(img, /srcset|loading=/);
      assert.match(img, / src="\/guides\/alpha\/images\/[^"]+"/);
    }
    assert.match(all.find((i) => i.includes('Синий прямоугольник')), / width="1600" height="800"/);
    assert.match(all.find((i) => i.includes('Красный прямоугольник')), / width="8" height="6"/);
  });

  test('figures carry the image aspect ratio for CSS sizing', () => {
    for (const html of [web, print]) {
      assert.match(html, /<figure class="figure" style="--ar: 2\.0000">\s*<img [^>]*alt="Синий прямоугольник"/);
      assert.match(html, /<figure class="figure" style="--ar: 1\.3333">\s*<img [^>]*alt="Красный прямоугольник"/);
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
      assert.match(html, /<h2 id="first"><span class="stop-number">1\.<\/span> Первая остановка<\/h2>\s*<p class="stop-subtitle">Első megálló · 1900<\/p>/);
      assert.match(html, /<h2 id="second"><span class="stop-number">2\.<\/span> Вторая остановка<\/h2>/);
      assert.match(html, /<h2 id="timeline">Хронология<\/h2>/, 'non-stop heading keeps id, no number');
      assert.match(html, /<h3 id="details">Подробности<\/h3>/);
    }
  });

  test('links: external get rel=noopener, internal stay plain', () => {
    for (const html of [web, print]) {
      assert.match(html, /<a href="https:\/\/www\.example\.org\/wiki\/Alpha\/" rel="noopener">Энциклопедия<\/a>/);
      assert.match(html, /<a href="#first">первую<\/a>/);
    }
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
