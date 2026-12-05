import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { subPath } from './scripts/lib/serve.mjs';

const port = 4173;
const fixtureSite = join(tmpdir(), 'budapest-routes-e2e-site');

// The real site is checked as built by task build, served under the same subpath.
// Without a build there is nothing to serve; task check fails earlier on the missing manifest.
const sitePort = 4174;
const siteManifest = 'public/build-manifest.json';
const siteBuilt = existsSync(siteManifest);

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  projects: [
    {
      name: 'fixture',
      testIgnore: 'site.spec.mjs',
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${port}${subPath}` },
    },
    ...(siteBuilt ? [{
      name: 'site',
      testMatch: 'site.spec.mjs',
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${sitePort}${subPath}` },
    }] : []),
  ],
  webServer: [
    // The fixture site is built without a base URL and served under a subpath, as on the pages server,
    // so a root-relative URL shows up as a 404.
    {
      command: [
        `hugo --gc --minify --cleanDestinationDir --noBuildLock --contentDir tests/fixtures/site/content`,
        `--destination ${fixtureSite}`,
        `&& node scripts/lib/serve.mjs ${fixtureSite} ${subPath} ${port}`,
      ].join(' '),
      url: `http://127.0.0.1:${port}${subPath}`,
      reuseExistingServer: false,
    },
    ...(siteBuilt ? [{
      command: `node scripts/lib/serve.mjs public ${subPath} ${sitePort}`,
      url: `http://127.0.0.1:${sitePort}${subPath}`,
      reuseExistingServer: false,
    }] : []),
  ],
});
