import { cx } from '@/lib/cx';

const BUTTON_VARIANTS = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'border border-line-strong text-ink hover:border-ink hover:bg-paper',
  onNavy: 'border border-navy-600 text-on-navy hover:border-on-navy-muted hover:bg-navy-800',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

/** Shared by buttons and by links that look like buttons. */
export function buttonStyles(variant: ButtonVariant = 'primary'): string {
  return cx(
    'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5',
    'text-sm font-semibold transition-colors',
    BUTTON_VARIANTS[variant],
  );
}

/** Text link that stands on its own line. The padding keeps the touch target large enough. */
export const textLinkStyles =
  'inline-flex items-center gap-1.5 py-1.5 font-semibold text-blue-600 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-current';

export const textLinkOnNavyStyles =
  'inline-flex items-center gap-1.5 py-1.5 font-semibold text-blue-300 underline decoration-navy-600 underline-offset-4 transition-colors hover:text-white hover:decoration-current';
