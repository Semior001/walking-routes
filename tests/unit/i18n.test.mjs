import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { root } from '../lib/hugo.mjs';

const strings = (lang) => parse(readFileSync(join(root, 'i18n', `${lang}.yaml`), 'utf8'));

test('en.yaml and ru.yaml have the same keys', () => {
  assert.deepEqual(Object.keys(strings('en')).sort(), Object.keys(strings('ru')).sort());
});

// a plural string is a map of CLDR forms; the forms differ by language
test('every plural string has the forms of its language', () => {
  const forms = { ru: ['few', 'many', 'one', 'other'], en: ['one', 'other'] };
  for (const [lang, want] of Object.entries(forms)) {
    const plurals = Object.entries(strings(lang)).filter(([, v]) => typeof v === 'object');
    assert.ok(plurals.length > 0, `${lang} has plural strings`);
    for (const [key, v] of plurals) assert.deepEqual(Object.keys(v).sort(), want, `${lang} ${key}`);
  }
});

// a template passes the same arguments in every language, so a renamed {{ .x }} would print nothing
test('every string uses the same placeholders in every form of both languages', () => {
  const placeholders = (s) => [...new Set([...s.matchAll(/\{\{\s*\.(\w+)\s*\}\}/g)].map(([, n]) => n))].sort();
  // the placeholders of each form of a string; a plain string is its one form
  const forms = (v) => (typeof v === 'object' ? Object.values(v) : [v]).map((f) => placeholders(String(f)));
  const ru = strings('ru');
  for (const [key, v] of Object.entries(strings('en'))) {
    const want = forms(ru[key])[0];
    for (const got of [...forms(v), ...forms(ru[key])]) assert.deepEqual(got, want, key);
  }
});
