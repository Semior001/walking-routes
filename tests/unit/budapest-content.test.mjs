import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from '../lib/hugo.mjs';

const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const norm = (s) => s.replace(/\s+/g, ' ').trim();

// splits the manuscript into the parts the guide bundle keeps: front matter values, stop and
// timeline sections with their narrative paragraphs, observe notes, source links and image candidates
function manuscript() {
  const blocks = read('docs', 'budapest_guide_source.md').trim().split(/\n\s*\n/);
  const ms = { sections: [] };
  let cur = null;
  const links = (b) => b.split('\n').slice(1).map((l) => l.replace(/^- /, ''));
  for (const b of blocks) {
    if (b.startsWith('# ')) { ms.title = b.slice(2); continue; }
    if (b.startsWith('> ')) { ms.note = b.slice(2); continue; }
    if (b.startsWith('## ')) {
      const m = b.slice(3).match(/^(\d\d) — (.+)$/);
      cur = { title: m ? m[2] : b.slice(3), stop: !!m, paragraphs: [], observe: [], sources: [], candidates: [] };
      ms.sections.push(cur);
      continue;
    }
    if (!cur) { ms.intro = b; continue; }
    if (/^\*[^*]+\*$/.test(b)) { [cur.name_local, cur.dates] = b.slice(1, -1).split(' · '); continue; }
    if (b.startsWith('**Что показать на месте:** ')) { cur.observe.push(b.slice('**Что показать на месте:** '.length)); continue; }
    if (b.startsWith('**Источники текста:**\n')) { cur.sources.push(...links(b)); continue; }
    if (b.startsWith('**Кандидаты на архивные иллюстрации:**\n')) { cur.candidates.push(...links(b)); continue; }
    cur.paragraphs.push(b);
  }
  return ms;
}

function bundle() {
  const src = read('content', 'guides', 'budapest', 'index.md');
  const [, fm, body] = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const headings = [...body.matchAll(/^## (.+?) \{#([a-z0-9-]+)\}$/gm)].map(([, title, id]) => ({ title, id }));
  return { fm: parse(fm), body, headings };
}

describe('budapest guide', () => {
  const ms = manuscript();
  const { fm, body, headings } = bundle();
  const factcheck = read('content', 'guides', 'budapest', 'factcheck.md');

  test('manuscript has 19 stops and 2 timeline sections', () => {
    assert.equal(ms.sections.filter((s) => s.stop).length, 19);
    assert.deepEqual(ms.sections.filter((s) => !s.stop).map((s) => s.title), ['От племён до королевства', 'От империи до наших дней']);
  });

  test('front matter comes from the manuscript', () => {
    assert.equal(fm.title, ms.title);
    assert.equal(`${fm.subtitle}. ${fm.description}`, ms.intro);
    assert.equal(fm.city, 'Будапешт');
    assert.equal(fm.country, 'Венгрия');
    assert.equal(fm.cover, undefined, 'text-only cover until images are added');
    const stops = ms.sections.filter((s) => s.stop);
    assert.equal(fm.stops.length, stops.length);
    fm.stops.forEach((s, i) => {
      assert.equal(s.name_local, stops[i].name_local, `stop ${s.id} name_local`);
      assert.equal(s.dates, stops[i].dates, `stop ${s.id} dates`);
    });
  });

  test('all sections are present in manuscript order', () => {
    assert.deepEqual(headings.map((h) => h.title), ms.sections.map((s) => s.title));
    assert.deepEqual(fm.stops.map((s) => s.id), headings.slice(0, 19).map((h) => h.id));
  });

  test('every narrative paragraph, observe note and source link is kept in order', () => {
    const text = norm(body);
    let pos = 0;
    ms.sections.forEach((s, i) => {
      const start = text.indexOf(`## ${s.title} {#${headings[i].id}}`, pos);
      assert.ok(start >= pos, `section ${s.title}`);
      pos = start;
      for (const p of s.paragraphs) {
        const at = text.indexOf(norm(p), pos);
        assert.ok(at >= 0, `paragraph missing or out of order in ${headings[i].id}: ${p.slice(0, 60)}`);
        pos = at;
      }
      const end = ms.sections[i + 1] ? text.indexOf(`## ${ms.sections[i + 1].title} {#`, pos) : text.length;
      const section = text.slice(start, end);
      for (const o of s.observe) {
        assert.ok(section.includes(`{{< aside type="observe" >}} ${norm(o)} {{< /aside >}}`), `observe note in ${headings[i].id}`);
      }
      for (const l of s.sources) {
        assert.match(section, /\{\{< sources >\}\}/, `sources in ${headings[i].id}`);
        assert.ok(section.includes(l), `source ${l} in ${headings[i].id}`);
      }
    });
  });

  test('timeline sections use the timeline shortcode', () => {
    for (const id of ['timeline-kingdom', 'timeline-modern']) {
      assert.match(body, new RegExp(`\\{#${id}\\}\\n\\n\\{\\{< timeline >\\}\\}\\n(- \\*\\*[^\\n]+\\n){7}\\{\\{< /timeline >\\}\\}`), id);
    }
  });

  test('manuscript notes are moved out of the guide text', () => {
    assert.ok(!body.includes('Кандидаты на архивные иллюстрации'));
    assert.ok(!body.includes(ms.note));
    assert.ok(factcheck.includes(`> ${ms.note}`), 'editorial note in factcheck.md');
  });

  test('factcheck.md has a section per stop and timeline with its image candidates', () => {
    const sections = factcheck.split(/^## /m).slice(1).map((s) => {
      const [id, ...rest] = s.split('\n');
      return { id, text: rest.join('\n') };
    });
    assert.deepEqual(sections.map((s) => s.id), headings.map((h) => h.id));
    ms.sections.forEach((s, i) => {
      for (const c of s.candidates) {
        assert.ok(sections[i].text.includes(c), `candidate ${c} in factcheck ${sections[i].id}`);
      }
    });
  });
});
