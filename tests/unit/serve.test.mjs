import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { serve } from '../../scripts/lib/serve.mjs';

describe('serve', () => {
  let dir, srv;
  before(async () => {
    dir = mkdtempSync(join(tmpdir(), 'serve-'));
    mkdirSync(join(dir, 'guides', 'a'), { recursive: true });
    writeFileSync(join(dir, 'index.html'), '<p>home</p>');
    writeFileSync(join(dir, 'guides', 'a', 'index.html'), '<p>guide</p>');
    writeFileSync(join(dir, 'guides', 'a', 'a.pdf'), '%PDF-1.7');
    writeFileSync(join(dir, 'font.woff2'), 'wOF2');
    srv = await serve(dir, { basePath: '/sub/' });
  });
  after(async () => {
    await srv.close();
    rmSync(dir, { recursive: true, force: true });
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
    ];
    for (const [path, type, body] of cases) {
      const res = await fetch(srv.url + path);
      assert.equal(res.status, 200, path);
      assert.equal(res.headers.get('content-type'), type, path);
      assert.equal(await res.text(), body, path);
    }
  });

  test('returns 404 outside the base path, for missing files and for traversal', async () => {
    const origin = new URL(srv.url).origin;
    for (const url of [`${origin}/index.html`, `${srv.url}missing.html`, `${srv.url}%2e%2e/%2e%2e/etc/passwd`]) {
      const res = await fetch(url);
      assert.equal(res.status, 404, url);
      await res.body?.cancel();
    }
  });
});
