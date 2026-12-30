import assert from 'node:assert/strict';

const origin = (process.env.PRODUCTION_ORIGIN ?? 'https://wanger.uk').replace(/\/$/, '');
const wwwOrigin = origin.replace('://', '://www.');
const timeout = AbortSignal.timeout(15_000);

async function request(url, options = {}) {
  return fetch(url, { ...options, signal: timeout });
}

function pass(message) {
  console.log(`PASS  ${message}`);
}

const httpHome = await request('http://wanger.uk/', { redirect: 'manual' });
assert.ok([301, 308].includes(httpHome.status), `HTTP to HTTPS returned HTTP ${httpHome.status}`);
assert.equal(
  new URL(httpHome.headers.get('location') ?? 'https://invalid.example').protocol,
  'https:',
);
pass('HTTP is redirected to HTTPS');

const home = await request(`${origin}/`, { redirect: 'manual' });
assert.equal(home.status, 200, `Home page returned HTTP ${home.status}`);
assert.match(home.headers.get('content-type') ?? '', /text\/html/i);
const html = await home.text();
pass('Apex home page returns HTTP 200 HTML');
assert.match(
  html,
  /Powered by Araz Shirafkan\s*&amp;\s*Kimia Seifi|Powered by Araz Shirafkan\s*&\s*Kimia Seifi/,
);
assert.ok(html.indexOf('Powered by Araz Shirafkan') < html.lastIndexOf('</footer>'));
pass('Creator credit is present inside the footer');

const canonicalTag = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0] ?? '';
assert.ok(canonicalTag, 'Canonical link is missing');
const canonicalHref = canonicalTag.match(/href=["']([^"']+)["']/i)?.[1];
assert.ok(canonicalHref, 'Canonical href is missing');
assert.equal(new URL(canonicalHref).origin, origin);
assert.equal(new URL(canonicalHref).pathname, '/');
assert.doesNotMatch(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i);
assert.doesNotMatch(home.headers.get('x-robots-tag') ?? '', /noindex/i);
pass('Canonical URL points to the apex domain and the page is indexable');

const robotsResponse = await request(`${origin}/robots.txt`, { redirect: 'manual' });
assert.equal(robotsResponse.status, 200, `robots.txt returned HTTP ${robotsResponse.status}`);
const robots = await robotsResponse.text();
assert.match(robots, /^User-agent:\s*\*/im);
assert.doesNotMatch(robots, /^Disallow:\s*\/$/im);
assert.match(robots, /^Sitemap:\s*https:\/\/wanger\.uk\/sitemap\.xml\s*$/im);
pass('robots.txt allows crawling and points to the production sitemap');

const sitemapResponse = await request(`${origin}/sitemap.xml`, { redirect: 'manual' });
assert.equal(sitemapResponse.status, 200, `sitemap.xml returned HTTP ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
assert.match(sitemap, /<urlset|<sitemapindex/i);
assert.match(sitemap, /<loc>https:\/\/wanger\.uk\/?<\/loc>/i);
pass('sitemap.xml is reachable and includes the canonical home page');

const redirectPath = '/fa/products?source=production-smoke';
const wwwResponse = await request(`${wwwOrigin}${redirectPath}`, { redirect: 'manual' });
assert.equal(wwwResponse.status, 301, `www redirect returned HTTP ${wwwResponse.status}`);
const location = wwwResponse.headers.get('location');
assert.ok(location, 'www redirect has no Location header');
assert.equal(new URL(location).href, `${origin}${redirectPath}`);
pass('www returns HTTP 301 to apex and preserves path and query');

const persian = await request(`${origin}/fa/`, { redirect: 'manual' });
if (persian.status === 307) {
  const location = new URL(persian.headers.get('location') ?? '', origin);
  assert.equal(location.origin, origin, 'Persian route redirected outside the canonical host');
  assert.ok(
    ['/fa', '/fa/'].includes(location.pathname),
    'Persian route redirected to an unexpected path',
  );
  const resolvedPersian = await request(location.href, { redirect: 'manual' });
  assert.equal(
    resolvedPersian.status,
    200,
    `Persian home page destination returned HTTP ${resolvedPersian.status}`,
  );
} else {
  assert.equal(persian.status, 200, `Persian home page returned HTTP ${persian.status}`);
}
pass('Persian home route resolves to HTTP 200 on the canonical host');

const missing = await request(`${origin}/__wanger-production-smoke-404__`, { redirect: 'manual' });
assert.equal(missing.status, 404, `Unknown route returned HTTP ${missing.status}`);
pass('Unknown routes return HTTP 404');

const csp = home.headers.get('content-security-policy');
assert.ok(csp?.includes("default-src 'none'"), 'Strict Content-Security-Policy is missing');
assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
assert.equal(home.headers.get('x-frame-options'), 'DENY');
assert.match(home.headers.get('strict-transport-security') ?? '', /max-age=/i);
pass('Core security response headers are present');

console.log('\nProduction smoke test passed.');
