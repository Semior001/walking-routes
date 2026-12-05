// Builds map.json for every guide bundle: the walking path of each walk leg from an OSM foot router
// and a light basemap (river, streets, parks) from Overpass, projected into a fixed SVG viewBox.
// Needs the network, so it is never part of `task build`; the results are committed.
// Usage: node scripts/fetch-map.mjs [guidesDir]
// Env: MAP_ROUTER_URL (OSRM-compatible foot router), MAP_OVERPASS_URL (Overpass interpreter).
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import simplify from 'simplify-js';
import { parse } from 'yaml';

const dir = process.argv[2] ?? join('content', 'guides');
const routerURL = process.env.MAP_ROUTER_URL || 'https://routing.openstreetmap.de/routed-foot';
const overpassURL = process.env.MAP_OVERPASS_URL || 'https://overpass-api.de/api/interpreter';
// the same identification as fetch-images.mjs: it names the tool, not a person
const userAgent = 'guide-fetch/1.0 (static site build; image archive and OpenStreetMap downloads)';
const throttle = 500;
const width = 1000;
const height = 700;
const budget = 150 * 1024;
// the road classes drawn as the major layer; the Overpass query fetches the same set
const major = /^(motorway|trunk|primary|secondary|tertiary)(_link)?$/;
// mode is how a stop reaches the next one: no next means walk, on the last stop too
const mode = (s) => s.next?.mode ?? 'walk';

let failed = false;
let first = true;
for (const guide of (await readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const bundle = join(dir, guide.name);
  if (!existsSync(join(bundle, 'index.md'))) continue;
  const fm = frontMatter(await readFile(join(bundle, 'index.md'), 'utf8'));
  const stops = fm?.stops ?? [];
  const missing = stops.find((s) => !Array.isArray(s.coords) || s.coords.length !== 2);
  const reason = stops.length < 2 ? 'fewer than 2 stops' : missing && `stop ${missing.id} has no coords`;
  if (reason) {
    // a map.json left in place would stay stale and fail the build, so the run fails too
    if (existsSync(join(bundle, 'map.json'))) {
      failed = true;
      console.error(`${guide.name}: ${reason}, map.json cannot be rebuilt`);
      continue;
    }
    console.log(`${guide.name}: ${reason}, skipped`);
    continue;
  }
  try {
    const map = await buildMap(stops);
    const size = Buffer.byteLength(JSON.stringify(map.layers));
    if (size > budget) throw new Error(`layers are ${Math.ceil(size / 1024)} KB, budget is ${budget / 1024} KB`);
    await writeFile(join(bundle, 'map.json'), `${JSON.stringify(map, null, 2)}\n`);
    console.log(`${guide.name}: map.json: ${map.walk.length} walk legs, ${Math.ceil(size / 1024)} KB of layers`);
  } catch (err) {
    failed = true;
    console.error(`${guide.name}: ${err.message}`);
  }
}
if (failed) process.exit(1);

function frontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  return m ? parse(m[1]) : null;
}

