// Static file server for a built site: serves root under basePath with correct MIME types.
// Used by the PDF generator and the Playwright web server.
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

// serve starts the server and resolves to { url, close }; url is the site root including basePath.
export function serve(root, { basePath = '/', port = 0, host = '127.0.0.1' } = {}) {
  const dir = resolve(root);
  const server = createServer((req, res) => {
    const notFound = () => {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('not found');
    };
    const { pathname } = new URL(req.url, 'http://localhost');
    if (!pathname.startsWith(basePath)) return notFound();
    let file = join(dir, decodeURIComponent(pathname.slice(basePath.length)));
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
    createReadStream(file).pipe(res);
  });
  return new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, host, () => {
      ok({
        url: `http://${host}:${server.address().port}${basePath}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}

// CLI: node scripts/lib/serve.mjs <root> [basePath] [port]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [root, basePath = '/', port = '8080'] = process.argv.slice(2);
  if (!root) {
    console.error('usage: serve.mjs <root> [basePath] [port]');
    process.exit(2);
  }
  const { url } = await serve(root, { basePath, port: Number(port) });
  console.log(`serving ${root} at ${url}`);
}
