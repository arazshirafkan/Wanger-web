import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { buttonStyles } from '@/components/ui/styles';
import { PATHS } from '@/config/routes';

export function Component() {
  const { t } = useTranslation();
  return (
    <PageHeader
      title={t('notFound.title')}
      lead={t('notFound.body')}
      after={
        <div className="mt-8 flex flex-wrap gap-3 pb-24">
          <LocaleLink to={PATHS.home} className={buttonStyles()}>
            {t('notFound.home')}
          </LocaleLink>
          <LocaleLink to={PATHS.products} className={buttonStyles('onNavy')}>
            {t('notFound.products')}
          </LocaleLink>
        </div>
      }
    />
  );
}
