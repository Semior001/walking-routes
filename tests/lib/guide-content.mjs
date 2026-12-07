import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from './hugo.mjs';

const statuses = 'confirmed|corrected|legend|disputed|unverified';

// reads a guide bundle: front matter, body with its level-2 headings, factcheck.md split into sections
// keyed by heading id, and images.yaml
export function guideBundle(slug) {
  const read = (name) => readFileSync(join(root, 'content', 'guides', slug, name), 'utf8');
  const [, fm, body] = read('index.md').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const headings = [...body.matchAll(/^## (.+?) \{#([a-z0-9-]+)\}$/gm)].map(([, title, id]) => ({ title, id }));
  const factcheck = read('factcheck.md');
  const sections = factcheck.split(/^## /m).slice(1).map((s) => {
    const [id, ...rest] = s.split('\n');
    return { id, text: rest.join('\n') };
  });
  return { fm: parse(fm), body, headings, factcheck, sections, images: parse(read('images.yaml')) };
}

// assertStopAfter checks that stop id follows stop prev with the given visit and price, and that its section
// has a sources list
export function assertStopAfter(g, prev, { id, visit, price }) {
  const ids = g.fm.stops.map((s) => s.id);
  assert.equal(ids[ids.indexOf(prev) + 1], id);
  const stop = g.fm.stops.find((s) => s.id === id);
  assert.equal(stop.visit, visit);
  assert.equal(stop.price, price);
  const section = g.body.split(/^## /m).find((s) => s.includes(`{#${id}}`));
  assert.match(section, /\{\{< sources >\}\}\n\*\*Источники текста:\*\*\n\n- \[/);
}

// registers the checks every guide bundle passes; call it inside the guide's describe
export function sharedGuideChecks(g) {
  test('every stop has a heading, in front matter order', () => {
    const ids = new Set(g.fm.stops.map((s) => s.id));
    assert.deepEqual(g.headings.map((h) => h.id).filter((id) => ids.has(id)), g.fm.stops.map((s) => s.id));
  });

  test('factcheck.md has a section per heading, in text order', () => {
    assert.deepEqual(g.sections.map((s) => s.id), g.headings.map((h) => h.id));
  });

  test('every factcheck section has at least one classified claim', () => {
    for (const s of g.sections) {
      assert.match(s.text, new RegExp(`^- \\*\\*(${statuses})\\*\\* \\S`, 'm'), `claim in factcheck ${s.id}`);
    }
  });

  test('every claim except an unverified one cites a source URL', () => {
    for (const s of g.sections) {
      for (const [line, status] of s.text.matchAll(new RegExp(`^- \\*\\*(${statuses})\\*\\* .*$`, 'gm'))) {
        if (status !== 'unverified') assert.match(line, /https?:\/\//, `source in factcheck ${s.id}: ${line.slice(0, 80)}`);
      }
    }
  });

  test('stop coordinates are lat, lon pairs inside Budapest', () => {
    for (const s of g.fm.stops) {
      if (s.coords === undefined) continue;
      assert.equal(s.coords.length, 2, `coords of ${s.id}`);
      const [lat, lon] = s.coords;
      assert.ok(lat > 47.35 && lat < 47.62 && lon > 18.92 && lon < 19.34, `coords of ${s.id} outside Budapest: ${s.coords}`);
    }
  });

  // a ticket price lives only in front matter, so the stop meta and the totals are the one place to update it
  test('no section body states a ticket price in forints', () => {
    assert.doesNotMatch(g.body, /\d\s*(форинт|Ft\b|HUF)/);
  });

  test('cover is set and every manifest image is embedded in the text', () => {
    assert.ok(g.fm.cover, 'cover is set');
    assert.ok(g.images.some((e) => e.file === g.fm.cover), `cover ${g.fm.cover} is listed in images.yaml`);
    for (const e of g.images) {
      assert.ok(g.body.includes(`![](${e.file})`), `${e.file} is embedded in index.md`);
    }
  });
}
