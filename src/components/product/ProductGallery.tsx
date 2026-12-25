import { Expand } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from '@/components/ui/Modal';
import type { Product, ProductImage } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';
import { ProductScreenshot } from './ProductScreenshot';

interface ProductGalleryProps {
  readonly product: Product;
  readonly image: ProductImage;
}

export function ProductGallery({ product, image }: ProductGalleryProps) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const [open, setOpen] = useState(false);
  return (
    <figure>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line"
      >
        <ProductScreenshot image={image} sizes="(min-width: 64rem) 46rem, 92vw" priority />
        <span className="absolute end-3 bottom-3 inline-flex items-center gap-2 rounded-md bg-navy-900 px-3 py-2 text-sm font-semibold text-on-navy group-hover:bg-blue-600">
          <Expand aria-hidden="true" className="size-4" />
          {t('common.enlarge')}
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-ink-muted">{localized(image.caption)}</figcaption>
      <Modal
        open={open}
        title={product.name}
        onClose={() => {
          setOpen(false);
        }}
      >
        <ProductScreenshot image={image} sizes="72rem" className="w-full" />
      </Modal>
    </figure>
  );
}
