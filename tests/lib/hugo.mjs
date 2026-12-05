import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../..', import.meta.url));
export const fixtures = join(root, 'tests', 'fixtures');

// builds the repo's templates against a fixture content dir (a name under tests/fixtures or an absolute path)
// into a fresh temp dir
export function build(fixture, ...args) {
  const dest = mkdtempSync(join(tmpdir(), 'hugo-build-'));
  // test files build in parallel; Hugo writes resized images in place, so a shared resources/_gen could be
  // read half-written by another build
  const cache = mkdtempSync(join(tmpdir(), 'hugo-cache-'));
  const res = spawnSync('hugo', [
    '--source', root,
    '--contentDir', join(isAbsolute(fixture) ? fixture : join(fixtures, fixture), 'content'),
    '--destination', dest,
    '--cacheDir', join(cache, 'cache'),
    '--noBuildLock',
    ...args,
  ], { encoding: 'utf8', env: { ...process.env, HUGO_RESOURCEDIR: join(cache, 'resources') } });
  rmSync(cache, { recursive: true, force: true });
  return { ...res, dest };
}
