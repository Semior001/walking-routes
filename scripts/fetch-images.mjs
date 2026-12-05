// Downloads the images listed in every guide's images.yaml that are missing locally, checks that
// each body is a JPEG or PNG, and caps the long side at 2000 px with ImageMagick. Needs the network
// and `magick`, so it is never part of `task build`; the results are committed.
// Usage: node scripts/fetch-images.mjs [guidesDir]
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { parse } from 'yaml';

const dir = process.argv[2] ?? join('content', 'guides');
// archives ask automated clients to identify themselves; this names the tool, not a person
const userAgent = 'guide-fetch/1.0 (static site build; image archive and OpenStreetMap downloads)';
const throttle = 500;

if (spawnSync('magick', ['-version']).error) {
  console.error('magick not found: install ImageMagick to fetch images');
  process.exit(1);
}

let failed = false;
let first = true;
for (const guide of (await readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const bundle = join(dir, guide.name);
  const manifest = join(bundle, 'images.yaml');
  if (!existsSync(manifest)) continue;
  for (const e of parse(await readFile(manifest, 'utf8')) ?? []) {
    const path = join(bundle, e.file);
    if (existsSync(path)) {
      console.log(`${guide.name}: ${e.file}: exists, skipped`);
      continue;
    }
    if (!e.download_url) {
      failed = true;
      console.error(`${guide.name}: ${e.file}: missing and has no download_url`);
      continue;
    }
    if (!first) await sleep(throttle);
    first = false;
    try {
      const { width, height } = await fetchImage(e.download_url, path);
      console.log(`${guide.name}: ${e.file}: ${width}x${height}`);
    } catch (err) {
      failed = true;
      console.error(`${guide.name}: ${e.file}: ${err.message}`);
    }
  }
}
if (failed) process.exit(1);

// fetchImage downloads url, checks the magic bytes and writes the capped image to path.
async function fetchImage(url, path) {
  const res = await fetch(url, { headers: { 'User-Agent': userAgent } });
  if (!res.ok) throw new Error(`download ${url}: HTTP ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  const jpeg = body.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  const png = body.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (!jpeg && !png) throw new Error(`download ${url}: not a JPEG or PNG`);

  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.download`;
  await writeFile(tmp, body);
  try {
    // the trailing > shrinks only images larger than the box, keeping the aspect ratio
    const resize = spawnSync('magick', [tmp, '-resize', '2000x2000>', path], { encoding: 'utf8' });
    if (resize.status !== 0) {
      // a partial file would be skipped as existing on the next run
      await rm(path, { force: true });
      throw new Error(`resize ${url}: ${resize.stderr.trim()}`);
    }
  } finally {
    await rm(tmp, { force: true });
  }
  const size = spawnSync('magick', ['identify', '-format', '%w %h', path], { encoding: 'utf8' });
  if (size.status !== 0) throw new Error(`identify ${path}: ${size.stderr.trim()}`);
  const [width, height] = size.stdout.split(' ').map(Number);
  return { width, height };
}
