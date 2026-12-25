import type { ReactNode } from 'react';

interface PageHeaderProps {
  readonly title: string;
  readonly lead?: string;
  readonly before?: ReactNode;
  readonly after?: ReactNode;
}

export function PageHeader({ title, lead, before, after }: PageHeaderProps) {
  return (
    <div className="on-navy bg-navy-900 text-on-navy">
      <div className="container-page py-14 md:py-20">
        {before}
        <h1 className="max-w-4xl text-3xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-on-navy-muted">{lead}</p>}
        {after}
      </div>
    </div>
  );
}
