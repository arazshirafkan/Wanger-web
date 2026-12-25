import { useTranslation } from 'react-i18next';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { PrincipleList } from '@/components/ui/PrincipleList';
import { Section } from '@/components/ui/Section';
import { PATHS } from '@/config/routes';

const PHILOSOPHY = ['honest', 'durable', 'careful', 'assist'] as const;
const PRINCIPLES = ['choice', 'data', 'language', 'cost'] as const;

export function Component() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader title={t('about.title')} lead={t('about.lead')} />
      <div className="container-page grid gap-14 section-y lg:grid-cols-2 lg:gap-20">
        {(['mission', 'vision'] as const).map((key) => (
          <section key={key} className="border-t-2 border-blue-600 pt-6">
            <h2 className="text-2xl">{t(`about.${key}Title`)}</h2>
            <p className="mt-4 text-lg text-ink-muted">{t(`about.${key}Body`)}</p>
          </section>
        ))}
      </div>
      <Section title={t('about.philosophyTitle')} tone="paper">
        <PrincipleList
          items={PHILOSOPHY.map((key) => ({
            title: t(`about.philosophy.${key}.title`),
            body: t(`about.philosophy.${key}.body`),
          }))}
        />
      </Section>
      <Section title={t('about.principlesTitle')}>
        <ul className="border-b border-line">
          {PRINCIPLES.map((key) => (
            <li key={key} className="border-t border-line py-5 text-xl font-semibold">
              {t(`about.principles.${key}`)}
            </li>
          ))}
        </ul>
      </Section>
      <Section title={t('about.directionTitle')} tone="paper">
        <p className="text-lg">{t('about.directionBody')}</p>
        <div className="mt-6">
          <ArrowLink to={PATHS.platform}>{t('about.directionLink')}</ArrowLink>
        </div>
      </Section>
    </>
  );
}
