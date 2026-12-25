import { LANGUAGES } from '@/config/languages';
import { localizePath } from '@/config/routes';
import type { SiteConfig } from '@/config/site';
import { allPagePaths } from './pages';

/** The sitemap, or null while there is no production domain or the build must not be indexed. */
export function buildSitemap(site: SiteConfig): string | null {
  const { siteUrl, allowIndexing } = site;
  if (!siteUrl || !allowIndexing) return null;
  const urls = allPagePaths.flatMap((path) =>
    LANGUAGES.map((language) => {
      const alternates = LANGUAGES.map(
        (other) =>
          `    <xhtml:link rel="alternate" hreflang="${other}" href="${siteUrl}${localizePath(path, other)}" />`,
      );
      return [
        '  <url>',
        `    <loc>${siteUrl}${localizePath(path, language)}</loc>`,
        ...alternates,
        '  </url>',
      ].join('\n');
    }),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/**
 * Crawling stays allowed on previews on purpose: a crawler must be able to fetch a page to see its
 * noindex instruction. Blocking it here could leave bare URLs in search results.
 */
export function buildRobots(site: SiteConfig): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (site.siteUrl && site.allowIndexing) lines.push('', `Sitemap: ${site.siteUrl}/sitemap.xml`);
  else lines.unshift('# Preview build: every page is marked noindex.');
  return `${lines.join('\n')}\n`;
}

/** RFC 9116 security.txt. Needs a real mailbox and an absolute URL policy, otherwise null. */
export function buildSecurityTxt(site: SiteConfig, builtAt: Date): string | null {
  if (!site.securityEmail) return null;
  const expires = new Date(builtAt);
  expires.setUTCMonth(expires.getUTCMonth() + 6);
  const lines = [
    `Contact: mailto:${site.securityEmail}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: en, fa',
  ];
  if (site.siteUrl) {
    lines.push(
      `Canonical: ${site.siteUrl}/.well-known/security.txt`,
      `Policy: ${site.siteUrl}/trust#report`,
    );
  }
  return `${lines.join('\n')}\n`;
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

/** Cloudflare Pages `_headers` file. */
export function buildHeaders(site: SiteConfig): string {
  const lines = [
    '/*',
    `  Content-Security-Policy: ${CONTENT_SECURITY_POLICY}`,
    '  Strict-Transport-Security: max-age=31536000',
    '  X-Content-Type-Options: nosniff',
    '  X-Frame-Options: DENY',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Cross-Origin-Opener-Policy: same-origin',
    '  Cross-Origin-Resource-Policy: same-origin',
    '  Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=(), usb=()',
  ];
  if (!site.allowIndexing) lines.push('  X-Robots-Tag: noindex, nofollow');
  lines.push(
    '',
    '# File names contain a content hash, so they never change.',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
    '# Social networks and chat apps load the preview images from their own origin.',
    '/images/*',
    '  ! Cross-Origin-Resource-Policy',
    '  Cross-Origin-Resource-Policy: cross-origin',
    '  Cache-Control: public, max-age=86400',
    '',
  );
  return lines.join('\n');
}
