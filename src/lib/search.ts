import type { Product, ProductCategory, ProductStatus } from '@/content/products';
import type { Language } from '@/config/languages';

export interface ProductFilters {
  readonly query: string;
  readonly category: ProductCategory | 'all';
  readonly status: ProductStatus | 'all';
}

/** Makes Arabic and Persian forms of the same letter equal and ignores half-spaces. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک')
    .replaceAll('\u200c', ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function filterProducts(
  products: readonly Product[],
  { query, category, status }: ProductFilters,
  language: Language,
): readonly Product[] {
  const words = normalizeText(query).split(' ').filter(Boolean);
  return products.filter((product) => {
    if (category !== 'all' && product.category !== category) return false;
    if (status !== 'all' && product.status !== status) return false;
    const text = normalizeText(
      [
        product.name,
        product.summary[language],
        ...product.features.map((feature) => feature.title[language]),
      ].join(' '),
    );
    return words.every((word) => text.includes(word));
  });
}
