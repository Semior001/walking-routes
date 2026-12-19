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

const sibling = 'vienna-imperial-palaces';

describe('vienna-imperial-center guide', () => {
  const g = guideBundle('vienna-imperial-center');
  const claimLines = (text) => text.split('\n').filter((l) => claimRE.test(l));
  const settled = (l) => /^- \*\*(confirmed|corrected)\*\* /.test(l);
  const legendary = (l) => /^- \*\*(legend|disputed)\*\* /.test(l);
  const section = (id) => g.sections.find((s) => s.id === id).text;
  const body = bodySections(g.body);
  const words = (id) => prose(body[id]).split(/\s+/).filter(Boolean).length;
  const intro = g.body.split(/^## /m)[0];
  const checkDate = '10 декабря 2026 года';
  const map = JSON.parse(readFileSync(join(root, 'content', 'guides', 'vienna-imperial-center', 'map.json'), 'utf8'));

  sharedGuideChecks(g, { bbox: vienna });

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Вена: от средневекового города к имперской столице');
    assert.equal(g.fm.city, 'Вена');
    assert.equal(g.fm.country, 'Австрия');
  });

  test('the guide is a published EUR guide with the old URL as an alias', () => {
    assert.equal(g.fm.draft, undefined);
    assert.equal(g.fm.currency, 'EUR');
    assert.deepEqual(g.fm.aliases, ['../../guides/vienna-imperial-center/']);
  });

  test('every stop sets dates and a local name', () => {
    for (const s of g.fm.stops) {
      assert.match(String(s.dates ?? ''), /\d{4}/, `dates of ${s.id}`);
      assert.ok(s.name_local, `name_local of ${s.id}`);
    }
  });

  test('every leg is a walk', () => {
    for (const s of g.fm.stops.slice(0, -1)) assert.equal(s.next?.mode ?? 'walk', 'walk', s.id);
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

    test('the stops run from Stephansplatz to the Rathaus and the Burgtheater, with visit times and sources lists', () => {
      const route = [
        ['stephansplatz', 20], ['graben', 10], ['peterskirche', 10], ['am-hof', 10], ['kohlmarkt', 10],
        ['michaelerplatz', 15], ['schweizerhof', 10], ['josefsplatz', 10], ['albertina', 10], ['staatsoper', 10],
        ['maria-theresien-platz', 10], ['heldenplatz', 10], ['parliament', 10], ['rathaus-burgtheater', 10],
      ];
      assert.deepEqual(ids, route.map(([id]) => id));
      assert.ok(body.stephansplatz.includes(`{{< sources >}}\n**${g.sources}:**\n\n- [`), 'sources list in stephansplatz');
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

    test('the text names no euro', () => {
      // a whole word, so «Европы» passes
      assert.doesNotMatch(prose(g.body), /(?<![а-яё])евро(?![а-яё])/i);
    });

    test('the intro, the stops and practical state no recent year but the check date', () => {
      assert.doesNotMatch(intro, /\b20[2-9]\d\b/);
      for (const [id, text] of Object.entries(body)) {
        assert.doesNotMatch(prose(text).replaceAll(checkDate, ''), /\b20[2-9]\d\b/, id);
      }
    });

    test('the guide has one timeline, inside the last stop, from Vindobona to 1918', () => {
      assert.equal(g.body.match(/\{\{< timeline >\}\}/g)?.length, 1);
      const block = body['rathaus-burgtheater'].match(/\{\{< timeline >\}\}\n([\s\S]*?)\{\{< \/timeline >\}\}/);
      assert.ok(block, 'timeline in rathaus-burgtheater');
      const items = block[1].split('\n').filter(Boolean);
      assert.match(items[0], /Виндобон/);
      const years = items.map((l) => Number.parseInt(l.match(/^- \*\*(.+?) · /)[1], 10));
      assert.equal(years.at(-1), 1918);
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

    // factcheck.md keeps these disputed or unverified, so the text tells only the safe form
    test('the text keeps disputed and unverified details in their safe form', () => {
      assert.doesNotMatch(body.stephansplatz, /1[12] апреля/);
      assert.match(prose(body.stephansplatz), /в апреле 1945 года/i);
      assert.match(prose(body.stephansplatz), /около 20 тонн/);
      assert.doesNotMatch(g.body, /(пушечн|турецк)\S* ядр/i);
      const marcus = sentences(prose(g.body)).filter((x) => /Марк\S* Авр/.test(x) && /умер/.test(x));
      assert.ok(marcus.length > 0, 'Marcus Aurelius sentence');
      for (const t of marcus) assert.match(t, /возможно/, t);
      const hildebrandt = sentences(prose(body.peterskirche)).filter((x) => /Хильдебрандт/.test(x));
      assert.ok(hildebrandt.length > 0, 'Hildebrandt sentence in peterskirche');
      for (const t of hildebrandt) assert.match(t, /возможно|нельзя/i, t);
      assert.match(prose(body.michaelerplatz), /в 1990–1991 годах/i);
      assert.match(prose(body.staatsoper), /перв\S* из больших общественных построек Ринга/);
      assert.doesNotMatch(prose(body['rathaus-burgtheater']), /Фрейд/);
      assert.doesNotMatch(prose(body.graben), /Бурначини|Раухмиллер|Штрудель|1693/);
    });

    test('the Hitler speech of 1938 is told without quoting it', () => {
      const text = prose(body.heldenplatz);
      assert.match(text, /15 марта 1938 года/);
      const hitler = sentences(text).filter((x) => /Гитлер/.test(x));
      assert.ok(hitler.length > 0, 'Hitler sentence');
      for (const t of hitler) assert.doesNotMatch(t, /[«"]/, t);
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

    // the two Vienna guides point to each other; a published guide must not link to a draft
    test('the transport paragraph links to the other Vienna guide by its title', () => {
      const other = guideBundle(sibling);
      const line = body.practical.split('\n').find((l) => l.startsWith('**Транспорт.**'));
      assert.ok(line.includes(`[«${other.fm.title}»](../${sibling}/)`), line);
      assert.ok(g.fm.draft || !other.fm.draft, 'a published guide links to a draft');
    });

    test('the total walk equals the route data', () => {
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
      assert.deepEqual(map.walk.map((w) => w.from), g.fm.stops.slice(0, -1).map((s) => s.id));
      for (const w of map.walk) {
        assert.ok(w.meters > 0, `meters of ${w.from}`);
        assert.ok(w.path?.length > 0, `path of ${w.from}`);
      }
    });

    test('the walk is 3.5-4.5 km', () => {
      assert.ok(t.meters >= 3500 && t.meters <= 4500, `${t.meters} m`);
    });

    test('the computed total is 3-4 hours', () => {
      assert.ok(t.total >= 180 && t.total <= 240, `${t.total} min`);
      assert.match(walkFigure(t), /^Пешком [34],\d км, около [34] ч/);
    });

    test('the route is flat: no leg climbs 10 m or more after the overrides', () => {
      for (const s of g.fm.stops.slice(0, -1)) {
        assert.ok((s.next?.up ?? legs[s.id].up) < 10, `up of ${s.id}`);
        assert.ok((s.next?.down ?? legs[s.id].down) < 10, `down of ${s.id}`);
      }
    });

    test('factcheck.md records the meters of every walk leg as map.json has them', () => {
      const line = g.factcheck.match(/^- Walk legs in `map.json`: (.+)$/m);
      assert.ok(line, 'walk legs line');
      const recorded = [...line[1].matchAll(/`([a-z-]+)` -> `[a-z-]+` (\d+) m/g)].map(([, from, m]) => [from, Number(m)]);
      assert.deepEqual(recorded, map.walk.map((w) => [w.from, w.meters]));
    });

    test('factcheck.md gives a reason for every climb override', () => {
      for (const s of g.fm.stops.filter((st) => st.next?.up !== undefined || st.next?.down !== undefined)) {
        assert.match(g.factcheck, new RegExp(`^- Climb overrides: .*\`${s.id}\` ->`, 'm'), s.id);
      }
    });

    test('every climb override replaces a climb or descent that map.json has', () => {
      for (const s of g.fm.stops) {
        for (const key of ['up', 'down']) {
          if (s.next?.[key] !== undefined) assert.notEqual(legs[s.id][key], s.next[key], `${key} of ${s.id}`);
        }
      }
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

    test('the preamble keeps a context block of at least 5 sourced claims', () => {
      const context = g.factcheck.split(/^## /m)[0].split(/^### Context$/m)[1];
      assert.ok(context, 'context block');
      const lines = claimLines(context).filter((l) => /\]\(https:\/\//.test(l));
      assert.ok(lines.length >= 5, `context claims: ${lines.length}`);
    });

    // anecdotes with no primary source: if a claim tells one, it is a legend or disputed
    test('the croissant and the Looshaus window anecdotes are legend or disputed', () => {
      const lines = claimLines(g.factcheck).filter((l) => /Kolschitzky|croissant|Kipferl|Looshaus window/i.test(l));
      assert.ok(lines.length > 0, 'anecdote claim');
      for (const line of lines) assert.ok(legendary(line), line.slice(0, 80));
    });

    test('michaelerplatz has a confirmed claim on the Roman remains', () => {
      assert.ok(claimLines(section('michaelerplatz')).some((l) => l.startsWith('- **confirmed** ') && /Roman/.test(l)), 'Roman remains claim');
    });

    test('every stop has at least 3 checked claims', () => {
      for (const { id } of g.fm.stops) {
        const checked = claimLines(section(id)).filter((l) => !l.startsWith('- **unverified** '));
        assert.ok(checked.length >= 3, `${id}: ${checked.length}`);
      }
    });

    test('every year in a stop\'s dates is in a checked claim of its section', () => {
      for (const s of g.fm.stops) {
        const checked = claimLines(section(s.id)).filter(settled);
        for (const year of String(s.dates).match(/\d{4}/g)) {
          assert.ok(checked.some((l) => l.includes(year)), `${s.id}: ${year}`);
        }
      }
    });

    // the dates the Ring and 1918 part of the text rests on
    test('the Ring and 1918 key dates are confirmed or corrected claims with a source', () => {
      const lines = claimLines(g.factcheck);
      for (const date of ['20 December 1857', '1 May 1865', '25 May 1869', '12 November 1918']) {
        const ok = lines.some((l) => l.includes(date) && settled(l) && /\]\(https:\/\//.test(l));
        assert.ok(ok, date);
      }
    });

    test('the Opera architects and Franz Joseph anecdote is legend or disputed', () => {
      const lines = claimLines(g.factcheck).filter((l) => /sehr schön/.test(l));
      assert.ok(lines.length > 0, 'anecdote claim');
      for (const line of lines) assert.ok(legendary(line), line.slice(0, 80));
    });

    test('parliament has a confirmed claim on what the Reichsrat and the Hungarian parliament covered after 1867', () => {
      const ok = claimLines(section('parliament')).some((l) => l.startsWith('- **confirmed** ') && /Reichsrat/.test(l) && /Hungarian/.test(l) && /Delegations/.test(l));
      assert.ok(ok, 'Reichsrat and Hungarian parliament claim');
    });

    test('lists the OpenStreetMap object of every stop', () => {
      for (const s of g.fm.stops) {
        assert.match(g.factcheck, new RegExp(`^- \`${s.id}\` - (node|way|relation) \\d+`, 'm'), `OSM id of ${s.id}`);
      }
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

    // then-and-now pairs: the cathedral, the Michaelerplatz before and after the Michaelertrakt, the Josefsplatz,
    // the walls and the Opera that replaced them, the Parliament
    test('compare galleries pair an older image with a newer one at each then-and-now stop', () => {
      const byFile = (f) => g.images.find((e) => e.file === f);
      const pairs = [...g.body.matchAll(/\{\{< gallery class="compare" >\}\}([\s\S]*?)\{\{< \/gallery >\}\}/g)]
        .map(([, inner]) => [...inner.matchAll(/!\[\]\(([^)]+)\)/g)].map(([, f]) => f));
      assert.ok(pairs.length >= 3, `compare galleries: ${pairs.length}`);
      for (const files of pairs) {
        assert.equal(files.length, 2, `compare gallery with ${files.join(', ')}`);
        assert.ok(year(byFile(files[0])) < year(byFile(files[1])), `${files[0]} before ${files[1]}`);
      }
      for (const id of ['stephansplatz', 'michaelerplatz', 'staatsoper', 'parliament']) {
        assert.match(body[id], /\{\{< gallery class="compare" >\}\}/, `compare gallery in ${id}`);
      }
    });

    test('at least one image is a historical map from before 1800', () => {
      assert.ok(g.images.some((e) => /план|вид с высоты/i.test(e.caption) && year(e) < 1800), 'historical map');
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

describe('vienna-imperial-center guide in English', () => {
  const ru = guideBundle('vienna-imperial-center');
  const g = guideBundle('vienna-imperial-center', 'en');
  const body = bodySections(g.body);
  const ruBody = bodySections(ru.body);
  const checkDate = '10 December 2026';

  sharedGuideChecks(g, { bbox: vienna });
  translationChecks(g, ru);

  test('front matter has the English guide title, city and country and is published', () => {
    assert.equal(g.own.title, 'Vienna: From the Medieval City to the Imperial Capital');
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

  test('states no euro amount and no recent year but the check date', () => {
    // a whole word, so «Europe» passes
    assert.doesNotMatch(prose(g.body), /\beuros?\b/i);
    assert.doesNotMatch(g.body.split(/^## /m)[0], /\b20[2-9]\d\b/);
    for (const [id, text] of Object.entries(body)) {
      assert.doesNotMatch(prose(text).replaceAll(checkDate, ''), /\b20[2-9]\d\b/, id);
    }
  });

  // hours change, so they stand only in the dated list of {#practical}
  test('opening hours appear only in the dated recheck list', () => {
    const dated = body.practical.split('**What to check before you set out**')[1].split(/\n\n\*\*/)[0];
    assert.match(dated, /\d{1,2}:\d{2}/);
    assert.doesNotMatch(body.practical.replace(dated, ''), /\d{1,2}:\d{2}/);
    for (const { id } of g.fm.stops) assert.doesNotMatch(prose(body[id]), /\d{1,2}:\d{2}/, id);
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

  // the English mirrors of the Russian guards against disputed and unverified details
  test('keeps disputed and unverified details in their safe form', () => {
    assert.doesNotMatch(body.stephansplatz, /1[12](th)? April|April 1[12]/);
    assert.match(prose(body.stephansplatz), /in April 1945/);
    assert.match(prose(body.stephansplatz), /about 20 tonnes/);
    assert.doesNotMatch(g.body, /cannon ?ball/i);
    const marcus = sentences(prose(g.body)).filter((x) => /Marcus Aurelius/.test(x) && /died/.test(x));
    assert.ok(marcus.length > 0, 'Marcus Aurelius sentence');
    for (const t of marcus) assert.match(t, /perhaps/, t);
    const hildebrandt = sentences(prose(body.peterskirche)).filter((x) => /Hildebrandt/.test(x));
    assert.ok(hildebrandt.length > 0, 'Hildebrandt sentence in peterskirche');
    for (const t of hildebrandt) assert.match(t, /perhaps|cannot/i, t);
    assert.match(prose(body.michaelerplatz), /in 1990–1991/);
    assert.match(prose(body.staatsoper), /first of the great public buildings of the Ring/);
    assert.doesNotMatch(prose(body['rathaus-burgtheater']), /Freud/);
    assert.doesNotMatch(prose(body.graben), /Burnacini|Rauchmiller|Strudel|1693/);
    // factcheck.md spells the Landtmann owner Kerrl
    assert.match(prose(body['rathaus-burgtheater']), /Wilhelm Kerrl/);
  });

  test('the Hitler speech of 1938 is told without quoting it', () => {
    const text = prose(body.heldenplatz);
    assert.match(text, /15 March 1938/);
    const hitler = sentences(text).filter((x) => /Hitler/.test(x));
    assert.ok(hitler.length > 0, 'Hitler sentence');
    for (const t of hitler) assert.doesNotMatch(t, /[“”"]/, t);
  });
});
