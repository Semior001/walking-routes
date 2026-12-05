import { defineConfig, devices } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const port = 4173;
const basePath = '/sub/';
const fixtureSite = join(tmpdir(), 'budapest-routes-e2e-site');

// The real site is checked as built by task build, under the base path from its manifest.
// Without a build there is nothing to serve; task check fails earlier on the missing manifest.
const sitePort = 4174;
const siteManifest = 'public/build-manifest.json';
const siteBasePath = existsSync(siteManifest) ? JSON.parse(readFileSync(siteManifest, 'utf8')).basePath : null;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  projects: [
    {
      name: 'fixture',
      testIgnore: 'site.spec.mjs',
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${port}${basePath}` },
    },
    ...(siteBasePath ? [{
      name: 'site',
      testMatch: 'site.spec.mjs',
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${sitePort}${siteBasePath}` },
    }] : []),
  ],
  webServer: [
    // The fixture site is built under a subpath, as on the pages server, so missing base path prefixes show up as 404s.
    {
      command: [
        `hugo --gc --minify --cleanDestinationDir --noBuildLock --contentDir tests/fixtures/site/content`,
        `--destination ${fixtureSite} --baseURL http://127.0.0.1:${port}${basePath}`,
        `&& node scripts/lib/serve.mjs ${fixtureSite} ${basePath} ${port}`,
      ].join(' '),
      url: `http://127.0.0.1:${port}${basePath}`,
      reuseExistingServer: false,
    },
    ...(siteBasePath ? [{
      command: `node scripts/lib/serve.mjs public ${siteBasePath} ${sitePort}`,
      url: `http://127.0.0.1:${sitePort}${siteBasePath}`,
      reuseExistingServer: false,
    }] : []),
  ],
});
