import { useTranslation } from 'react-i18next';
import { Alert } from '@/components/ui/Alert';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { EmailLink } from '@/components/ui/EmailLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { PrincipleList } from '@/components/ui/PrincipleList';
import { Section } from '@/components/ui/Section';
import { textLinkStyles } from '@/components/ui/styles';
import { WEBSITE_ISSUES_URL } from '@/config/repository';
import { PATHS } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { legalDocuments } from '@/content/legal';
import { useLocalized } from '@/i18n/useLanguage';

const PRIVACY = ['minimum', 'consent', 'control'] as const;
const ARCHITECTURE = ['server', 'secrets', 'least', 'logs'] as const;
const REPORT_STEPS = ['describe', 'protect', 'wait'] as const;

function ReportChannel({ email }: { readonly email: string | null }) {
  const { t } = useTranslation();
  if (email) {
    return (
      <p className="mt-6 text-lg">
        {t('trust.reportEmail')} <EmailLink email={email} />
      </p>
    );
  }
  return (
    <div className="mt-6">
      <Alert title={t('trust.reportPendingTitle')} headingLevel={3}>
        <p>{t('trust.reportPendingBody')}</p>
        <ExternalLink href={WEBSITE_ISSUES_URL} className={textLinkStyles}>
          {t('trust.reportPendingLink')}
        </ExternalLink>
      </Alert>
    </div>
  );
}

export function Component() {
  const { t } = useTranslation();
  const localized = useLocalized();
  return (
    <>
      <PageHeader title={t('trust.title')} lead={t('trust.lead')} />
      <Section title={t('trust.privacyTitle')}>
        <PrincipleList
          columns={1}
          items={PRIVACY.map((key) => ({
            title: t(`trust.privacy.${key}.title`),
            body: t(`trust.privacy.${key}.body`),
          }))}
        />
      </Section>
      <Section title={t('trust.dataTitle')} tone="paper">
        <p className="text-lg">{t('trust.dataBody')}</p>
        <div className="mt-6">
          <ArrowLink to={PATHS.products}>{t('trust.dataLink')}</ArrowLink>
        </div>
      </Section>
      <Section title={t('trust.architectureTitle')}>
        <p className="mb-6 text-ink-muted">{t('trust.architectureNote')}</p>
        <ul className="border-b border-line">
          {ARCHITECTURE.map((key) => (
            <li key={key} className="border-t border-line py-4">
              {t(`trust.architecture.${key}`)}
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-xl">{t('trust.developmentTitle')}</h3>
        <p className="mt-3 text-ink-muted">{t('trust.developmentBody')}</p>
        <h3 className="mt-10 text-xl">{t('trust.websiteTitle')}</h3>
        <p className="mt-3 text-ink-muted">{t('trust.websiteBody')}</p>
        <h3 className="mt-10 text-xl">{t('trust.certificationTitle')}</h3>
        <p className="mt-3 text-ink-muted">{t('trust.certificationBody')}</p>
      </Section>
      <Section id="report" title={t('trust.reportTitle')} tone="paper">
        <ol className="list-decimal space-y-3 ps-6 text-lg marker:font-semibold marker:text-blue-600 lang-fa:list-[persian]">
          {REPORT_STEPS.map((key) => (
            <li key={key} className="ps-2">
              {t(`trust.reportSteps.${key}`)}
            </li>
          ))}
        </ol>
        <ReportChannel email={siteConfig.securityEmail} />
      </Section>
      <Section title={t('trust.legalTitle')}>
        <ul>
          {legalDocuments.map((document) => (
            <li key={document.id}>
              <ArrowLink to={PATHS[document.id]}>{localized(document.title)}</ArrowLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
