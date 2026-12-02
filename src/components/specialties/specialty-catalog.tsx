'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SpecialtyCard } from '@/components/specialties/specialty-card';
import { EmptyState } from '@/components/ui/empty-state';
import { normalizeSearch } from '@/lib/utils';
import type { Locale, Specialty } from '@/types';

interface SpecialtyCatalogProps {
  specialties: Specialty[];
  locale: Locale;
  serviceCounts: Record<string, number>;
  doctorCounts: Record<string, number>;
}

export function SpecialtyCatalog({
  specialties,
  locale,
  serviceCounts,
  doctorCounts,
}: SpecialtyCatalogProps) {
  const t = useTranslations('specialties');
  const common = useTranslations('common');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);
    if (!normalized) return specialties;
    return specialties.filter((specialty) => {
      const searchable = normalizeSearch(
        [
          specialty.name[locale],
          specialty.name.hu,
          specialty.name.en,
          specialty.shortDescription[locale],
          specialty.tagline[locale],
        ].join(' '),
      );
      return searchable.includes(normalized);
    });
  }, [locale, query, specialties]);

  return (
    <div>
      <div className="mx-auto mb-9 max-w-2xl">
        <label htmlFor="specialty-search" className="field-label">
          {t('searchLabel')}
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
          />
          <input
            id="specialty-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="field-control !min-h-14 pl-12 text-base"
            aria-describedby="specialty-search-count"
          />
        </div>
        <p id="specialty-search-count" aria-live="polite" className="mt-2 text-sm text-muted">
          {filtered.length === 1
            ? common('resultsOne')
            : common('results', { count: filtered.length })}
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={t('noResults')}
          description={locale === 'hu' ? 'Próbáljon másik kifejezést.' : 'Try a different search term.'}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((specialty) => (
            <SpecialtyCard
              key={specialty.id}
              specialty={specialty}
              locale={locale}
              serviceCount={serviceCounts[specialty.id] ?? 0}
              doctorCount={doctorCounts[specialty.id] ?? 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
