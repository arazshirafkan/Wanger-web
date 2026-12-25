import { useTranslation } from 'react-i18next';
import { products } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';
import { cx } from '@/lib/cx';

const PRODUCT_LAYERS = ['interface', 'signIn', 'server', 'database'] as const;

const SHARED_LAYERS = [
  { key: 'identity', state: 'identityState', style: 'border border-dashed border-line-strong' },
  { key: 'hub', state: 'hubState', style: 'border border-blue-600 bg-blue-100' },
  { key: 'standards', state: 'standardsState', style: 'bg-navy-900 text-on-navy' },
] as const;

/** Independent products stay apart; only the bars below them are, or will be, shared. */
export function ArchitectureDiagram() {
  const { t } = useTranslation();
  const localized = useLocalized();
  return (
    <figure>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {products.map(
          ({ id, name, stack }) =>
            stack && (
              <div key={id} className="rounded-md border border-line bg-white p-2">
                <p className="px-1.5 py-2 text-sm font-semibold">{name}</p>
                <dl className="space-y-1">
                  {PRODUCT_LAYERS.map((layer) => (
                    <div key={layer} className="min-h-19 rounded-sm bg-paper px-2.5 py-1.5">
                      <dt className="text-xs text-ink-muted">
                        {t(`architectureDiagram.${layer}`)}
                      </dt>
                      <dd className="text-sm leading-snug">{localized(stack[layer])}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ),
        )}
      </div>
      <p className="py-3 text-center text-sm text-ink-muted">
        {t('architectureDiagram.eachProduct')}
      </p>
      <ul className="space-y-2">
        {SHARED_LAYERS.map(({ key, state, style }) => (
          <li
            key={key}
            className={cx(
              'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-md px-4 py-3',
              style,
            )}
          >
            <span className="font-semibold">{t(`architectureDiagram.${key}`)}</span>
            <span className="text-sm">{t(`architectureDiagram.${state}`)}</span>
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">{t('architectureDiagram.caption')}</figcaption>
    </figure>
  );
}
