import { useTranslation } from 'react-i18next';
import { ArchitectureDiagram } from '@/components/home/ArchitectureDiagram';
import { StatusBadge } from '@/components/product/StatusBadge';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { PrincipleList } from '@/components/ui/PrincipleList';
import { Section } from '@/components/ui/Section';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { textLinkStyles } from '@/components/ui/styles';
import { PATHS } from '@/config/routes';
import { siteConfig } from '@/config/site';
import { findProduct, type ProductStatus } from '@/content/products';

const INFRASTRUCTURE = ['replaceable', 'contracts', 'graceful', 'automation'] as const;
const IDENTITY = ['consent', 'protocol', 'session', 'authorization', 'exit'] as const;

/** `null` means the thing is simply true today and has no release stage. */
const SERVICES: readonly {
  readonly key: 'products' | 'platform' | 'identity' | 'api' | 'developers';
  readonly status: ProductStatus | null;
}[] = [
  { key: 'products', status: null },
  { key: 'platform', status: findProduct('platform')?.status ?? 'in-development' },
  { key: 'identity', status: 'in-development' },
  { key: 'api', status: 'in-development' },
  { key: 'developers', status: 'in-development' },
];

export function Component() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader title={t('platform.title')} lead={t('platform.lead')} />

      <Section title={t('platform.stateTitle')} layout="stack">
        <table className="block w-full border-b border-line text-start md:table">
          <caption className="sr-only">{t('platform.stateCaption')}</caption>
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr className="text-sm text-ink-muted">
              <th scope="col" className="py-3 pe-6 text-start font-semibold">
                {t('platform.stateService')}
              </th>
              <th scope="col" className="py-3 pe-6 text-start font-semibold">
                {t('platform.stateNow')}
              </th>
              <th scope="col" className="py-3 text-start font-semibold">
                {t('platform.stateDetail')}
              </th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {SERVICES.map(({ key, status }) => (
              <tr key={key} className="block border-t border-line py-4 md:table-row md:py-0">
                <th scope="row" className="block text-start md:table-cell md:py-5 md:pe-6">
                  {t(`platform.services.${key}.name`)}
                </th>
                <td className="block py-1.5 md:table-cell md:py-5 md:pe-6">
                  {status ? (
                    <StatusBadge status={status} />
                  ) : (
                    <span className="text-xs font-semibold text-success-700">
                      {t('common.implemented')}
                    </span>
                  )}
                </td>
                <td className="block text-ink-muted md:table-cell md:py-5">
                  {t(`platform.services.${key}.detail`)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section
        title={t('platform.independenceTitle')}
        lead={<p>{t('platform.independenceBody')}</p>}
        tone="paper"
      >
        <ArchitectureDiagram />
      </Section>

      <Section title={t('platform.infrastructureTitle')}>
        <PrincipleList
          items={INFRASTRUCTURE.map((key) => ({
            title: t(`platform.infrastructure.${key}.title`),
            body: t(`platform.infrastructure.${key}.body`),
          }))}
        />
      </Section>

      <Section
        title={t('platform.identityTitle')}
        lead={<p>{t('platform.identityBody')}</p>}
        tone="paper"
      >
        <ul className="border-b border-line">
          {IDENTITY.map((key) => (
            <li key={key} className="border-t border-line py-4">
              {t(`platform.identity.${key}`)}
            </li>
          ))}
        </ul>
        {siteConfig.platformDashboardUrl ? (
          <div className="mt-6">
            <ExternalLink href={siteConfig.platformDashboardUrl} className={textLinkStyles}>
              {t('platform.accountLink')}
            </ExternalLink>
          </div>
        ) : null}
      </Section>

      <Section title={t('platform.securityTitle')}>
        <p className="text-lg">{t('platform.securityBody')}</p>
        <h3 className="mt-12 text-xl">{t('platform.scaleTitle')}</h3>
        <p className="mt-3 text-ink-muted">{t('platform.scaleBody')}</p>
        <div className="mt-8">
          <ArrowLink to={PATHS.products}>{t('platform.cta')}</ArrowLink>
        </div>
      </Section>
    </>
  );
}
