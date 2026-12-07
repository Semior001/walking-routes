import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from '../lib/hugo.mjs';
import {
  assertStopAfter, budapest, guideBundle, sharedGuideChecks, translationChecks,
} from '../lib/guide-content.mjs';

const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const norm = (s) => s.replace(/\s+/g, ' ').trim();

// splits the manuscript into the parts the guide bundle keeps: front matter values, stop and
// timeline sections with their narrative paragraphs, observe notes, source links and image candidates
function manuscript() {
  const blocks = read('docs', 'castle-hill_guide_source.md').trim().split(/\n\s*\n/);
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

// a corrected paragraph is quoted verbatim in a fenced corrected block of factcheck.md
const correctedBlocks = (md) => [...md.matchAll(/^```corrected\n([\s\S]*?)\n```$/gm)].map(([, p]) => norm(p));

describe('castle-hill guide', () => {
  const ms = manuscript();
  const g = guideBundle('castle-hill');
  const { fm, body, factcheck } = g;
  const corrected = correctedBlocks(factcheck);
  // stops added after the manuscript; the manuscript checks skip them
  const added = new Set(['history-museum']);
  const headings = g.headings.filter((h) => !added.has(h.id));
  const sections = g.sections.filter((s) => !added.has(s.id));
  const msStops = fm.stops.filter((s) => !added.has(s.id));

  sharedGuideChecks(g, { bbox: budapest });

  test('manuscript has 19 stops and 2 timeline sections', () => {
    assert.equal(ms.sections.filter((s) => s.stop).length, 19);
    assert.deepEqual(ms.sections.filter((s) => !s.stop).map((s) => s.title), ['От племён до королевства', 'От империи до наших дней']);
  });

  test('front matter has the guide title and the manuscript values', () => {
    assert.equal(fm.title, 'Будапешт: Замковый холм');
    assert.equal(`${fm.subtitle}. ${fm.description}`, ms.intro);
    assert.equal(fm.city, 'Будапешт');
    assert.equal(fm.country, 'Венгрия');
    const stops = ms.sections.filter((s) => s.stop);
    assert.equal(msStops.length, stops.length);
    msStops.forEach((s, i) => {
      assert.equal(s.name_local, stops[i].name_local, `stop ${s.id} name_local`);
      assert.equal(s.dates, stops[i].dates, `stop ${s.id} dates`);
    });
  });

  test('legs keep the researched data: a flat walk through Pest, bus 16 up the hill and three stops told from the same spot', () => {
    const legs = Object.fromEntries(fm.stops.filter((s) => s.next).map((s) => [s.id, s.next]));
    assert.deepEqual(legs, {
      mcdonalds: { mode: 'walk', up: 0, down: 0 },
      'chain-bridge': { mode: 'bus', line: '16', minutes: 10, price: 500 },
      'palace-medieval': { mode: 'none' },
      'matthias-church': { mode: 'none' },
      'batthyany-ter': { mode: 'none' },
    });
  });

  test('all sections are present in manuscript order', () => {
    assert.deepEqual(headings.map((h) => h.title), ms.sections.map((s) => s.title));
    assert.deepEqual(msStops.map((s) => s.id), headings.slice(0, 19).map((h) => h.id));
  });

  test('every narrative paragraph, observe note and source link is kept in order', () => {
    const text = norm(body);
    let pos = 0;
    ms.sections.forEach((s, i) => {
      const start = text.indexOf(`## ${s.title} {#${headings[i].id}}`, pos);
      assert.ok(start >= pos, `section ${s.title}`);
      pos = start;
      for (const p of s.paragraphs) {
        if (corrected.includes(norm(p))) continue;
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

  test('factcheck.md keeps the manuscript image candidates', () => {
    ms.sections.forEach((s, i) => {
      for (const c of s.candidates) {
        assert.ok(sections[i].text.includes(c), `candidate ${c} in factcheck ${sections[i].id}`);
      }
    });
  });

  test('corrected blocks are read from factcheck.md', () => {
    const md = '## a\n\n- **corrected** x\n\n```corrected\nПервая  строка\nвторая\n```\n\n```\nnot a correction\n```\n';
    assert.deepEqual(correctedBlocks(md), ['Первая строка вторая']);
  });

  test('every corrected block quotes a manuscript paragraph', () => {
    const paragraphs = ms.sections.flatMap((s) => s.paragraphs).map(norm);
    for (const c of corrected) {
      assert.ok(paragraphs.includes(c), `corrected block is not a manuscript paragraph: ${c.slice(0, 60)}`);
    }
  });

  test('legend paragraphs are marked with the legend aside', () => {
    const text = norm(body);
    for (const start of ['Легенда рассказывает, что скульптор', 'Легенда: прекрасная Илонка']) {
      assert.ok(text.includes(`{{< aside type="legend" >}} ${start}`), start);
    }
  });

  test('history-museum follows palace-empires with a visit, a ticket and sources', () => {
    assertStopAfter(g, 'palace-empires', { id: 'history-museum', visit: 90, price: 3800 });
  });

  test('paid stops carry their price', () => {
    const price = (id) => fm.stops.find((s) => s.id === id).price;
    assert.equal(price('matthias-church'), 3400);
    assert.equal(price('fishermans-bastion'), undefined);
  });
});

describe('castle-hill guide in English', () => {
  const ru = guideBundle('castle-hill');
  const g = guideBundle('castle-hill', 'en');

  sharedGuideChecks(g, { bbox: budapest });
  translationChecks(g, ru);

  test('front matter has the English guide title', () => {
    assert.equal(g.own.title, 'Budapest: Castle Hill');
    assert.equal(g.own.subtitle, 'From Nyugati to Fisherman’s Bastion');
    assert.equal(g.own.city, 'Budapest');
    assert.equal(g.own.country, 'Hungary');
  });

  test('timeline, legend and observe blocks match the Russian ones', () => {
    const count = (body, re) => (body.match(re) ?? []).length;
    for (const re of [/\{\{< timeline >\}\}/g, /^- \*\*[^\n]+ · /gm, /type="legend"/g, /type="observe"/g, /\{\{< gallery/g]) {
      assert.equal(count(g.body, re), count(ru.body, re), String(re));
    }
  });

  test('history-museum keeps its sources list', () => {
    assertStopAfter(g, 'palace-empires', { id: 'history-museum', visit: 90, price: 3800 });
  });
});
