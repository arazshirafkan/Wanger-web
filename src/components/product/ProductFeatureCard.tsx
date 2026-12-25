import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { productPath } from '@/config/routes';
import type { Product, ProductImage } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';
import { ProductScreenshot } from './ProductScreenshot';
import { StatusBadge } from './StatusBadge';

interface ProductFeatureCardProps {
  readonly product: Product;
  readonly image: ProductImage;
}

/** Large card for a product that has a real screenshot. */
export function ProductFeatureCard({ product, image }: ProductFeatureCardProps) {
  const { t } = useTranslation();
  const localized = useLocalized();
  return (
    <article className="group relative overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-raised">
      <div className="aspect-[16/9] overflow-hidden border-b border-line bg-navy-900">
        <ProductScreenshot
          image={image}
          sizes="(min-width: 64rem) 38rem, 92vw"
          className="size-full object-cover object-top"
        />
      </div>
      <div className="space-y-3 p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
          <StatusBadge status={product.status} />
          <span>{t(`category.${product.category}`)}</span>
        </div>
        <h3 className="text-xl">
          <LocaleLink
            to={productPath(product.slug)}
            className="group-hover:text-blue-600 after:absolute after:inset-0"
          >
            {product.name}
          </LocaleLink>
        </h3>
        <p>{localized(product.summary)}</p>
        <p className="text-sm text-ink-muted">{localized(product.statusNote)}</p>
      </div>
    </article>
  );
}
