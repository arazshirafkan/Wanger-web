import { beforeAll, describe, expect, it } from 'vitest';
import { LANGUAGES } from '@/config/languages';
import type { SiteConfig } from '@/config/site';
import { products } from '@/content/products';
import { getI18n } from '@/i18n';
import type { TFunction } from 'i18next';
import { buildHeaders, buildRobots, buildSecurityTxt, buildSitemap } from './files';
import { applyHead, getHead, renderHead } from './head';
import { allPagePaths, getPageMeta } from './pages';

const preview: SiteConfig = {
  siteUrl: null,
  allowIndexing: false,
  contactEmail: null,
  securityEmail: null,
  platformDashboardUrl: null,
};
const production: SiteConfig = {
  ...preview,
  siteUrl: 'https://www.example.com',
  allowIndexing: true,
};

let t: Record<'en' | 'fa', TFunction>;
beforeAll(async () => {
  t = { en: (await getI18n('en')).t, fa: (await getI18n('fa')).t };
});

describe('page metadata', () => {
  it('gives every page a unique title and description', () => {
    const pages = LANGUAGES.flatMap((language) =>
      allPagePaths.map((path) => getPageMeta(path, language, t[language])),
    );
    expect(pages.every(({ kind }) => kind !== 'not-found')).toBe(true);
    expect(new Set(pages.map(({ title }) => title)).size).toBe(pages.length);
    expect(new Set(pages.map(({ description }) => description)).size).toBe(pages.length);
  });

  it.each(['/nope', '/products/nope', '/products/hub/extra', '/updates/nope', '/legal/nope'])(
    'treats %s as missing',
    (path) => {
      expect(getPageMeta(path, 'en', t.en).kind).toBe('not-found');
    },
  );
});

describe('document head', () => {
  it('blocks indexing and leaves out absolute URLs on previews', () => {
    const html = renderHead(getHead('/', 'en', t.en, preview));
    expect(html).toContain('content="noindex, nofollow"');
    expect(html).not.toContain('canonical');
    expect(html).not.toContain('og:image');
  });

  it('adds canonical and language alternates in production', () => {
    const html = renderHead(getHead('/about', 'fa', t.fa, production));
    expect(html).toContain('content="index, follow"');
    expect(html).toContain('rel="canonical" href="https://www.example.com/fa/about"');
    expect(html).toContain('hreflang="en" href="https://www.example.com/about"');
    expect(html).toContain('hreflang="x-default" href="https://www.example.com/about"');
    expect(html).toContain('https://www.example.com/images/social-fa.png');
  });

  it('describes only a product that people can use as software', () => {
    for (const { slug, features } of products) {
      const available = features.some(({ status }) => status === 'available');
      const head = renderHead(getHead(`/products/${slug}`, 'en', t.en, production));
      expect(head, slug).toContain(available ? '"SoftwareApplication"' : '"WebPage"');
    }
  });

  it('puts the product status in the description that search results show', () => {
    expect(getPageMeta('/products/couples', 'en', t.en).description).toMatch(
      /Status: In development\.$/,
    );
    expect(getPageMeta('/products/platform', 'fa', t.fa).description).toMatch(
      /وضعیت: در حال توسعه\.$/,
    );
  });

  it('never indexes a missing page', () => {
    const html = renderHead(getHead('/nope', 'en', t.en, production));
    expect(html).toContain('noindex');
    expect(html).not.toContain('canonical');
  });

  it('escapes text', () => {
    const html = renderHead({
      title: '</title><script>',
      tags: [
        { tag: 'meta', attributes: { content: '"><img>' } },
        { tag: 'script', attributes: { type: 'application/ld+json' }, text: '</script>' },
      ],
    });
    expect(html).not.toContain('</title><script>');
    expect(html).not.toContain('"><img>');
    expect(html).toContain('\\u003c/script>');
  });

  it('replaces the tags of the previous page', () => {
    applyHead(getHead('/', 'en', t.en, production));
    applyHead(getHead('/about', 'en', t.en, production));
    expect(document.title).toBe('About Wanger | Mission and principles');
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  });
});

describe('site files', () => {
  it('has a sitemap only in production', () => {
    expect(buildSitemap(preview)).toBeNull();
    expect(buildSitemap({ ...production, allowIndexing: false })).toBeNull();
    const sitemap = buildSitemap(production);
    expect(sitemap?.match(/<loc>/g)).toHaveLength(allPagePaths.length * LANGUAGES.length);
  });

  it('mentions the sitemap in robots.txt only in production', () => {
    expect(buildRobots(preview)).not.toContain('Sitemap');
    expect(buildRobots(production)).toContain('Sitemap: https://www.example.com/sitemap.xml');
  });

  it('writes security.txt only with a real address', () => {
    const now = new Date('2026-12-25T00:00:00Z');
    expect(buildSecurityTxt(production, now)).toBeNull();
    const file = buildSecurityTxt({ ...production, securityEmail: 'security@example.com' }, now);
    expect(file).toContain('Contact: mailto:security@example.com');
    expect(file).toContain('Expires: 2027-06-25T00:00:00.000Z');
  });

  it('sends a strict policy, and noindex only on previews', () => {
    expect(buildHeaders(preview)).toContain('X-Robots-Tag: noindex');
    const headers = buildHeaders(production);
    expect(headers).not.toContain('X-Robots-Tag');
    expect(headers).toContain("default-src 'none'");
    expect(headers).not.toContain('unsafe-');
  });
});
