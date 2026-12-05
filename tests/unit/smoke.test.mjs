import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));

test('hugo builds the site', (t) => {
  const dest = mkdtempSync(join(tmpdir(), 'smoke-'));
  t.after(() => rmSync(dest, { recursive: true, force: true }));
  const res = spawnSync('hugo', ['--source', root, '--destination', dest, '--quiet'], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
});
