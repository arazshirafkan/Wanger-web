import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import { localizePath } from '@/config/routes';
import { useLanguage } from '@/i18n/useLanguage';

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & {
  /** Path without language prefix, optionally with a #hash. */
  readonly to: string;
};

/** Internal link that keeps the visitor in the current language. */
export function LocaleLink({ to, ...props }: LocaleLinkProps) {
  return <Link to={localizePath(to, useLanguage())} {...props} />;
}
