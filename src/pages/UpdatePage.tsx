import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageHeader } from '@/components/ui/PageHeader';
import { PATHS, productPath } from '@/config/routes';
import { products } from '@/content/products';
import { findUpdate, type Update } from '@/content/updates';
import { useLanguage, useLocalized } from '@/i18n/useLanguage';
import { formatDate } from '@/lib/format';
import { Component as NotFoundPage } from './NotFoundPage';

function UpdateArticle({ update }: { readonly update: Update }) {
  const { t } = useTranslation();
  const language = useLanguage();
  const localized = useLocalized();
  const product = products.find(({ id }) => id === update.productId);
  return (
    <article>
      <PageHeader
        title={localized(update.title)}
        lead={localized(update.summary)}
        before={
          <Breadcrumb
            parent={{ to: PATHS.updates, label: t('nav.updates') }}
            current={t(`updates.type.${update.type}`)}
          />
        }
        after={
          <p className="mt-6 text-sm text-on-navy-muted">
            <span className="sr-only">{t('common.published')} </span>
            <time dateTime={update.date}>{formatDate(update.date, language)}</time>
          </p>
        }
      />
      <div className="container-page py-12 md:py-16">
        <div className="max-w-2xl space-y-10">
          {update.sections.map((section) => (
            <section key={section.heading?.en ?? 'intro'} className="space-y-4">
              {section.heading && <h2 className="text-xl">{localized(section.heading)}</h2>}
              {localized(section.paragraphs).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
            <ArrowLink to={PATHS.updates}>{t('updates.back')}</ArrowLink>
            {product && (
              <p>
                <span className="text-ink-muted">{t('updates.related')}: </span>
                <ArrowLink to={productPath(product.slug)}>{product.name}</ArrowLink>
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Component() {
  const update = findUpdate(useParams().slug);
  return update ? <UpdateArticle update={update} /> : <NotFoundPage />;
}
