import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProductRow } from '@/components/product/ProductRow';
import { StatusBadge } from '@/components/product/StatusBadge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Field } from '@/components/ui/Field';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { PRODUCT_CATEGORIES, PRODUCT_STATUSES, products } from '@/content/products';
import { useLanguage } from '@/i18n/useLanguage';
import { formatNumber } from '@/lib/format';
import { filterProducts, type ProductFilters } from '@/lib/search';

const NO_FILTERS: ProductFilters = { query: '', category: 'all', status: 'all' };

export function Component() {
  const { t } = useTranslation();
  const language = useLanguage();
  const [filters, setFilters] = useState(NO_FILTERS);
  const results = filterProducts(products, filters, language);

  return (
    <>
      <PageHeader title={t('products.title')} lead={t('products.lead')} />
      <div className="container-page py-12 md:py-16">
        <search className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
          <Field label={t('products.search')}>
            {(control) => (
              <input
                {...control}
                type="search"
                autoComplete="off"
                maxLength={80}
                value={filters.query}
                placeholder={t('products.searchPlaceholder')}
                onChange={(event) => {
                  setFilters({ ...filters, query: event.target.value });
                }}
              />
            )}
          </Field>
          <Field label={t('products.filterCategory')}>
            {(control) => (
              <select
                {...control}
                value={filters.category}
                onChange={(event) => {
                  const category = PRODUCT_CATEGORIES.find((c) => c === event.target.value);
                  setFilters({ ...filters, category: category ?? 'all' });
                }}
              >
                <option value="all">{t('products.all')}</option>
                {PRODUCT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {t(`category.${category}`)}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={t('products.filterStatus')}>
            {(control) => (
              <select
                {...control}
                value={filters.status}
                onChange={(event) => {
                  const status = PRODUCT_STATUSES.find((s) => s === event.target.value);
                  setFilters({ ...filters, status: status ?? 'all' });
                }}
              >
                <option value="all">{t('products.all')}</option>
                {PRODUCT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {t(`status.${status}`)}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </search>

        <p role="status" className="mt-8 mb-3 text-sm text-ink-muted">
          {t('products.count', {
            count: results.length,
            formatted: formatNumber(results.length, language),
          })}
        </p>
        {results.length > 0 ? (
          <ul className="border-b border-line">
            {results.map((product) => (
              <ProductRow key={product.id} product={product} headingLevel={2} />
            ))}
          </ul>
        ) : (
          <EmptyState
            title={t('products.emptyTitle')}
            body={t('products.emptyBody')}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setFilters(NO_FILTERS);
                }}
              >
                {t('products.clear')}
              </Button>
            }
          />
        )}
      </div>
      <Section title={t('products.statusGuideTitle')} tone="paper">
        <dl className="border-b border-line">
          {PRODUCT_STATUSES.map((status) => (
            <div
              key={status}
              className="grid gap-2 border-t border-line py-4 sm:grid-cols-[11rem_1fr] sm:items-baseline"
            >
              <dt>
                <StatusBadge status={status} />
              </dt>
              <dd>{t(`products.statusGuide.${status}`)}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
