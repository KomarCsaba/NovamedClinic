'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpDown, CalendarDays, Clock3, Search, SlidersHorizontal } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDuration } from '@/lib/format';
import { normalizeSearch } from '@/lib/utils';
import type { Locale, Service } from '@/types';

type SortMode = 'specialty' | 'price-asc' | 'price-desc' | 'duration';

interface PriceListProps {
  services: Service[];
  specialties: Array<{ id: string; name: string }>;
  locale: Locale;
}

export function PriceList({ services, specialties, locale }: PriceListProps) {
  const t = useTranslations('prices');
  const common = useTranslations('common');
  const [query, setQuery] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');
  const [sort, setSort] = useState<SortMode>('specialty');

  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);
    const result = services.filter((service) => {
      if (specialtyId && service.specialtyId !== specialtyId) return false;
      if (!normalized) return true;
      const specialtyName = specialties.find((item) => item.id === service.specialtyId)?.name ?? '';
      return normalizeSearch(`${service.title[locale]} ${service.description[locale]} ${specialtyName}`).includes(
        normalized,
      );
    });
    if (sort === 'price-asc') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...result].sort((a, b) => b.price - a.price);
    if (sort === 'duration') return [...result].sort((a, b) => a.durationMinutes - b.durationMinutes);
    return result;
  }, [locale, query, services, sort, specialtyId, specialties]);

  const groups = useMemo(() => {
    return specialties
      .map((specialty) => ({
        specialty,
        items: filtered.filter((service) => service.specialtyId === specialty.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered, specialties]);

  const active = query || specialtyId || sort !== 'specialty';

  function reset() {
    setQuery('');
    setSpecialtyId('');
    setSort('specialty');
  }

  return (
    <div>
      <div className="rounded-3xl border border-line/80 bg-white p-4 shadow-card sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label htmlFor="price-search" className="field-label">
              {t('searchLabel')}
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
              />
              <input
                id="price-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('searchPlaceholder')}
                className="field-control pl-12"
              />
            </div>
          </div>
          <div>
            <label htmlFor="price-specialty" className="field-label">
              {t('specialtyFilter')}
            </label>
            <select
              id="price-specialty"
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
          <div>
            <label htmlFor="price-sort" className="field-label">
              {t('sortLabel')}
            </label>
            <div className="relative">
              <ArrowUpDown
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
              />
              <select
                id="price-sort"
                className="field-control pl-11"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortMode)}
              >
                <option value="specialty">{t('sortDefault')}</option>
                <option value="price-asc">{t('sortPriceAsc')}</option>
                <option value="price-desc">{t('sortPriceDesc')}</option>
                <option value="duration">{t('sortDuration')}</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            disabled={!active}
            className="button-ghost !min-h-12 border border-line text-sm"
          >
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
            {common('resetFilters')}
          </button>
        </div>
        <p aria-live="polite" className="mt-4 text-sm font-semibold text-muted">
          {filtered.length === 1 ? t('countOne') : t('count', { count: filtered.length })}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-4xl border border-dashed border-primary/20 bg-surface px-6 py-14 text-center">
          <h2 className="text-xl font-semibold">{t('noResults')}</h2>
          <button type="button" onClick={reset} className="button-secondary mt-5">
            {common('resetFilters')}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 hidden overflow-hidden rounded-3xl border border-line/80 bg-white shadow-card md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{t('eyebrow')}</caption>
              <thead className="bg-surface text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th scope="col" className="px-5 py-4">
                    {t('service')}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {t('duration')}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {t('price')}
                  </th>
                  <th scope="col" className="px-5 py-4 text-right">
                    {t('action')}
                  </th>
                </tr>
              </thead>
              {sort === 'specialty' ? (
                groups.map((group) => (
                  <tbody key={group.specialty.id}>
                    <tr>
                      <th
                        scope="colgroup"
                        colSpan={4}
                        className="border-y border-line/70 bg-tint/55 px-5 py-3 text-left text-[0.72rem] font-bold uppercase tracking-[0.12em] text-primary"
                      >
                        {group.specialty.name}
                      </th>
                    </tr>
                    {group.items.map((service) => (
                      <PriceRow
                        key={service.id}
                        service={service}
                        locale={locale}
                        specialtyName={group.specialty.name}
                      />
                    ))}
                  </tbody>
                ))
              ) : (
                <tbody>
                  {filtered.map((service) => (
                    <PriceRow
                      key={service.id}
                      service={service}
                      locale={locale}
                      specialtyName={
                        specialties.find((item) => item.id === service.specialtyId)?.name ?? ''
                      }
                    />
                  ))}
                </tbody>
              )}
            </table>
          </div>

          <div className="mt-6 space-y-7 md:hidden">
            {sort === 'specialty' ? (
              groups.map((group) => (
                <section key={group.specialty.id} aria-labelledby={`price-group-${group.specialty.id}`}>
                  <h2
                    id={`price-group-${group.specialty.id}`}
                    className="mb-3 text-[0.74rem] font-bold uppercase tracking-[0.13em] text-primary"
                  >
                    {group.specialty.name}
                  </h2>
                  <div className="space-y-3">
                    {group.items.map((service) => (
                      <PriceCard key={service.id} service={service} locale={locale} />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <div className="space-y-3">
                {filtered.map((service) => (
                  <PriceCard key={service.id} service={service} locale={locale} />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <p className="mt-7 rounded-2xl bg-surface px-5 py-4 text-xs leading-5 text-muted">
        {t('disclaimer')}
      </p>
    </div>
  );
}

function PriceRow({
  service,
  locale,
  specialtyName,
}: {
  service: Service;
  locale: Locale;
  specialtyName: string;
}) {
  const t = useTranslations('prices');
  const bookingHref = `/${locale}/appointments?specialty=${service.specialtyId}&service=${service.slug}`;
  return (
    <tr className="table-row-hover border-t border-line/60">
      <td className="px-5 py-4">
        <Link href={`/${locale}/services/${service.slug}`} className="font-semibold text-ink hover:text-primary">
          {service.title[locale]}
        </Link>
        <span className="mt-1 block text-xs text-muted">{specialtyName}</span>
      </td>
      <td className="px-5 py-4 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
          {formatDuration(service.durationMinutes, locale)}
        </span>
      </td>
      <td className="px-5 py-4 font-bold text-ink">{formatCurrency(service.price, locale)}</td>
      <td className="px-5 py-4 text-right">
        <Link href={bookingHref} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-tint px-3 text-xs font-bold text-primary transition hover:bg-primary hover:text-white">
          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
          {t('book')}
        </Link>
      </td>
    </tr>
  );
}

function PriceCard({ service, locale }: { service: Service; locale: Locale }) {
  const t = useTranslations('prices');
  return (
    <article className="rounded-3xl border border-line/80 bg-white p-4 shadow-card">
      <h3 className="text-[1.02rem] font-semibold leading-snug">
        <Link href={`/${locale}/services/${service.slug}`} className="hover:text-primary">
          {service.title[locale]}
        </Link>
      </h3>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
          {formatDuration(service.durationMinutes, locale)}
        </span>
        <span className="font-bold text-ink">{formatCurrency(service.price, locale)}</span>
      </div>
      <div className="mt-3 border-t border-line/70 pt-3">
        <Link
          href={`/${locale}/appointments?specialty=${service.specialtyId}&service=${service.slug}`}
          className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-primary"
        >
          <CalendarDays aria-hidden="true" className="h-4 w-4" />
          {t('book')}
        </Link>
      </div>
    </article>
  );
}
