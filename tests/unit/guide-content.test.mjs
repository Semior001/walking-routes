import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { assertCoordsInside, assertImagesEmbedded, assertNoPriceInProse, sentences, walkFigure, walkTotal } from '../lib/guide-content.mjs';

describe('assertCoordsInside', () => {
  const bbox = { south: 48.0, west: 17.0, north: 48.3, east: 17.3 };

  test('accepts stops inside the box and stops without coords', () => {
    assert.doesNotThrow(() => assertCoordsInside([
      { id: 'a', coords: [48.1421, 17.1003] },
      { id: 'b' },
    ], bbox));
  });

  test('rejects a stop outside the box', () => {
    assert.throws(() => assertCoordsInside([{ id: 'a', coords: [47.4979, 19.0402] }], bbox), /coords of a outside/);
  });

  test('rejects coords that are not a lat, lon pair', () => {
    assert.throws(() => assertCoordsInside([{ id: 'a', coords: [48.1] }], bbox), /coords of a/);
  });
});

describe('assertNoPriceInProse', () => {
  const cases = [
    { lang: 'ru', body: 'Билет стоит €12.' },
    { lang: 'ru', body: 'Билет стоит 12 €.' },
    { lang: 'ru', body: 'Билет стоит 12 евро.' },
    { lang: 'ru', body: 'Билет стоит 12 EUR.' },
    { lang: 'ru', body: 'Билет стоит 4000 форинтов.' },
    { lang: 'ru', body: 'Билет стоит 4\u00a0000 форинтов.' },
    { lang: 'ru', body: 'Билет стоит EUR 12.' },
    { lang: 'ru', body: 'Ремонт стоил 12 тыс. евро.' },
    { lang: 'en', body: 'The ticket is €12.' },
    { lang: 'en', body: 'The ticket is 12 €.' },
    { lang: 'en', body: 'The ticket is 12 euros.' },
    { lang: 'en', body: 'The ticket is 1 euro.' },
    { lang: 'en', body: 'The ticket is 12 EUR.' },
    { lang: 'en', body: 'The ticket is 4000 Ft.' },
    { lang: 'en', body: 'The ticket is HUF 4000.' },
  ];
  for (const { lang, body } of cases) {
    test(`rejects ${lang}: ${body}`, () => {
      assert.throws(() => assertNoPriceInProse(body));
    });
  }

  test('accepts prose that names the currency without an amount', () => {
    assert.doesNotThrow(() => assertNoPriceInProse('Since 2009 Slovakia pays in euros; the euro replaced the koruna.'));
    assert.doesNotThrow(() => assertNoPriceInProse('С 2009 года в Словакии платят в евро.'));
  });
});

describe('assertImagesEmbedded', () => {
  const images = [{ file: 'images/a.jpg' }];

  test('accepts a Markdown image', () => {
    assert.doesNotThrow(() => assertImagesEmbedded('Text.\n\n![](images/a.jpg)\n', images, 'ru'));
  });

  test('accepts a diagram', () => {
    assert.doesNotThrow(() => assertImagesEmbedded('Text.\n\n{{< diagram "images/a.jpg" >}}\n', images, 'ru'));
  });

  test('rejects an entry embedded neither way', () => {
    assert.throws(() => assertImagesEmbedded('Text about images/a.jpg.', images, 'en'), /images\/a\.jpg is embedded in the en text/);
  });
});

describe('walkTotal', () => {
  const map = { walk: [
    { from: 'a', meters: 750, up: 20, down: 0 },
    { from: 'b', meters: 0, up: 0, down: 0 },
    { from: 'c', meters: 150, up: 0, down: 0 },
  ] };

  test('applies Naismith, the up override, a minutes override and the 5-minute visit default', () => {
    assert.deepEqual(walkTotal([{ id: 'a', visit: 10 }, { id: 'b' }], map), { meters: 750, minutes: 27, total: 30 });
    assert.deepEqual(walkTotal([{ id: 'a', visit: 0, next: { up: 0 } }, { id: 'b', visit: 0 }], map),
      { meters: 750, minutes: 10, total: 15 });
    assert.deepEqual(walkTotal([{ id: 'c', visit: 0, next: { minutes: 7 } }, { id: 'd', visit: 0 }], map),
      { meters: 150, minutes: 7, total: 15 });
  });

  test('counts no minutes for a 0 m walk leg, as leg.html does', () => {
    assert.deepEqual(walkTotal([{ id: 'b', visit: 0 }, { id: 'c', visit: 0 }], map), { meters: 0, minutes: 0, total: 15 });
  });

  test('adds nothing for a none leg and the minutes of a transit leg', () => {
    const stops = [
      { id: 'x', visit: 30, next: { mode: 'none' } },
      { id: 'y', visit: 30, next: { mode: 'tram', minutes: 8 } },
      { id: 'z', visit: 30, next: { mode: 'taxi', minutes: 12 } },
      { id: 'w', visit: 0 },
    ];
    assert.deepEqual(walkTotal(stops, map), { meters: 0, minutes: 110, total: 105 });
  });

  test('rejects an unknown mode and a walk leg missing from map.json', () => {
    assert.throws(() => walkTotal([{ id: 'a', next: { mode: 'boat' } }, { id: 'b' }], map), /unsupported mode boat after a/);
    assert.throws(() => walkTotal([{ id: 'q' }, { id: 'b' }], map), /no map.json walk leg from q/);
  });
});

describe('walkFigure', () => {
  test('writes the km with a decimal comma and the total in hours and minutes', () => {
    assert.equal(walkFigure({ meters: 3140, total: 105 }), 'Пешком 3,1 км, около 1 ч 45 мин');
  });

  test('leaves out 0 minutes', () => {
    assert.equal(walkFigure({ meters: 2000, total: 120 }), 'Пешком 2,0 км, около 2 ч');
  });
});

describe('sentences', () => {
  test('splits after a period, an exclamation and a question mark', () => {
    assert.deepEqual(sentences('One. Two! Three?\nFour'), ['One.', 'Two!', 'Three?', 'Four']);
  });

  test('keeps a decimal point inside a sentence', () => {
    assert.deepEqual(sentences('It is 3.1 km.'), ['It is 3.1 km.']);
  });
});
