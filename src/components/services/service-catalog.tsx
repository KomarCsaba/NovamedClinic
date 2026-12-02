'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ServiceCard } from '@/components/services/service-card';
import { EmptyState } from '@/components/ui/empty-state';
import { normalizeSearch } from '@/lib/utils';
import type { Locale, Service } from '@/types';

export interface SpecialtyOption {
  id: string;
  name: string;
}

interface ServiceCatalogProps {
  services: Service[];
  specialties: SpecialtyOption[];
  locale: Locale;
}

export function ServiceCatalog({ services, specialties, locale }: ServiceCatalogProps) {
  const t = useTranslations('services');
  const common = useTranslations('common');
  const [query, setQuery] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');

  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);
    return services.filter((service) => {
      if (specialtyId && service.specialtyId !== specialtyId) return false;
      if (!normalized) return true;
      const specialty = specialties.find((item) => item.id === service.specialtyId);
      const searchable = normalizeSearch(
        [service.title[locale], service.description[locale], specialty?.name ?? ''].join(' '),
      );
      return searchable.includes(normalized);
    });
  }, [locale, query, services, specialtyId, specialties]);

  const active = Boolean(query || specialtyId);

  function reset() {
    setQuery('');
    setSpecialtyId('');
  }

  return (
    <div>
      <div className="rounded-3xl border border-line/80 bg-white p-4 shadow-card sm:p-5">
        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr_auto] md:items-end">
          <div>
            <label htmlFor="service-search" className="field-label">
              {t('searchLabel')}
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
              />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('searchPlaceholder')}
                className="field-control pl-12"
              />
            </div>
          </div>
          <div>
            <label htmlFor="service-specialty" className="field-label">
              {t('specialtyFilter')}
            </label>
            <select
              id="service-specialty"
              className="field-control"
              value={specialtyId}
              onChange={(event) => setSpecialtyId(event.target.value)}
            >
              <option value="">{t('allSpecialties')}</option>
              {specialties.map((specialty) => (
                <option key={specialty.id} value={specialty.id}>
                  {specialty.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={reset}
            className="button-ghost !min-h-12 border border-line text-sm"
            disabled={!active}
          >
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
            {common('resetFilters')}
          </button>
        </div>
        <p aria-live="polite" className="mt-4 text-sm font-semibold text-muted">
          {filtered.length === 1
            ? t('resultsCountOne')
            : t('resultsCount', { count: filtered.length })}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t('noResultsTitle')}
            description={t('noResultsText')}
            action={
              <button type="button" onClick={reset} className="button-secondary">
                {common('resetFilters')}
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              locale={locale}
              specialtyName={
                specialties.find((item) => item.id === service.specialtyId)?.name ?? ''
              }
              doctorCount={service.doctorIds.length}
            />
          ))}
        </div>
      )}
    </div>
  );
}
