import type { TFunction } from 'i18next';
import { PATHS, productPath, updatePath } from '@/config/routes';
import type { Language } from '@/config/languages';
import { cookiePolicy, privacyPolicy, termsOfService, type LegalDocument } from '@/content/legal';
import { findProduct, products, type Product } from '@/content/products';
import { findUpdate, updates, type Update } from '@/content/updates';

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly kind: 'website' | 'article' | 'product' | 'not-found';
  readonly product?: Product;
  readonly update?: Update;
}

const LEGAL_BY_PATH: Readonly<Record<string, LegalDocument>> = {
  [PATHS.privacy]: privacyPolicy,
  [PATHS.terms]: termsOfService,
  [PATHS.cookies]: cookiePolicy,
};

/** Every page that exists, without language prefix. Prerendering and the sitemap use this list. */
export const allPagePaths: readonly string[] = [
  ...Object.values(PATHS),
  ...products.map((product) => productPath(product.slug)),
  ...updates.map((update) => updatePath(update.slug)),
];

export function getPageMeta(path: string, language: Language, t: TFunction): PageMeta {
  const page = (title: string, description: string): PageMeta => ({
    title,
    description,
    kind: 'website',
  });

  switch (path) {
    case PATHS.home:
      return page(t('home.metaTitle'), t('home.metaDescription'));
    case PATHS.products:
      return page(t('products.metaTitle'), t('products.metaDescription'));
    case PATHS.platform:
      return page(t('platform.metaTitle'), t('platform.metaDescription'));
    case PATHS.about:
      return page(t('about.metaTitle'), t('about.metaDescription'));
    case PATHS.trust:
      return page(t('trust.metaTitle'), t('trust.metaDescription'));
    case PATHS.updates:
      return page(t('updates.metaTitle'), t('updates.metaDescription'));
    case PATHS.contact:
      return page(t('contact.metaTitle'), t('contact.metaDescription'));
  }

  const legal = LEGAL_BY_PATH[path];
  if (legal) {
    return page(
      t('legal.metaTitle', { title: legal.title[language] }),
      legal.description[language],
    );
  }

  const [, section, slug, ...rest] = path.split('/');
  if (rest.length === 0) {
    const product = section === 'products' ? findProduct(slug) : undefined;
    if (product) {
      return {
        title: t('product.metaTitle', {
          name: product.name,
          category: t(`category.${product.category}`),
        }),
        // Search results and link previews show this text alone, so it carries the status too.
        description: t('product.metaDescription', {
          summary: product.summary[language],
          status: t(`status.${product.status}`),
        }),
        kind: 'product',
        product,
      };
    }
    const update = section === 'updates' ? findUpdate(slug) : undefined;
    if (update) {
      return {
        title: t('updates.articleMetaTitle', { title: update.title[language] }),
        description: update.summary[language],
        kind: 'article',
        update,
      };
    }
  }

  return {
    title: t('notFound.metaTitle'),
    description: t('notFound.metaDescription'),
    kind: 'not-found',
  };
}
