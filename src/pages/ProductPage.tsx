import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { FeatureStatusLabel } from '@/components/product/FeatureStatusLabel';
import { ProductFacts } from '@/components/product/ProductFacts';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductResources } from '@/components/product/ProductResources';
import { Alert } from '@/components/ui/Alert';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { PageHeader } from '@/components/ui/PageHeader';
import { PATHS, productPath } from '@/config/routes';
import { findProduct, products, type Product } from '@/content/products';
import { useLocalized } from '@/i18n/useLanguage';
import { Component as NotFoundPage } from './NotFoundPage';

function Block({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items }: { readonly items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1.5 ps-5 marker:text-line-strong">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProductDetails({ product }: { readonly product: Product }) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const limitations = localized(product.limitations);
  const architecture = localized(product.architecture);
  return (
    <>
      <PageHeader
        title={product.name}
        lead={localized(product.summary)}
        before={
          <Breadcrumb
            parent={{ to: PATHS.products, label: t('nav.products') }}
            current={product.name}
          />
        }
      />
      {/* The warning comes before the access link in reading order and on small screens. */}
      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <Alert tone="warning" title={t('common.important')} headingLevel={2}>
          <p>{localized(product.statusNote)}</p>
          <BulletList items={limitations} />
        </Alert>
        <div className="lg:row-span-2">
          <div className="lg:sticky lg:top-26">
            <ProductFacts product={product} />
          </div>
        </div>
        <div className="min-w-0 space-y-14">
          {product.image && <ProductGallery product={product} image={product.image} />}
          <Block title={t('product.overview')}>
            <p className="max-w-2xl text-lg">{localized(product.overview)}</p>
          </Block>
          <Block title={t('product.purpose')}>
            <p className="max-w-2xl">{localized(product.purpose)}</p>
          </Block>
          <Block title={t('product.features')}>
            {product.features.length > 0 ? (
              <>
                <p className="text-ink-muted">{t('product.featuresNote')}</p>
                <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <div key={feature.title.en} className="border-t border-line py-5">
                      <dt>
                        <span className="block font-semibold">{localized(feature.title)}</span>
                        <FeatureStatusLabel status={feature.status} />
                      </dt>
                      <dd className="mt-1.5 text-ink-muted">{localized(feature.description)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="text-ink-muted">{t('product.noFeatures')}</p>
            )}
          </Block>
          {architecture.length > 0 && (
            <Block title={t('product.architecture')}>
              <BulletList items={architecture} />
            </Block>
          )}
          <ProductResources product={product} />
        </div>
      </div>
      <section className="bg-paper">
        <div className="container-page py-14">
          <h2 className="text-xl">{t('product.other')}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
            {products
              .filter((other) => other.id !== product.id)
              .map((other) => (
                <li key={other.id}>
                  <LocaleLink
                    to={productPath(other.slug)}
                    className="inline-block py-2 font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-700"
                  >
                    {other.name}
                  </LocaleLink>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function Component() {
  const product = findProduct(useParams().slug);
  // The key resets the image dialog when moving from one product to another.
  return product ? <ProductDetails key={product.id} product={product} /> : <NotFoundPage />;
}
