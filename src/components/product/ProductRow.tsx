import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { productPath } from '@/config/routes';
import type { Product } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';
import { StatusBadge } from './StatusBadge';

interface ProductRowProps {
  readonly product: Product;
  readonly headingLevel?: 2 | 3;
}

/** One line of the product directory. The whole row is clickable through the heading link. */
export function ProductRow({ product, headingLevel = 3 }: ProductRowProps) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const Heading = `h${headingLevel}` as const;
  return (
    <li className="group relative grid gap-x-8 gap-y-3 border-t border-line py-7 transition-colors hover:bg-paper md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] md:items-start md:px-4">
      <div className="space-y-2">
        <Heading className="text-xl">
          <LocaleLink
            to={productPath(product.slug)}
            className="group-hover:text-blue-600 after:absolute after:inset-0"
          >
            {product.name}
          </LocaleLink>
        </Heading>
        <p className="text-sm text-ink-muted">{t(`category.${product.category}`)}</p>
      </div>
      <div className="space-y-3">
        <p>{localized(product.summary)}</p>
        <div className="flex flex-col items-start gap-x-3 gap-y-2 text-sm text-ink-muted sm:flex-row">
          <StatusBadge status={product.status} />
          <span>{localized(product.statusNote)}</span>
        </div>
      </div>
      <ArrowRight
        aria-hidden="true"
        className="mt-1.5 hidden size-5 icon-directional text-line-strong group-hover:text-blue-600 md:block"
      />
    </li>
  );
}
