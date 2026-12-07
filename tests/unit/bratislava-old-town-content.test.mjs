import { test, describe } from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import {
  bodySections, guideBundle, sharedGuideChecks, translationChecks,
} from '../lib/guide-content.mjs';
import { root } from '../lib/hugo.mjs';

const bratislava = { south: 48.10, west: 17.00, north: 48.20, east: 17.20 };
const read = (name) => readFileSync(join(root, 'content', 'guides', 'bratislava-old-town', name), 'utf8');
const map = JSON.parse(read('map.json'));

describe('bratislava-old-town guide', () => {
  const g = guideBundle('bratislava-old-town');
  sharedGuideChecks(g, { bbox: bratislava });

  test('every stop but the arrival has an image; the cover is the river view of the embankment stop', () => {
    assert.deepEqual(g.fm.image_exempt, ['einsteinova']);
    const sections = new Set(g.images.map((e) => e.section));
    for (const s of g.fm.stops.filter((st) => st.id !== 'einsteinova')) assert.ok(sections.has(s.id), `image for ${s.id}`);
    assert.equal(g.fm.cover, 'images/pressburg-c1895.jpg');
    assert.equal(g.images.find((e) => e.file === g.fm.cover).section, 'danube-embankment');
  });

  // Fortepan publishes every photo under CC BY-SA 3.0, even where a Commons mirror marks it public domain
  test('Fortepan photos keep the Fortepan license and credit', () => {
    const fortepan = g.images.filter((e) => e.archive === 'Fortepan');
    assert.ok(fortepan.length > 0);
    for (const e of fortepan) {
      assert.equal(e.license, 'CC BY-SA 3.0', e.file);
      assert.match(e.attribution, /^Fortepan \/ /, e.file);
      assert.match(e.source_url, /^https:\/\/fortepan\.hu\/en\/photos\/\?id=\d+$/, e.file);
    }
  });

  test('factcheck.md lists every image under Images of its section', () => {
    for (const e of g.images) {
      const section = g.sections.find((s) => s.id === e.section);
      const images = section.text.split('### Images\n')[1] ?? '';
      assert.ok(images.includes(`\`${e.file}\``), `${e.file} under Images of ${e.section}`);
    }
  });

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Братислава: Старый город');
    assert.equal(g.fm.subtitle, 'От Града до Голубого костёла');
    assert.equal(g.fm.city, 'Братислава');
    assert.equal(g.fm.country, 'Словакия');
  });

  test('the guide is published, priced in euros, with the old URL as an alias', () => {
    assert.equal(g.fm.draft, undefined);
    assert.equal(g.fm.currency, 'EUR');
    assert.deepEqual(g.fm.aliases, ['../../guides/bratislava-old-town/']);
  });

  test('stops follow the researched walking order, each with coords', () => {
    assert.deepEqual(g.fm.stops.map((s) => s.id), [
      'einsteinova', 'castle', 'cathedral', 'university-library', 'michaels-gate', 'franciscan-church',
      'main-square', 'primatial-palace', 'theatre', 'danube-embankment', 'blue-church',
    ]);
    for (const s of g.fm.stops) assert.ok(s.coords, `coords of ${s.id}`);
  });

  test('the arrival takes a taxi to the castle with no fare, the other legs are walked', () => {
    const legs = Object.fromEntries(g.fm.stops.filter((s) => s.next).map((s) => [s.id, s.next]));
    assert.deepEqual(legs, { einsteinova: { mode: 'taxi', minutes: 10 } });
  });

  test('map.json walks every leg but the taxi; only the castle descent has a climb, so no leg needs an override', () => {
    const walk = Object.fromEntries(map.walk.map((w) => [w.from, { up: w.up, down: w.down }]));
    assert.deepEqual(Object.keys(walk), g.fm.stops.slice(1, -1).map((s) => s.id));
    const { castle, ...flat } = walk;
    assert.equal(castle.up, 0);
    assert.ok(castle.down >= 40 && castle.down <= 60, `castle descent ${castle.down} m`);
    for (const [id, leg] of Object.entries(flat)) assert.deepEqual(leg, { up: 0, down: 0 }, id);
  });

  test('only Michael\'s Tower has a ticket; the closed Primate\'s Palace is an outside stop', () => {
    const priced = g.fm.stops.filter((s) => s.price !== undefined).map((s) => [s.id, s.price]);
    assert.deepEqual(priced, [['michaels-gate', 6]]);
  });

  const sections = bodySections(g.body);
  const stopIds = g.fm.stops.map((s) => s.id);

  test('the sections are the stops: no extra section', () => {
    assert.deepEqual(g.headings.map((h) => h.id), stopIds);
  });

  test('no section names the date or the bus times of a trip', () => {
    for (const [id, text] of Object.entries(sections)) assert.doesNotMatch(text, /2026|10:45|21:30/, id);
  });

  test('no file of the bundle holds booking data', () => {
    for (const f of ['index.md', 'index.en.md', 'factcheck.md', 'images.yaml']) {
      assert.doesNotMatch(read(f), /номер (билета|брони|заказа)|бронь №|booking (number|code|reference)|\bPNR\b/i, f);
    }
  });

  test('every stop section has text and a sources list; only Michael\'s Gate has no Budapest link', () => {
    for (const id of stopIds) {
      assert.match(sections[id], /^[А-ЯЁ].{40,}$/m, `text in ${id}`);
      assert.ok(sections[id].includes('{{< sources >}}\n**Источники текста:**\n\n- ['), `sources in ${id}`);
    }
    assert.deepEqual(stopIds.filter((id) => !sections[id].includes('Связь с Будапештом')), ['michaels-gate']);
  });

  test('one timeline runs from the Celts to 1993', () => {
    const [timeline, ...rest] = g.body.split('{{< timeline >}}').slice(1);
    assert.equal(rest.length, 0, 'one timeline');
    const years = [...timeline.split('{{< /timeline >}}')[0].matchAll(/^- \*\*([^*]+)\*\*/gm)].map(([, y]) => y);
    assert.equal(years[0], 'Кельты');
    assert.equal(years.at(-1), '1993');
  });

  test('the fountain legend is marked as a legend', () => {
    assert.match(sections['main-square'], /\{\{< aside type="legend" >\}\}\nЛегенда: раз в год, в новогоднюю полночь/);
  });

  test('the text follows the corrected and disputed claims of factcheck.md', () => {
    // the 1848 laws were signed in the palace; only the 1805 peace is tied to the Hall of Mirrors
    assert.doesNotMatch(sections['primatial-palace'], /Зеркальн[^.]*1848|1848[^.]*Зеркальн/);
    assert.match(sections['primatial-palace'], /подписали уполномоченные/);
    assert.match(sections.cathedral, /семь или восемь королев-супруг/);
    assert.match(sections.cathedral, /в других источниках называют 150/);
    assert.match(sections.castle, /в 1950\u20131960-х годах, работы закончились в 1968 году/);
    assert.match(sections.castle, /почти два века, до 1784 года/);
    assert.match(sections.einsteinova, /официально \u2014 1946-й/);
    assert.match(sections.einsteinova, /Около 400/);
    assert.match(sections['blue-church'], /в Пресбургском замке, по другой \u2014 в Шарошпатаке/);
    assert.match(sections['danube-embankment'], /6, 16 или 27 марта 1919 года/);
    assert.match(sections['michaels-gate'], /в XIV веке/);
  });

  test('every stop in factcheck.md has a Budapest link claim and its source links', () => {
    for (const s of g.sections.filter((x) => g.fm.stops.some((st) => st.id === x.id))) {
      assert.match(s.text, /^- \*\*\w+\*\* Связь с Будапештом: /m, `Budapest link in factcheck ${s.id}`);
      assert.match(s.text, /^### Source links$/m, `source links in factcheck ${s.id}`);
    }
  });

  test('factcheck.md never cites Wikipedia as a source of a claim', () => {
    const claims = g.factcheck.split('\n').filter((l) => /^- \*\*\w+\*\* /.test(l));
    for (const l of claims) assert.doesNotMatch(l, /\]\(https?:\/\/[^)]*wikipedia\.org/, l.slice(0, 80));
  });
});

