import { cx } from '@/lib/cx';

interface PrincipleListProps {
  readonly items: readonly { readonly title: string; readonly body: string }[];
  readonly columns?: 1 | 2;
}

/** A plain list of named principles, separated by rules instead of boxes. */
export function PrincipleList({ items, columns = 2 }: PrincipleListProps) {
  return (
    <ul className={cx('grid gap-x-12', columns === 2 && 'md:grid-cols-2')}>
      {items.map(({ title, body }) => (
        <li key={title} className="border-t border-line py-6">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 max-w-xl text-ink-muted">{body}</p>
        </li>
      ))}
    </ul>
  );
}
