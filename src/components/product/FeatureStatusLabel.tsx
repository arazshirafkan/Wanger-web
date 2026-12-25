import { useTranslation } from 'react-i18next';
import type { FeatureStatus } from '@/content/products';
import { cx } from '@/lib/cx';

const COLORS: Readonly<Record<FeatureStatus, string>> = {
  available: 'text-success-700',
  built: 'text-blue-700',
  'in-development': 'text-warning-800',
  planned: 'text-ink-muted',
};

/** The state of one feature, always in words so that it does not depend on colour. */
export function FeatureStatusLabel({ status }: { readonly status: FeatureStatus }) {
  const { t } = useTranslation();
  return (
    <span className={cx('mt-0.5 block text-xs font-semibold', COLORS[status])}>
      {t(`featureStatus.${status}`)}
    </span>
  );
}
