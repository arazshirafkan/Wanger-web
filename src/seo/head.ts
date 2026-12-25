import type { TFunction } from 'i18next';
import { LANGUAGE_INFO, LANGUAGES, DEFAULT_LANGUAGE, type Language } from '@/config/languages';
import { localizePath } from '@/config/routes';
import type { SiteConfig } from '@/config/site';
import { getPageMeta, type PageMeta } from './pages';

export interface HeadTag {
  readonly tag: 'meta' | 'link' | 'script';
  readonly attributes: Readonly<Record<string, string>>;
  readonly text?: string;
}

export interface Head {
  readonly title: string;
  readonly tags: readonly HeadTag[];
}

/** Marks tags that belong to the current page and must be replaced on navigation. */
export const PAGE_TAG_ATTRIBUTE = 'data-page';

const meta = (attributes: Record<string, string>): HeadTag => ({ tag: 'meta', attributes });
const link = (attributes: Record<string, string>): HeadTag => ({ tag: 'link', attributes });

function getStructuredData(page: PageMeta, language: Language, url: string | null): object | null {
  const context = { '@context': 'https://schema.org', inLanguage: language };
  // Search engines may present an application as something to use. Only a product with a feature that
  // is available today is described as one; the others are ordinary pages.
  if (page.product?.features.some(({ status }) => status === 'available')) {
    return {
      ...context,
      '@type': 'SoftwareApplication',
      name: page.product.name,
      description: page.description,
      ...(url && { url }),
    };
  }
  if (page.update) {
    return {
      ...context,
      '@type': 'Article',
      headline: page.update.title[language],
      description: page.description,
      datePublished: page.update.date,
      ...(url && { url }),
    };
  }
  if (page.kind === 'not-found') return null;
  return {
    ...context,
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    isPartOf: { '@type': 'WebSite', name: 'Wanger' },
    ...(url && { url }),
  };
}

/**
 * Builds every page-specific head tag. The prerender step writes them into the HTML and the browser
 * applies the same list after navigation, so both always agree.
 */
export function getHead(path: string, language: Language, t: TFunction, site: SiteConfig): Head {
  const page = getPageMeta(path, language, t);
  const exists = page.kind !== 'not-found';
  const absolute = (value: string) => (site.siteUrl ? `${site.siteUrl}${value}` : null);
  const url = exists ? absolute(localizePath(path, language)) : null;
  const image = absolute(`/images/social-${language}.png`);
  const structuredData = getStructuredData(page, language, url);

  const tags: HeadTag[] = [
    meta({ name: 'description', content: page.description }),
    meta({
      name: 'robots',
      content: site.allowIndexing && exists ? 'index, follow' : 'noindex, nofollow',
    }),
    meta({ property: 'og:site_name', content: 'Wanger' }),
    meta({ property: 'og:type', content: page.kind === 'article' ? 'article' : 'website' }),
    meta({ property: 'og:title', content: page.title }),
    meta({ property: 'og:description', content: page.description }),
    meta({ property: 'og:locale', content: LANGUAGE_INFO[language].ogLocale }),
    ...LANGUAGES.filter((other) => other !== language).map((other) =>
      meta({ property: 'og:locale:alternate', content: LANGUAGE_INFO[other].ogLocale }),
    ),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
  ];

  // Canonical, alternate and image URLs must be absolute, so they wait for a real domain.
  if (url && image) {
    tags.push(
      link({ rel: 'canonical', href: url }),
      ...LANGUAGES.map((other) =>
        link({
          rel: 'alternate',
          hreflang: other,
          href: `${site.siteUrl ?? ''}${localizePath(path, other)}`,
        }),
      ),
      link({
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${site.siteUrl ?? ''}${localizePath(path, DEFAULT_LANGUAGE)}`,
      }),
      meta({ property: 'og:url', content: url }),
      meta({ property: 'og:image', content: image }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ property: 'og:image:alt', content: t('brand.message') }),
    );
  }

  if (structuredData) {
    tags.push({
      tag: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(structuredData),
    });
  }

  return { title: page.title, tags };
}

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function renderHead({ title, tags }: Head): string {
  const lines = tags.map(({ tag, attributes, text }) => {
    const rendered = Object.entries({ ...attributes, [PAGE_TAG_ATTRIBUTE]: '' })
      .map(([name, value]) => (value === '' ? name : `${name}="${escapeHtml(value)}"`))
      .join(' ');
    // In a script element only "<" can end the element early, so it is escaped as JSON.
    return tag === 'script'
      ? `<script ${rendered}>${(text ?? '').replaceAll('<', '\\u003c')}</script>`
      : `<${tag} ${rendered} />`;
  });
  return [`<title>${escapeHtml(title)}</title>`, ...lines].join('\n    ');
}

export function applyHead({ title, tags }: Head): void {
  document.title = title;
  document.head.querySelectorAll(`[${PAGE_TAG_ATTRIBUTE}]`).forEach((element) => {
    element.remove();
  });
  for (const { tag, attributes, text } of tags) {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    element.setAttribute(PAGE_TAG_ATTRIBUTE, '');
    if (text) element.textContent = text;
    document.head.append(element);
  }
}
