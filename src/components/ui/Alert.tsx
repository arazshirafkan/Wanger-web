import { CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

const TONES = {
  info: { Icon: Info, box: 'border-blue-600 bg-blue-100', icon: 'text-blue-700' },
  warning: {
    Icon: TriangleAlert,
    box: 'border-warning-400 bg-warning-100',
    icon: 'text-warning-800',
  },
  success: {
    Icon: CircleCheck,
    box: 'border-success-700 bg-success-100',
    icon: 'text-success-700',
  },
} as const;

interface AlertProps {
  readonly tone?: keyof typeof TONES;
  readonly title: string;
  readonly headingLevel?: 2 | 3;
  /** Set when the alert appears in response to an action, so it is announced. */
  readonly live?: boolean;
  readonly children: ReactNode;
}

export function Alert({ tone = 'info', title, headingLevel, live = false, children }: AlertProps) {
  const { Icon, box, icon } = TONES[tone];
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'p';
  return (
    <div role={live ? 'status' : undefined} className={cx('rounded-md border-s-4 p-5', box)}>
      <div className="flex gap-3">
        <Icon aria-hidden="true" className={cx('mt-0.5 size-5 shrink-0', icon)} />
        <div className="min-w-0 space-y-2 text-sm">
          <Title className="font-semibold">{title}</Title>
          {children}
        </div>
      </div>
    </div>
  );
}
