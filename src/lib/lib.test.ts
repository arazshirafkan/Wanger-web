import { describe, expect, it } from 'vitest';
import { localizePath, parsePath } from '@/config/routes';
import { readSiteConfig } from '@/config/site';
import { products } from '@/content/products';
import { buildMailtoUrl, toEmailAddress } from './email';
import { formatDate, formatNumber, formatYear } from './format';
import { filterProducts, normalizeText } from './search';
import { toSafeExternalUrl, toSiteOrigin } from './url';

describe('toSafeExternalUrl', () => {
  it('accepts public https addresses', () => {
    expect(toSafeExternalUrl('https://example.com/a?b=1')).toBe('https://example.com/a?b=1');
  });

  it.each([
    null,
    undefined,
    '',
    'not a url',
    '/relative',
    'http://example.com',
    'javascript:alert(1)',
    'data:text/html,x',
    'https://user:secret@example.com',
    'https://localhost/',
    'https://127.0.0.1/',
    'https://10.0.0.5/',
    'https://172.20.0.1/',
    'https://192.168.1.1/',
    'https://[::1]/',
    'https://service.internal/',
    'https://intranet/',
  ])('rejects %s', (value) => {
    expect(toSafeExternalUrl(value)).toBeNull();
  });
});

describe('toSiteOrigin', () => {
  it('accepts an origin with or without a final slash', () => {
    expect(toSiteOrigin('https://www.example.com')).toBe('https://www.example.com');
    expect(toSiteOrigin('https://www.example.com/')).toBe('https://www.example.com');
  });

  it('rejects anything with a path or query', () => {
    expect(toSiteOrigin('https://example.com/site')).toBeNull();
    expect(toSiteOrigin('https://example.com/?a')).toBeNull();
  });
});

describe('readSiteConfig', () => {
  it('is a safe preview when nothing is set', () => {
    expect(readSiteConfig({})).toEqual({
      siteUrl: null,
      allowIndexing: false,
      contactEmail: null,
      securityEmail: null,
      platformDashboardUrl: null,
    });
  });

  it('stops on a wrong value instead of ignoring it', () => {
    expect(() => readSiteConfig({ VITE_SITE_URL: 'http://example.com' })).toThrow('VITE_SITE_URL');
    expect(() => readSiteConfig({ VITE_CONTACT_EMAIL: 'nobody' })).toThrow('VITE_CONTACT_EMAIL');
  });

  it('refuses indexing without a site address', () => {
    expect(() => readSiteConfig({ VITE_ALLOW_INDEXING: 'true' })).toThrow('VITE_SITE_URL');
  });
});

describe('email', () => {
  it('accepts one plain mailbox', () => {
    expect(toEmailAddress(' hello@example.com ')).toBe('hello@example.com');
  });

  it.each([
    'a@b',
    'a@b.com,c@d.com',
    'a@b.com?bcc=x@y.z',
    'a b@c.com',
    'a%0A@b.com',
    'a#b@c.com',
    'a/b@c.com',
  ])('rejects %s', (value) => {
    expect(toEmailAddress(value)).toBeNull();
  });

  it('encodes the subject and body so they cannot add headers', () => {
    const url = buildMailtoUrl('a@example.com', 'Hi&bcc=x@y.z', 'line 1\nسلام');
    expect(url).not.toContain('&bcc=');
    expect(new URL(url).searchParams.get('subject')).toBe('Hi&bcc=x@y.z');
    expect(new URL(url).searchParams.get('body')).toBe('line 1\r\nسلام');
  });

  it('keeps the subject on one line and survives half an emoji', () => {
    const url = new URL(buildMailtoUrl('a@example.com', 'a\r\nBcc: x', 'cut \ud83d'));
    expect(url.searchParams.get('subject')).toBe('a Bcc: x');
    expect(url.searchParams.get('body')).toBe('cut \ufffd');
  });
});

describe('formatting', () => {
  it('uses the calendar and digits of each language', () => {
    expect(formatDate('2026-12-25', 'en')).toBe('25 December 2026');
    expect(formatDate('2026-12-25', 'fa')).toBe('۴ دی ۱۴۰۵');
    expect(formatNumber(1234, 'en')).toBe('1,234');
    expect(formatNumber(1234, 'fa')).toBe('۱٬۲۳۴');
    expect(formatYear(2026, 'fa')).toBe('۲۰۲۶');
  });
});

describe('localized paths', () => {
  it.each([
    ['/', '/fa'],
    ['/products/hub', '/fa/products/hub'],
  ])('%s and %s are the same page', (path, persianPath) => {
    expect(localizePath(path, 'en')).toBe(path);
    expect(localizePath(path, 'fa')).toBe(persianPath);
    expect(parsePath(path)).toEqual({ language: 'en', path });
    expect(parsePath(persianPath)).toEqual({ language: 'fa', path });
    expect(parsePath(`${persianPath}/`)).toEqual({ language: 'fa', path });
  });

  it('does not mistake a word that starts with "fa" for Persian', () => {
    expect(parsePath('/fact').language).toBe('en');
  });
});

describe('product search', () => {
  const all = { query: '', category: 'all', status: 'all' } as const;
  const slugs = (filters: Partial<Parameters<typeof filterProducts>[1]>, language: 'en' | 'fa') =>
    filterProducts(products, { ...all, ...filters }, language).map(({ slug }) => slug);

  it('returns everything without filters', () => {
    expect(slugs({}, 'en')).toHaveLength(products.length);
  });

  it('matches every word, in any case', () => {
    expect(slugs({ query: 'MEDICATION reminders' }, 'en')).toEqual(['medtrack']);
    expect(slugs({ query: 'medication unicorn' }, 'en')).toEqual([]);
  });

  it('searches the current language and accepts Arabic keyboard letters', () => {
    expect(slugs({ query: 'دارويي' }, 'fa')).toEqual(['medtrack']);
    expect(normalizeText('  كتاب\u200cها ')).toBe('کتاب ها');
  });

  it('combines category and status', () => {
    const infrastructure = slugs({ category: 'infrastructure', status: 'in-development' }, 'en');
    expect(infrastructure).toEqual(['hub', 'platform']);
    expect(slugs({ category: 'health', status: 'planned' }, 'en')).toEqual([]);
  });
});
