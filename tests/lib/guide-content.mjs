import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from './hugo.mjs';

const statuses = 'confirmed|corrected|legend|disputed|unverified';

// a factcheck claim line starts with its status in bold
export const claimRE = new RegExp(`^- \\*\\*(${statuses})\\*\\* `);

// prose returns the prose of a body section: shortcode tags, the sources list and the timeline are not the stop's
// text, and link URLs hold years
export function prose(section) {
  return section
    .replace(/\{\{< (sources|timeline) >\}\}[\s\S]*?\{\{< \/\1 >\}\}/g, '')
    .replace(/\{\{<[^>]*>\}\}/g, '')
    .replace(/\]\([^)]*\)/g, ']');
}

// sentences splits text after each sentence end
export function sentences(text) {
  return text.split(/(?<=[.!?])\s+/);
}

// walkTotal returns the walked meters, the minutes before rounding and the rounded total minutes of stops, a run of
// front matter stops, as guide/leg.html and guide/totals.html compute them from map.json; change them together. A walk
// leg of 0 m without a minutes override takes no time, a none leg adds nothing, a transit leg adds its minutes; an
// unknown mode or a walk leg missing from map.json throws, because the templates would render it without a time
export function walkTotal(stops, map) {
  const legs = Object.fromEntries(map.walk.map((w) => [w.from, w]));
  let meters = 0;
  let minutes = 0;
  for (const [i, s] of stops.entries()) {
    minutes += s.visit ?? 5;
    if (i === stops.length - 1) continue;
    const mode = s.next?.mode ?? 'walk';
    switch (mode) {
      case 'none':
        continue;
      case 'tram': case 'metro': case 'bus': case 'funicular': case 'taxi':
        minutes += s.next.minutes ?? 0;
        continue;
      case 'walk':
        break;
      default:
        throw new Error(`walkTotal: unsupported mode ${mode} after ${s.id}`);
    }
    const leg = legs[s.id];
    if (!leg) throw new Error(`walkTotal: no map.json walk leg from ${s.id}`);
    meters += leg.meters;
    if (s.next?.minutes > 0) {
      minutes += s.next.minutes;
      continue;
    }
    if (leg.meters === 0) continue;
    // Naismith's rule: 75 m per minute plus a minute per 10 m of climb
    minutes += Math.max(1, Math.ceil(leg.meters / 75 + (s.next?.up ?? leg.up) / 10));
  }
  return { meters, minutes, total: Math.max(15, 15 * Math.round(minutes / 15)) };
}

// walkFigure returns the route figure a Russian practical paragraph states for a walkTotal result: the km with a
// decimal comma and the total as hours and minutes
export function walkFigure({ meters, total }) {
  const [h, m] = [Math.floor(total / 60), total % 60];
  const time = m === 0 ? `около ${h} ч` : `около ${h} ч ${m} мин`;
  return `Пешком ${(meters / 1000).toFixed(1).replace('.', ',')} км, ${time}`;
}

// the bold line that opens each sources block, per language
const sourcesHeading = { ru: 'Источники текста', en: 'Text sources' };