// request waits between network calls, so a run does not hammer the public services
async function request(url, init = {}) {
  if (!first) await sleep(throttle);
  first = false;
  const res = await fetch(url, { ...init, headers: { ...init.headers, 'User-Agent': userAgent } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function buildMap(stops) {
  const legs = await routeLegs(stops);
  const box = bbox([...stops.map((s) => s.coords), ...legs.flatMap((l) => l.line)]);
  const project = projection(box);
  return {
    viewBox: [0, 0, width, height],
    stops: stops.map((s) => {
      const [x, y] = project(s.coords).map(round);
      return { id: s.id, coords: s.coords, mode: mode(s), x, y };
    }),
    markers: markers(stops, project),
    walk: legs.map((l) => ({ from: l.from, meters: l.meters, path: path([l.line.map(project)], 0.3, false) })),
    layers: await basemap(box, project),
  };
}

// routeLegs asks the foot router for the path of each walk leg, as [lat, lon] points
async function routeLegs(stops) {
  const legs = [];
  for (let i = 0; i < stops.length - 1; i++) {
    if (mode(stops[i]) !== 'walk') continue;
    const [a, b] = [stops[i].coords, stops[i + 1].coords];
    // the router has nothing to find between two equal points
    if (a[0] === b[0] && a[1] === b[1]) {
      legs.push({ from: stops[i].id, meters: 0, line: [] });
      continue;
    }
    const url = `${routerURL}/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`;
    let body;
    try {
      body = await request(url);
    } catch (err) {
      throw new Error(`route ${stops[i].id} -> ${stops[i + 1].id}: ${err.message}`);
    }
    const route = body.routes?.[0];
    if (body.code !== 'Ok' || !route) throw new Error(`route ${stops[i].id} -> ${stops[i + 1].id}: router answered ${body.code}`);
    legs.push({ from: stops[i].id, meters: Math.round(route.distance), line: route.geometry.coordinates.map(([lon, lat]) => [lat, lon]) });
  }
  return legs;
}

// basemap fetches the ways in the bbox from Overpass and returns the SVG path data of each layer
async function basemap(box, project) {
  let body;
  try {
    body = await request(overpassURL, { method: 'POST', body: new URLSearchParams({ data: overpassQuery(box) }) });
  } catch (err) {
    throw new Error(`overpass: ${err.message}`);
  }
  // a timeout or memory limit comes as HTTP 200 with a remark and partial elements
  if (body.remark) throw new Error(`overpass: ${body.remark}`);
  const ways = (body.elements ?? []).filter((w) => w.type === 'way' && w.geometry).sort((a, b) => a.id - b.id);
  const layer = (filter, closed) => ways.filter(filter)
    .map((w) => {
      // out geom gives null for a node outside the bbox; joining across it would draw a false straight line
      const runs = w.geometry.reduce((acc, p) => {
        if (!p) acc.push([]);
        else acc.at(-1).push(project([p.lat, p.lon]));
        return acc;
      }, [[]]).filter((run) => run.length > 1);
      return closed ? path(runs, 1, true) : path(runs.flatMap(clip), 1, false);
    })
    .join('');
  const tag = (w, k) => w.tags?.[k] ?? '';
  const isRing = (w) => {
    const g = w.geometry;
    return g.length > 3 && g.every(Boolean) && g[0].lat === g.at(-1).lat && g[0].lon === g.at(-1).lon;
  };
  return {
    river: layer((w) => tag(w, 'waterway') === 'river', false),
    street: layer((w) => tag(w, 'highway') !== '' && !major.test(tag(w, 'highway')), false),
    major: layer((w) => major.test(tag(w, 'highway')), false),
    // closed ways only: parks mapped as multipolygon relations would need ring assembly
    park: layer((w) => tag(w, 'leisure') === 'park' && isRing(w) && overlaps(w.geometry.map((p) => project([p.lat, p.lon]))), true),
  };
}

// markers numbers the stops on the map; stops after a none leg share the previous marker as a from-to range
function markers(stops, project) {
  const out = [];
  stops.forEach((s, i) => {
    if (i > 0 && mode(stops[i - 1]) === 'none') {
      out.at(-1).to = i + 1;
      return;
    }
    const [x, y] = project(s.coords).map(round);
    out.push({ from: i + 1, to: i + 1, x, y });
  });
  return out;
}

// bbox returns [south, west, north, east] around the points, with a margin so the route is not on the edge
function bbox(points) {
  const lats = points.map((p) => p[0]);
  const lons = points.map((p) => p[1]);
  const [s, n, w, e] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  const dLat = Math.max((n - s) * 0.15, 0.003);
  const dLon = Math.max((e - w) * 0.15, 0.003);
  return [s - dLat, w - dLon, n + dLat, e + dLon];
}

function overpassQuery([s, w, n, e]) {
  const box = [s, w, n, e].map((v) => v.toFixed(5)).join(',');
  return `[out:json][timeout:90][bbox:${box}];
(
  way["waterway"="river"];
  way["highway"~"${major.source}"];
  way["highway"~"^(residential|unclassified|living_street|pedestrian|footway|path|steps)$"]["footway"!~"^(sidewalk|crossing)$"];
  way["leisure"="park"];
);
out geom;`;
}

// projection fits the bbox into the viewBox with Web Mercator, keeping the aspect ratio, centered
function projection([s, w, n, e]) {
  const merc = ([lat, lon]) => {
    const r = (lat * Math.PI) / 180;
    return [(lon + 180) / 360, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2];
  };
  const [x0, y0] = merc([n, w]);
  const [x1, y1] = merc([s, e]);
  const k = Math.min(width / (x1 - x0), height / (y1 - y0));
  const ox = (width - (x1 - x0) * k) / 2;
  const oy = (height - (y1 - y0) * k) / 2;
  return (p) => {
    const [x, y] = merc(p);
    return [ox + (x - x0) * k, oy + (y - y0) * k];
  };
}

function round(v) {
  return Math.round(v * 10) / 10 || 0;
}

// segmentIn tells whether the bounding box of a segment touches the viewBox
function segmentIn([ax, ay], [bx, by]) {
  return Math.max(ax, bx) >= 0 && Math.min(ax, bx) <= width && Math.max(ay, by) >= 0 && Math.min(ay, by) <= height;
}

function overlaps(line) {
  return line.some((p, i) => segmentIn(p, line[i + 1] ?? p));
}

// clip splits a line into runs of segments that touch the viewBox; the SVG clips the rest when drawn
function clip(line) {
  const runs = [];
  let run = [];
  for (let i = 0; i < line.length - 1; i++) {
    if (segmentIn(line[i], line[i + 1])) {
      if (run.length === 0) run.push(line[i]);
      run.push(line[i + 1]);
      continue;
    }
    if (run.length) runs.push(run);
    run = [];
  }
  if (run.length) runs.push(run);
  return runs;
}

// path simplifies each line, rounds to 1 decimal and writes it as SVG path data
function path(lines, tolerance, closed) {
  return lines.map((line) => {
    const pts = simplify(line.map(([x, y]) => ({ x, y })), tolerance, true).map((p) => `${round(p.x)} ${round(p.y)}`);
    if (pts.length < 2) return '';
    return `M${pts[0]}L${pts.slice(1).join(' ')}${closed ? 'Z' : ''}`;
  }).join('');
}
