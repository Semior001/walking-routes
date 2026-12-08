import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { assertCoordsInside, assertImagesEmbedded, assertNoPriceInProse } from '../lib/guide-content.mjs';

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
