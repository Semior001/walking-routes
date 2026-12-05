import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { serve } from '../../scripts/lib/serve.mjs';

describe('serve', () => {
  let parent, dir, srv;
  before(async () => {
    // the served dir sits one level below a dir holding secret.txt, which a missing traversal guard would serve
    parent = mkdtempSync(join(tmpdir(), 'serve-'));
    dir = join(parent, 'site');
    writeFileSync(join(parent, 'secret.txt'), 'secret');
    mkdirSync(join(dir, 'guides', 'a'), { recursive: true });
    mkdirSync(join(dir, 'empty'));
    writeFileSync(join(dir, 'index.html'), '<p>home</p>');
    writeFileSync(join(dir, 'guides', 'a', 'index.html'), '<p>guide</p>');
    writeFileSync(join(dir, 'guides', 'a', 'a.pdf'), '%PDF-1.7');
    writeFileSync(join(dir, 'font.woff2'), 'wOF2');
    writeFileSync(join(dir, 'data.bin'), 'bin');
    srv = await serve(dir, { basePath: '/sub/' });
  });
  after(async () => {
    await srv.close();
    rmSync(parent, { recursive: true, force: true });
  });

  test('url includes the base path', () => {
    assert.match(srv.url, /^http:\/\/127\.0\.0\.1:\d+\/sub\/$/);
  });

  test('serves files under the base path with their MIME type', async () => {
    const cases = [
      ['', 'text/html; charset=utf-8', '<p>home</p>'],
      ['guides/a/', 'text/html; charset=utf-8', '<p>guide</p>'],
      ['guides/a/a.pdf', 'application/pdf', '%PDF-1.7'],
      ['font.woff2', 'font/woff2', 'wOF2'],
      ['data.bin', 'application/octet-stream', 'bin'],
    ];
    for (const [path, type, body] of cases) {
      const res = await fetch(srv.url + path);
      assert.equal(res.status, 200, path);
      assert.equal(res.headers.get('content-type'), type, path);
      assert.equal(await res.text(), body, path);
    }
  });

  test('answers a malformed path with 400 and keeps serving', async () => {
    const bad = await fetch(`${srv.url}%zz`);
    assert.equal(bad.status, 400);
    await bad.body?.cancel();
    const ok = await fetch(srv.url);
    assert.equal(ok.status, 200);
    await ok.body?.cancel();
  });

  test('answers HEAD with headers and no body', async () => {
    const res = await fetch(`${srv.url}guides/a/a.pdf`, { method: 'HEAD' });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'application/pdf');
    assert.equal(res.headers.get('content-length'), '8');
    assert.equal(await res.text(), '');
  });

  test('ends the response on a file it cannot read and keeps serving', { timeout: 5000, skip: process.getuid?.() === 0 && 'root reads any file' }, async (t) => {
    const path = join(dir, 'locked.html');
    writeFileSync(path, '<p>locked</p>');
    chmodSync(path, 0o000);
    t.after(() => rmSync(path, { force: true }));
    await assert.rejects(fetch(`${srv.url}locked.html`).then((res) => res.text()));
    const ok = await fetch(srv.url);
    assert.equal(ok.status, 200);
    await ok.body?.cancel();
  });

  test('returns 404 outside the base path, for missing files, for a dir without index.html and for traversal', async () => {
    const origin = new URL(srv.url).origin;
    // %2f survives URL normalization, so only the traversal guard stops ../secret.txt
    for (const url of [`${origin}/index.html`, `${srv.url}missing.html`, `${srv.url}empty/`, `${srv.url}..%2fsecret.txt`]) {
      const res = await fetch(url);
      assert.equal(res.status, 404, url);
      await res.body?.cancel();
    }
  });
});
