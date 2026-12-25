import type { Page } from '@playwright/test';
import { expect, FIXTURE_URL, pageUrls, test } from './fixtures';
import { PREVIEW_PORT } from './ports';

const SITE = 'https://www.example.com';
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}`;

const attribute = (page: Page, selector: string, name: string) =>
  page.locator(selector).getAttribute(name);

test('every page has its own title, description, canonical link and alternates', async ({
  request,
  page,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const url of pageUrls) {
    // Parsed without scripts: this is what a crawler receives.
    const html = await (await request.get(`${FIXTURE_URL}${url}`)).text();
    await page.setContent(
      html.replace(
        /<script type="module"[\s\S]*?<\/script>|<link rel="(modulepreload|preload|stylesheet)[^>]*>/g,
        '',
      ),
    );
    titles.add(await page.title());
    descriptions.add((await attribute(page, 'meta[name="description"]', 'content')) ?? '');

    const persian = url === '/fa' || url.startsWith('/fa/');
    const english = persian ? url.slice(3) || '/' : url;
    const other = english === '/' ? '/fa' : `/fa${english}`;
    expect(await attribute(page, 'html', 'lang'), url).toBe(persian ? 'fa' : 'en');
    expect(await attribute(page, 'html', 'dir'), url).toBe(persian ? 'rtl' : 'ltr');
    expect(await attribute(page, 'link[rel="canonical"]', 'href'), url).toBe(`${SITE}${url}`);
    expect(await attribute(page, '[hreflang="en"][rel]', 'href'), url).toBe(`${SITE}${english}`);
    expect(await attribute(page, '[hreflang="fa"][rel]', 'href'), url).toBe(`${SITE}${other}`);
    expect(await attribute(page, '[hreflang="x-default"]', 'href')).toBe(`${SITE}${english}`);
    expect(await attribute(page, 'meta[name="robots"]', 'content')).toBe('index, follow');
    expect(await attribute(page, 'meta[property="og:url"]', 'content')).toBe(`${SITE}${url}`);
    expect(await attribute(page, 'meta[property="og:image"]', 'content')).toBe(
      `${SITE}/images/social-${persian ? 'fa' : 'en'}.png`,
    );
    const data: unknown = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? '',
    );
    expect(data, url).toMatchObject({ '@context': 'https://schema.org' });
  }
  expect(titles.size).toBe(pageUrls.length);
  expect(descriptions.size).toBe(pageUrls.length);
});

test('the sitemap is valid XML and lists exactly the pages that exist', async ({
  request,
  page,
}) => {
  const response = await request.get(`${FIXTURE_URL}/sitemap.xml`);
  expect(response.headers()['content-type']).toBe('application/xml');
  const { valid, urls } = await page.evaluate(
    (xml) => {
      const document = new DOMParser().parseFromString(xml, 'application/xml');
      return {
        valid: document.querySelector('parsererror') === null,
        urls: [...document.querySelectorAll('loc')].map((loc) => loc.textContent),
      };
    },
    await response.text(),
  );
  expect(valid).toBe(true);
  expect(urls.toSorted()).toEqual(pageUrls.map((url) => `${SITE}${url}`).toSorted());
  for (const url of urls) {
    const answer = await request.get(url.replace(SITE, FIXTURE_URL), { maxRedirects: 0 });
    expect(answer.status(), url).toBe(200);
  }
  const robots = await (await request.get(`${FIXTURE_URL}/robots.txt`)).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test('previews stay out of search engines and name no domain', async ({ request }) => {
  for (const file of ['/sitemap.xml', '/.well-known/security.txt']) {
    expect((await request.get(`${PREVIEW_URL}${file}`)).status(), file).toBe(404);
  }
  for (const url of pageUrls) {
    const response = await request.get(`${PREVIEW_URL}${url}`);
    expect(response.headers()['x-robots-tag'], url).toBe('noindex, nofollow');
    const html = await response.text();
    expect(html, url).toContain('content="noindex, nofollow"');
    expect(html, url).not.toMatch(/rel="canonical"|og:url|og:image|wanger\.com|example\.com/);
  }
});

test('production is indexable and publishes security.txt', async ({ request }) => {
  const home = await request.get(FIXTURE_URL);
  expect(home.headers()).not.toHaveProperty('x-robots-tag');
  const missing = await request.get(`${FIXTURE_URL}/nope`);
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('content="noindex, nofollow"');
  const text = await (await request.get(`${FIXTURE_URL}/.well-known/security.txt`)).text();
  expect(text).toContain('Contact: mailto:security@example.com');
  const expires = /^Expires: (.+)$/m.exec(text)?.[1] ?? '';
  expect(Date.parse(expires)).toBeGreaterThan(Date.now());
});

test('every internal link and anchor leads somewhere', async ({ request }) => {
  const pages = new Map<string, string>();
  for (const url of pageUrls)
    pages.set(url, await (await request.get(`${PREVIEW_URL}${url}`)).text());
  for (const [url, html] of pages) {
    for (const [, href = ''] of html.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
      const [path, hash] = href.split('#');
      const target = pages.get(path || url);
      expect(target, `${url} links to ${href}`).toBeDefined();
      if (hash) expect(target, `${url} links to ${href}`).toContain(`id="${hash}"`);
    }
  }
});

test('home, directory and product page agree on every product', async ({ page }) => {
  for (const [prefix, home] of [
    ['', '/'],
    ['/fa', '/fa'],
  ] as const) {
    await page.goto(`${PREVIEW_URL}${prefix}/products`);
    const rows = await page.getByRole('main').locator('ul > li').all();
    expect(rows).toHaveLength(6);
    const listed = await Promise.all(
      rows.map(async (row) => ({
        url: (await row.getByRole('link').getAttribute('href')) ?? '',
        text: await row.innerText(),
      })),
    );
    await page.goto(`${PREVIEW_URL}${home}`);
    // The hero graphic comes first; the cards and rows with the notes follow.
    const hero = page.getByRole('main').locator('section').first();
    const homeText = await page.getByRole('main').innerText();
    const heroTexts = new Map<string, string>();
    for (const { url } of listed) {
      heroTexts.set(url, await hero.locator(`a[href="${url}"]`).innerText());
    }

    for (const { url, text } of listed) {
      await page.goto(`${PREVIEW_URL}${url}`);
      const facts = page.locator('section[aria-labelledby="product-facts"]');
      const status = await facts.locator('dd').first().innerText();
      const note = await page.getByRole('main').locator('h2 + p').first().innerText();
      expect(text, url).toContain(status);
      expect(text, url).toContain(note);
      expect(heroTexts.get(url), url).toContain(status);
      if (!url.endsWith('/platform')) expect(homeText, url).toContain(note);
      const description = await attribute(page, 'meta[name="description"]', 'content');
      expect(description, url).toContain(status);
      expect(await attribute(page, 'meta[property="og:description"]', 'content')).toBe(description);
    }
  }
});

test('nothing offers Couples or MedTrack for use', async ({ request }) => {
  for (const url of pageUrls) {
    const html = await (await request.get(`${PREVIEW_URL}${url}`)).text();
    for (const [, href = ''] of html.matchAll(
      /<a [^>]*?href="(https?:[^"]*(?:couples|medtrack|t\.me)[^"]*)"/gi,
    )) {
      // Source code, documentation and the published privacy notice are the only outside links.
      expect(href, url).toMatch(/^https:\/\/github\.com\/|\/privacy\.html$/);
    }
  }
});
