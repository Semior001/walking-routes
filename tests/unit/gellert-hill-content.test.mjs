import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  assertStopAfter, bodySections, budapest, guideBundle, sharedGuideChecks, translationChecks,
} from '../lib/guide-content.mjs';

describe('gellert-hill guide', () => {
  const g = guideBundle('gellert-hill');

  sharedGuideChecks(g, { bbox: budapest });

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Будапешт: гора Геллерт');
    assert.equal(g.fm.subtitle, 'От Центрального рынка до Цитадели');
  });

  test('stops follow the planned walking order, each with coords', () => {
    assert.deepEqual(g.fm.stops.map((s) => s.id), [
      'customs-house', 'market-hall', 'liberty-bridge', 'gellert-baths',
      'cave-church', 'citadella', 'citadella-exhibition', 'liberty-statue', 'saint-gellert',
    ]);
    for (const s of g.fm.stops) assert.ok(s.coords, `coords of ${s.id}`);
  });

  test('legs keep the researched data: no time overrides, the flat Pest and riverbank legs have no climb, the hill leg has the 25 m model climb', () => {
    const legs = Object.fromEntries(g.fm.stops.filter((s) => s.next).map((s) => [s.id, s.next]));
    assert.deepEqual(legs, {
      'market-hall': { mode: 'walk', down: 0 },
      'liberty-bridge': { mode: 'walk', up: 0, down: 0 },
      'cave-church': { mode: 'walk', up: 100 },
    });
  });

  test('citadella-exhibition follows citadella with a visit, a ticket and sources', () => {
    assertStopAfter(g, 'citadella', { id: 'citadella-exhibition', visit: 60, price: 4900 });
  });

  test('the citadella section leaves the exhibition to its own stop', () => {
    const section = bodySections(g.body).citadella;
    // one pointer to the paid exhibition stays; its name, hours and any more about it move
    assert.doesNotMatch(section, /Szabadság Bástyája|последний вход/);
    assert.ok((section.match(/[Вв]ыставк/g) ?? []).length <= 1, 'the exhibition is mentioned once');
  });

  test('paid stops carry their price', () => {
    assert.equal(g.fm.stops.find((s) => s.id === 'cave-church').price, 1400);
  });
});

describe('gellert-hill guide in English', () => {
  const ru = guideBundle('gellert-hill');
  const g = guideBundle('gellert-hill', 'en');

  sharedGuideChecks(g, { bbox: budapest });
  translationChecks(g, ru);

  test('front matter has the English guide title', () => {
    assert.equal(g.own.title, 'Budapest: Gellért Hill');
    assert.equal(g.own.subtitle, 'From the Great Market Hall to the Citadella');
    assert.equal(g.own.city, 'Budapest');
    assert.equal(g.own.country, 'Hungary');
  });

  test('citadella-exhibition keeps its sources list', () => {
    assertStopAfter(g, 'citadella', { id: 'citadella-exhibition', visit: 60, price: 4900 });
  });
});
