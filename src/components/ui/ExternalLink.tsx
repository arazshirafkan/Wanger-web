import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { toSafeExternalUrl } from '@/lib/url';

interface ExternalLinkProps {
  readonly href: string | null;
  readonly className?: string;
  readonly children: ReactNode;
}

/** Link to another site. Renders nothing when the address is missing or unsafe. */
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  const { t } = useTranslation();
  const url = toSafeExternalUrl(href);
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      <span>
        {children} <span className="sr-only">({t('common.opensInNewTab')})</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="size-[1.1em] shrink-0 icon-directional" />
    </a>
  );
}
