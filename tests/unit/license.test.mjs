import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from '../lib/hugo.mjs';

test('NOTICE.md lists every image license used in images.yaml', () => {
  const guides = join(root, 'content', 'guides');
  const licenses = new Set(readdirSync(guides, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(guides, e.name, 'images.yaml')))
    .flatMap((e) => parse(readFileSync(join(guides, e.name, 'images.yaml'), 'utf8')).map((img) => img.license)));
  assert.ok(licenses.size > 0, 'no image licenses found');
  // a license counts as listed only as a row of the images table, not as a mention elsewhere
  const rows = new Set([...readFileSync(join(root, 'NOTICE.md'), 'utf8').matchAll(/^\| ([^|]+?) \|/gm)].map((m) => m[1]));
  for (const license of licenses) assert.ok(rows.has(license), `NOTICE.md has no row for ${license}`);
});

test('LICENSE is MIT and points to NOTICE.md', () => {
  const text = readFileSync(join(root, 'LICENSE'), 'utf8');
  assert.match(text, /^MIT License/);
  assert.match(text, /NOTICE\.md/);
  assert.equal(JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).license, 'MIT');
});
