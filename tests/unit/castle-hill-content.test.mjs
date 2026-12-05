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

function bundle() {
  const src = read('content', 'guides', 'castle-hill', 'index.md');
  const [, fm, body] = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const headings = [...body.matchAll(/^## (.+?) \{#([a-z0-9-]+)\}$/gm)].map(([, title, id]) => ({ title, id }));
  return { fm: parse(fm), body, headings };
}

describe('castle-hill guide', () => {
  const ms = manuscript();
  const { fm, body, headings } = bundle();
  const factcheck = read('content', 'guides', 'castle-hill', 'factcheck.md');
  const sections = factcheck.split(/^## /m).slice(1).map((s) => {
    const [id, ...rest] = s.split('\n');
    return { id, text: rest.join('\n') };
  });
  const corrected = correctedBlocks(factcheck);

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
    assert.equal(fm.stops.length, stops.length);
    fm.stops.forEach((s, i) => {
      assert.equal(s.name_local, stops[i].name_local, `stop ${s.id} name_local`);
      assert.equal(s.dates, stops[i].dates, `stop ${s.id} dates`);
    });
  });

  test('cover is set and every manifest image is embedded in the text', () => {
    const images = parse(read('content', 'guides', 'castle-hill', 'images.yaml'));
    assert.ok(fm.cover, 'cover is set');
    assert.ok(images.some((e) => e.file === fm.cover), `cover ${fm.cover} is listed in images.yaml`);
    for (const e of images) {
      assert.ok(body.includes(`![](${e.file})`), `${e.file} is embedded in index.md`);
    }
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

  test('factcheck.md has a section per stop and timeline with its image candidates', () => {
    assert.deepEqual(sections.map((s) => s.id), headings.map((h) => h.id));
    ms.sections.forEach((s, i) => {
      for (const c of s.candidates) {
        assert.ok(sections[i].text.includes(c), `candidate ${c} in factcheck ${sections[i].id}`);
      }
    });
  });

  test('every factcheck section has at least one classified claim', () => {
    for (const s of sections) {
      assert.match(s.text, /^- \*\*(confirmed|corrected|legend|disputed|unverified)\*\* \S/m, `claim in factcheck ${s.id}`);
    }
  });

  test('every claim except an unverified one cites a source URL', () => {
    for (const s of sections) {
      for (const [line, status] of s.text.matchAll(/^- \*\*(confirmed|corrected|legend|disputed|unverified)\*\* .*$/gm)) {
        if (status !== 'unverified') assert.match(line, /https?:\/\//, `source in factcheck ${s.id}: ${line.slice(0, 80)}`);
      }
    }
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

  test('stop coordinates are lat, lon pairs inside Budapest', () => {
    for (const s of fm.stops) {
      if (s.coords === undefined) continue;
      assert.equal(s.coords.length, 2, `coords of ${s.id}`);
      const [lat, lon] = s.coords;
      assert.ok(lat > 47.35 && lat < 47.62 && lon > 18.92 && lon < 19.34, `coords of ${s.id} outside Budapest: ${s.coords}`);
    }
  });
});
