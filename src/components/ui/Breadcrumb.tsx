import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LocaleLink } from './LocaleLink';

interface BreadcrumbProps {
  readonly parent: { readonly to: string; readonly label: string };
  readonly current: string;
}

export function Breadcrumb({ parent, current }: BreadcrumbProps) {
  const { t } = useTranslation();
  return (
    <nav aria-label={t('nav.breadcrumb')} className="mb-6 text-sm text-on-navy-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <LocaleLink
            to={parent.to}
            className="inline-block py-1 underline underline-offset-4 hover:text-white"
          >
            {parent.label}
          </LocaleLink>
        </li>
        <li className="flex items-center gap-2" aria-current="page">
          <ChevronRight aria-hidden="true" className="size-4 icon-directional" />
          {current}
        </li>
      </ol>
    </nav>
  );
}
