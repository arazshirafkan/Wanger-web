import { useTranslation } from 'react-i18next';
import { ContactForm } from '@/components/ContactForm';
import { Alert } from '@/components/ui/Alert';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { textLinkStyles } from '@/components/ui/styles';
import { PATHS } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { products } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';

export function Component() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { contactEmail } = siteConfig;
  return (
    <>
      <PageHeader title={t('contact.title')} lead={t('contact.lead')} />
      <Section title={t('contact.generalTitle')}>
        {contactEmail ? (
          <ContactForm email={contactEmail} />
        ) : (
          <Alert title={t('contact.unavailableTitle')} headingLevel={3}>
            <p>{t('contact.unavailableBody')}</p>
          </Alert>
        )}
      </Section>
      <Section
        title={t('contact.productTitle')}
        lead={<p>{t('contact.productBody')}</p>}
        tone="paper"
      >
        <ul className="border-b border-line">
          {products.map(
            ({ id, name, support }) =>
              support && (
                <li
                  key={id}
                  className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-4"
                >
                  <span className="font-semibold">{name}</span>
                  <ExternalLink href={support.url} className={textLinkStyles}>
                    {localized(support.label)}
                  </ExternalLink>
                </li>
              ),
          )}
        </ul>
      </Section>
      <Section title={t('contact.securityTitle')}>
        <p className="text-lg">{t('contact.securityBody')}</p>
        <div className="mt-4">
          <ArrowLink to={`${PATHS.trust}#report`}>{t('contact.securityLink')}</ArrowLink>
        </div>
      </Section>
    </>
  );
}
