import { test as base, expect } from '@playwright/test';

// Every page must load without console errors, failed requests or requests to other hosts.
export const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    const external = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`${r.url()}: ${r.failure()?.errorText}`));
    page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.route((url) => !['127.0.0.1', 'localhost'].includes(url.hostname), (route) => {
      external.push(route.request().url());
      return route.abort();
    });
    await use(page);
    expect(external, 'requests to other hosts').toEqual([]);
    expect(errors, 'console errors and failed requests').toEqual([]);
  },
});

export { expect };
