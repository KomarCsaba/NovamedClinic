'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { DoctorCard } from '@/components/doctors/doctor-card';
import { EmptyState } from '@/components/ui/empty-state';
import { languages } from '@/content/languages';
import { getAvailabilityTags } from '@/lib/doctors';
import { normalizeSearch } from '@/lib/utils';
import type { Doctor, Locale } from '@/types';

interface DoctorCatalogProps {
  doctors: Doctor[];
  specialties: Array<{ id: string; name: string }>;
  locale: Locale;
  bookingHrefByDoctor: Record<string, string>;
}

export function DoctorCatalog({
  doctors,
  specialties,
  locale,
  bookingHrefByDoctor,
}: DoctorCatalogProps) {
  const t = useTranslations('doctors');
  const common = useTranslations('common');
  const [query, setQuery] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');
  const [language, setLanguage] = useState('');
  const [availability, setAvailability] = useState('');

  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);
    return doctors.filter((doctor) => {
      if (specialtyId && !doctor.specialtyIds.includes(specialtyId)) return false;
      if (language && !doctor.languages.includes(language as Doctor['languages'][number])) return false;
      if (availability && !getAvailabilityTags(doctor).includes(availability as never)) return false;
      if (!normalized) return true;
      const specialtyNames = doctor.specialtyIds
        .map((id) => specialties.find((item) => item.id === id)?.name ?? '')
        .join(' ');
      return normalizeSearch(
        [
          doctor.name,
          doctor.title[locale],
          doctor.shortBio[locale],
          doctor.interests[locale].join(' '),
          specialtyNames,
        ].join(' '),
      ).includes(normalized);
    });
  }, [availability, doctors, language, locale, query, specialtyId, specialties]);

  const activeFilters = [
    specialtyId
      ? {
          key: 'specialty',
          label: specialties.find((item) => item.id === specialtyId)?.name ?? '',
          clear: () => setSpecialtyId(''),
        }
      : null,
    language
      ? {
          key: 'language',
          label: languages.find((item) => item.code === language)?.label[locale] ?? '',
          clear: () => setLanguage(''),
        }
      : null,
    availability
      ? {
          key: 'availability',
          label:
            availability === 'weekday'
              ? t('availabilityWeekday')
              : availability === 'weekend'
                ? t('availabilityWeekend')
                : t('availabilityEvening'),
          clear: () => setAvailability(''),
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  function resetAll() {
    setQuery('');
    setSpecialtyId('');
    setLanguage('');
    setAvailability('');
  }

  return (
    <div>
      <div className="rounded-3xl border border-line/80 bg-white p-4 shadow-card sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label htmlFor="doctor-search" className="field-label">
              {t('searchLabel')}
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
              />
              <input
                id="doctor-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('searchPlaceholder')}
                className="field-control pl-12"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="doctor-specialty" className="field-label">
                {t('specialtyFilter')}
              </label>
              <select
                id="doctor-specialty"
                className="field-control"
                value={specialtyId}
                onChange={(event) => setSpecialtyId(event.target.value)}
              >
                <option value="">{t('allSpecialties')}</option>
                {specialties.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="doctor-language" className="field-label">
                {t('languageFilter')}
              </label>
              <select
                id="doctor-language"
                className="field-control"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="">{t('allLanguages')}</option>
                {languages.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="doctor-availability" className="field-label">
                {t('availabilityFilter')}
              </label>
              <select
                id="doctor-availability"
                className="field-control"
                value={availability}
                onChange={(event) => setAvailability(event.target.value)}
              >
                <option value="">{t('allAvailability')}</option>
                <option value="weekday">{t('availabilityWeekday')}</option>
                <option value="weekend">{t('availabilityWeekend')}</option>
                <option value="evening">{t('availabilityEvening')}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
          <div className="flex flex-wrap items-center gap-2" aria-live="polite">
            <p className="text-sm font-semibold text-muted">
              {filtered.length === 1
                ? t('resultsCountOne')
                : t('resultsCount', { count: filtered.length })}
            </p>
            {activeFilters.length > 0 && (
              <span className="text-xs text-muted/70" aria-hidden="true">
                ·
              </span>
            )}
            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={filter.clear}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-tint px-3 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                aria-label={common('removeFilter', { filter: filter.label })}
              >
                {filter.label}
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetAll}
            disabled={!query && activeFilters.length === 0}
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-bold text-primary transition hover:bg-tint disabled:opacity-40"
          >
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
            {t('clearFilters')}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t('noResultsTitle')}
            description={t('noResultsText')}
            action={
              <button type="button" onClick={resetAll} className="button-secondary">
                {t('clearFilters')}
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              locale={locale}
              specialtyNames={doctor.specialtyIds
                .map((id) => specialties.find((item) => item.id === id)?.name ?? '')
                .filter(Boolean)}
              bookingHref={bookingHrefByDoctor[doctor.id] ?? `/${locale}/doctors/${doctor.slug}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
