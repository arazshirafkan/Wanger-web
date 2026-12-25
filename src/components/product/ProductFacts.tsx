import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { buttonStyles } from '@/components/ui/styles';
import { getProductUrl } from '@/config/destinations';
import type { Product } from '@/content/products';
import { useLanguage, useLocalized } from '@/i18n/useLanguage';
import { formatDate } from '@/lib/format';
import { StatusBadge } from './StatusBadge';

function Fact({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="border-t border-line py-3.5">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

export function ProductFacts({ product }: { readonly product: Product }) {
  const { t } = useTranslation();
  const language = useLanguage();
  const localized = useLocalized();
  const url = getProductUrl(product.id);
  // No public address, but features anyone can use: the product runs on the visitor's own computer.
  const installable = product.features.some(({ status }) => status === 'available');
  const separator = language === 'fa' ? '، ' : ', ';
  return (
    <section
      aria-labelledby="product-facts"
      className="rounded-lg border border-line bg-white p-6 shadow-raised"
    >
      <h2 id="product-facts" className="pb-4 text-lg">
        {t('product.facts')}
      </h2>
      <dl>
        <Fact label={t('status.label')}>
          <StatusBadge status={product.status} />
        </Fact>
        <Fact label={t('category.label')}>{t(`category.${product.category}`)}</Fact>
        <Fact label={t('product.interfaceLanguages')}>
          {product.languages.length > 0
            ? product.languages.map((code) => t(`languageName.${code}`)).join(separator)
            : t('product.noInterface')}
        </Fact>
        <Fact label={t('product.access')}>
          {url && product.accessLabel ? (
            <ExternalLink href={url} className={`${buttonStyles()} mt-1 w-full`}>
              {localized(product.accessLabel)}
            </ExternalLink>
          ) : (
            t(installable ? 'product.selfInstall' : 'product.noAccess')
          )}
        </Fact>
      </dl>
      <p className="border-t border-line pt-3.5 text-xs text-ink-muted">
        {t('common.lastVerified', { date: formatDate(product.lastVerified, language) })}
      </p>
    </section>
  );
}
