import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { PATHS, productPath } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { legalDocuments } from '@/content/legal';
import { products } from '@/content/products';
import { useLanguage, useLocalized } from '@/i18n/useLanguage';
import { formatYear } from '@/lib/format';
import { Wordmark } from './Wordmark';

const COPYRIGHT_YEAR = 2026;
const COMPANY_LINKS = ['platform', 'about', 'trust', 'updates', 'contact'] as const;

function FooterLink({ to, children }: { readonly to: string; readonly children: ReactNode }) {
  return (
    <li>
      <LocaleLink
        to={to}
        className="inline-block py-1.5 text-on-navy-muted transition-colors hover:text-white hover:underline"
      >
        {children}
      </LocaleLink>
    </li>
  );
}

function FooterGroup({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-normal">{title}</h2>
      <ul className="mt-3 text-sm">{children}</ul>
    </div>
  );
}

export function Footer() {
  const { t } = useTranslation();
  const language = useLanguage();
  const localized = useLocalized();
  return (
    <footer className="on-navy border-t border-navy-700 bg-navy-950 text-on-navy">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm text-on-navy-muted">{t('footer.about')}</p>
        </div>
        <FooterGroup title={t('footer.products')}>
          {products.map((product) => (
            <FooterLink key={product.id} to={productPath(product.slug)}>
              {product.name}
            </FooterLink>
          ))}
        </FooterGroup>
        <FooterGroup title={t('footer.company')}>
          {COMPANY_LINKS.map((item) => (
            <FooterLink key={item} to={PATHS[item]}>
              {t(`nav.${item}`)}
            </FooterLink>
          ))}
        </FooterGroup>
        <FooterGroup title={t('footer.legal')}>
          {legalDocuments.map((document) => (
            <FooterLink key={document.id} to={PATHS[document.id]}>
              {localized(document.title)}
            </FooterLink>
          ))}
        </FooterGroup>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-navy-800 py-6 text-xs text-on-navy-muted">
        <p>{t('footer.copyright', { year: formatYear(COPYRIGHT_YEAR, language) })}</p>
        {!siteConfig.allowIndexing && <p>{t('footer.preview')}</p>}
      </div>
      <div className="container-page border-t border-navy-800 py-3">
        <p
          dir="ltr"
          lang="en"
          className="text-left text-[0.6875rem] leading-5 text-on-navy-muted/70"
        >
          Powered by Araz Shirafkan &amp; Kimia Seifi
        </p>
      </div>
    </footer>
  );
}
