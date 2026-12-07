// The root page picks the language from the browser settings, on the fixture site served under the subpath.
import { subPath } from '../../scripts/lib/serve.mjs';
import { test, expect } from './fixtures.mjs';

for (const [locale, lang] of [['ru-RU', 'ru'], ['en-US', 'en'], ['de-DE', 'en']]) {
  test.describe(`browser locale ${locale}`, () => {
    // the picker leaves the root while its fonts may still load
    test.use({ locale, redirects: true });

    test(`the root lands on ${lang}/`, async ({ page }) => {
      await page.goto('');
      await page.waitForURL((url) => url.pathname === `${subPath}${lang}/`);
    });
  });
}

// the first browser language with a page wins, so a German reader who also reads Russian gets Russian
for (const [languages, lang] of [[['de-DE', 'ru'], 'ru'], [['RU'], 'ru'], [['de-DE', 'fr'], 'en']]) {
  test.describe(`browser languages ${languages.join(', ')}`, () => {
    test.use({ redirects: true });

    test(`the root lands on ${lang}/`, async ({ page }) => {
      await page.addInitScript((ls) => Object.defineProperty(navigator, 'languages', { get: () => ls }), languages);
      await page.goto('');
      await page.waitForURL((url) => url.pathname === `${subPath}${lang}/`);
    });
  });
}

test.describe('without JS', () => {
  test.use({ javaScriptEnabled: false, locale: 'ru-RU' });

  test('the root stays and links to both languages', async ({ page }) => {
    await page.goto('');
    expect(new URL(page.url()).pathname).toBe(subPath);
    const hrefs = await page.locator('.languages a').evaluateAll((as) => as.map((a) => new URL(a.href).pathname));
    expect(hrefs).toEqual([`${subPath}ru/`, `${subPath}en/`]);
  });
});

test.describe('language switch', () => {
  test('keeps the reader on the same guide', async ({ page }) => {
    await page.goto('ru/guides/alpha/');
    await page.locator('.language-switch').click();
    await page.waitForURL((url) => url.pathname === `${subPath}en/guides/alpha/`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.locator('.language-switch').click();
    await page.waitForURL((url) => url.pathname === `${subPath}ru/guides/alpha/`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test('goes to the other home from an untranslated guide', async ({ page }) => {
    await page.goto('ru/guides/beta/');
    await page.locator('.language-switch').click();
    await page.waitForURL((url) => url.pathname === `${subPath}en/`);
  });
});
