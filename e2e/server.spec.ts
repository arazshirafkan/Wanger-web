import { request, type IncomingHttpHeaders } from 'node:http';
import { brotliDecompressSync } from 'node:zlib';
import { expect, test } from '@playwright/test';
import { PREVIEW_PORT } from './ports';

interface Answer {
  readonly status: number;
  readonly headers: IncomingHttpHeaders;
  readonly body: Buffer;
}

/** Sends the path exactly as written. Browsers and fetch() would clean it up first. */
function send(path: string, method = 'GET', headers: Record<string, string> = {}): Promise<Answer> {
  return new Promise((resolve, reject) => {
    request({ host: '127.0.0.1', port: PREVIEW_PORT, path, method, headers }, (response) => {
      const chunks: Buffer[] = [];
      response.on('data', (chunk: Buffer) => chunks.push(chunk));
      response.on('end', () => {
        const { statusCode = 0, headers: received } = response;
        resolve({ status: statusCode, headers: received, body: Buffer.concat(chunks) });
      });
    })
      .on('error', reject)
      .end();
  });
}

for (const path of [
  '/../package.json',
  '/..%2fpackage.json',
  '/%2e%2e/package.json',
  '/%2e%2e%2f%2e%2e%2fetc/passwd',
  '/assets/../../package.json',
  '/%252e%252e%252fpackage.json',
  '//package.json',
  '/_headers',
  '/%5fheaders',
  '/./_headers',
]) {
  test(`${path} does not expose a file`, async () => {
    const { status, body } = await send(path);
    expect(status).toBe(404);
    expect(body.toString()).not.toMatch(/"devDependencies"|root:|Permissions-Policy/);
  });
}

for (const path of ['/%', '/%zz', '/%E0%A4%A', '/a%00.html', '/..%5cpackage.json', '/a%0d%0ab']) {
  test(`${path} is a bad request`, async () => {
    const { status, headers } = await send(path);
    expect(status).toBe(400);
    expect(headers['x-content-type-options']).toBe('nosniff');
  });
}

for (const [path, target] of [
  ['/about/', '/about'],
  ['/fa/', '/fa'],
  ['/about.html', '/about'],
  ['/index.html', '/'],
  ['/about/?a=1', '/about?a=1'],
  ['//example.com/', '/example.com'],
] as const) {
  test(`${path} redirects to ${target}`, async () => {
    const { status, headers } = await send(path);
    expect(status).toBe(308);
    expect(headers.location).toBe(target);
  });
}

test('unknown addresses get the nearest error page, never the home page', async () => {
  for (const [path, language] of [
    ['/nope', 'en'],
    ['/products/nope/deeper', 'en'],
    ['/fa/nope', 'fa'],
    ['/fa/products/nope/deeper', 'fa'],
  ] as const) {
    const { status, body } = await send(path);
    expect(status, path).toBe(404);
    expect(body.toString(), path).toContain(`<html lang="${language}"`);
    expect(body.toString(), path).toContain('noindex');
  }
});

test('HEAD answers like GET, without a body', async () => {
  const get = await send('/about');
  const head = await send('/about', 'HEAD');
  expect(head.status).toBe(200);
  expect(head.body).toHaveLength(0);
  expect(head.headers['content-length']).toBe(String(get.body.length));
  expect(head.headers['content-type']).toBe(get.headers['content-type']);
});

test('other methods are refused', async () => {
  for (const method of ['POST', 'PUT', 'DELETE', 'OPTIONS']) {
    const { status, headers } = await send('/', method);
    expect(status, method).toBe(405);
    expect(headers.allow).toBe('GET, HEAD');
  }
});

test('content types, compression and caching are right', async () => {
  const page = await send('/', 'GET', { 'Accept-Encoding': 'gzip, br' });
  expect(page.headers['content-type']).toBe('text/html; charset=utf-8');
  expect(page.headers['content-encoding']).toBe('br');
  expect(page.headers.vary).toBe('Accept-Encoding');
  const html = brotliDecompressSync(page.body).toString();
  expect(html).toBe((await send('/')).body.toString());
  expect((await send('/', 'GET', { 'Accept-Encoding': 'br;q=0' })).headers).not.toHaveProperty(
    'content-encoding',
  );

  const script = /src="(\/assets\/[^"]+\.js)"/.exec(html)?.[1] ?? '';
  const font = /href="(\/assets\/[^"]+\.woff2)"/.exec(html)?.[1] ?? '';
  for (const [path, type] of [
    [script, 'text/javascript; charset=utf-8'],
    [font, 'font/woff2'],
  ] as const) {
    const { status, headers } = await send(path);
    expect(status, path).toBe(200);
    expect(headers['content-type'], path).toBe(type);
    expect(headers['cache-control'], path).toContain('immutable');
  }
  expect((await send('/images/social-en.png')).headers['content-type']).toBe('image/png');
  expect((await send('/favicon.svg')).headers['content-type']).toBe('image/svg+xml');
  expect((await send('/assets/missing.js')).headers).not.toHaveProperty('cache-control');
});

test('every answer carries the security headers', async () => {
  for (const path of ['/', '/fa/contact', '/nope', '/robots.txt']) {
    const { headers } = await send(path);
    expect(headers, path).toMatchObject({
      'strict-transport-security': 'max-age=31536000',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'cross-origin-opener-policy': 'same-origin',
      'cross-origin-resource-policy': 'same-origin',
      'x-robots-tag': 'noindex, nofollow',
    });
    expect(headers['permissions-policy'], path).toContain('camera=()');
    const policy = String(headers['content-security-policy']);
    expect(policy, path).toContain("default-src 'none'");
    expect(policy, path).toContain("frame-ancestors 'none'");
    expect(policy, path).not.toMatch(/unsafe-|\*|https?:/);
  }
  // Other sites show the social preview images.
  const image = await send('/images/social-en.png');
  expect(image.headers['cross-origin-resource-policy']).toBe('cross-origin');
});
