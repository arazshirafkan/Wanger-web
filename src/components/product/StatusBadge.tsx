import { useTranslation } from 'react-i18next';
import type { ProductStatus } from '@/content/products';
import { cx } from '@/lib/cx';

const STYLES: Readonly<Record<ProductStatus, string>> = {
  planned: 'border-line-strong bg-white text-ink-muted',
  'in-development': 'border-blue-100 bg-blue-100 text-blue-700',
  beta: 'border-warning-100 bg-warning-100 text-warning-800',
  live: 'border-success-100 bg-success-100 text-success-700',
  maintenance: 'border-warning-400 bg-white text-warning-800',
};

export function StatusBadge({ status }: { readonly status: ProductStatus }) {
  const { t } = useTranslation();
  return (
    <span
      className={cx(
        'inline-flex w-fit shrink-0 items-center rounded-sm border px-2 py-0.5 text-xs font-semibold whitespace-nowrap',
        STYLES[status],
      )}
    >
      {t(`status.${status}`)}
    </span>
  );
}
