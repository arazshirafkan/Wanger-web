import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { Alert } from '@/components/ui/Alert';
import { PageHeader } from '@/components/ui/PageHeader';
import { legalDocuments, type LegalDocument } from '@/content/legal';
import { useLanguage, useLocalized } from '@/i18n/useLanguage';
import { formatDate } from '@/lib/format';
import { Component as NotFoundPage } from './NotFoundPage';

function LegalText({ document }: { readonly document: LegalDocument }) {
  const { t } = useTranslation();
  const language = useLanguage();
  const localized = useLocalized();
  return (
    <>
      <PageHeader
        title={localized(document.title)}
        lead={localized(document.description)}
        after={
          <p className="mt-6 text-sm text-on-navy-muted">
            {t('legal.updated', { date: formatDate(document.updated, language) })}
          </p>
        }
      />
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-labelledby="legal-contents" className="lg:sticky lg:top-26 lg:self-start">
          <h2 id="legal-contents" className="text-sm font-semibold">
            {t('legal.contents')}
          </h2>
          <ul className="mt-2 text-sm">
            {document.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-block py-1.5 text-ink-muted hover:text-blue-600 hover:underline"
                >
                  {localized(section.heading)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-2xl space-y-10">
          <Alert tone="warning" title={t('legal.draftTitle')}>
            <p>{t('legal.draftBody')}</p>
          </Alert>
          <p>{t('legal.scope')}</p>
          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-3">
              <h2 className="text-xl">{localized(section.heading)}</h2>
              {localized(section.paragraphs).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function Component() {
  const { document: id } = useParams();
  const document = legalDocuments.find((entry) => entry.id === id);
  return document ? <LegalText document={document} /> : <NotFoundPage />;
}
