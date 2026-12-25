import { useTranslation } from 'react-i18next';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { textLinkStyles } from '@/components/ui/styles';
import { PATHS } from '@/config/routes';
import type { Product } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';

export function ProductResources({ product }: { readonly product: Product }) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { documentation, support, privacyPolicyUrl, repositoryUrl } = product;
  const links = [
    documentation && { url: documentation.url, label: localized(documentation.label) },
    support && { url: support.url, label: localized(support.label) },
    privacyPolicyUrl && { url: localized(privacyPolicyUrl), label: t('product.privacy') },
    repositoryUrl !== null && { url: repositoryUrl, label: t('product.source') },
  ].filter((link) => link !== null && link !== false);

  return (
    <section aria-labelledby="product-resources">
      <h2 id="product-resources" className="text-2xl">
        {t('product.resources')}
      </h2>
      {links.length > 0 ? (
        <ul className="mt-4">
          {links.map(({ url, label }) => (
            <li key={url} className="border-t border-line py-2.5">
              <ExternalLink href={url} className={textLinkStyles}>
                {label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-ink-muted">{t('product.noResources')}</p>
      )}
      {!support && (
        <p className="border-t border-line py-2.5">
          <ArrowLink to={PATHS.contact}>{t('product.generalContact')}</ArrowLink>
        </p>
      )}
    </section>
  );
}