// reads a guide bundle in a language: front matter, body with its level-2 headings, factcheck.md split into
// sections keyed by heading id, and images.yaml. Russian is index.md, another language index.<lang>.md; its fm is
// the Russian front matter with the translation's own fields merged in, as guide/data.html does, and own holds
// the translation's front matter as written
export function guideBundle(slug, lang = 'ru') {
  const read = (name) => readFileSync(join(root, 'content', 'guides', slug, name), 'utf8');
  const split = (name) => {
    const [, fm, body] = read(name).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    return { fm: parse(fm), body };
  };
  const ru = split('index.md');
  const { fm: own, body } = lang === 'ru' ? ru : split(`index.${lang}.md`);
  const ownStops = Object.fromEntries((own.stops ?? []).map((s) => [s.id, s]));
  const fm = { ...ru.fm, ...own, stops: ru.fm.stops.map((s) => ({ ...s, ...ownStops[s.id] })) };
  const headings = [...body.matchAll(/^## (.+?) \{#([a-z0-9-]+)\}$/gm)].map(([, title, id]) => ({ title, id }));
  const factcheck = read('factcheck.md');
  const sections = factcheck.split(/^## /m).slice(1).map((s) => {
    const [id, ...rest] = s.split('\n');
    return { id, text: rest.join('\n') };
  });
  return {
    lang, fm, own, body, headings, factcheck, sections, images: parse(read('images.yaml')), sources: sourcesHeading[lang],
  };
}

// the Budapest city box, as assertCoordsInside takes it
export const budapest = { south: 47.35, west: 18.92, north: 47.62, east: 19.34 };

// the Vienna city box, as assertCoordsInside takes it
export const vienna = { south: 48.15, west: 16.25, north: 48.25, east: 16.45 };

// bodySections splits a guide body at each level-2 heading into sections keyed by heading id
export function bodySections(body) {
  return Object.fromEntries(body.split(/^## /m).slice(1).map((s) => [s.match(/\{#([a-z0-9-]+)\}/)[1], s]));
}

// assertStopAfter checks that stop id follows stop prev with the given visit and price, and that its section
// has a sources list
export function assertStopAfter(g, prev, { id, visit, price }) {
  const ids = g.fm.stops.map((s) => s.id);
  assert.equal(ids[ids.indexOf(prev) + 1], id);
  const stop = g.fm.stops.find((s) => s.id === id);
  assert.equal(stop.visit, visit);
  assert.equal(stop.price, price);
  const section = bodySections(g.body)[id];
  assert.ok(section.includes(`{{< sources >}}\n**${g.sources}:**\n\n- [`), `sources list in ${id}`);
}

// assertCoordsInside checks that every stop with coords has a lat, lon pair inside bbox ({ south, west, north, east })
export function assertCoordsInside(stops, bbox) {
  for (const s of stops) {
    if (s.coords === undefined) continue;
    assert.equal(s.coords.length, 2, `coords of ${s.id}`);
    const [lat, lon] = s.coords;
    assert.ok(
      lat > bbox.south && lat < bbox.north && lon > bbox.west && lon < bbox.east,
      `coords of ${s.id} outside ${JSON.stringify(bbox)}: ${s.coords}`,
    );
  }
}

// assertImagesEmbedded checks that body embeds every images.yaml entry, as a Markdown image or as a diagram
export function assertImagesEmbedded(body, images, lang) {
  for (const e of images) {
    assert.ok(
      body.includes(`![](${e.file})`) || body.includes(`{{< diagram "${e.file}" >}}`),
      `${e.file} is embedded in the ${lang} text`,
    );
  }
}

// assertNoPriceInProse checks that body states no amount in forints or euros, in Russian or English
export function assertNoPriceInProse(body) {
  assert.doesNotMatch(
    body,
    /€\s*\d|\d\s*€|\b(EUR|HUF)\s*\d|\d\s*(тыс\.|млн\.?|thousand|million)?\s*(форинт|forints?\b|Ft\b|HUF|евро|euros?\b|EUR\b)/i,
  );
}

// registers the checks every guide bundle passes; call it inside the guide's describe. bbox is the city box the
// stop coordinates must lie in, as assertCoordsInside takes it
export function sharedGuideChecks(g, { bbox }) {
  test('every stop has a heading, in front matter order', () => {
    const ids = new Set(g.fm.stops.map((s) => s.id));
    assert.deepEqual(g.headings.map((h) => h.id).filter((id) => ids.has(id)), g.fm.stops.map((s) => s.id));
  });

  test('factcheck.md has a section per heading, in text order', () => {
    assert.deepEqual(g.sections.map((s) => s.id), g.headings.map((h) => h.id));
  });

  test('every factcheck section has at least one classified claim', () => {
    for (const s of g.sections) {
      assert.match(s.text, new RegExp(`${claimRE.source}\\S`, 'm'), `claim in factcheck ${s.id}`);
    }
  });

  test('every claim except an unverified one cites a source URL', () => {
    for (const s of g.sections) {
      for (const [line, status] of s.text.matchAll(new RegExp(`${claimRE.source}.*$`, 'gm'))) {
        if (status !== 'unverified') assert.match(line, /https?:\/\//, `source in factcheck ${s.id}: ${line.slice(0, 80)}`);
      }
    }
  });

  test('stop coordinates are lat, lon pairs inside the city box', () => {
    assertCoordsInside(g.fm.stops, bbox);
  });

  // a ticket price lives only in front matter, so the stop meta and the totals are the one place to update it
  test('no section body states a ticket price', () => {
    assertNoPriceInProse(g.body);
  });

  test('every sources block opens with the heading of the language', () => {
    const blocks = [...g.body.matchAll(/\{\{< sources >\}\}\n(.*)\n/g)].map(([, line]) => line);
    assert.ok(blocks.length > 0, 'the guide has sources');
    for (const line of blocks) assert.equal(line, `**${g.sources}:**`);
  });

  test('cover is set and every manifest image is embedded in the text', () => {
    assert.ok(g.fm.cover, 'cover is set');
    assert.ok(g.images.some((e) => e.file === g.fm.cover), `cover ${g.fm.cover} is listed in images.yaml`);
    assertImagesEmbedded(g.body, g.images, g.lang);
  });
}

// registers the checks every translation passes against its Russian bundle ru; call it inside the describe of the
// translation, next to sharedGuideChecks
export function translationChecks(g, ru) {
  // factcheck.md and the stop sections are keyed by heading id, so a translation keeps every id in order
  test('heading ids equal the Russian ones', () => {
    assert.deepEqual(g.headings.map((h) => h.id), ru.headings.map((h) => h.id));
  });

  test('every stop the Russian page dates has translated dates', () => {
    assert.deepEqual(g.own.stops.map((s) => s.id), ru.fm.stops.map((s) => s.id));
    for (const s of ru.fm.stops.filter((r) => r.dates)) {
      const own = g.own.stops.find((o) => o.id === s.id);
      assert.ok(own.dates, `dates of ${s.id}`);
      assert.doesNotMatch(own.dates, /[а-яё]/i, `dates of ${s.id}`);
    }
  });

  test('source links keep the Russian URLs in order', () => {
    const urls = (body) => [...body.matchAll(/^- \[[^\]]+\]\((https?:\/\/[^\n]+)\)$/gm)].map(([, u]) => u);
    assert.deepEqual(urls(g.body), urls(ru.body));
  });

  test('no Cyrillic text is left in the translated page', () => {
    assert.doesNotMatch(g.body, /[а-яё]/i);
  });

  test(`every image has a ${g.lang} caption and alt without Cyrillic`, () => {
    for (const e of g.images) {
      const own = e[g.lang];
      assert.ok(own?.caption, `${g.lang}.caption of ${e.file}`);
      assert.ok(own?.alt, `${g.lang}.alt of ${e.file}`);
      assert.doesNotMatch(`${own.caption} ${own.alt}`, /[а-яё]/i, `${g.lang} text of ${e.file}`);
    }
  });
}
