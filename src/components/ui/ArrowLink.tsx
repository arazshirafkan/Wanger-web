import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { LocaleLink } from './LocaleLink';
import { textLinkOnNavyStyles, textLinkStyles } from './styles';

interface ArrowLinkProps {
  readonly to: string;
  readonly onNavy?: boolean;
  readonly children: ReactNode;
}

export function ArrowLink({ to, onNavy = false, children }: ArrowLinkProps) {
  return (
    <LocaleLink to={to} className={onNavy ? textLinkOnNavyStyles : textLinkStyles}>
      {children}
      <ArrowRight aria-hidden="true" className="size-[1.1em] shrink-0 icon-directional" />
    </LocaleLink>
  );
}
