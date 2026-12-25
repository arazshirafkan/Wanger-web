import { useTranslation } from 'react-i18next';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { updatePath } from '@/config/routes';
import type { Update } from '@/content/updates';
import { useLanguage, useLocalized } from '@/i18n/useLanguage';
import { formatDate } from '@/lib/format';

interface UpdateListProps {
  readonly updates: readonly Update[];
  readonly headingLevel?: 2 | 3;
}

export function UpdateList({ updates, headingLevel = 3 }: UpdateListProps) {
  const { t } = useTranslation();
  const language = useLanguage();
  const localized = useLocalized();
  const Heading = `h${headingLevel}` as const;
  return (
    <ul className="border-b border-line">
      {updates.map((update) => (
        <li
          key={update.slug}
          className="group relative grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
        >
          <div className="text-sm text-ink-muted">
            <p>{t(`updates.type.${update.type}`)}</p>
            <time dateTime={update.date}>{formatDate(update.date, language)}</time>
          </div>
          <div>
            <Heading className="text-lg">
              <LocaleLink
                to={updatePath(update.slug)}
                className="group-hover:text-blue-600 group-hover:underline after:absolute after:inset-0"
              >
                {localized(update.title)}
              </LocaleLink>
            </Heading>
            <p className="mt-1.5 max-w-2xl text-ink-muted">{localized(update.summary)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
