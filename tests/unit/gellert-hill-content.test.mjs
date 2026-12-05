import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { guideBundle, sharedGuideChecks } from '../lib/guide-content.mjs';

describe('gellert-hill guide', () => {
  const g = guideBundle('gellert-hill');

  sharedGuideChecks(g);

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Будапешт: гора Геллерт');
    assert.equal(g.fm.subtitle, 'От Центрального рынка до Цитадели');
  });

  test('stops follow the planned walking order, each with coords', () => {
    assert.deepEqual(g.fm.stops.map((s) => s.id), [
      'customs-house', 'market-hall', 'liberty-bridge', 'gellert-baths',
      'cave-church', 'citadella', 'liberty-statue', 'saint-gellert',
    ]);
    for (const s of g.fm.stops) assert.ok(s.coords, `coords of ${s.id}`);
  });

  test('legs keep the researched data: only the climb to the Citadella has a time override', () => {
    const legs = Object.fromEntries(g.fm.stops.filter((s) => s.next).map((s) => [s.id, s.next]));
    assert.deepEqual(legs, { 'cave-church': { mode: 'walk', minutes: 20 } });
  });
});
