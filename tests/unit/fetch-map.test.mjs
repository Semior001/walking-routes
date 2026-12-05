import { test, describe, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { root } from '../lib/hugo.mjs';

// spawn, not spawnSync: the test server runs in this process and must keep answering
const run = (dir, env) => new Promise((resolve) => {
  const p = spawn('node', [join(root, 'scripts', 'fetch-map.mjs'), dir], { env: { ...process.env, ...env } });
  let stdout = '';
  let stderr = '';
  p.stdout.on('data', (c) => { stdout += c; });
  p.stderr.on('data', (c) => { stderr += c; });
  p.on('close', (status) => resolve({ status, stdout, stderr }));
});

const way = (id, tags, points) => ({ type: 'way', id, tags, geometry: points.map(([lat, lon]) => ({ lat, lon })) });

const basemap = [
  way(4, { highway: 'primary' }, [[47.4850, 19.0450], [47.4880, 19.0600]]),
  way(1, { waterway: 'river' }, [[47.4800, 19.0520], [47.4900, 19.0530], [47.5000, 19.0540]]),
  way(2, { highway: 'residential' }, [[47.4860, 19.0500], [47.4865, 19.0560]]),
  way(3, { leisure: 'park' }, [[47.4865, 19.0470], [47.4875, 19.0470], [47.4875, 19.0490], [47.4865, 19.0470]]),
  // an open park way cannot be filled and is left out
  way(5, { leisure: 'park' }, [[47.4855, 19.0470], [47.4858, 19.0490], [47.4860, 19.0500]]),
  // far outside the route bbox: clipped away
  way(6, { highway: 'residential' }, [[47.6000, 19.2000], [47.6010, 19.2010]]),
];

// a zigzag that simplification cannot shorten, large enough to break the layers budget
const zigzag = Array.from({ length: 20 }, (_, w) => way(100 + w, { highway: 'footway' },
  Array.from({ length: 1000 }, (_, i) => [47.4805 + i * 0.000009, w % 2 ? 19.0450 + (i % 2) * 0.01 : 19.0460 + (i % 2) * 0.009])));

const stop = (id, coords, next) => ({ id, coords, next });

describe('fetch-map', () => {
  let server;
  let base;
  let requests;
  let state;

  before(async () => {
    server = createServer((req, res) => {
      let body = '';
      req.on('data', (c) => { body += c; });
      req.on('end', () => {
        requests.push({ url: req.url, method: req.method, ua: req.headers['user-agent'], body });
        if (req.url.startsWith('/routed-foot/route/v1/driving/')) {
          if (state.routerStatus !== 200) {
            res.writeHead(state.routerStatus).end('{}');
            return;
          }
          if (state.routerBody) {
            res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(state.routerBody));
            return;
          }
          const [a, b] = decodeURIComponent(req.url.split('/').at(-1).split('?')[0]).split(';').map((p) => p.split(',').map(Number));
          const mid = [(a[0] + b[0]) / 2 + 0.0005, (a[1] + b[1]) / 2];
          res.writeHead(200, { 'Content-Type': 'application/json' })
            .end(JSON.stringify({ code: 'Ok', routes: [{ distance: 321.4, geometry: { type: 'LineString', coordinates: [a, mid, b] } }] }));
          return;
        }
        if (req.url === '/api/interpreter' && req.method === 'POST') {
          res.writeHead(state.overpassStatus, { 'Content-Type': 'application/json' })
            .end(JSON.stringify({ elements: state.overpass, ...state.overpassExtra }));
          return;
        }
        res.writeHead(404).end('not found');
      });
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
  });
  after(() => server.close());
  beforeEach(() => {
    requests = [];
    state = { routerStatus: 200, routerBody: null, overpass: basemap, overpassStatus: 200, overpassExtra: {} };
  });

  const env = () => ({ MAP_ROUTER_URL: `${base}/routed-foot`, MAP_OVERPASS_URL: `${base}/api/interpreter` });
  const routed = () => requests.filter((r) => r.url.startsWith('/routed-foot'));

  // guide writes a bundle g with the stops in its front matter and returns the guides dir
  const guide = (t, stops) => {
    const dir = mkdtempSync(join(tmpdir(), 'map-guides-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    bundle(dir, 'g', stops);
    writeFileSync(join(dir, '_index.md'), '---\ntitle: Guides\n---\n');
    return dir;
  };
  // bundle writes the bundle name into the guides dir, with the stops in its front matter
  const bundle = (dir, name, stops) => {
    mkdirSync(join(dir, name));
    const yaml = stops.map((s) => [
      `  - id: ${s.id}`,
      s.coords ? `    coords: [${s.coords.join(', ')}]` : '',
      s.next ? `    next: ${JSON.stringify(s.next)}` : '',
    ].filter(Boolean).join('\n')).join('\n');
    writeFileSync(join(dir, name, 'index.md'), `---\ntitle: "G"\nstops:\n${yaml}\n---\n\n## A {#a}\n`);
  };
  const mapOf = (dir) => JSON.parse(readFileSync(join(dir, 'g', 'map.json'), 'utf8'));

  test('writes map.json with stops, walk paths and basemap layers', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522]), stop('c', [47.4870, 19.0463])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /g: map\.json: 2 walk legs/);
    const m = mapOf(dir);
    assert.deepEqual(m.viewBox, [0, 0, 1000, 700]);
    assert.deepEqual(Object.keys(m), ['viewBox', 'stops', 'markers', 'walk', 'layers']);
    assert.deepEqual(m.stops.map((s) => [s.id, s.coords, s.mode]),
      [['a', [47.4863, 19.0581], 'walk'], ['b', [47.4849, 19.0522], 'walk'], ['c', [47.4870, 19.0463], 'walk']]);
    for (const s of m.stops) {
      assert.ok(s.x >= 0 && s.x <= 1000 && s.y >= 0 && s.y <= 700, `${s.id} inside the viewBox`);
      assert.equal(s.x, Math.round(s.x * 10) / 10, 'x rounded to 1 decimal');
    }
    // east is right, north is up
    assert.ok(m.stops[0].x > m.stops[2].x);
    assert.ok(m.stops[2].y < m.stops[1].y);
    assert.deepEqual(m.markers.map((k) => [k.from, k.to]), [[1, 1], [2, 2], [3, 3]]);
    assert.deepEqual(m.walk.map((w) => [w.from, w.meters]), [['a', 321], ['b', 321]]);
    for (const w of m.walk) assert.match(w.path, /^M\d+(\.\d)? \d+(\.\d)?L/);
    assert.match(m.layers.river, /^M[^M]+$/, 'one river line');
    assert.match(m.layers.major, /^M[^M]+$/, 'one major road');
    assert.match(m.layers.street, /^M[^M]+$/, 'one street, the far one clipped');
    assert.match(m.layers.park, /^M[^M]+Z$/, 'only the closed park way');

    assert.equal(routed().length, 2);
    assert.match(routed()[0].url, /^\/routed-foot\/route\/v1\/driving\/19\.0581,47\.4863;19\.0522,47\.4849\?overview=full&geometries=geojson$/);
    const overpass = requests.filter((r) => r.url === '/api/interpreter');
    assert.equal(overpass.length, 1);
    const query = new URLSearchParams(overpass[0].body).get('data');
    // the stops and route points span lat 47.4849..47.4870 and lon 19.0463..19.0581; 15% of that is below
    // the minimum margin of 0.003 degrees
    const box = query.match(/\[bbox:([\d.,]+)\]/)[1].split(',').map(Number);
    const want = [47.4849 - 0.003, 19.0463 - 0.003, 47.4870 + 0.003, 19.0581 + 0.003];
    box.forEach((v, i) => assert.ok(Math.abs(v - want[i]) < 1e-5, `bbox ${box} want ${want}`));
    assert.match(query, /out geom;/);
    for (const r of requests) assert.match(r.ua, /^guide-fetch\//);
  });

  test('a none leg makes no request and merges the next marker', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581], { mode: 'none' }), stop('b', [47.4857, 19.0549]), stop('c', [47.4870, 19.0463])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.equal(routed().length, 1);
    const m = mapOf(dir);
    assert.deepEqual(m.stops.map((s) => s.mode), ['none', 'walk', 'walk']);
    assert.deepEqual(m.walk.map((w) => w.from), ['b']);
    assert.deepEqual(m.markers.map((k) => [k.from, k.to]), [[1, 2], [3, 3]]);
    assert.deepEqual([m.markers[0].x, m.markers[0].y], [m.stops[0].x, m.stops[0].y]);
  });

  test('a none leg into the last stop merges the last marker', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4857, 19.0549], { mode: 'none' }), stop('c', [47.5070, 19.0460])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.equal(routed().length, 1);
    const m = mapOf(dir);
    assert.deepEqual(m.walk.map((w) => w.from), ['a']);
    assert.deepEqual(m.markers.map((k) => [k.from, k.to]), [[1, 1], [2, 3]]);
  });

  test('a transit leg makes no request', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581], { mode: 'tram', line: '2', minutes: 10 }), stop('b', [47.4950, 19.0450]), stop('c', [47.4960, 19.0398])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.equal(routed().length, 1);
    const m = mapOf(dir);
    assert.deepEqual(m.stops.map((s) => s.mode), ['tram', 'walk', 'walk']);
    assert.deepEqual(m.walk.map((w) => w.from), ['b']);
    assert.equal(m.markers.length, 3);
  });

  test('a walk leg between two stops at equal coords makes no request', async (t) => {
    const dir = guide(t, [stop('a', [47.4960, 19.0398]), stop('b', [47.4960, 19.0398]), stop('c', [47.4964, 19.0401])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.equal(routed().length, 1);
    const m = mapOf(dir);
    assert.deepEqual([m.stops[0].x, m.stops[0].y], [m.stops[1].x, m.stops[1].y]);
    assert.deepEqual(m.walk.map((w) => [w.from, w.meters, w.path]), [['a', 0, ''], ['b', 321, m.walk[1].path]]);
    assert.equal(m.markers.length, 3);
  });

  test('a rerun on the same data gives identical bytes', async (t) => {
    // two streets in view, so the order of ways matters; the second run gets them in reverse
    state.overpass = [...basemap, way(7, { highway: 'footway' }, [[47.4850, 19.0480], [47.4870, 19.0520]])];
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522], { mode: 'none' }), stop('c', [47.4870, 19.0463])]);
    assert.equal((await run(dir, env())).status, 0);
    const once = readFileSync(join(dir, 'g', 'map.json'));
    assert.match(mapOf(dir).layers.street, /^M[^M]+M[^M]+$/);
    state.overpass = [...state.overpass].reverse();
    assert.equal((await run(dir, env())).status, 0);
    assert.ok(once.equals(readFileSync(join(dir, 'g', 'map.json'))));
    assert.ok(once.toString().endsWith('}\n'));
  });

  test('a router error fails the script and writes no map.json', async (t) => {
    state.routerStatus = 500;
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: route a -> b: HTTP 500/);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('a router answer without a route fails the script', async (t) => {
    state.routerBody = { code: 'NoRoute', routes: [] };
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: route a -> b: router answered NoRoute/);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('an Overpass HTTP error fails the script and writes no map.json', async (t) => {
    state.overpassStatus = 504;
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: overpass: HTTP 504/);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('an Overpass runtime error with HTTP 200 fails the script', async (t) => {
    state.overpass = [];
    state.overpassExtra = { remark: 'runtime error: Query timed out in "query" at line 3 after 90 seconds.' };
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: overpass: runtime error: Query timed out/);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('a way with nodes outside the bbox is split, not joined across the gap', async (t) => {
    const p = (lat, lon) => ({ lat, lon });
    state.overpass = [{ type: 'way', id: 1, tags: { highway: 'residential' }, geometry: [p(47.4850, 19.0480), p(47.4855, 19.0490), null, p(47.4865, 19.0540), p(47.4870, 19.0550)] }];
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.match(mapOf(dir).layers.street, /^M[^M]+M[^M]+$/);
  });

  test('layers above the size budget fail the script', async (t) => {
    state.overpass = zigzag;
    const dir = guide(t, [stop('a', [47.4800, 19.0450]), stop('b', [47.4900, 19.0560])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: layers are \d+ KB, budget is 150 KB/);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('skips a guide where a stop has no coords', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b')]);
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /g: stop b has no coords, skipped/);
    assert.equal(requests.length, 0);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('skips a guide with fewer than 2 stops and a directory without index.md', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581])]);
    mkdirSync(join(dir, 'notes'));
    const res = await run(dir, env());
    assert.equal(res.status, 0, res.stderr);
    assert.equal(res.stdout, 'g: fewer than 2 stops, skipped\n');
    assert.equal(requests.length, 0);
    assert.ok(!existsSync(join(dir, 'g', 'map.json')));
  });

  test('a guide that cannot be mapped but has map.json fails, the other guide is still written', async (t) => {
    const dir = guide(t, [stop('a', [47.4863, 19.0581]), stop('b')]);
    writeFileSync(join(dir, 'g', 'map.json'), '{}\n');
    bundle(dir, 'h', [stop('a', [47.4863, 19.0581]), stop('b', [47.4849, 19.0522])]);
    const res = await run(dir, env());
    assert.equal(res.status, 1);
    assert.match(res.stderr, /g: stop b has no coords, map\.json cannot be rebuilt/);
    assert.equal(readFileSync(join(dir, 'g', 'map.json'), 'utf8'), '{}\n');
    assert.match(res.stdout, /h: map\.json: 1 walk legs/);
    assert.ok(existsSync(join(dir, 'h', 'map.json')));
  });
});
