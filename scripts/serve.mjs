// Serves dist/ the way Cloudflare Pages does: extensionless URLs, the nearest 404.html, compression
// and the rules in _headers. For local previews and end-to-end tests only.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const port = Number(process.env.PORT ?? 4173);

const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};
const COMPRESSIBLE = /^(text\/|application\/(json|xml)|image\/svg)/;

const isFile = async (file) => (await stat(file).catch(() => null))?.isFile() ?? false;

async function loadHeaderRules() {
  const rules = [];
  for (const line of (await readFile(join(dist, '_headers'), 'utf8')).split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    if (!line.startsWith(' ')) {
      rules.push({ prefix: line.trim().replace(/\*$/, ''), set: [], unset: [] });
    } else if (line.trim().startsWith('!')) {
      rules.at(-1).unset.push(line.trim().slice(1).trim());
    } else {
      const [name, ...value] = line.trim().split(':');
      rules.at(-1).set.push([name, value.join(':').trim()]);
    }
  }
  return rules;
}

async function resolveFile(pathname) {
  const clean = posix.normalize(pathname);
  const base = join(dist, clean);
  if (clean.endsWith('/') && clean !== '/') return { redirect: clean.slice(0, -1) };
  if (clean === '/') return { file: join(dist, 'index.html'), status: 200 };
  if (clean !== '/_headers' && (await isFile(base))) return { file: base, status: 200 };
  if (await isFile(`${base}.html`)) return { file: `${base}.html`, status: 200 };
  for (let dir = posix.dirname(clean); ; dir = posix.dirname(dir)) {
    const candidate = join(dist, dir, '404.html');
    if (await isFile(candidate)) return { file: candidate, status: 404 };
    if (dir === '/') return { status: 404 };
  }
}

const rules = await loadHeaderRules();
const cache = new Map();

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const { file, status, redirect } = await resolveFile(decodeURIComponent(pathname));
    if (redirect) return response.writeHead(308, { Location: redirect }).end();
    for (const { prefix, set, unset } of rules) {
      if (!pathname.startsWith(prefix)) continue;
      unset.forEach((name) => response.removeHeader(name));
      set.forEach(([name, value]) => response.setHeader(name, value));
    }
    if (!file) return response.writeHead(status).end('Not found');
    const type = TYPES[extname(file)] ?? 'application/octet-stream';
    response.setHeader('Content-Type', type);
    let body = await readFile(file);
    if (COMPRESSIBLE.test(type) && request.headers['accept-encoding']?.includes('br')) {
      const { mtimeMs } = await stat(file);
      const key = `${file}:${mtimeMs}`;
      if (!cache.has(key)) {
        const params = { [constants.BROTLI_PARAM_QUALITY]: 5 };
        cache.set(key, brotliCompressSync(body, { params }));
      }
      body = cache.get(key);
      response.setHeader('Content-Encoding', 'br');
      response.setHeader('Vary', 'Accept-Encoding');
    }
    response.writeHead(status).end(body);
  } catch {
    response.writeHead(400).end('Bad request');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving dist/ at http://127.0.0.1:${port}`);
});
