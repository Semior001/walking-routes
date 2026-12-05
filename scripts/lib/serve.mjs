// Static file server for a built site: serves root under a subpath with correct MIME types.
// Used by the PDF generator and the Playwright web server.
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream';
import { fileURLToPath } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};
const host = '127.0.0.1';
// subPath is where tooling serves a build, as the pages server does: a root-relative URL in the output then 404s
export const subPath = '/sub/';
// localHosts are the hostnames that reach this server; a request to any other host leaves the machine
export const localHosts = new Set([host, 'localhost']);

// serve starts the server and resolves to { url, close }; url is the site root including the subpath.
export function serve(root, { subPath: sub = subPath, port = 0 } = {}) {
  const dir = resolve(root);
  const server = createServer((req, res) => {
    const notFound = () => {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('not found');
    };
    const { pathname } = new URL(req.url, 'http://localhost');
    if (!pathname.startsWith(sub)) return notFound();
    let file;
    try {
      file = join(dir, decodeURIComponent(pathname.slice(sub.length)));
    } catch {
      // malformed percent-encoding must not crash the server for every later request
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
      return res.end('bad request');
    }
    if (file !== dir && !file.startsWith(dir + sep)) return notFound();
    let st;
    try {
      st = statSync(file);
      if (st.isDirectory()) {
        file = join(file, 'index.html');
        st = statSync(file);
      }
    } catch {
      return notFound();
    }
    res.writeHead(200, {
      'content-type': types[extname(file).toLowerCase()] ?? 'application/octet-stream',
      'content-length': st.size,
    });
    if (req.method === 'HEAD') return res.end();
    // a file that fails to read after the stat ends this response instead of crashing the server
    pipeline(createReadStream(file), res, () => {});
  });
  return new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, host, () => {
      ok({
        url: `http://${host}:${server.address().port}${sub}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

// CLI: node scripts/lib/serve.mjs <root> [subPath] [port]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [root, sub = subPath, port = '8080'] = process.argv.slice(2);
  if (!root) {
    console.error('usage: serve.mjs <root> [subPath] [port]');
    process.exit(2);
  }
  const { url } = await serve(root, { subPath: sub, port: Number(port) });
  console.log(`serving ${root} at ${url}`);
}
