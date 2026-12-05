import { defineConfig, devices } from '@playwright/test';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const port = 4173;
const basePath = '/sub/';
const fixtureSite = join(tmpdir(), 'budapest-routes-e2e-site');

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}${basePath}`,
  },
  projects: [
    {
      name: 'fixture',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // The fixture site is built under a subpath, as on GitHub Pages, so missing base path prefixes show up as 404s.
  webServer: {
    command: [
      `hugo --gc --minify --cleanDestinationDir --noBuildLock --contentDir tests/fixtures/site/content`,
      `--destination ${fixtureSite} --baseURL http://127.0.0.1:${port}${basePath}`,
      `&& node scripts/lib/serve.mjs ${fixtureSite} ${basePath} ${port}`,
    ].join(' '),
    url: `http://127.0.0.1:${port}${basePath}`,
    reuseExistingServer: false,
  },
});
