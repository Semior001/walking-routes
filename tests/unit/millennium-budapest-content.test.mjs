import { test, describe } from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import {
  assertCoordsInside, assertNoPriceInProse, assertStopAfter, bodySections, budapest, guideBundle, sharedGuideChecks,
  translationChecks,
} from '../lib/guide-content.mjs';
import { attrs, byClass, elements, text } from '../lib/html.mjs';
import { root } from '../lib/hugo.mjs';

const bundle = join(root, 'content', 'guides', 'millennium-budapest');
const map = JSON.parse(readFileSync(join(bundle, 'map.json'), 'utf8'));
// a factcheck claim line starts with its status in bold
const claimRE = /^- \*\*(confirmed|corrected|legend|disputed|unverified)\*\* /;
// the numbered key list of the monument: number -> Hungarian name, after a bold name or a quoted allegory
const keyList = (md) => new Map([...md.matchAll(/^(\d+)\. (?:\*\*.+?\*\*|[«“].+?[»”]) \((.+?)\)/gm)]
  .map(([, n, hu]) => [Number(n), hu]));

describe('millennium-budapest guide', () => {
  const g = guideBundle('millennium-budapest');
  const body = bodySections(g.body);
  const section = (id) => g.sections.find((s) => s.id === id).text;
  const claims = (id) => section(id).split('\n').filter((l) => claimRE.test(l));
  // prose only: shortcode tags, the sources list and the timeline are not the stop's text, and link URLs hold years
  const prose = (id) => body[id]
    .replace(/\{\{< (sources|timeline) >\}\}[\s\S]*?\{\{< \/\1 >\}\}/g, '')
    .replace(/\{\{<[^>]*>\}\}/g, '')
    .replace(/\]\([^)]*\)/g, ']');
  const words = (id) => prose(id).split(/\s+/).filter(Boolean).length;

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Будапешт 1896: рождение европейской столицы');
    assert.equal(g.fm.city, 'Будапешт');
    assert.equal(g.fm.country, 'Венгрия');
  });

  test('the guide is a draft with the old URL as an alias', () => {
    assert.equal(g.fm.draft, true);
    assert.deepEqual(g.fm.aliases, ['../../guides/millennium-budapest/']);
  });

  test('stops follow the researched walking order, each with coords inside Budapest', () => {
    assert.deepEqual(g.fm.stops.map((s) => s.id), [
      'deak-ter', 'opera', 'andrassy', 'oktogon', 'house-of-terror', 'kodaly-korond', 'villas',
      'heroes-square', 'fine-arts-kunsthalle', 'ethnography-music', 'ice-rink-lake', 'vajdahunyad', 'szechenyi-bath',
    ]);
    for (const s of g.fm.stops) assert.ok(s.coords, `coords of ${s.id}`);
    assertCoordsInside(g.fm.stops, budapest);
  });

  test('the M1 ride from Deák tér to the Opera is the only transit leg, a metro leg on line M1', () => {
    const transit = g.fm.stops.filter((s) => s.next && s.next.mode !== 'walk');
    assert.deepEqual(transit.map((s) => s.id), ['deak-ter']);
    for (const s of transit) {
      assert.equal(s.next.mode, 'metro', s.id);
      assert.equal(s.next.line, 'M1', s.id);
    }
  });

  test('map.json walks every leg but the M1 ride, with a path on each walk leg and none for the ride', () => {
    const walks = g.fm.stops.slice(0, -1).filter((s) => (s.next?.mode ?? 'walk') === 'walk').map((s) => s.id);
    assert.deepEqual(map.walk.map((w) => w.from), walks);
    assert.ok(!map.walk.some((w) => w.from === 'deak-ter'), 'the M1 leg has no walk path');
    for (const w of map.walk) {
      assert.ok(w.meters > 0, `meters of ${w.from}`);
      assert.match(w.path, /^M/, `path of ${w.from}`);
    }
    assert.deepEqual(map.stops.map((s) => [s.id, s.mode]), g.fm.stops.map((s) => [s.id, s.next?.mode ?? 'walk']));
  });

  test('the route is flat: map.json has no climb on any walk leg, so no leg needs an override', () => {
    for (const w of map.walk) assert.deepEqual([w.up, w.down], [0, 0], w.from);
    for (const s of g.fm.stops) {
      assert.equal(s.next?.up, undefined, s.id);
      assert.equal(s.next?.down, undefined, s.id);
    }
  });

  test('factcheck.md records the meters of every walk leg as map.json has them', () => {
    const line = g.factcheck.match(/^- Walk legs in `map.json`: (.+)$/m);
    assert.ok(line, 'walk legs line in factcheck.md');
    const recorded = [...line[1].matchAll(/`([a-z-]+)` -> `[a-z-]+` (\d+) m/g)].map(([, from, m]) => [from, Number(m)]);
    assert.deepEqual(recorded, map.walk.map((w) => [w.from, w.meters]));
  });

  test('no stop is Vörösmarty tér or St Stephen\'s Basilica', () => {
    for (const s of g.fm.stops) {
      assert.doesNotMatch(`${s.id} ${s.name_local}`, /vorosmarty|Vörösmarty|basilica|Bazilika/i, s.id);
    }
  });

  test('the parts and practical sections follow the stops', () => {
    const ids = g.headings.map((h) => h.id);
    assert.deepEqual(ids.slice(-2), ['parts', 'practical']);
    assert.deepEqual(ids.slice(0, -2), g.fm.stops.map((s) => s.id));
  });

  test('factcheck.md keeps the national context claims before the first heading section, each sourced unless unverified', () => {
    const intro = g.factcheck.split(/^## /m)[0];
    const context = intro.split(/^### Context$/m)[1];
    assert.ok(context, 'context block in the factcheck preamble');
    const contextClaims = context.split('\n').filter((l) => claimRE.test(l));
    assert.ok(contextClaims.length >= 10, `context claims: ${contextClaims.length}`);
    for (const line of contextClaims) {
      const [, status] = line.match(claimRE);
      if (status !== 'unverified') assert.match(line, /\]\(https:\/\//, line.slice(0, 80));
    }
  });

  test('factcheck.md never cites Wikipedia', () => {
    assert.doesNotMatch(g.factcheck, /\]\(https?:\/\/[^)]*wikipedia\.org/i);
  });

  test('factcheck.md qualifies the "first on the continent" claim of M1 against London and the Istanbul Tünel', () => {
    const deak = section('deak-ter');
    const claim = deak.split('\n').find((l) => /^- \*\*disputed\*\* .*Тюнель/.test(l));
    assert.ok(claim, 'disputed first-on-the-continent claim');
    assert.match(claim, /1863/);
    assert.match(claim, /1875/);
    assert.match(claim, /фуникул/);
  });

  describe('Heroes\' Square and Városliget research', () => {
    const left = ['Szent István', 'Szent László', 'Könyves Kálmán', 'II. András', 'IV. Béla', 'Károly Róbert', 'Nagy Lajos'];
    const right = ['Hunyadi János', 'Hunyadi Mátyás', 'Bocskai István', 'Bethlen Gábor', 'Thököly Imre', 'II. Rákóczi Ferenc', 'Kossuth Lajos'];

    test('the colonnade positions claim lists both colonnades left to right as seen from the square', () => {
      const line = claims('heroes-square').find((l) => l.includes('Позиции фигур колоннад'));
      assert.ok(line, 'colonnade positions claim');
      assert.match(line, /^- \*\*confirmed\*\* /);
      const numbered = (names, from) => names.map((name, i) => `${from + i} ${name}`).join(', ');
      assert.ok(line.includes(`Левая колоннада: ${numbered(left, 1)}. Правая колоннада: ${numbered(right, 8)}.`), 'numbered order');
      assert.match(line, /север(о-)?восток/, 'viewing direction');
    });

    test('every colonnade figure 1-14 has its own claim naming the sculptor or relief source', () => {
      const lines = claims('heroes-square');
      [...left, ...right].forEach((name, i) => {
        const line = lines.find((l) => l.match(/^- \*\*\w+\*\* (\d+) /)?.[1] === String(i + 1));
        assert.ok(line, `claim for figure ${i + 1}`);
        assert.ok(line.includes(name.replace('Hunyadi Mátyás', 'Hunyadi Mátyás (I. Mátyás)')), `figure ${i + 1} is ${name}`);
        assert.match(line, /Köztérkép|Papp|WLB 2015/, `source of figure ${i + 1}`);
      });
    });

    test('the chieftains claim places all seven, and their order inside each group stays unverified', () => {
      const lines = claims('heroes-square');
      const groups = lines.find((l) => l.includes('Kond, Ond и Tétény'));
      assert.ok(groups, 'chieftain groups claim');
      for (const name of ['Арпада', 'Kond', 'Ond', 'Tétény', 'Előd', 'Huba', 'Tas']) assert.ok(groups.includes(name), name);
      assert.ok(lines.some((l) => /^- \*\*unverified\*\* The order of the three riders/.test(l)), 'within-group order is unverified');
    });

    test('each Habsburg statue is paired with the figure that replaced it', () => {
      const line = claims('heroes-square').find((l) => l.includes('Замены (бывший - нынешний)'));
      assert.ok(line, 'replacement claim');
      for (const pair of ['Фердинанд I - Бочкаи', 'Карл III - Бетлен', 'Мария Терезия - Тёкёли', 'Леопольд II - Ракоци', 'Франц Иосиф - Кошут']) {
        assert.ok(line.includes(pair), pair);
      }
    });

    test('Gabriel\'s status is re-checked on the check date and the text is told not to state it', () => {
      const line = claims('heroes-square').find((l) => l.startsWith('- **confirmed** Gabriel\'s status re-checked on 8 December 2026'));
      assert.ok(line, 'Gabriel re-check claim');
      assert.match(line, /does not say whether the statue stands on the column/);
    });

    test('the Liget Budapest Project claim is disputed and cites the project and its critics', () => {
      const line = claims('ethnography-music').find((l) => l.includes('(Liget Budapest)'));
      assert.ok(line, 'Liget claim');
      assert.match(line, /^- \*\*disputed\*\* /);
      assert.match(line, /\]\(https:\/\/ligetbudapest\.hu\//);
      assert.match(line, /\]\(https:\/\/www\.boell\.de\//);
    });

    test('every sourced claim of the Heroes\' Square and Városliget stops names a link or a defined short source', () => {
      for (const id of ['heroes-square', 'fine-arts-kunsthalle', 'ethnography-music', 'ice-rink-lake', 'vajdahunyad', 'szechenyi-bath']) {
        for (const line of claims(id).filter((l) => !l.startsWith('- **unverified**'))) {
          assert.match(line, /\]\(https:\/\/|\b(Papp|Wágner|WLB 201[35]|Köztérkép|OSM)\b/, `${id}: ${line.slice(0, 80)}`);
        }
      }
    });
  });

  describe('Part A text', () => {
    const partA = ['deak-ter', 'opera', 'andrassy', 'oktogon', 'house-of-terror', 'kodaly-korond', 'villas'];

    test('every Part A stop follows the previous one with its visit and price, and has a sources list', () => {
      for (const [i, id] of partA.entries()) {
        if (i === 0) continue;
        const stop = g.fm.stops.find((s) => s.id === id);
        assertStopAfter(g, partA[i - 1], { id, visit: stop.visit, price: stop.price });
      }
      assert.ok(body['deak-ter'].includes(`{{< sources >}}\n**${g.sources}:**\n\n- [`), 'sources list in deak-ter');
    });

    test('Part A sections run 300-700 words, the M1 chapter longer', () => {
      for (const id of partA) {
        const n = words(id);
        const max = id === 'deak-ter' ? 1100 : 700;
        assert.ok(n >= 300 && n <= max, `${id}: ${n} words`);
      }
    });

    test('every legend claim of a Part A stop is told in a legend aside, attributed to its press source', () => {
      for (const id of partA) {
        const legends = claims(id).filter((l) => l.startsWith('- **legend** ')).length;
        const asides = body[id].match(/\{\{< aside type="legend" >\}\}/g)?.length ?? 0;
        assert.equal(asides, legends, id);
      }
      const aside = body['deak-ter'].match(/\{\{< aside type="legend" >\}\}\n([\s\S]*?)\{\{< \/aside >\}\}/)[1];
      assert.match(aside, /^Как писала Budapesti Hírlap/);
      assert.match(aside, /эрцгерцоги Евгений и Отто/);
    });

    test('Part A states no forint figure and no date of a trip or a season', () => {
      for (const id of partA) {
        assertNoPriceInProse(body[id]);
        assert.doesNotMatch(body[id], /форинт/i, id);
        assert.doesNotMatch(prose(id), /\b20[2-9]\d\b/, id);
        assert.doesNotMatch(prose(id), /в этот раз|в этом году|рождеств|ярмарк/i, id);
      }
    });

    test('M1 is the first underground city railway with stations on the continent, never the first metro in Europe', () => {
      const deak = body['deak-ter'];
      assert.ok(deak.includes('первая на европейском континенте подземная городская железная дорога с несколькими станциями'));
      assert.match(deak, /1863/);
      assert.match(deak, /фуникулёр/);
      assert.doesNotMatch(g.body, /первое метро в Европе/i);
    });

    test('links to castle-hill and gellert-hill point to existing headings of those guides', () => {
      const links = partA.flatMap((id) => [...body[id].matchAll(/\]\(\.\.\/([a-z-]+)\/#([a-z0-9-]+)\)/g)]);
      assert.deepEqual(links.map(([, slug]) => slug).sort(), ['castle-hill', 'gellert-hill']);
      for (const [, slug, id] of links) {
        assert.ok(guideBundle(slug).headings.some((h) => h.id === id), `${slug}#${id}`);
      }
    });

    test('the House of Terror names ÁVO, ÁVH and Hűség Háza only with confirmed museum sources', () => {
      assert.match(body['house-of-terror'], /ÁVO[\s\S]*ÁVH/);
      assert.match(body['house-of-terror'], /Hűség Háza/);
      const lines = claims('house-of-terror').filter((l) => /ÁVH|Hűség Háza/.test(l));
      assert.ok(lines.length >= 2);
      for (const l of lines) {
        assert.match(l, /^- \*\*confirmed\*\* /);
        assert.match(l, /\]\(https:\/\/terrorhaza\.hu\//);
      }
    });

    test('the disputed House of Terror debate is told with both sides in the text', () => {
      const text = body['house-of-terror'];
      assert.match(text, /критики/i);
      assert.match(text, /Мария Шмидт отвечала/);
    });
  });

  describe('Part B text and the extra sections', () => {
    const partB = ['heroes-square', 'fine-arts-kunsthalle', 'ethnography-music', 'ice-rink-lake', 'vajdahunyad', 'szechenyi-bath'];
    const heroes = body['heroes-square'];
    const key = keyList(heroes);
    const left = ['Szent István', 'Szent László', 'Könyves Kálmán', 'II. András', 'IV. Béla', 'Károly Róbert', 'Nagy Lajos'];
    const right = ['Hunyadi János', 'Hunyadi Mátyás', 'Bocskai István', 'Bethlen Gábor', 'Thököly Imre', 'II. Rákóczi Ferenc', 'Kossuth Lajos'];

    test('every Part B stop follows the previous one with its visit and price, and has a sources list', () => {
      assertStopAfter(g, 'villas', { id: 'heroes-square', visit: 45, price: undefined });
      for (const [i, id] of partB.entries()) {
        if (i === 0) continue;
        const stop = g.fm.stops.find((s) => s.id === id);
        assertStopAfter(g, partB[i - 1], { id, visit: stop.visit, price: stop.price });
      }
    });

    test('Heroes\' Square and Vajdahunyad get the most space; the other Part B stops run 200-700 words', () => {
      const n = Object.fromEntries(partB.map((id) => [id, words(id)]));
      for (const id of ['fine-arts-kunsthalle', 'ethnography-music', 'ice-rink-lake', 'szechenyi-bath']) {
        assert.ok(n[id] >= 200 && n[id] <= 700, `${id}: ${n[id]} words`);
        assert.ok(n[id] < n.vajdahunyad, `${id} is shorter than vajdahunyad`);
      }
      assert.ok(n.vajdahunyad < n['heroes-square'], 'heroes-square is the longest');
    });

    test('every stop sets its dates', () => {
      for (const s of g.fm.stops) assert.match(String(s.dates ?? ''), /\d{4}/, s.id);
    });

    test('the key list numbers the colonnades 1-14 left to right with their Hungarian names', () => {
      [...left, ...right].forEach((hu, i) => assert.equal(key.get(i + 1), hu, `figure ${i + 1}`));
      assert.match(heroes, /лицом к колонне, то есть на северо-восток/);
    });

    test('the key list numbers the seven chieftains 15-21 and the four allegories 22-25, and says the order inside each group is unverified', () => {
      assert.deepEqual([15, 16, 17, 18, 19, 20, 21].map((n) => key.get(n)), ['Tétény', 'Ond', 'Kond', 'Árpád', 'Tas', 'Huba', 'Előd']);
      assert.deepEqual([22, 23, 24, 25].map((n) => key.get(n)), ['Munka és Jólét', 'Háború', 'Béke', 'Tudás és Dicsőség']);
      assert.deepEqual([...key.keys()], Array.from({ length: 25 }, (_, i) => i + 1));
      assert.match(heroes, /Порядок трёх всадников внутри каждой группы[^.]*: он не подтверждён/);
    });

    test('each colonnade entry gives the relief, and each Habsburg statue is named with the figure that replaced it', () => {
      for (let n = 1; n <= 14; n += 1) {
        const line = heroes.split('\n').find((l) => l.startsWith(`${n}. `));
        assert.match(line, /Рельеф — /, `relief of ${n}`);
      }
      for (const pair of ['Бочкаи вместо Фердинанда I', 'Бетлен вместо Карла III', 'Тёкёли вместо Марии Терезии', 'Ракоци вместо Леопольда II', 'Кошут вместо Франца Иосифа']) {
        assert.ok(heroes.includes(pair), pair);
      }
    });

    describe('the Heroes\' Square diagram', () => {
      const file = 'images/heroes-square.svg';
      const svg = readFileSync(join(bundle, file), 'utf8');
      const texts = elements(svg, 'text');
      const numbers = byClass(svg, 'text', 'diagram-number').map((el) => Number(text(el)));
      const entry = g.images.find((e) => e.file === file);

      test('numbers the 14 colonnade figures, the 7 chieftains and the 4 allegories once each, as the key list does', () => {
        assert.equal(numbers.filter((n) => n >= 1 && n <= 14).length, 14);
        assert.equal(numbers.filter((n) => n >= 15 && n <= 21).length, 7);
        assert.deepEqual([...numbers].sort((a, b) => a - b), [...key.keys()]);
      });

      test('holds only numbers and Hungarian names from the key list, all in page-font classes', () => {
        const hu = new Set(key.values());
        for (const el of texts) {
          const cls = attrs(el).class;
          assert.ok(['diagram-number', 'diagram-label'].includes(cls), `class of "${text(el)}"`);
          if (cls === 'diagram-number') assert.match(text(el), /^\d+$/);
          if (cls === 'diagram-label') assert.ok(hu.has(text(el)), `"${text(el)}" is a Hungarian name of the key list`);
        }
      });

      // the viewer stands at the bottom (south-west) facing the column on the vertical axis
      test('places every number where the key list and factcheck.md put it, left to right as seen from the square', () => {
        const at = new Map(byClass(svg, 'text', 'diagram-number').map((el) => [Number(text(el)), { x: Number(attrs(el).x), y: Number(attrs(el).y) }]));
        const axis = Number(svg.match(/viewBox="0 0 (\d+)/)[1]) / 2;
        const ascending = (ns) => ns.slice(1).every((n, i) => at.get(ns[i]).x < at.get(n).x);
        assert.ok(ascending([1, 2, 3, 4, 5, 6, 7]) && at.get(7).x < axis, 'left colonnade 1-7');
        assert.ok(ascending([8, 9, 10, 11, 12, 13, 14]) && at.get(8).x > axis, 'right colonnade 8-14');
        assert.ok(ascending([15, 16, 17, 18, 19, 20, 21]), 'chieftains 15-21');
        assert.ok(at.get(17).x < axis && at.get(19).x > axis, 'one group on each side');
        assert.equal(at.get(18).x, axis, 'Árpád on the axis');
        for (const n of [15, 16, 17, 19, 20, 21]) assert.ok(at.get(18).y > at.get(n).y, `Árpád in front of ${n}`);
        assert.ok(ascending([22, 23, 24, 25]) && at.get(23).x < axis && at.get(24).x > axis, 'allegories 22-25');
        // the outer ends face Andrássy út, towards the viewer
        assert.ok(at.get(22).y > at.get(23).y && at.get(25).y > at.get(24).y, 'outer ends nearer the avenue');
      });

      // grayscale: a shape, not a colour, tells an allegory from a statue
      test('draws a statue number in a circle and an allegory number in a square, centred on the number', () => {
        for (const el of byClass(svg, 'text', 'diagram-number')) {
          const n = Number(text(el));
          const siblings = el.parentNode.childNodes.filter((c) => c.tagName);
          const shape = siblings[siblings.indexOf(el) - 1];
          assert.equal(shape.tagName, n >= 22 ? 'rect' : 'circle', `shape of ${n}`);
          const a = Object.fromEntries(Object.entries(attrs(shape)).map(([k, v]) => [k, Number(v)]));
          const centre = shape.tagName === 'circle' ? [a.cx, a.cy] : [a.x + a.width / 2, a.y + a.height / 2];
          assert.deepEqual(centre.map((c) => c.toFixed(1)), [attrs(el).x, attrs(el).y].map((c) => Number(c).toFixed(1)), `centre of ${n}`);
        }
      });

      test('sits in the Heroes\' Square text right before the key list, with a caption that gives the view and the compass', () => {
        const at = heroes.indexOf(`{{< diagram "${file}" >}}`);
        assert.ok(at > heroes.indexOf('лицом к колонне'), 'after the viewing direction');
        assert.ok(at < heroes.search(/^1\. /m), 'before the key list');
        assert.equal(entry.section, 'heroes-square');
        assert.match(entry.caption, /юго-запад/);
        assert.match(entry.caption, /северо-восток/);
        assert.match(entry.caption, /не подтверждён/, 'the order inside each chieftain group is unverified');
        assert.equal(entry.license, 'CC BY 4.0');
      });
    });

    test('the text never says whether Gabriel stands on the column now', () => {
      const sentences = g.body.split(/(?<=[.!?])\s+/).filter((t) => /Гаври/.test(t));
      assert.ok(sentences.length > 0);
      for (const t of sentences) {
        assert.doesNotMatch(t, /(снова|сейчас|уже|ныне|сегодня) (стоит|на месте|на колонне)|вернули на колонну|вернулась на колонну|нет на колонне/i, t);
      }
      assert.match(heroes, /Вернулся ли Гавриил на место, посмотрите сами/);
    });

    test('Part B states no forint figure and no date of a trip', () => {
      for (const id of [...partB, 'parts', 'practical']) {
        assertNoPriceInProse(body[id]);
        assert.doesNotMatch(body[id], /форинт/i, id);
        assert.doesNotMatch(prose(id), /в этот раз|в этом году|рождеств|ярмарк|Gerbeaud/i, id);
      }
    });

    test('Part B has one timeline, inside the last stop, from the conquest to the Liget project', () => {
      assert.equal(g.body.match(/\{\{< timeline >\}\}/g)?.length, 1);
      const items = body['szechenyi-bath'].match(/\{\{< timeline >\}\}\n([\s\S]*?)\{\{< \/timeline >\}\}/)[1]
        .split('\n').filter(Boolean).map((l) => l.match(/^- \*\*(.+?) · /)[1]);
      assert.equal(items[0], '890-е');
      assert.ok(items.includes('2013'), 'the Liget project');
      const years = items.map((y) => Number.parseInt(y, 10));
      assert.deepEqual(years, [...years].sort((a, b) => a - b), 'items in date order');
      assert.ok(!g.headings.some((h) => /timeline/.test(h.id)), 'no timeline heading of its own');
    });

    test('the disputed Liget project is told with both sides', () => {
      const text = body['ethnography-music'];
      assert.match(text, /Позиция проекта/);
      assert.match(text, /Критики возражают/);
      assert.match(text, /оставляем вывод читателю/);
    });

    test('{#parts} gives the distance and time of the whole route and each part, as the route data compute them', () => {
      const legs = Object.fromEntries(map.walk.map((w) => [w.from, w]));
      const stops = g.fm.stops;
      const figures = (from, to) => {
        const part = stops.slice(stops.findIndex((s) => s.id === from), stops.findIndex((s) => s.id === to) + 1);
        let meters = 0;
        let minutes = 0;
        for (const [i, s] of part.entries()) {
          minutes += s.visit;
          if (i === part.length - 1) continue;
          if (s.next?.mode && s.next.mode !== 'walk') {
            minutes += s.next.minutes;
            continue;
          }
          meters += legs[s.id].meters;
          // the walk time formula of layouts/_partials/guide/leg.html; change both together
          minutes += Math.max(1, Math.ceil(legs[s.id].meters / 75 + legs[s.id].up / 10));
        }
        const total = Math.max(15, 15 * Math.round(minutes / 15));
        const [h, m] = [Math.floor(total / 60), total % 60];
        const time = m === 0 ? `около ${h} ч` : `около ${h} ч ${m} мин`;
        return `Пешком ${(meters / 1000).toFixed(1).replace('.', ',')} км, ${time}`;
      };
      const parts = body.parts;
      const paragraph = (label) => parts.split('\n').find((l) => l.startsWith(`**${label}`));
      assert.ok(paragraph('Весь маршрут.').includes(figures('deak-ter', 'szechenyi-bath')), figures('deak-ter', 'szechenyi-bath'));
      assert.ok(paragraph('Часть A').includes(figures('deak-ter', 'villas')), figures('deak-ter', 'villas'));
      assert.ok(paragraph('Часть B').includes(figures('heroes-square', 'szechenyi-bath')), figures('heroes-square', 'szechenyi-bath'));
      assert.match(paragraph('Часть A'), /Начало — Музей подземки на площади Деака, конец — станция M1 Bajza utca/);
      assert.match(paragraph('Часть B'), /Начало — станция M1 Hősök tere, конец — станция M1 Széchenyi fürdő/);
      assert.match(paragraph('Часть A'), /Остановки 1–7/);
      assert.match(paragraph('Часть B'), /Остановки 8–13/);
      const link = Math.ceil(legs.villas.meters / 75);
      assert.ok(paragraph('Весь маршрут.').includes(`около ${link} минут`), `link ${link} min`);
    });

    test('{#practical} has stable facts, facts to recheck with their check date, seasonal options and weather advice', () => {
      const text = body.practical;
      for (const label of ['Что не меняется.', 'Что проверить перед выходом', 'По сезону, по желанию.', 'Зимой.', 'Летом.', 'В непогоду.']) {
        assert.ok(text.includes(`**${label}`), label);
      }
      assert.match(text, /8 декабря 2026 года/);
      assert.match(text, /Magyarország őrangyala/);
    });

    test('seasonal activities appear only in {#practical}', () => {
      const seasonal = /покатат|кататься на коньках|взять лодку|искупат|поплават/i;
      assert.match(prose('practical'), seasonal);
      for (const id of Object.keys(body).filter((id) => id !== 'practical')) {
        assert.doesNotMatch(prose(id), seasonal, id);
      }
    });

    test('no heading is a forbidden stop: Vörösmarty tér, the Basilica, a market or a seasonal event', () => {
      for (const h of g.headings) {
        assert.doesNotMatch(h.title, /Вёрёшмарти|Vörösmarty|Базилик|рын(ок|ки)|ярмарк|рождеств/i, h.id);
      }
    });
  });

  describe('illustrations', () => {
    sharedGuideChecks(g, { bbox: budapest });

    test('every stop has an image or an image_exempt entry', () => {
      const exempt = new Set(g.fm.image_exempt ?? []);
      for (const s of g.fm.stops) {
        assert.ok(exempt.has(s.id) || g.images.some((e) => e.section === s.id), `image for ${s.id}`);
      }
    });

    test('every image has an allowed license, a creator or an archive, and a dated caption unless it is a diagram', () => {
      for (const e of g.images) {
        assert.match(e.license, /^(Public domain|CC0|CC BY(-SA)? (1\.0|2\.0|2\.5|3\.0|4\.0))$/, e.file);
        assert.match(e.source_url, /^https:\/\//, e.file);
        assert.ok(e.attribution, `attribution of ${e.file}`);
        // a diagram is the project's own drawing, not a dated record
        if (!e.file.endsWith('.svg')) assert.match(e.caption, /\d{4}/, `caption of ${e.file} gives the year`);
      }
    });

    // Gabriel was taken off the column in autumn 2024; a photo may show him only if it is older
    test('a caption names Gabriel only on a photo taken before his removal in 2024', () => {
      for (const e of g.images.filter((i) => /Гаври/.test(i.caption))) {
        assert.ok(Number(String(e.date).slice(0, 4)) < 2024, e.file);
      }
    });

    test('factcheck.md lists every image in the section of its stop, with its source page and license', () => {
      for (const e of g.images) {
        const line = section(e.section).split('\n').find((l) => l.startsWith(`- \`${e.file}\` - `));
        assert.ok(line, `${e.file} in factcheck ${e.section}`);
        assert.ok(line.includes(`(${e.source_url})`), `source of ${e.file}`);
        assert.ok(line.endsWith(e.license), `license of ${e.file}`);
      }
    });

    test('every image candidate in factcheck.md records its outcome', () => {
      const lines = g.factcheck.split(/^### /m).filter((b) => /^(Image candidates|Seed artifact candidates)\n/.test(b))
        .flatMap((b) => b.split('\n').filter((l) => l.startsWith('- ')));
      assert.ok(lines.length > 0);
      for (const l of lines) assert.match(l, / - (used as `images\/|not used|dropped)/, l);
    });

    test('factcheck.md records the outcome of all 23 image candidates of the seed artifact', () => {
      const block = g.factcheck.split(/^### /m).find((b) => b.startsWith('Seed artifact candidates\n'));
      assert.equal(block.split('\n').filter((l) => l.startsWith('- [')).length, 23);
    });
  });

  test('factcheck.md has a section per heading in text order, each with a classified claim', () => {
    assert.deepEqual(g.sections.map((s) => s.id), g.headings.map((h) => h.id));
    for (const s of g.sections) {
      assert.match(s.text, new RegExp(`${claimRE.source}\\S`, 'm'), s.id);
    }
  });
});

describe('millennium-budapest guide in English', () => {
  const ru = guideBundle('millennium-budapest');
  const g = guideBundle('millennium-budapest', 'en');
  const body = bodySections(g.body);
  const ruBody = bodySections(ru.body);

  sharedGuideChecks(g, { bbox: budapest });
  translationChecks(g, ru);

  test('front matter has the English guide title and stays a draft', () => {
    assert.equal(g.own.title, 'Budapest 1896: The Birth of a European Capital');
    assert.equal(g.own.city, 'Budapest');
    assert.equal(g.own.country, 'Hungary');
    assert.equal(g.own.draft, true);
  });

  test('timeline, aside and gallery blocks match the Russian ones', () => {
    const count = (text, re) => (text.match(re) ?? []).length;
    for (const re of [/\{\{< timeline >\}\}/g, /^- \*\*[^\n]+ · /gm, /type="legend"/g, /type="observe"/g,
      /type="practical"/g, /type="context"/g, /\{\{< gallery/g, /\{\{< diagram/g]) {
      assert.equal(count(g.body, re), count(ru.body, re), String(re));
    }
  });

  test('the English key list has the same numbers and Hungarian names as the Russian one', () => {
    const en = [...keyList(body['heroes-square'])];
    assert.equal(en.length, 25);
    assert.deepEqual(en, [...keyList(ruBody['heroes-square'])]);
    assert.match(body['heroes-square'], /facing the column, that is, facing north-east/);
    assert.match(body['heroes-square'], /order of the three riders inside each group[^.]*: it is unverified/);
  });

  test('the diagram caption gives the view, the compass and the unverified rider order in English', () => {
    const { en } = g.images.find((e) => e.file === 'images/heroes-square.svg');
    assert.match(en.caption, /south-west/);
    assert.match(en.caption, /north-east/);
    assert.match(en.caption, /unverified/);
  });

  test('links to castle-hill and gellert-hill point to existing headings of their English versions', () => {
    const links = [...g.body.matchAll(/\]\(\.\.\/([a-z-]+)\/#([a-z0-9-]+)\)/g)];
    const ruLinks = [...ru.body.matchAll(/\]\(\.\.\/([a-z-]+)\/#([a-z0-9-]+)\)/g)];
    assert.deepEqual(links.map(([l]) => l), ruLinks.map(([l]) => l));
    for (const [, slug, id] of links) {
      assert.ok(guideBundle(slug, 'en').headings.some((h) => h.id === id), `${slug}#${id}`);
    }
  });

  test('{#parts} gives the same figures as the Russian section', () => {
    const numbers = (text) => text.match(/\d+(?:[.,]\d+)?/g).map((n) => n.replace(',', '.'));
    assert.deepEqual(numbers(body.parts), numbers(ruBody.parts));
  });

  test('Ignác Darányi signs the museum charter and Kodály\'s flat is on the ground floor in both languages', () => {
    // Kálmán Darányi was prime minister in the 1930s; the WLB source says "földszinti lakás", Russian первый этаж
    assert.match(ruBody.vajdahunyad, /министр земледелия Игнац Дарани/);
    assert.match(body.vajdahunyad, /Ignác Darányi, the minister of agriculture/);
    assert.doesNotMatch(ru.body + g.body, /Кальман Дарани|Kálmán Darányi/);
    assert.match(ruBody['kodaly-korond'], /квартире на первом этаже/);
    assert.match(body['kodaly-korond'], /ground-floor flat/);
    assert.doesNotMatch(body['kodaly-korond'], /first floor/);
  });

  test('Andrássy is the first prime minister only after the settlement in both languages', () => {
    // the first prime minister of Hungary was Lajos Batthyány in 1848
    const ruHits = [...ru.body.matchAll(/перв\S* премьер-министр\S* Венгрии(.{0,20})/g)];
    const enHits = [...g.body.matchAll(/first prime minister of Hungary(.{0,20})/g)];
    assert.ok(ruHits.length > 0 && enHits.length > 0);
    for (const [m, rest] of ruHits) assert.match(rest, /^ после /, m);
    for (const [m, rest] of enHits) assert.match(rest, /^ after /, m);
    assert.match(ru.factcheck, /^- \*\*corrected\*\* Андраши стал первым премьер-министром Венгрии после соглашения.*Баттяни/m);
  });

  test('{#practical} keeps the check date and the Gabriel status unstated', () => {
    assert.match(body.practical, /8 December 2026/);
    assert.match(body.practical, /Magyarország őrangyala/);
    assert.match(body['heroes-square'], /Whether Gabriel is back in his place, see for yourself/);
  });

  test('the English text never says whether Gabriel stands on the column now', () => {
    const sentences = g.body.split(/(?<=[.!?])\s+/).filter((t) => /Gabriel|the statue/.test(t));
    assert.ok(sentences.length > 0);
    for (const t of sentences.map((t) => t.replace('Whether Gabriel is back in his place, see for yourself', ''))) {
      assert.doesNotMatch(t, /(is|are) (now |again |already )?back (on|in)|(stands|is standing) on the column (now|again|today)|(is|was) (now |already )?returned to the column|(is|was) put back|(is not|isn't|is no longer) on the column/i, t);
    }
  });
});
