'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock3 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDate, formatShortDate, formatDuration } from '@/lib/format';
import { generateSlotsForDoctor, groupSlotsByDate } from '@/lib/slots';
import type { Doctor, Locale, Service } from '@/types';

interface DoctorSlotPreviewProps {
  doctor: Doctor;
  services: Service[];
  locale: Locale;
}

export function DoctorSlotPreview({ doctor, services, locale }: DoctorSlotPreviewProps) {
  const t = useTranslations('doctors');
  const common = useTranslations('common');
  const [serviceId, setServiceId] = useState(services[0]?.id ?? '');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedService = services.find((service) => service.id === serviceId) ?? services[0];

  const groups = useMemo(() => {
    if (!selectedService || !mounted) return [];
    const slots = generateSlotsForDoctor(selectedService, doctor, { days: 28 });
    const byDate = groupSlotsByDate(slots);
    return [...byDate.entries()].slice(0, 3);
  }, [doctor, mounted, selectedService]);

  if (!services.length || !selectedService) {
    return <p className="text-sm text-muted">{t('noSlots')}</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title text-2xl sm:text-3xl">{t('sampleSlots')}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{t('sampleSlotsText')}</p>
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="slot-service" className="field-label">
            {locale === 'hu' ? 'Vizsgálat' : 'Examination'}
          </label>
          <select
            id="slot-service"
            className="field-control !min-h-11"
            value={serviceId}
            onChange={(event) => setServiceId(event.target.value)}
          >
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title[locale]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!mounted ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-40 animate-pulse rounded-3xl bg-surface" />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-surface px-5 py-4 text-sm text-muted">{t('noSlots')}</p>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {groups.map(([dateKey, slots]) => (
            <div key={dateKey} className="rounded-3xl border border-line/80 bg-white p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-ink">
                <CalendarDays aria-hidden="true" className="h-4 w-4 text-primary" />
                {formatShortDate(dateKey, locale)}
              </p>
              <p className="mt-0.5 text-xs text-muted">{formatDate(dateKey, locale)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {slots.slice(0, 6).map((slot) => (
                  <Link
                    key={`${slot.date}-${slot.startTime}`}
                    href={`/${locale}/appointments?specialty=${selectedService.specialtyId}&service=${selectedService.slug}&doctor=${doctor.slug}&date=${slot.date}&time=${slot.startTime}`}
                    className="inline-flex min-h-9 items-center gap-1 rounded-full border border-primary/15 bg-tint px-2.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
                    aria-label={`${formatDate(slot.date, locale)} ${slot.startTime}`}
                  >
                    <Clock3 aria-hidden="true" className="h-3 w-3" />
                    {slot.startTime}
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-[0.68rem] text-muted">
                {formatDuration(selectedService.durationMinutes, locale)} ·{' '}
                {formatCurrency(selectedService.price, locale)}
              </p>
            </div>
          ))}
        </div>
      )}
      <p className="mt-4 text-xs text-muted">
        {common('demo')} ·{' '}
        {locale === 'hu'
          ? 'Az időpontok dinamikusan generált minták, valódi foglalás nem történik.'
          : 'Slots are dynamically generated samples; no real booking takes place.'}
      </p>
    </div>
  );
}
