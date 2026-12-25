import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { UpdateList } from '@/components/UpdateList';
import { UPDATE_TYPES, updates, type UpdateType } from '@/content/updates';

const FILTERS = ['all', ...UPDATE_TYPES] as const;

export function Component() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<UpdateType | 'all'>('all');
  const visible = updates.filter((update) => filter === 'all' || update.type === filter);
  return (
    <>
      <PageHeader title={t('updates.title')} lead={t('updates.lead')} />
      <div className="container-page py-12 md:py-16">
        <fieldset className="mb-10">
          <legend className="mb-3 text-sm font-semibold">{t('updates.filter')}</legend>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((value) => (
              <label
                key={value}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line-strong px-4 text-sm font-semibold transition-colors hover:bg-paper has-checked:border-navy-900 has-checked:bg-navy-900 has-checked:text-on-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue-600"
              >
                <input
                  type="radio"
                  name="update-type"
                  value={value}
                  checked={filter === value}
                  onChange={() => {
                    setFilter(value);
                  }}
                  className="sr-only"
                />
                {value === 'all' ? t('updates.all') : t(`updates.type.${value}`)}
              </label>
            ))}
          </div>
        </fieldset>
        {visible.length > 0 ? (
          <UpdateList updates={visible} headingLevel={2} />
        ) : (
          <EmptyState title={t('updates.emptyTitle')} body={t('updates.emptyBody')} />
        )}
      </div>
    </>
  );
}
