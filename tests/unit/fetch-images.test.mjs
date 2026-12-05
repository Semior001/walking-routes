import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { root } from '../lib/hugo.mjs';

// spawn, not spawnSync: the test server runs in this process and must keep answering
const run = (dir, env = process.env) => new Promise((resolve) => {
  const p = spawn('node', [join(root, 'scripts', 'fetch-images.mjs'), dir], { env });
  let stdout = '';
  let stderr = '';
  p.stdout.on('data', (c) => { stdout += c; });
  p.stderr.on('data', (c) => { stderr += c; });
  p.on('close', (status) => resolve({ status, stdout, stderr }));
});

const image = (dir, name, size) => {
  const path = join(dir, name);
  const res = spawnSync('magick', ['-size', size, 'xc:gray', path], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  return readFileSync(path);
};

const dims = (path) => spawnSync('magick', ['identify', '-format', '%w %h', path], { encoding: 'utf8' }).stdout;

describe('fetch-images', () => {
  let server;
  let base;
  let src;
  const requests = [];

  before(async () => {
    src = mkdtempSync(join(tmpdir(), 'fetch-src-'));
    const bodies = {
      '/small.jpg': image(src, 'small.jpg', '800x600'),
      '/large.jpg': image(src, 'large.jpg', '2400x1200'),
      '/tall.png': image(src, 'tall.png', '1000x3000'),
      '/page.html': Buffer.from('<!DOCTYPE html><title>not an image</title>'),
      // JPEG magic bytes pass the type check, but magick cannot decode the rest
      '/corrupt.jpg': Buffer.from([0xff, 0xd8, 0xff, 0x00, 0x01, 0x02, 0x03, 0x04]),
    };
    server = createServer((req, res) => {
      requests.push({ url: req.url, ua: req.headers['user-agent'] });
      const body = bodies[req.url];
      if (!body) {
        res.writeHead(404).end('not found');
        return;
      }
      res.writeHead(200).end(body);
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
  });
  after(() => {
    server.close();
    rmSync(src, { recursive: true, force: true });
  });

  // guide writes a bundle with an images.yaml listing entries and returns the guides dir
  const guide = (t, entries) => {
    const dir = mkdtempSync(join(tmpdir(), 'fetch-guides-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    mkdirSync(join(dir, 'g'));
    const yaml = entries.map((e) => `- file: ${e.file}\n${e.url ? `  download_url: ${base}${e.url}\n` : ''}`).join('');
    writeFileSync(join(dir, 'g', 'images.yaml'), yaml);
    return dir;
  };

  test('downloads a missing image and keeps a small one at its size', async (t) => {
    const dir = guide(t, [{ file: 'images/small.jpg', url: '/small.jpg' }]);
    const res = await run(dir);
    assert.equal(res.status, 0, res.stderr);
    assert.equal(dims(join(dir, 'g', 'images', 'small.jpg')), '800 600');
    assert.match(res.stdout, /g: images\/small\.jpg: 800x600/);
    assert.match(requests.at(-1).ua, /^guide-image-fetch\//);
    assert.ok(!existsSync(join(dir, 'g', 'images', 'small.jpg.download')), 'temp file removed');
  });

  test('caps the long side at 2000 px and keeps the aspect ratio', async (t) => {
    const dir = guide(t, [{ file: 'images/large.jpg', url: '/large.jpg' }, { file: 'images/tall.png', url: '/tall.png' }]);
    const res = await run(dir);
    assert.equal(res.status, 0, res.stderr);
    assert.equal(dims(join(dir, 'g', 'images', 'large.jpg')), '2000 1000');
    assert.equal(dims(join(dir, 'g', 'images', 'tall.png')), '667 2000');
  });

  test('skips an existing file without a request', async (t) => {
    const dir = guide(t, [{ file: 'images/small.jpg', url: '/small.jpg' }]);
    mkdirSync(join(dir, 'g', 'images'));
    writeFileSync(join(dir, 'g', 'images', 'small.jpg'), 'local');
    const n = requests.length;
    const res = await run(dir);
    assert.equal(res.status, 0, res.stderr);
    assert.equal(requests.length, n);
    assert.equal(readFileSync(join(dir, 'g', 'images', 'small.jpg'), 'utf8'), 'local');
    assert.match(res.stdout, /images\/small\.jpg: exists, skipped/);
  });

  test('fails on 404 and keeps going with the other entries', async (t) => {
    const dir = guide(t, [{ file: 'images/gone.jpg', url: '/gone.jpg' }, { file: 'images/small.jpg', url: '/small.jpg' }]);
    const res = await run(dir);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /images\/gone\.jpg: download .*\/gone\.jpg: HTTP 404/);
    assert.ok(!existsSync(join(dir, 'g', 'images', 'gone.jpg')));
    assert.ok(existsSync(join(dir, 'g', 'images', 'small.jpg')));
  });

  test('fails on a body that is not a JPEG or PNG', async (t) => {
    const dir = guide(t, [{ file: 'images/page.jpg', url: '/page.html' }]);
    const res = await run(dir);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /images\/page\.jpg: download .*\/page\.html: not a JPEG or PNG/);
    assert.ok(!existsSync(join(dir, 'g', 'images', 'page.jpg')));
  });

  test('fails on a body magick cannot resize and leaves no file behind', async (t) => {
    const dir = guide(t, [{ file: 'images/corrupt.jpg', url: '/corrupt.jpg' }]);
    const res = await run(dir);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /images\/corrupt\.jpg: resize .*\/corrupt\.jpg: /);
    assert.ok(!existsSync(join(dir, 'g', 'images', 'corrupt.jpg')), 'output removed');
    assert.ok(!existsSync(join(dir, 'g', 'images', 'corrupt.jpg.download')), 'temp file removed');
  });

  test('fails when magick cannot read the size of the resized image', async (t) => {
    const dir = guide(t, [{ file: 'images/small.jpg', url: '/small.jpg' }]);
    // a magick wrapper that resizes as usual but fails on identify
    const bin = mkdtempSync(join(tmpdir(), 'fetch-bin-'));
    t.after(() => rmSync(bin, { recursive: true, force: true }));
    const real = spawnSync('sh', ['-c', 'command -v magick'], { encoding: 'utf8' }).stdout.trim();
    writeFileSync(join(bin, 'magick'), `#!/bin/sh\nif [ "$1" = identify ]; then echo "identify broken" >&2; exit 1; fi\nexec ${real} "$@"\n`);
    chmodSync(join(bin, 'magick'), 0o755);
    const res = await run(dir, { ...process.env, PATH: `${bin}:${process.env.PATH}` });
    assert.equal(res.status, 1);
    assert.match(res.stderr, /images\/small\.jpg: identify .*\/small\.jpg: identify broken/);
    assert.doesNotMatch(res.stdout, /NaN/);
  });

  test('skips a bundle without images.yaml', async (t) => {
    const dir = guide(t, [{ file: 'images/small.jpg', url: '/small.jpg' }]);
    mkdirSync(join(dir, 'text-only'));
    writeFileSync(join(dir, 'text-only', 'index.md'), '# text');
    const res = await run(dir);
    assert.equal(res.status, 0, res.stderr);
    assert.ok(existsSync(join(dir, 'g', 'images', 'small.jpg')));
  });

  test('fails on a missing file without download_url', async (t) => {
    const dir = guide(t, [{ file: 'images/local.jpg' }]);
    const res = await run(dir);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /images\/local\.jpg: missing and has no download_url/);
  });
});