describe('bratislava-old-town guide in English', () => {
  const ru = guideBundle('bratislava-old-town');
  const g = guideBundle('bratislava-old-town', 'en');

  sharedGuideChecks(g, { bbox: bratislava });
  translationChecks(g, ru);

  test('front matter has the English guide title and is published', () => {
    assert.equal(g.own.title, 'Bratislava: Old Town');
    assert.equal(g.own.subtitle, 'From the Castle to the Blue Church');
    assert.equal(g.own.city, 'Bratislava');
    assert.equal(g.own.country, 'Slovakia');
    assert.equal(g.own.draft, undefined);
  });

  test('timeline, gallery and aside blocks match the Russian ones', () => {
    const count = (body, re) => (body.match(re) ?? []).length;
    for (const re of [/\{\{< timeline >\}\}/g, /^- \*\*[^*]+\*\* /gm, /\{\{< gallery/g, /type="legend"/g,
      /type="observe"/g, /type="context"/g, /type="practical"/g, /^- \[/gm]) {
      assert.equal(count(g.body, re), count(ru.body, re), String(re));
    }
  });

  test('no section names the date or the bus times of a trip', () => {
    for (const [id, text] of Object.entries(bodySections(g.body))) assert.doesNotMatch(text, /2026|10:45|21:30/, id);
  });
});
