import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

interface SectionProps {
  readonly id?: string;
  readonly title: string;
  readonly lead?: ReactNode;
  readonly tone?: 'white' | 'paper';
  /** `split` puts the heading beside the content on wide screens. */
  readonly layout?: 'stack' | 'split';
  readonly children: ReactNode;
}

export function Section({
  id,
  title,
  lead,
  tone = 'white',
  layout = 'split',
  children,
}: SectionProps) {
  return (
    <section id={id} className={tone === 'paper' ? 'bg-paper' : undefined}>
      <div
        className={cx(
          'container-page grid gap-10 section-y',
          layout === 'split' && 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        )}
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl">{title}</h2>
          {lead && <div className="mt-4 text-ink-muted">{lead}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
