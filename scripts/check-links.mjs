// Opens every external link in the built site. For links that lead to an HTML page it also requests the
// scripts and styles of that page: an app whose files are missing answers 200 and stays blank.
// Needs the network, so it runs on demand and weekly, not on every push.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
// These answers mean "not for a script", so they say nothing about the link itself.
const INCONCLUSIVE = new Set([401, 403, 429]);

const links = new Map();
for (const file of await readdir(dist, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(join(dist, file), 'utf8');
  for (const [, href] of html.matchAll(/<a [^>]*?href="(https:[^"]+)"/g)) {
    const url = href.replaceAll('&amp;', '&').split('#')[0];
    links.set(url, [...(links.get(url) ?? []), file]);
  }
}

const open = (url) => fetch(url, { signal: AbortSignal.timeout(90_000) });

async function check(url) {
  try {
    const response = await open(url);
    if (INCONCLUSIVE.has(response.status)) return `unknown (${response.status})`;
    if (!response.ok) return `FAILED (${response.status})`;
    if (!response.headers.get('content-type')?.includes('text/html')) return 'ok';
    const { origin } = new URL(response.url);
    const assets = [
      ...(await response.text()).matchAll(
        /<(?:script|link)\b[^>]*?(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g,
      ),
    ]
      .map(([, asset]) => new URL(asset, response.url))
      .filter((asset) => asset.origin === origin);
    for (const asset of assets) {
      const { status } = await open(asset);
      if (status >= 400 && !INCONCLUSIVE.has(status)) return `FAILED (${status} for ${asset})`;
    }
    return 'ok';
  } catch (error) {
    return `FAILED (${error.cause?.code ?? error.message})`;
  }
}

const results = await Promise.all([...links.keys()].map(async (url) => [url, await check(url)]));
for (const [url, result] of results.toSorted()) console.log(`${result.padEnd(14)} ${url}`);
const failed = results.filter(([, result]) => result.startsWith('FAILED'));
for (const [url] of failed) console.error(`\n${url} is linked from ${links.get(url).join(', ')}`);
process.exit(failed.length > 0 ? 1 : 0);
