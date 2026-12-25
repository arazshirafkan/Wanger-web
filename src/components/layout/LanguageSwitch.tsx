import { Languages } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { LANGUAGE_INFO, type Language } from '@/config/languages';
import { localizePath, parsePath } from '@/config/routes';
import { saveLanguagePreference } from '@/i18n/preference';
import { useLanguage } from '@/i18n/useLanguage';

/** Opens the same page in the other language and remembers the choice. */
export function LanguageSwitch() {
  const { pathname } = useLocation();
  const target: Language = useLanguage() === 'en' ? 'fa' : 'en';
  return (
    <Link
      to={localizePath(parsePath(pathname).path, target)}
      hrefLang={target}
      lang={target}
      onClick={() => {
        saveLanguagePreference(target);
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-navy-600 px-3 text-sm font-semibold transition-colors hover:border-on-navy-muted hover:bg-navy-800"
    >
      <Languages aria-hidden="true" className="size-4" />
      {LANGUAGE_INFO[target].nativeName}
    </Link>
  );
}
