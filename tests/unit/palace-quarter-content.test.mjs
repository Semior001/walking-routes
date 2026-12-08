import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  bodySections, budapest, claimRE, guideBundle, prose, sentences, sharedGuideChecks, translationChecks, walkFigure, walkTotal,
} from '../lib/guide-content.mjs';
import { root } from '../lib/hugo.mjs';

const map = JSON.parse(readFileSync(join(root, 'content', 'guides', 'palace-quarter', 'map.json'), 'utf8'));
// the sentences within two of each sentence that matches re
const around = (list, re) => list.flatMap((t, i) => (re.test(t) ? list.slice(Math.max(0, i - 2), i + 3) : []));

describe('palace-quarter guide', () => {
  const g = guideBundle('palace-quarter');
  const claimLines = (text) => text.split('\n').filter((l) => claimRE.test(l));
  const section = (id) => g.sections.find((s) => s.id === id).text;
  const body = bodySections(g.body);
  const words = (id) => prose(body[id]).split(/\s+/).filter(Boolean).length;
  const { meters, total } = walkTotal(g.fm.stops, map);
  const legs = Object.fromEntries(map.walk.map((w) => [w.from, w]));
  const intro = g.body.split(/^## /m)[0];

  sharedGuideChecks(g, { bbox: budapest });

  test('front matter has the guide title', () => {
    assert.equal(g.fm.title, 'Дворцовый квартал Пешта: аристократия, культура и старый парламент');
    assert.equal(g.fm.city, 'Будапешт');
    assert.equal(g.fm.country, 'Венгрия');
  });

  test('the guide is published with the old URL as an alias', () => {
    assert.equal(g.fm.draft, undefined);
    assert.deepEqual(g.fm.aliases, ['../../guides/palace-quarter/']);
  });

  test('the stops come in route order with their visit times', () => {
    assert.deepEqual(g.fm.stops.map((s) => [s.id, s.visit]), [
      ['new-york-palace', 10], ['blaha-lujza-ter', 10], ['gutenberg-otthon', 5], ['brody-sandor-utca', 10],
      ['national-museum', 10], ['pollack-mihaly-ter', 10], ['wenckheim-palace', 5], ['mikszath-kalman-ter', 5],
      ['lorinc-pap-ter', 5], ['corvin-negyed', 5],
    ]);
  });

  test('every leg is a walk, as in map.json', () => {
    for (const s of g.fm.stops.slice(0, -1)) assert.equal(s.next?.mode ?? 'walk', 'walk', s.id);
    assert.deepEqual(map.stops.map((s) => [s.id, s.mode]), g.fm.stops.map((s) => [s.id, s.next?.mode ?? 'walk']));
  });

  test('no stop has a ticket price and the route sets no duration', () => {
    for (const s of g.fm.stops) assert.equal(s.price, undefined, s.id);
    assert.equal(g.fm.route?.duration, undefined);
  });

  test('practical is the last heading and the only section after the stops', () => {
    assert.deepEqual(g.headings.map((h) => h.id), [...g.fm.stops.map((s) => s.id), 'practical']);
  });

  describe('stop text', () => {
    const ids = g.fm.stops.map((s) => s.id);

    test('the intro poses the question why the aristocracy built here', () => {
      assert.match(intro, /Почему знать строила свои дворцы именно здесь\?/);
    });

    test('every stop has a sources list and sets its dates', () => {
      for (const s of g.fm.stops) {
        assert.ok(body[s.id].includes(`{{< sources >}}\n**${g.sources}:**\n\n- [`), `sources list in ${s.id}`);
        assert.match(String(s.dates ?? ''), /\d{4}/, `dates of ${s.id}`);
      }
    });

    // 5-minute stops tell only their researched claims, so they may run shorter
    test('stop sections run 300-700 words, 5-minute stops at least 200', () => {
      for (const s of g.fm.stops) {
        const n = words(s.id);
        const min = s.visit <= 5 ? 200 : 300;
        assert.ok(n >= min && n <= 700, `${s.id}: ${n} words`);
      }
    });

    test('every legend claim of a stop is told in a legend aside', () => {
      for (const id of ids) {
        const legends = claimLines(section(id)).filter((l) => l.startsWith('- **legend** ')).length;
        const asides = body[id].match(/\{\{< aside type="legend" >\}\}/g)?.length ?? 0;
        assert.equal(asides, legends, id);
      }
    });

    test('the intro, the stops and practical state no forint and no recent year but the check date', () => {
      assert.doesNotMatch(g.body, /форинт/i);
      assert.doesNotMatch(intro, /\b20[2-9]\d\b/);
      // the check date of the practical facts is the one recent year the text gives
      for (const id of [...ids, 'practical']) {
        assert.doesNotMatch(prose(body[id]).replaceAll('8 декабря 2026 года', ''), /\b20[2-9]\d\b/, id);
      }
    });

    test('the theatre demolition is told with the official reason and the doubt about it', () => {
      assert.match(body['blaha-lujza-ter'], /официальн[\s\S]*предлог/);
    });

    test('the Nemzeti dal on the museum steps is told only as a legend', () => {
      const text = body['national-museum'];
      const legend = text.match(/\{\{< aside type="legend" >\}\}\n([\s\S]*?)\{\{< \/aside >\}\}/)?.[1];
      assert.ok(legend, 'legend aside');
      assert.match(legend, /«Национальн(ую|ая) песн/);
      const outside = text.replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/, '');
      for (const t of sentences(outside)) {
        assert.ok(!(/Национальн\S* песн/i.test(t) && /ступен/i.test(t)), t);
      }
    });

    test('the text names no shooter at the Radio and keeps the unverified Nyugat office out', () => {
      assert.doesNotMatch(body['brody-sandor-utca'], /первыми (открыл|выстрел|стрел)|первым выстрел|открыл\S* (огонь|стрельбу)|огонь открыл|стрелять начал/i);
      assert.doesNotMatch(body['new-york-palace'], /Нюгат|Nyugat/);
    });

    // the motive rests on one magazine article only, so factcheck.md keeps it unverified and the text attributes it
    test('the Franz Joseph deadline motive is unverified and told only as one magazine\'s claim', () => {
      const lines = claimLines(section('brody-sandor-utca')).filter((l) => /Franz Joseph/.test(l));
      assert.ok(lines.length > 0, 'claim on the Franz Joseph motive');
      for (const line of lines) assert.match(line, /^- \*\*unverified\*\* /);
      const list = sentences(prose(body['brody-sandor-utca']));
      const at = list.flatMap((t, i) => (/Франц Иосиф/.test(t) ? [i] : []));
      assert.equal(at.length, 1);
      assert.match(list[at[0]], /^Журнал We Love Budapest пишет, что /);
      assert.equal(list[at[0] + 1], 'Других подтверждений этому нет.');
    });

    test('pollack-mihaly-ter answers why the aristocracy built here and drops the Grand Boulevard', () => {
      const text = prose(body['pollack-mihaly-ter']);
      assert.match(text, /Почему знать строила/);
      for (const reason of [/зимн/, /государственное собрание/i, /участк/, /музе/]) assert.match(text, reason);
      assert.match(text, /Большое кольцо[^.]*ни при чём/);
    });

    // factcheck.md leaves the link between 1902 and the aristocracy's leaving unverified
    test('the text tells what changed after 1902 and gives no cause for the aristocracy leaving', () => {
      const text = prose(body['pollack-mihaly-ter']);
      assert.match(text, /В 1902 году палата депутатов переехала из дома Ибля на улице Броди Шандора в Парламент на Дунае, а позже в том же году верхняя палата покинула музей\./);
      assert.match(text, /Источники не связывают/);
      for (const t of around(sentences(prose(g.body)), /1902/)) {
        assert.doesNotMatch(t, /из-за|потому|поэтому|вслед за|в результате|оттого/i, t);
      }
    });

    // factcheck.md confirms only that the upper house left the museum in 1902, after 8 October, not where it went
    test('the text does not move the upper house to the Danube or to the end of 1902', () => {
      assert.doesNotMatch(g.body, /обе палаты (заседали|переходят|переехали)[^.]*Дуна|до конца 1902/i);
      assert.match(prose(body['national-museum']), /с 1867 по 1902 год/);
      assert.match(body['corvin-negyed'], /\*\*1902 · Переезд\*\* — Палата депутатов переходит из дома Ибля в новый Парламент на Дунае; позже в том же году верхняя палата покидает музей\./);
    });

    // factcheck.md dates the refusal to split the plot to 1838 and the widening only to after the flood
    test('the 1838 timeline item does not put the plot refusal after the flood', () => {
      assert.match(body['corvin-negyed'], /\*\*1838 · Наводнение\*\* — Палатин Иосиф не даёт делить участок за музеем на десять домов; после наводнения этого года он велит расширить улицу за музеем\./);
    });

    // the lower house sat in Ybl's building, not the museum, and no source says where the upper house went
    test('the text does not take the upper house out of the quarter or the lower house out of the museum', () => {
      assert.doesNotMatch(g.body, /(обе палаты|верхняя палата|парламент)[^.]*(ушл|ушёл|покинул)[^.]*квартал|уход(ом)? парламента/i);
      assert.doesNotMatch(g.body, /палата депутатов[^,;.]*(покинула|оставила) музей|музей покинула и |и верхняя палата[^,;.]*покинула музей/i);
      assert.match(prose(body['corvin-negyed']), /В 1902 году палата депутатов переехала из дома Ибля в Парламент на Дунае, а позже в том же году верхняя палата покинула музей\./);
    });

    // factcheck.md gives no date for the state buying the Festetics palace, so it is not set beside the 1927 purchase
    test('wenckheim-palace does not tie the Festetics purchase to the years between the wars', () => {
      assert.doesNotMatch(prose(body['wenckheim-palace']), /Фештетич[^.]*(тоже|1933)/);
    });

    test('the Pázmány campus plan is told with no outcome', () => {
      assert.doesNotMatch(prose(body['pollack-mihaly-ter']), /снесли|снесут|построят кампус|построили кампус/);
    });

    test('the text keeps the unverified Mikszáth statue year and Lőrinc pap name origin out', () => {
      assert.doesNotMatch(prose(body['mikszath-kalman-ter']), /19[56]\d/);
      assert.doesNotMatch(prose(body['lorinc-pap-ter']), /1514|крестьянск/i);
    });

    // the timeline is checked too, so the day cannot come in through it
    test('corvin-negyed gives no start day of the fighting and no judgement of the regeneration', () => {
      const text = body['corvin-negyed'].replace(/\]\([^)]*\)/g, ']');
      assert.doesNotMatch(text, /\b2[34](\s+октября|-е)|ночь на 2[34]/);
      assert.doesNotMatch(text, /выселил|удачн|провал/i);
    });

    test('the guide has one timeline, inside the last stop, from the museum founding to the regeneration', () => {
      assert.equal(g.body.match(/\{\{< timeline >\}\}/g)?.length, 1);
      const block = body['corvin-negyed'].match(/\{\{< timeline >\}\}\n([\s\S]*?)\{\{< \/timeline >\}\}/);
      assert.ok(block, 'timeline in corvin-negyed');
      const items = block[1].split('\n').filter(Boolean).map((l) => l.match(/^- \*\*(.+?) · /)[1]);
      const years = items.map((y) => Number.parseInt(y, 10));
      assert.equal(years[0], 1802);
      assert.ok(years.includes(1902), 'the 1902 move');
      assert.ok(years.at(-1) >= 2003, 'the Corvin regeneration');
      assert.deepEqual(years, [...years].sort((a, b) => a - b), 'items in date order');
    });
  });

  describe('practical', () => {
    const text = body.practical;

    test('has stable facts, facts to recheck with their check date, evening advice and optional museums', () => {
      for (const label of ['Весь маршрут.', 'Что не меняется.', 'Что проверить перед выходом', 'Вечером.', 'Днём, по желанию.', 'Транспорт.', 'Кафе и туалеты.']) {
        assert.ok(text.includes(`**${label}`), label);
      }
      assert.match(text, /\*\*Что проверить перед выходом\*\* \(по состоянию на 8 декабря 2026 года\)/);
    });

    // hours change, so they stand only in the dated list of {#practical}
    test('opening hours appear only in the dated recheck list', () => {
      const dated = text.split('**Что проверить перед выходом**')[1].split(/\n\n\*\*/)[0];
      const rest = text.replace(dated, '');
      assert.match(dated, /Национальный музей[^\n]*10:00/);
      assert.doesNotMatch(rest, /\d{1,2}:\d{2}/);
      for (const id of Object.keys(body).filter((id) => id !== 'practical')) {
        assert.doesNotMatch(prose(body[id]), /\d{1,2}:\d{2}/, id);
      }
    });

    test('the total walk equals the route data: distance and rounded time of 90-120 min', () => {
      assert.ok(total >= 90 && total <= 120, `${total} min`);
      const figure = walkFigure({ meters, total });
      const line = text.split('\n').find((l) => l.startsWith('**Весь маршрут.**'));
      assert.ok(line, 'total line');
      assert.ok(new RegExp(`${figure}(?! \\d)`).test(line), `${figure} in ${line}`);
    });
  });

  describe('map.json', () => {
    test('has a path for every walk leg', () => {
      const walks = g.fm.stops.slice(0, -1).map((s) => s.id);
      assert.deepEqual(map.walk.map((w) => w.from), walks);
      for (const w of map.walk) {
        assert.ok(w.meters > 0, `meters of ${w.from}`);
        assert.ok(w.path?.length > 0, `path of ${w.from}`);
      }
    });

    // the plan asks for about 2-3 km; the real paths round the museum garden and over József körút give 3.1 km
    test('the walk is 2-3.2 km', () => {
      assert.ok(meters >= 2000 && meters <= 3200, `${meters} m`);
    });

    test('the route is flat: no leg climbs 10 m or more after the overrides', () => {
      for (const s of g.fm.stops.slice(0, -1)) {
        assert.ok((s.next?.up ?? legs[s.id].up) < 10, `up of ${s.id}`);
        assert.ok((s.next?.down ?? legs[s.id].down) < 10, `down of ${s.id}`);
      }
    });

    // the garden closes in the evening, so a text that says the walk does not need it must match the drawn paths
    test('no walk leg enters the Museum Garden while the practical note says the garden is not needed', () => {
      // outer ring of OSM relation 3418489 (Múzeumkert), ways 23226835 and 299378788
      const garden = [
        [47.49142, 19.06377], [47.49187, 19.06362], [47.4922, 19.06351], [47.49206, 19.06279], [47.49182, 19.06156],
        [47.49146, 19.0617], [47.49064, 19.0619], [47.49023, 19.06202], [47.49037, 19.06332], [47.49045, 19.06409],
        [47.49118, 19.06385], [47.49122, 19.06384], [47.4912, 19.06373], [47.49141, 19.06367],
      ];
      // the Web Mercator projection of fetch-map.mjs, fitted to two stops whose coords and x, y map.json holds
      const merc = ([lat, lon]) => {
        const r = (lat * Math.PI) / 180;
        return [(lon + 180) / 360, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2];
      };
      const [a, b] = [map.stops[0], map.stops.at(-1)];
      const [ma, mb] = [merc(a.coords), merc(b.coords)];
      const k = Math.hypot(b.x - a.x, b.y - a.y) / Math.hypot(mb[0] - ma[0], mb[1] - ma[1]);
      const ring = garden.map((p) => merc(p)).map(([x, y]) => [a.x + (x - ma[0]) * k, a.y + (y - ma[1]) * k]);
      const inside = ([x, y]) => ring.reduce((c, [x1, y1], i) => {
        const [x2, y2] = ring.at(i - 1);
        return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !c : c;
      }, false);
      const claims = [
        /сад не нужен/.test(body.practical),
        /do not need the garden/.test(bodySections(guideBundle('palace-quarter', 'en').body).practical),
      ];
      assert.ok(claims[0] && claims[1], 'both practical notes say the garden is not needed');
      for (const w of map.walk) {
        const nums = w.path.match(/-?\d+(?:\.\d+)?/g).map(Number);
        const points = nums.filter((_, i) => i % 2 === 0).map((x, i) => [x, nums[2 * i + 1]]);
        assert.ok(!points.some(inside), `${w.from} leg enters the garden`);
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
    // stricter than the shared check: a Markdown link to an https page, in the preamble too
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
      assert.ok(context, 'context block in the factcheck preamble');
      const lines = claimLines(context);
      assert.ok(lines.length >= 5, `context claims: ${lines.length}`);
    });

    test('Petőfi reciting the Nemzeti dal on the museum steps is a legend or disputed', () => {
      const lines = claimLines(section('national-museum')).filter((l) => /Nemzeti dal/.test(l) && /steps/.test(l));
      assert.ok(lines.length > 0, 'claim on the Nemzeti dal on the steps');
      for (const line of lines) assert.match(line, /^- \*\*(legend|disputed)\*\* /);
    });

    test('national-museum has a claim on the upper house sessions', () => {
      assert.ok(claimLines(section('national-museum')).some((l) => /upper house/i.test(l)), 'upper house claim');
    });

    // a claim tagged "Why here:", "1902 move:" or "After 1945:" answers one of the guide's framing questions
    const tagged = (text, tag) => claimLines(text).filter((l) => l.includes(` ${tag}: `));
    const settled = (line) => /^- \*\*(confirmed|corrected)\*\* /.test(line) && /\]\(https:\/\//.test(line);

    test('pollack-mihaly-ter has at least 2 sourced claims on why the aristocracy built here', () => {
      const lines = tagged(section('pollack-mihaly-ter'), 'Why here').filter(settled);
      assert.ok(lines.length >= 2, `why here claims: ${lines.length}`);
    });

    test('the 1902 move of both houses is confirmed or corrected from a source', () => {
      const lines = tagged(g.factcheck, '1902 move');
      for (const house of [/House of Representatives/, /upper house/]) {
        const own = lines.filter((l) => house.test(l));
        assert.ok(own.length > 0, `1902 move claim on ${house}`);
        for (const line of own) assert.ok(settled(line), line.slice(0, 80));
      }
    });

    test('no upper house claim is disputed once the move is settled', () => {
      const disputed = claimLines(g.factcheck).filter((l) => l.startsWith('- **disputed** ') && /upper house/.test(l));
      assert.deepEqual(disputed, []);
    });

    test('the change after 1945 is confirmed or corrected from a source', () => {
      const lines = tagged(g.factcheck, 'After 1945');
      assert.ok(lines.length > 0, 'after 1945 claim');
      for (const line of lines) assert.ok(settled(line), line.slice(0, 80));
    });

    test('every stop from pollack-mihaly-ter to corvin-negyed has at least 3 checked claims', () => {
      const ids = g.fm.stops.map((s) => s.id);
      for (const id of ids.slice(ids.indexOf('pollack-mihaly-ter'))) {
        const checked = claimLines(section(id)).filter((l) => !l.startsWith('- **unverified** '));
        assert.ok(checked.length >= 3, `${id}: ${checked.length}`);
      }
    });

    test('every stop coordinate is recorded with its OSM object and the front matter coords', () => {
      for (const s of g.fm.stops) {
        const line = g.factcheck.split('\n').find((l) => new RegExp(`^- \`${s.id}\` - (node|way|relation) \\d+ `).test(l));
        assert.ok(line, s.id);
        assert.ok(line.endsWith(` - ${s.coords.map((c) => c.toFixed(4)).join(', ')}`), line);
      }
    });
  });

  describe('illustrations', () => {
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

    // then-and-now pairs: the theatre and the store on Blaha Lujza tér, the old and the new parliament, the palaces
    // and Corvin köz before and after damage
    test('compare galleries pair an older image with a newer one at each then-and-now stop', () => {
      const year = (file) => Number(String(g.images.find((e) => e.file === file).date).match(/\d{4}/)[0]);
      const pairs = [...g.body.matchAll(/\{\{< gallery class="compare" >\}\}([\s\S]*?)\{\{< \/gallery >\}\}/g)]
        .map(([, inner]) => [...inner.matchAll(/!\[\]\(([^)]+)\)/g)].map(([, f]) => f));
      assert.ok(pairs.length >= 4, `compare galleries: ${pairs.length}`);
      for (const files of pairs) {
        assert.ok(files.length >= 2, `compare gallery with ${files.join(', ')} has fewer than 2 images`);
        for (const [i, f] of files.slice(1).entries()) assert.ok(year(files[i]) < year(f), `${files[i]} before ${f}`);
      }
      for (const id of ['blaha-lujza-ter', 'brody-sandor-utca', 'pollack-mihaly-ter', 'corvin-negyed']) {
        assert.match(body[id], /\{\{< gallery class="compare" >\}\}/, `compare gallery in ${id}`);
      }
    });

    test('there are 20 to 30 images', () => {
      assert.ok(g.images.length >= 20 && g.images.length <= 30, `images: ${g.images.length}`);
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

describe('palace-quarter guide in English', () => {
  const ru = guideBundle('palace-quarter');
  const g = guideBundle('palace-quarter', 'en');
  const body = bodySections(g.body);
  const ruBody = bodySections(ru.body);

  sharedGuideChecks(g, { bbox: budapest });
  translationChecks(g, ru);

  test('front matter has the English guide title, city and country and is published', () => {
    assert.equal(g.own.title, 'The Palace Quarter of Pest: Aristocracy, Culture and the Old Parliament');
    assert.equal(g.own.city, 'Budapest');
    assert.equal(g.own.country, 'Hungary');
    assert.equal(g.own.draft, undefined);
  });

  test('tells the Franz Joseph deadline motive only as one magazine\'s claim', () => {
    const list = sentences(prose(body['brody-sandor-utca']));
    const at = list.flatMap((t, i) => (/Franz Joseph/.test(t) ? [i] : []));
    assert.equal(at.length, 1);
    assert.match(list[at[0]], /^The magazine We Love Budapest writes that /);
    assert.equal(list[at[0] + 1], 'There is no other confirmation of this.');
  });

  // the English mirrors of the Russian guards against unverified claims
  test('the Nemzeti dal on the museum steps is told only in the legend aside', () => {
    const text = body['national-museum'];
    assert.match(text, /\{\{< aside type="legend" >\}\}\n[^{]*National Song/);
    const outside = text.replace(/\{\{< aside type="legend" >\}\}[\s\S]*?\{\{< \/aside >\}\}/, '');
    for (const t of sentences(outside)) assert.ok(!(/National Song|Nemzeti dal/.test(t) && /steps/.test(t)), t);
  });

  test('names no shooter at the Radio and keeps the Nyugat office out', () => {
    assert.doesNotMatch(body['brody-sandor-utca'], /opened fire|fired first|first shot was fired by|began shooting/i);
    assert.doesNotMatch(body['new-york-palace'], /Nyugat/);
  });

  test('gives no cause for the aristocracy leaving after 1902', () => {
    assert.match(prose(body['pollack-mihaly-ter']), /The sources do not link/);
    for (const t of around(sentences(prose(g.body)), /1902/)) {
      assert.doesNotMatch(t, /because|therefore|as a result|due to|so the (nobility|aristocracy)|following the move/i, t);
    }
  });

  test('does not move the upper house to the Danube or to the end of 1902', () => {
    assert.match(prose(body['pollack-mihaly-ter']), /In 1902 the House of Representatives moved from Ybl’s building on Bródy Sándor utca to the Parliament on the Danube, and later that year the upper house left the museum\./);
    assert.doesNotMatch(g.body, /both houses (sat|move|moved)[^.]*Danube|end of 1902/i);
    assert.match(prose(body['national-museum']), /from 1867 to 1902/);
    assert.match(body['corvin-negyed'], /\*\*1902 · The move\*\* — The House of Representatives moves from Ybl’s building into the new Parliament on the Danube; later that year the upper house leaves the museum\./);
  });

  test('the 1838 timeline item does not put the plot refusal after the flood', () => {
    assert.match(body['corvin-negyed'], /\*\*1838 · The flood\*\* — Palatine Joseph does not let the plot behind the museum be cut into ten houses; after that year’s flood he has the street behind the museum widened\./);
  });

  test('does not take the upper house out of the quarter or the lower house out of the museum', () => {
    assert.doesNotMatch(g.body, /(both houses|upper house|parliament)[^.]*left the quarter|parliament (left|leaving) (the quarter|it)\b/i);
    assert.doesNotMatch(g.body, /House of Representatives[^,;.]*left the museum|upper house, too, left|left the museum, later than/i);
    assert.match(prose(body['corvin-negyed']), /In 1902 the House of Representatives moved from Ybl’s building to the Parliament on the Danube, and later that year the upper house left the museum\./);
  });

  test('does not tie the Festetics purchase to the years between the wars', () => {
    assert.doesNotMatch(prose(body['wenckheim-palace']), /Festetics[^.]*(too|1933)/);
  });

  test('tells the Pázmány campus plan with no outcome', () => {
    assert.doesNotMatch(prose(body['pollack-mihaly-ter']), /were demolished|was demolished|will be demolished|campus (was|will be) built/i);
  });

  test('keeps the Mikszáth statue year, the Lőrinc pap name origin and the Corvin start day out', () => {
    assert.doesNotMatch(prose(body['mikszath-kalman-ter']), /19[56]\d/);
    assert.doesNotMatch(prose(body['lorinc-pap-ter']), /1514|peasant/i);
    const corvin = body['corvin-negyed'].replace(/\]\([^)]*\)/g, ']');
    assert.doesNotMatch(corvin, /\b2[34](rd|th)?\s+October|October\s+2[34]\b|night of (the )?2[34]/);
    assert.doesNotMatch(corvin, /evicted|succe(ss|eded)|fail(ed|ure)/i);
  });

  test('sets no aliases, color or cover', () => {
    for (const key of ['aliases', 'color', 'cover']) assert.equal(g.own[key], undefined, key);
  });

  test('timeline, aside and gallery blocks match the Russian ones', () => {
    const count = (text, re) => (text.match(re) ?? []).length;
    for (const re of [/\{\{< timeline >\}\}/g, /^- \*\*[^\n]+ · /gm, /type="legend"/g, /type="observe"/g,
      /type="practical"/g, /type="context"/g, /\{\{< gallery/g, /!\[\]\(/g]) {
      assert.equal(count(g.body, re), count(ru.body, re), String(re));
    }
  });

  test('the {#practical} total gives the same figures as the Russian one', () => {
    const numbers = (text, label) => text.split('\n').find((l) => l.startsWith(`**${label}**`))
      .match(/\d+(?:[.,]\d+)?/g).map((n) => n.replace(',', '.'));
    assert.deepEqual(numbers(body.practical, 'The whole route.'), numbers(ruBody.practical, 'Весь маршрут.'));
    assert.match(body.practical, /\*\*What to check before you set out\*\* \(as of 8 December 2026\)/);
  });

  test('states no forint and no recent year except the check date, in the intro too', () => {
    assert.doesNotMatch(g.body, /forint/i);
    assert.doesNotMatch(g.body.split(/^## /m)[0], /\b20[2-9]\d\b/);
    for (const [id, text] of Object.entries(body)) {
      assert.doesNotMatch(prose(text).replaceAll('8 December 2026', ''), /\b20[2-9]\d\b/, id);
    }
  });

  // hours change, so they stand only in the dated list of {#practical}
  test('opening hours appear only in the dated recheck list', () => {
    const dated = body.practical.split('**What to check before you set out**')[1].split(/\n\n\*\*/)[0];
    assert.match(dated, /National Museum[^\n]*10:00/);
    assert.doesNotMatch(body.practical.replace(dated, ''), /\d{1,2}:\d{2}/);
    for (const id of Object.keys(body).filter((id) => id !== 'practical')) {
      assert.doesNotMatch(prose(body[id]), /\d{1,2}:\d{2}/, id);
    }
  });
});
