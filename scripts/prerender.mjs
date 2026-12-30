// Turns the client build into static HTML: one complete file per page and language.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, process.env.BUILD_DIR ?? 'dist');
const { allPagePaths, buildSiteFiles, LANGUAGES, localizePath, renderPage } = await import(
  pathToFileURL(join(root, '.ssr/entry-server.js')).href
);

const template = await readFile(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(dist, '.vite/manifest.json'), 'utf8'));
const assets = await readdir(join(dist, 'assets'));

const PAGE_MODULES = [
  [/^\/$/, 'HomePage'],
  [/^\/products$/, 'ProductsPage'],
  [/^\/products\//, 'ProductPage'],
  [/^\/platform$/, 'PlatformPage'],
  [/^\/about$/, 'AboutPage'],
  [/^\/trust$/, 'TrustPage'],
  [/^\/updates$/, 'UpdatesPage'],
  [/^\/updates\//, 'UpdatePage'],
  [/^\/contact$/, 'ContactPage'],
  [/^\/legal\//, 'LegalPage'],
  [/^\/404$/, 'NotFoundPage'],
];

const FONT_PREFIX = {
  en: 'instrument-sans-latin-wght-normal-',
  fa: 'vazirmatn-arabic-wght-normal-',
};

function required(value, message) {
  if (!value) throw new Error(message);
  return value;
}

/** Collects a chunk and its static imports, so the browser can fetch them all at once. */
function collectChunks(key, found = new Set()) {
  const chunk = required(manifest[key], `Missing ${key} in the build manifest`);
  if (chunk.isEntry || found.has(chunk.file)) return found;
  found.add(chunk.file);
  chunk.imports?.forEach((imported) => collectChunks(imported, found));
  return found;
}

function preloadTags(path, language) {
  const [, page] = required(
    PAGE_MODULES.find(([pattern]) => pattern.test(path)),
    `No page module for ${path}`,
  );
  const font = required(
    assets.find((name) => name.startsWith(FONT_PREFIX[language]) && name.endsWith('.woff2')),
    `Missing font for ${language}`,
  );
  const chunks = new Set([
    ...collectChunks(`src/i18n/locales/${language}.json`),
    ...collectChunks(`src/pages/${page}.tsx`),
  ]);
  return [
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
    ...[...chunks].map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
  ];
}

async function write(file, content) {
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}

async function writePage(path, language, file) {
  const { head, body, direction } = await renderPage(path, language);
  const html = template
    .replace('<html lang="en" dir="ltr">', () => `<html lang="${language}" dir="${direction}">`)
    .replace('<!--head-->', () => [head, ...preloadTags(path, language)].join('\n    '))
    .replace('<!--app-->', () => body);
  if (html.includes('<!--app-->') || html.includes('<!--head-->')) {
    throw new Error(`Template placeholders were not replaced for ${path}`);
  }
  await write(file, html);
}

// "/about" becomes about.html. Cloudflare Workers Static Assets serves it at /about, without a trailing slash.
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

let count = 0;
for (const language of LANGUAGES) {
  for (const path of allPagePaths) {
    await writePage(path, language, fileFor(localizePath(path, language)));
    count += 1;
  }
  // Cloudflare Workers Static Assets serves the nearest 404.html, so each language has its own.
  await writePage('/404', language, fileFor(localizePath('/404', language)));
}

for (const [file, content] of Object.entries(buildSiteFiles())) {
  if (content !== null) await write(file, content);
}

await rm(join(dist, '.vite'), { recursive: true });
await rm(join(root, '.ssr'), { recursive: true });
console.log(`Prerendered ${count} pages in ${LANGUAGES.length} languages, plus error pages.`);
