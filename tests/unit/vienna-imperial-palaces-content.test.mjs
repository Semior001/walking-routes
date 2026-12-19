import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  assertStopAfter, bodySections, claimRE, guideBundle, prose, sentences, sharedGuideChecks, translationChecks, vienna,
  walkFigure, walkTotal,
} from '../lib/guide-content.mjs';
import { root } from '../lib/hugo.mjs';

// the text of each aside of a type in a body section
const asides = (text, type) => [...text.matchAll(new RegExp(`\\{\\{< aside type="${type}" >\\}\\}\\n([\\s\\S]*?)\\{\\{< /aside >\\}\\}`, 'g'))]
  .map((m) => m[1]);

// links to other guides, with the heading id when the link has a fragment
const links = (text) => [...text.matchAll(/\]\(\.\.\/([a-z-]+)\/(?:#([a-z0-9-]+))?\)/g)].map(([, slug, id]) => ({ slug, id }));

const sibling = 'vienna-imperial-center';

const ruGuide = guideBundle('vienna-imperial-palaces');

// the Gloriette detour as factcheck.md records it
const detour = (() => {
  const [meters, up, minutes] = ruGuide.sections.find((s) => s.id === 'neptune-fountain').text
    .match(/^- Gloriette detour: .*?(\d+) m, (\d+) m of climb, (\d+) min\b/m).slice(1).map(Number);
  return { meters, up, minutes };
})();

// the date the U4 fare in the route data applies from, per language
const fareDate = { ru: '1 января 2027 года', en: '1 January 2027' };

describe('vienna-imperial-palaces guide', () => {
  const g = ruGuide;
  const claimLines = (text) => text.split('\n').filter((l) => claimRE.test(l));
  const settled = (l) => /^- \*\*(confirmed|corrected)\*\* /.test(l);
  const legendary = (l) => /^- \*\*(legend|disputed)\*\* /.test(l);
  const section = (id) => g.sections.find((s) => s.id === id).text;
  const body = bodySections(g.body);
  const words = (id) => prose(body[id]).split(/\s+/).filter(Boolean).length;
  const intro = g.body.split(/^## /m)[0];
  const checkDate = '10 декабря 2026 года';
  const map = JSON.parse(readFileSync(join(root, 'content', 'guides', 'vienna-imperial-palaces', 'map.json'), 'utf8'));

  sharedGuideChecks(g, { bbox: vienna });

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Вена: дворцы и наследие Габсбургов');
    assert.equal(g.fm.city, 'Вена');
    assert.equal(g.fm.country, 'Австрия');
  });

  test('the guide is a published EUR guide with the old URL as an alias', () => {
    assert.equal(g.fm.draft, undefined);
    assert.equal(g.fm.currency, 'EUR');
    assert.deepEqual(g.fm.aliases, ['../../guides/vienna-imperial-palaces/']);
  });

  test('every stop sets dates and a local name', () => {
    for (const s of g.fm.stops) {
      assert.match(String(s.dates ?? ''), /\d{4}/, `dates of ${s.id}`);
      assert.ok(s.name_local, `name_local of ${s.id}`);
    }
  });

  test('the U4 ride from the Hofpavillon to Karlsplatz is the only transit leg, with minutes and a fare', () => {
    const transit = g.fm.stops.filter((s) => s.next && (s.next.mode ?? 'walk') !== 'walk');
    assert.deepEqual(transit.map((s) => s.id), ['hofpavillon-hietzing']);
    const i = g.fm.stops.findIndex((s) => s.id === 'hofpavillon-hietzing');
    assert.equal(g.fm.stops[i + 1].id, 'karlsplatz');
    const { next } = transit[0];
    assert.equal(next.mode, 'metro');
    assert.equal(next.line, 'U4');
    assert.ok(Number.isInteger(next.minutes) && next.minutes > 0, 'U4 minutes');
    assert.ok(typeof next.price === 'number' && next.price > 0, 'U4 fare');
  });

  test('no stop has a ticket price and the route sets no duration', () => {
    for (const s of g.fm.stops) assert.equal(s.price, undefined, s.id);
    assert.equal(g.fm.route?.duration, undefined);
  });

  test('every stop has coordinates', () => {
    for (const s of g.fm.stops) assert.ok(s.coords, `coords of ${s.id}`);
  });

  test('practical is the last heading and the only section after the stops', () => {
    assert.deepEqual(g.headings.map((h) => h.id), [...g.fm.stops.map((s) => s.id), 'practical']);
  });

  describe('stop text', () => {
    const ids = g.fm.stops.map((s) => s.id);

    test('the stops run from Schönbrunn over the U4 to the Upper Belvedere, with visit times and sources lists', () => {
      const route = [
        ['schoenbrunn-palace', 20], ['schoenbrunn-gardens', 15], ['neptune-fountain', 15], ['hofpavillon-hietzing', 10],
        ['karlsplatz', 20], ['schwarzenbergplatz', 10], ['lower-belvedere', 15], ['belvedere-gardens', 10], ['upper-belvedere', 20],
      ];
      assert.deepEqual(ids, route.map(([id]) => id));
      assert.ok(body['schoenbrunn-palace'].includes(`{{< sources >}}\n**${g.sources}:**\n\n- [`), 'sources list in schoenbrunn-palace');
      for (const [i, [id, visit]] of route.slice(1).entries()) assertStopAfter(g, route[i][0], { id, visit, price: undefined });
    });

    test('stop sections run 300-700 words', () => {
      for (const id of ids) {
        const n = words(id);
        assert.ok(n >= 300 && n <= 700, `${id}: ${n} words`);
      }
    });

    test('every legend claim of a stop is told in a legend aside', () => {
      for (const id of ids) {
        const legends = claimLines(section(id)).filter((l) => l.startsWith('- **legend** ')).length;
        assert.equal(asides(body[id], 'legend').length, legends, id);
      }
    });

    // the U4 fare is front matter data, shown by the leg; prose never repeats it
    test('the text states no euro amount and no U4 fare', () => {
      // a whole word, so «Европы» passes
      assert.doesNotMatch(prose(g.body), /(?<![а-яё])евро(?![а-яё])/i);
      assert.doesNotMatch(prose(g.body), /\b\d+[.,]\d{2}\b/);
    });

    test('the intro, the stops and practical state no recent year but the check date and the fare date', () => {
      assert.doesNotMatch(intro, /\b20[2-9]\d\b/);
      for (const [id, text] of Object.entries(body)) {
        assert.doesNotMatch(prose(text).replaceAll(checkDate, '').replaceAll(fareDate.ru, ''), /\b20[2-9]\d\b/, id);
      }
    });

    test('the guide has one timeline, inside the last stop, from the hunting estate to 1955', () => {
      assert.equal(g.body.match(/\{\{< timeline >\}\}/g)?.length, 1);
      const block = body['upper-belvedere'].match(/\{\{< timeline >\}\}\n([\s\S]*?)\{\{< \/timeline >\}\}/);
      assert.ok(block, 'timeline in upper-belvedere');
      const items = block[1].split('\n').filter(Boolean);
      assert.match(items[0], /Катербург/);
      const years = items.map((l) => Number.parseInt(l.match(/^- \*\*(.+?) · /)[1], 10));
      assert.equal(years.at(-1), 1955);
      assert.deepEqual(years, [...years].sort((a, b) => a - b), 'items in date order');
    });

    // each link to another city carries a confirmed, sourced claim in the factcheck section of its stop
    test('every Budapest or Bratislava link in a stop has a sourced claim in that stop', () => {
      for (const id of ids) {
        const claims = claimLines(section(id))
          .filter((l) => /^- \*\*confirmed\*\* Link to (Budapest|Bratislava): /.test(l) && /\]\(https:\/\//.test(l));
        for (const { slug } of links(body[id]).filter((l) => l.slug !== sibling)) {
          assert.ok(claims.some((l) => l.includes(`(\`${slug}\``)), `${id} -> ${slug}`);
        }
      }
    });

    test('links at least 3 times to published guides, at headings they have', () => {
      const other = links(g.body).filter((l) => l.slug !== sibling);
      assert.ok(other.length >= 3, `links: ${other.length}`);
      for (const { slug, id } of other) {
        assert.ok(!guideBundle(slug).fm.draft, `${slug} is published`);
        if (id) assert.ok(guideBundle(slug).headings.some((h) => h.id === id), `${slug}#${id}`);
      }
    });

    test('the Gloriette detour is an aside in neptune-fountain with its minutes and climb', () => {
      const aside = [...asides(body['neptune-fountain'], 'practical'), ...asides(body['neptune-fountain'], 'observe')]
        .find((a) => /Глориетт/.test(a));
      assert.ok(aside, 'Gloriette aside');
      assert.match(aside, new RegExp(`\\b${detour.minutes} минут`), 'extra minutes');
      assert.match(aside, new RegExp(`\\b${detour.up} метров`), 'climb');
    });

    // the Neptune Fountain stands at the foot of the hill, level with the parterre and the palace
    test('the fountain aside does not put the palace below the fountain', () => {
      for (const a of asides(body['neptune-fountain'], 'observe')) assert.doesNotMatch(a, /внизу/, a);
    });

    // factcheck.md keeps these disputed, corrected or unverified, so the text tells only the safe form
    test('the text keeps disputed, corrected and unverified details in their safe form', () => {
      const mirrors = sentences(prose(body['schoenbrunn-palace'])).filter((x) => /Зеркальн/.test(x) && /1762|концерт|играл/.test(x));
      assert.ok(mirrors.length > 0, 'Hall of Mirrors concert sentence');
      for (const t of mirrors) assert.match(t, /по преданию/i, t);
      const karl = sentences(prose(g.body)).filter((x) => /Карл/.test(x) && /отр[её]к/.test(x));
      assert.ok(karl.length > 0, 'Karl renunciation sentence');
      for (const t of karl) assert.match(t, /не /, t);
      assert.match(prose(body['lower-belvedere']), /1712–1717/);
      assert.doesNotMatch(g.body, /1714–1716|1720–1723/);
      assert.match(prose(body['upper-belvedere']), /1717–1723/);
      assert.match(prose(body.schwarzenbergplatz), /в октябре 1813 года/i);
      // unverified exact days: Leipzig, the fountain, the monument, the Soviet memorial
      assert.doesNotMatch(prose(body.schwarzenbergplatz), /\d (октября 1813|октября 1867|октября 1873|августа 1945)/);
    });

    // the pool lies south of the Upper Belvedere, on the street side, out of sight from the garden
    test('the Upper Belvedere pool is placed on the far side, not in view from the cascade', () => {
      const pool = sentences(prose(body['belvedere-gardens'])).filter((x) => /бассейн/.test(x));
      assert.ok(pool.some((t) => /по ту сторону дворца/i.test(t) && /Prinz-Eugen-Straße/.test(t)), 'pool on the Prinz-Eugen-Straße side');
      assert.match(prose(body['belvedere-gardens']), /Из сада его не видно/);
      for (const a of asides(body['belvedere-gardens'], 'observe')) assert.doesNotMatch(a, /бассейн/);
    });

    test('Figl says «Österreich ist frei!» in the hall, and only the legend aside puts it on the balcony', () => {
      const text = prose(body['upper-belvedere'].replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/g, ''));
      assert.match(text, /Österreich ist frei!/);
      const balcony = sentences(text).filter((x) => /балкон/.test(x));
      assert.ok(balcony.length > 0, 'balcony sentence');
      for (const t of balcony) assert.doesNotMatch(t, /Österreich ist frei|свобод/, t);
    });

    // no primary source tells these anecdotes, so only a legend aside may
    test('Sisi diet, hair and waist anecdotes stand only in a legend aside', () => {
      const text = prose(g.body.replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/g, ''));
      for (const t of sentences(text).filter((x) => /Сиси|Елизавет/.test(x))) assert.doesNotMatch(t, /диет|волос|тали[ия]/i, t);
    });
  });

  describe('practical', () => {
    test('has the total, stable facts, dated facts, paid interiors, transport, cafés and toilets', () => {
      for (const label of ['Весь маршрут.', 'Что не меняется.', 'Что проверить перед выходом', 'Платные залы, по желанию.', 'Транспорт.', 'Кафе и туалеты.']) {
        assert.ok(body.practical.includes(`**${label}`), label);
      }
      assert.ok(body.practical.includes(`**Что проверить перед выходом** (по состоянию на ${checkDate}):`));
    });

    // hours change, so they stand only in the dated list of {#practical}
    test('opening hours appear only in the dated recheck list', () => {
      const dated = body.practical.split('**Что проверить перед выходом**')[1].split(/\n\n\*\*/)[0];
      assert.match(dated, /\d{1,2}:\d{2}/);
      assert.doesNotMatch(body.practical.replace(dated, ''), /\d{1,2}:\d{2}/);
      for (const { id } of g.fm.stops) assert.doesNotMatch(prose(body[id]), /\d{1,2}:\d{2}/, id);
    });

    // next.price is the fare announced for 2027, so the list says from when it applies
    test('the U4 line says from when the fare in the route data applies', () => {
      const line = body.practical.split('\n').find((l) => l.startsWith('- Поезд U4'));
      assert.ok(line, 'U4 line');
      assert.ok(line.includes(`тариф Wiener Linien с ${fareDate.ru}; до этой даты действует прежний тариф`), line);
    });

    // the two Vienna guides point to each other; a published guide must not link to a draft
    test('the transport paragraph links to the other Vienna guide by its title', () => {
      const other = guideBundle(sibling);
      const line = body.practical.split('\n').find((l) => l.startsWith('**Транспорт.**'));
      assert.ok(line.includes(`[«${other.fm.title}»](../${sibling}/)`), line);
      assert.ok(g.fm.draft || !other.fm.draft, 'a published guide links to a draft');
    });

    test('the total equals the route data', () => {
      const figure = walkFigure(walkTotal(g.fm.stops, map));
      const line = body.practical.split('\n').find((l) => l.startsWith('**Весь маршрут.**'));
      assert.ok(line, 'total line');
      assert.ok(new RegExp(`${figure}(?! \\d)`).test(line), `${figure} in ${line}`);
    });
  });

  describe('map.json', () => {
    const legs = Object.fromEntries(map.walk.map((w) => [w.from, w]));
    const t = walkTotal(g.fm.stops, map);

    test('has a path for every walk leg', () => {
      const walks = g.fm.stops.slice(0, -1).filter((s) => (s.next?.mode ?? 'walk') === 'walk');
      assert.deepEqual(map.walk.map((w) => w.from), walks.map((s) => s.id));
      for (const w of map.walk) {
        assert.ok(w.meters > 0, `meters of ${w.from}`);
        assert.ok(w.path?.length > 0, `path of ${w.from}`);
      }
    });

    test('the walk is 3-4 km', () => {
      assert.ok(t.meters >= 3000 && t.meters <= 4000, `${t.meters} m`);
    });

    test('the computed total is 3-3.5 hours', () => {
      assert.ok(t.total >= 180 && t.total <= 210, `${t.total} min`);
      assert.match(walkFigure(t), /^Пешком 3,\d км, около 3 ч( \d+ мин)?$/);
    });

    // the garden point sits two thirds up the slope, so the climb is on the leg into the garden
    test('the leg from the Lower Belvedere into the garden climbs at least 10 m', () => {
      const s = g.fm.stops.find((x) => x.id === 'lower-belvedere');
      assert.ok((s.next?.up ?? legs[s.id].up) >= 10, `up of ${s.id}`);
    });

    test('factcheck.md records the meters of every walk leg as map.json has them', () => {
      const line = g.factcheck.match(/^- Walk legs in `map.json`: (.+)$/m);
      assert.ok(line, 'walk legs line');
      const recorded = [...line[1].matchAll(/`([a-z-]+)` -> `[a-z-]+` (\d+) m/g)].map(([, from, m]) => [from, Number(m)]);
      assert.deepEqual(recorded, map.walk.map((w) => [w.from, w.meters]));
    });

    test('factcheck.md gives a reason and a height source for every climb override', () => {
      const line = g.factcheck.match(/^- Climb overrides: (.+)$/m);
      assert.ok(line, 'climb overrides line');
      assert.match(line[1], /\]\(https:\/\//, 'height source');
      for (const s of g.fm.stops.filter((st) => st.next?.up !== undefined || st.next?.down !== undefined)) {
        assert.match(line[1], new RegExp(`\`${s.id}\` ->`), s.id);
      }
    });

    test('every climb override replaces a climb or descent that map.json has', () => {
      for (const s of g.fm.stops) {
        for (const key of ['up', 'down']) {
          if (s.next?.[key] !== undefined) assert.notEqual(legs[s.id][key], s.next[key], `${key} of ${s.id}`);
        }
      }
    });

    test('factcheck.md records the Gloriette detour with meters, climb and the leg minutes', () => {
      // the minutes leg.html would show for this leg, Naismith's rule as in walkTotal
      assert.equal(detour.minutes, Math.ceil(detour.meters / 75 + detour.up / 10));
      assert.ok(detour.up >= 10, 'the detour climbs the Gloriette hill');
    });
  });

  describe('factcheck.md', () => {
    // a Markdown link to an https page, in the preamble too
    test('every claim except an unverified one cites an https source', () => {
      for (const line of claimLines(g.factcheck)) {
        const [, status] = line.match(claimRE);
        if (status !== 'unverified') assert.match(line, /\]\(https:\/\//, line.slice(0, 80));
      }
    });

    test('no claim cites Wikipedia', () => {
      assert.doesNotMatch(g.factcheck, /\]\(https?:\/\/[^)]*wikipedia\.org/i);
    });

    test('lists the OpenStreetMap object of every stop', () => {
      for (const s of g.fm.stops) {
        assert.match(g.factcheck, new RegExp(`^- \`${s.id}\` - (node|way|relation) \\d+`, 'm'), `OSM id of ${s.id}`);
      }
    });

    test('the preamble keeps a context block of at least 5 sourced claims', () => {
      const context = g.factcheck.split(/^## /m)[0].split(/^### Context$/m)[1];
      assert.ok(context, 'context block');
      const lines = claimLines(context).filter((l) => /\]\(https:\/\//.test(l));
      assert.ok(lines.length >= 5, `context claims: ${lines.length}`);
    });

    test('every stop has at least 3 checked claims', () => {
      for (const { id } of g.fm.stops) {
        const checked = claimLines(section(id)).filter((l) => !l.startsWith('- **unverified** '));
        assert.ok(checked.length >= 3, `${id}: ${checked.length}`);
      }
    });

    // the facts the 1918 and 1955 part of the text rests on
    test('the renunciation, the State Treaty and the builder of the Belvedere are confirmed or corrected with a source', () => {
      const sourced = (id, ...res) => claimLines(section(id))
        .some((l) => settled(l) && /\]\(https:\/\//.test(l) && res.every((re) => re.test(l)));
      assert.ok(sourced('schoenbrunn-palace', /11 November 1918/, /Karl I/, /Schönbrunn/), 'Karl I, 11 November 1918');
      assert.ok(sourced('upper-belvedere', /15 May 1955/, /State Treaty/, /Upper Belvedere/), 'State Treaty, 15 May 1955');
      assert.ok(sourced('lower-belvedere', /Prince Eugene/, /Hildebrandt/), 'Prince Eugene as builder');
    });

    test('every year in a stop\'s dates is in a checked claim of its section', () => {
      for (const s of g.fm.stops) {
        const checked = claimLines(section(s.id)).filter(settled);
        for (const year of String(s.dates).match(/\d{4}/g)) {
          assert.ok(checked.some((l) => l.includes(year)), `${s.id}: ${year}`);
        }
      }
    });

    // anecdotes with no primary source: a claim that tells one is a legend or disputed
    test('the Marie Antoinette and Mozart anecdote is legend or disputed', () => {
      const lines = claimLines(g.factcheck).filter((l) => /Marie Antoinette/.test(l) && /Mozart|Wolfgang/.test(l) && /marry/.test(l));
      assert.ok(lines.length > 0, 'anecdote claim');
      for (const line of lines) assert.ok(legendary(line), line.slice(0, 80));
    });

    test('Sisi diet and hair anecdotes, if told, are legend or disputed', () => {
      const lines = claimLines(g.factcheck).filter((l) => /Sisi|Elisabeth/.test(l) && /\b(diet|hair|waist)\b/i.test(l));
      for (const line of lines) assert.ok(legendary(line), line.slice(0, 80));
    });

    test('Figl on the balcony saying «Österreich ist frei!» is a legend or disputed', () => {
      const lines = claimLines(g.factcheck).filter((l) => /balcony/.test(l) && /Österreich ist frei/.test(l));
      assert.ok(lines.length > 0, 'balcony claim');
      for (const line of lines) assert.ok(legendary(line), line.slice(0, 80));
    });

    test('records the U4 fare and ride time with a source', () => {
      const lines = claimLines(section('hofpavillon-hietzing'));
      const { next } = g.fm.stops.find((x) => x.id === 'hofpavillon-hietzing');
      const fare = next.price.toFixed(2);
      const claim = lines.find((l) => settled(l) && l.includes(fare) && /\]\(https:\/\//.test(l));
      assert.ok(claim, `U4 fare ${fare} confirmed with a source`);
      // the reader sees the source the fare is confirmed from
      const sources = [...g.body.matchAll(/\{\{< sources >\}\}([\s\S]*?)\{\{< \/sources >\}\}/g)].map((m) => m[1]).join('\n');
      assert.ok(sources.includes(`(${claim.match(/\]\((https:\/\/[^)]+)\)/)[1]})`), 'fare source in a sources list');
      assert.ok(lines.some((l) => l.includes(`${next.minutes} min`) && /\]\(https:\/\//.test(l)), `U4 ${next.minutes} min with a source`);
    });
  });

  describe('illustrations', () => {
    const year = (e) => Number(String(e.date).match(/\d{4}/)[0]);

    test('every stop has an image or an image_exempt entry', () => {
      const exempt = new Set(g.fm.image_exempt ?? []);
      for (const s of g.fm.stops) {
        assert.ok(exempt.has(s.id) || g.images.some((e) => e.section === s.id), `image for ${s.id}`);
      }
    });

    test('every image has an allowed license, an https source, an attribution and a dated caption', () => {
      for (const e of g.images) {
        assert.match(e.license, /^(Public domain|CC0|CC BY(-SA)? (1\.0|2\.0|2\.5|3\.0|4\.0))$/, e.file);
        assert.match(e.source_url, /^https:\/\//, e.file);
        assert.ok(e.attribution, `attribution of ${e.file}`);
        assert.match(e.caption, /\d{4}/, `caption of ${e.file} gives the year`);
      }
    });

    test('every image is filed under the section that embeds it', () => {
      for (const e of g.images) {
        assert.ok(body[e.section].includes(`![](${e.file})`), `${e.file} in ${e.section}`);
      }
    });

    // then-and-now pairs: both sides of Schönbrunn and the view from the Belvedere, each Bellotto against a photo
    test('compare galleries pair an older image with a newer one at each then-and-now stop', () => {
      const byFile = (f) => g.images.find((e) => e.file === f);
      const pairs = [...g.body.matchAll(/\{\{< gallery class="compare" >\}\}([\s\S]*?)\{\{< \/gallery >\}\}/g)]
        .map(([, inner]) => [...inner.matchAll(/!\[\]\(([^)]+)\)/g)].map(([, f]) => f));
      assert.ok(pairs.length >= 3, `compare galleries: ${pairs.length}`);
      for (const files of pairs) {
        assert.equal(files.length, 2, `compare gallery with ${files.join(', ')}`);
        assert.ok(year(byFile(files[0])) < year(byFile(files[1])), `${files[0]} before ${files[1]}`);
      }
      for (const id of ['schoenbrunn-palace', 'schoenbrunn-gardens', 'belvedere-gardens']) {
        assert.match(body[id], /\{\{< gallery class="compare" >\}\}/, `compare gallery in ${id}`);
      }
    });

    test('Bellotto\'s views of Schönbrunn and of Vienna from the Belvedere are shown', () => {
      const bellotto = g.images.filter((e) => e.creator === 'Bernardo Bellotto' && year(e) < 1800);
      assert.ok(bellotto.some((e) => e.section.startsWith('schoenbrunn-')), 'Bellotto at Schönbrunn');
      assert.ok(bellotto.some((e) => /belvedere/.test(e.section)), 'Bellotto at the Belvedere');
    });

    test('stops have 1 to 3 images', () => {
      for (const s of g.fm.stops) {
        const n = g.images.filter((e) => e.section === s.id).length;
        assert.ok(n >= 1 && n <= 3, `${s.id}: ${n}`);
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
      const lines = g.factcheck.split(/^### /m).filter((b) => b.startsWith('Image candidates\n'))
        .flatMap((b) => b.split('\n').filter((l) => l.startsWith('- ')));
      assert.ok(lines.length > 0);
      for (const l of lines) assert.match(l, / - (used as `images\/|not used|dropped)/, l);
    });
  });
});

describe('vienna-imperial-palaces guide in English', () => {
  const ru = ruGuide;
  const g = guideBundle('vienna-imperial-palaces', 'en');
  const body = bodySections(g.body);
  const ruBody = bodySections(ru.body);
  const checkDate = '10 December 2026';

  sharedGuideChecks(g, { bbox: vienna });
  translationChecks(g, ru);

  test('front matter has the English guide title, city and country and is published', () => {
    assert.equal(g.own.title, 'Vienna: Palaces and the Habsburg Legacy');
    assert.equal(g.own.city, 'Vienna');
    assert.equal(g.own.country, 'Austria');
    assert.equal(g.own.draft, undefined);
  });

  // the alias, the colour and the cover live in the Russian front matter only
  test('sets no aliases, color or cover of its own', () => {
    for (const key of ['aliases', 'color', 'cover']) assert.equal(g.own[key], undefined, key);
  });

  test('timeline, aside and gallery blocks match the Russian ones', () => {
    const count = (text, re) => (text.match(re) ?? []).length;
    for (const re of [/\{\{< timeline >\}\}/g, /^- \*\*[^\n]+ · /gm, /type="legend"/g, /type="observe"/g,
      /type="practical"/g, /type="context"/g, /\{\{< gallery/g, /^!\[\]\(/gm]) {
      assert.equal(count(g.body, re), count(ru.body, re), String(re));
    }
  });

  test('the {#practical} total gives the same figures as the Russian one', () => {
    const numbers = (text, label) => text.split('\n').find((l) => l.startsWith(`**${label}**`))
      .match(/\d+(?:[.,]\d+)?/g).map((n) => n.replace(',', '.'));
    assert.deepEqual(numbers(body.practical, 'The whole route.'), numbers(ruBody.practical, 'Весь маршрут.'));
    assert.match(body.practical, new RegExp(`\\*\\*What to check before you set out\\*\\* \\(as of ${checkDate}\\)`));
  });

  // hours change, so they stand only in the dated list of {#practical}
  test('opening hours appear only in the dated recheck list', () => {
    const dated = body.practical.split('**What to check before you set out**')[1].split(/\n\n\*\*/)[0];
    assert.match(dated, /\d{1,2}:\d{2}/);
    assert.doesNotMatch(body.practical.replace(dated, ''), /\d{1,2}:\d{2}/);
    for (const { id } of g.fm.stops) assert.doesNotMatch(prose(body[id]), /\d{1,2}:\d{2}/, id);
  });

  test('states no euro amount, no U4 fare and no recent year but the check date', () => {
    // a whole word, so «Europe» passes
    assert.doesNotMatch(prose(g.body), /\beuros?\b/i);
    assert.doesNotMatch(prose(g.body), /\b\d+[.,]\d{2}\b/);
    assert.doesNotMatch(g.body.split(/^## /m)[0], /\b20[2-9]\d\b/);
    for (const [id, text] of Object.entries(body)) {
      assert.doesNotMatch(prose(text).replaceAll(checkDate, '').replaceAll(fareDate.en, ''), /\b20[2-9]\d\b/, id);
    }
  });

  test('the U4 line says from when the fare in the route data applies', () => {
    const line = body.practical.split('\n').find((l) => l.startsWith('- The U4'));
    assert.ok(line, 'U4 line');
    assert.ok(line.includes(`Wiener Linien fare from ${fareDate.en}; before that date the previous fare applies`), line);
  });

  test('the transport paragraph links to the other Vienna guide by its English title', () => {
    const other = guideBundle(sibling, 'en');
    const line = body.practical.split('\n').find((l) => l.startsWith('**Transport.**'));
    assert.ok(line.includes(`[${other.own.title}](../${sibling}/)`), line);
    assert.ok(g.own.draft || !other.own.draft, 'a published guide links to a draft');
  });

  test('links to published guides at headings their English versions have', () => {
    assert.deepEqual(links(g.body), links(ru.body));
    for (const { slug, id } of links(g.body).filter((l) => l.id)) {
      assert.ok(guideBundle(slug, 'en').headings.some((h) => h.id === id), `${slug}#${id}`);
    }
  });

  test('the Gloriette aside in neptune-fountain names its extra minutes and climb', () => {
    const aside = asides(body['neptune-fountain'], 'practical').find((a) => /Gloriette/.test(a));
    assert.ok(aside, 'Gloriette aside');
    assert.match(aside, new RegExp(`\\b${detour.minutes} minutes`), 'extra minutes');
    assert.match(aside, new RegExp(`\\b${detour.up} m(etres)?\\b`), 'climb');
  });

  test('the fountain aside does not put the palace below the fountain', () => {
    for (const a of asides(body['neptune-fountain'], 'observe')) assert.doesNotMatch(a, /\bbelow\b/, a);
  });

  // the English mirrors of the Russian guards against disputed, corrected and unverified details
  test('keeps disputed, corrected and unverified details in their safe form', () => {
    const mirrors = sentences(prose(body['schoenbrunn-palace'])).filter((x) => /Hall of Mirrors/.test(x) && /1762|concert|played/.test(x));
    assert.ok(mirrors.length > 0, 'Hall of Mirrors concert sentence');
    for (const t of mirrors) assert.match(t, /tradition/i, t);
    const karl = sentences(prose(g.body)).filter((x) => /Karl/.test(x) && /abdicat/.test(x));
    assert.ok(karl.length > 0, 'Karl renunciation sentence');
    for (const t of karl) assert.match(t, /\bnot\b|without/, t);
    assert.match(prose(body['lower-belvedere']), /1712–1717/);
    assert.doesNotMatch(g.body, /1714–1716|1720–1723/);
    assert.match(prose(body['upper-belvedere']), /1717–1723/);
    assert.match(prose(body.schwarzenbergplatz), /in October 1813/i);
    assert.doesNotMatch(prose(body.schwarzenbergplatz), /\d (October 1813|October 1867|October 1873|August 1945)|(October|August) \d+, 18|August \d+, 1945/);
  });

  test('Figl says «Österreich ist frei!» in the hall, and only the legend aside puts it on the balcony', () => {
    const text = prose(body['upper-belvedere'].replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/g, ''));
    assert.match(text, /Österreich ist frei!/);
    const balcony = sentences(text).filter((x) => /balcony/.test(x));
    assert.ok(balcony.length > 0, 'balcony sentence');
    for (const t of balcony) assert.doesNotMatch(t, /Österreich ist frei|free/, t);
  });

  test('Sisi diet, hair and waist anecdotes stand only in a legend aside', () => {
    const text = prose(g.body.replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/g, ''));
    for (const t of sentences(text).filter((x) => /Sisi|Elisabeth/.test(x))) assert.doesNotMatch(t, /\b(diet|hair|waist)/i, t);
  });

  // the pool lies south of the Upper Belvedere, on the street side, out of sight from the garden
  test('the Upper Belvedere pool is placed on the far side, not in view from the cascade', () => {
    const pool = sentences(prose(body['belvedere-gardens'])).filter((x) => /pool/.test(x));
    assert.ok(pool.some((t) => /far side of the palace/.test(t) && /Prinz-Eugen-Straße/.test(t)), 'pool on the Prinz-Eugen-Straße side');
    assert.match(prose(body['belvedere-gardens']), /cannot be seen from the garden/);
    for (const a of asides(body['belvedere-gardens'], 'observe')) assert.doesNotMatch(a, /pool/);
  });
});
