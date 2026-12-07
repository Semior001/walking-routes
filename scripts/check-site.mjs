// Checks a built site: internal links and fragments resolve, images and other resources are local and every manifest PDF exists.
// Usage: node scripts/check-site.mjs [publicDir]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'parse5';
import { subPath } from './lib/serve.mjs';

const dir = process.argv[2] ?? 'public';
const manifest = JSON.parse(readFileSync(join(dir, 'build-manifest.json'), 'utf8'));
// any host works: only links that resolve to it are internal
const origin = 'http://site.invalid';
// a root-relative URL resolves outside the subpath
const base = new URL(subPath, origin);
const problems = [];

// pages maps a path relative to dir (with / separators) to its ids and references
const pages = new Map();
for (const file of readdirSync(dir, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const path = file.split(sep).join('/');
  pages.set(path, scan(parse(readFileSync(join(dir, file), 'utf8'))));
}

for (const [path, { refs }] of pages) {
  const pageURL = new URL(path, base);
  for (const { tag, attr, value } of refs) {
    if (/^(mailto|tel|data|javascript):/i.test(value)) continue;
    const where = `${path}: <${tag} ${attr}="${value}">`;
    const url = URL.parse(value, pageURL);
    if (!url) {
      problems.push(`${where}: invalid URL`);
      continue;
    }
    if (url.origin !== origin) {
      // only links may point elsewhere; any other remote URL is a resource the page loads
      const link = attr === 'href' && (tag === 'a' || tag === 'area');
      if (!link) {
        const kind = tag === 'img' ? 'image' : 'resource';
        problems.push(`${where}: remote ${kind}`);
      }
      continue;
    }
    if (!url.pathname.startsWith(base.pathname)) {
      problems.push(`${where}: outside subpath ${base.pathname}`);
      continue;
    }
    let file, id;
    try {
      file = decodeURIComponent(url.pathname.slice(base.pathname.length));
      id = decodeURIComponent(url.hash.slice(1));
    } catch {
      problems.push(`${where}: malformed percent-encoding`);
      continue;
    }
    const { target, problem } = resolveFile(file);
    if (problem) {
      problems.push(`${where}: ${problem}`);
      continue;
    }
    if (id && !pages.get(target)?.ids.has(id)) problems.push(`${where}: no element with id ${id} in ${target}`);
  }
}

for (const g of manifest.guides) {
  if (!existsSync(join(dir, g.pdfPath))) problems.push(`build-manifest.json: ${g.lang}/${g.slug}: missing PDF ${g.pdfPath}`);
}

if (problems.length) {
  for (const p of problems) console.error(p);
  process.exit(1);
}
console.log(`${pages.size} pages, ${manifest.guides.length} PDFs: ok`);

// scan collects element ids and the URLs in href, src and srcset attributes
function scan(doc) {
  const ids = new Set();
  const refs = [];
  const walk = (node) => {
    for (const { name, value } of node.attrs ?? []) {
      if (name === 'id' || (name === 'name' && node.tagName === 'a')) ids.add(value);
      if (name === 'href' || name === 'src') refs.push({ tag: node.tagName, attr: name, value });
      // an alias page redirects with <meta http-equiv="refresh" content="0; url=...">
      if (name === 'content' && node.tagName === 'meta' && node.attrs.some((a) => a.name === 'http-equiv' && a.value.toLowerCase() === 'refresh')) {
        const url = value.match(/;\s*url=(.+)$/i)?.[1].trim();
        if (url) refs.push({ tag: node.tagName, attr: 'content', value: url });
      }
      if (name === 'srcset') {
        for (const candidate of value.split(',')) {
          const url = candidate.trim().split(/\s+/)[0];
          if (url) refs.push({ tag: node.tagName, attr: name, value: url });
        }
      }
    }
    for (const child of node.content?.childNodes ?? node.childNodes ?? []) walk(child);
  };
  walk(doc);
  return { ids, refs };
}

// resolveFile maps a URL path below the subpath to { target }, a file in dir, or to { problem }
function resolveFile(path) {
  const file = join(dir, path);
  if (relative(dir, file).startsWith('..')) return { problem: 'no such file' };
  const st = statSync(file, { throwIfNoEntry: false });
  if (st?.isFile()) return { target: relative(dir, file).split(sep).join('/') };
  if (!st?.isDirectory()) return { problem: 'no such file' };
  // the server serves the index.html, but the page's relative URLs then resolve one level too high
  if (path !== '' && !path.endsWith('/')) return { problem: 'directory without trailing slash' };
  const index = join(file, 'index.html');
  if (!statSync(index, { throwIfNoEntry: false })?.isFile()) return { problem: 'no such file' };
  return { target: relative(dir, index).split(sep).join('/') };
}
