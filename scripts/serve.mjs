// Serves a build the way Cloudflare Pages does: extensionless URLs, the nearest 404.html, compression
// and the rules in _headers. For local previews and end-to-end tests only. It is not a production
// server: it listens on this computer only and has no TLS, timeouts or rate limits of its own.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, posix, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';

const root = resolve(
  fileURLToPath(new URL('..', import.meta.url)),
  process.env.BUILD_DIR ?? 'dist',
);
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
/** Instructions for the host, not content. */
const PRIVATE_FILES = new Set(['/_headers', '/_redirects']);

const isFile = async (file) => (await stat(file).catch(() => null))?.isFile() ?? false;

async function loadHeaderRules() {
  const rules = [];
  for (const line of (await readFile(join(root, '_headers'), 'utf8')).split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    if (!line.startsWith(' ')) {
      const pattern = line.trim();
      const prefix = pattern.replace(/\*$/, '');
      const matches = pattern.endsWith('*')
        ? (pathname) => pathname.startsWith(prefix)
        : (pathname) => pathname === pattern;
      rules.push({ matches, set: [], unset: [] });
    } else if (line.trim().startsWith('!')) {
      rules.at(-1).unset.push(line.trim().slice(1).trim());
    } else {
      const [name, ...value] = line.trim().split(':');
      rules.at(-1).set.push([name, value.join(':').trim()]);
    }
  }
  return rules;
}

/** Decodes a request target once into a clean absolute path, or returns null when it is malformed. */
function toPathname(target) {
  const raw = target.split(/[?#]/, 1)[0];
  if (!raw.startsWith('/')) return null;
  try {
    const decoded = decodeURIComponent(raw);
    // Control characters and backslashes have no place in a URL of this site.
    // eslint-disable-next-line no-control-regex
    if (/[\u0000-\u001f\u007f\\]/.test(decoded)) return null;
    return posix.normalize(decoded).replace(/^\/+/, '/');
  } catch {
    return null;
  }
}

/** The file for a path, or null when the path would leave the build folder. */
function fileFor(pathname) {
  const file = resolve(root, `.${pathname}`);
  return file === root || file.startsWith(root + sep) ? file : null;
}

async function resolveRequest(pathname) {
  if (pathname === '/') return { file: join(root, 'index.html'), status: 200 };
  if (pathname.endsWith('/')) return { redirect: pathname.slice(0, -1) };
  const base = fileFor(pathname);
  if (base && !PRIVATE_FILES.has(pathname)) {
    if (pathname.endsWith('.html') && (await isFile(base))) {
      return { redirect: pathname.replace(/(\/index)?\.html$/, '') || '/' };
    }
    if (await isFile(base)) return { file: base, status: 200 };
    if (await isFile(`${base}.html`)) return { file: `${base}.html`, status: 200 };
  }
  for (let dir = posix.dirname(pathname); ; dir = posix.dirname(dir)) {
    const candidate = fileFor(posix.join(dir, '404.html'));
    if (candidate && (await isFile(candidate))) return { file: candidate, status: 404 };
    if (dir === '/') return { status: 404 };
  }
}

const rules = await loadHeaderRules();
const cache = new Map();

async function compress(file, body) {
  const { mtimeMs } = await stat(file);
  const key = `${file}:${mtimeMs}`;
  if (!cache.has(key)) {
    const params = { [constants.BROTLI_PARAM_QUALITY]: 5 };
    cache.set(key, brotliCompressSync(body, { params }));
  }
  return cache.get(key);
}

const acceptsBrotli = (header = '') =>
  header.split(',').some((part) => /^br\s*(;\s*q=(?!0(\.0*)?$)|$)/.test(part.trim()));

async function handle(request, response) {
  const send = (status, body) => {
    response.writeHead(status, { 'Content-Length': Buffer.byteLength(body) });
    // HEAD gets the same headers as GET, without the body.
    response.end(request.method === 'HEAD' ? undefined : body);
  };
  const sendText = (status, text) => {
    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    send(status, text);
  };

  const pathname = toPathname(request.url);
  for (const { matches, set, unset } of rules) {
    if (!matches(pathname ?? '/')) continue;
    unset.forEach((name) => response.removeHeader(name));
    set.forEach(([name, value]) => response.setHeader(name, value));
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return sendText(405, 'Method not allowed');
  }
  if (pathname === null) return sendText(400, 'Bad request');

  const { file, status, redirect } = await resolveRequest(pathname);
  if (redirect) {
    const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : '';
    response.setHeader('Location', encodeURI(redirect) + query);
    return sendText(308, '');
  }
  if (!file) return sendText(status, 'Not found');

  const type = TYPES[extname(file)] ?? 'application/octet-stream';
  response.setHeader('Content-Type', type);
  // An error page must not be kept for a year because the missing address was under /assets.
  if (status === 404) response.removeHeader('Cache-Control');
  let body = await readFile(file);
  if (COMPRESSIBLE.test(type)) {
    response.setHeader('Vary', 'Accept-Encoding');
    if (acceptsBrotli(request.headers['accept-encoding'])) {
      body = await compress(file, body);
      response.setHeader('Content-Encoding', 'br');
    }
  }
  send(status, body);
}

createServer((request, response) => {
  handle(request, response).catch((error) => {
    console.error(error);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  });
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving ${root} at http://127.0.0.1:${port}`);
});
