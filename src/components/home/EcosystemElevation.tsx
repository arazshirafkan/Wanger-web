import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { productPath } from '@/config/routes';
import { getReleaseStage, products, RELEASE_STAGE_COUNT } from '@/content/products';
import { useLanguage } from '@/i18n/useLanguage';
import { cx } from '@/lib/cx';
import { formatNumber } from '@/lib/format';

const STAGES = Array.from({ length: RELEASE_STAGE_COUNT }, (_, index) => index + 1);

/**
 * The hero graphic, drawn from the product registry: separate columns on one shared ground line.
 * Each column is as tall as the product's release stage. Small screens show the same data as rows.
 */
export function EcosystemElevation() {
  const { t } = useTranslation();
  const language = useLanguage();
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
        <h2 className="font-semibold tracking-normal">{t('home.elevationTitle')}</h2>
        <p className="hidden text-on-navy-muted lg:block">{t('home.elevationHint')}</p>
      </div>
      <ul className="mt-6 grid lg:grid-cols-6 lg:gap-x-3">
        {products.map((product) => {
          const stage = getReleaseStage(product.status);
          return (
            <li key={product.id}>
              <LocaleLink
                to={productPath(product.slug)}
                className="group flex flex-col gap-3 border-t border-navy-700 py-4 lg:border-t-0 lg:py-0"
              >
                <div
                  aria-hidden="true"
                  className="order-2 flex gap-1 lg:order-1 lg:flex-col-reverse lg:border-b-2 lg:border-on-navy lg:pb-1"
                >
                  {STAGES.map((step) => (
                    <span
                      key={step}
                      className={cx(
                        'h-1.5 flex-1 rounded-sm transition-colors lg:h-11 lg:flex-none',
                        step > stage && 'bg-navy-800 lg:bg-navy-800/50',
                        step === stage && 'bg-blue-300 group-hover:bg-white',
                        step < stage && 'bg-blue-600',
                      )}
                    />
                  ))}
                </div>
                <div className="order-1 flex items-baseline justify-between gap-4 lg:order-2 lg:block lg:pt-1">
                  <span className="font-semibold group-hover:underline">{product.name}</span>
                  <span className="text-sm whitespace-nowrap text-on-navy-muted lg:mt-0.5 lg:block">
                    {t(`status.${product.status}`)}
                  </span>
                </div>
                <span className="sr-only">
                  {t('status.stage', {
                    stage: formatNumber(stage, language),
                    total: formatNumber(RELEASE_STAGE_COUNT, language),
                  })}
                </span>
              </LocaleLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
