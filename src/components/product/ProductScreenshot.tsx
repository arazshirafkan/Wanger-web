import type { ProductImage } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';

const WIDTHS = [640, 1280, 1920] as const;

interface ProductScreenshotProps {
  readonly image: ProductImage;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
}

export function ProductScreenshot({
  image,
  sizes,
  priority = false,
  className,
}: ProductScreenshotProps) {
  const localized = useLocalized();
  const base = `/images/products/${localized(image.name)}`;
  return (
    <img
      src={`${base}-1280.webp`}
      srcSet={WIDTHS.map((width) => `${base}-${width}.webp ${width}w`).join(', ')}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={localized(image.alt)}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}
