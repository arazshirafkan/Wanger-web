import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { localizePath, PATHS } from '@/config/routes';
import { useLanguage } from '@/i18n/useLanguage';
import { cx } from '@/lib/cx';
import { LanguageSwitch } from './LanguageSwitch';
import { Wordmark } from './Wordmark';

const NAV_ITEMS = ['products', 'platform', 'about', 'trust', 'updates', 'contact'] as const;

export function Header() {
  const { t } = useTranslation();
  const language = useLanguage();
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so following a link closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenedOn(null);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="on-navy sticky top-0 z-20 border-b border-navy-700 bg-navy-900 text-on-navy">
      <div className="container-page flex min-h-18 flex-wrap items-center gap-x-4 lg:flex-nowrap lg:gap-x-8">
        <LocaleLink
          to={PATHS.home}
          aria-label={t('nav.home')}
          className="inline-flex min-h-11 items-center"
        >
          <Wordmark />
        </LocaleLink>

        <div className="ms-auto flex items-center gap-2 lg:order-last lg:ms-0">
          <LanguageSwitch />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => {
              setOpenedOn(open ? null : pathname);
            }}
            className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-navy-800 lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="main-navigation"
          aria-label={t('nav.main')}
          className={cx(
            'max-h-[calc(100dvh-4.5rem)] w-full overflow-y-auto pb-6 lg:ms-auto lg:block lg:w-auto lg:overflow-visible lg:pb-0',
            !open && 'hidden',
          )}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-x-6">
            {NAV_ITEMS.map((item) => (
              <li key={item} className="border-t border-navy-700 lg:border-0">
                <NavLink
                  to={localizePath(PATHS[item], language)}
                  className={({ isActive }) =>
                    cx(
                      'flex min-h-12 items-center text-base transition-colors hover:text-white lg:min-h-18 lg:border-b-2 lg:text-sm',
                      isActive
                        ? 'font-semibold text-white lg:border-blue-300'
                        : 'text-on-navy-muted lg:border-transparent',
                    )
                  }
                >
                  {t(`nav.${item}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
