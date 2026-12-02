'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { CalendarDays, Search, SlidersHorizontal } from 'lucide-react';
import { buildQuickSearchHref, getTodayKey, BOOKING_WINDOW_DAYS, addDaysToDateKey } from '@/lib/slots';
import type { BookingCatalog } from '@/lib/booking-catalog';
import type { Locale } from '@/types';

interface QuickFinderProps {
  locale: Locale;
  catalog: BookingCatalog;
}

export function QuickFinder({ locale, catalog }: QuickFinderProps) {
  const t = useTranslations('home');
  const common = useTranslations('common');
  const router = useRouter();
  const [specialty, setSpecialty] = useState('');
  const [service, setService] = useState('');
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [bounds, setBounds] = useState({ min: '', max: '' });

  useEffect(() => {
    const today = getTodayKey();
    setBounds({ min: today, max: addDaysToDateKey(today, BOOKING_WINDOW_DAYS) });
  }, []);

  const availableServices = useMemo(
    () => catalog.services.filter((item) => item.specialtyId === specialty),
    [catalog.services, specialty],
  );

  const selectedService = availableServices.find((item) => item.id === service);
  const availableDoctors = useMemo(() => {
    if (!selectedService) return [];
    return catalog.doctors.filter((item) => selectedService.doctorIds.includes(item.id));
  }, [catalog.doctors, selectedService]);

  function handleSpecialtyChange(value: string) {
    setSpecialty(value);
    setService('');
    setDoctor('');
    setError(null);
  }

  function handleServiceChange(value: string) {
    setService(value);
    setDoctor('');
    setError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!specialty || !service) {
      setError(locale === 'hu' ? 'Válasszon szakterületet és vizsgálatot.' : 'Choose a specialty and an examination.');
      return;
    }
    const specialtyItem = catalog.specialties.find((item) => item.id === specialty);
    const serviceItem = catalog.services.find((item) => item.id === service);
    const doctorItem = catalog.doctors.find((item) => item.id === doctor);
    if (!specialtyItem || !serviceItem) {
      setError(common('errorText'));
      return;
    }
    router.push(
      buildQuickSearchHref(locale, {
        specialty: specialtyItem.slug,
        service: serviceItem.slug,
        ...(doctorItem ? { doctor: doctorItem.slug } : {}),
        ...(date ? { date } : {}),
      }),
    );
  }

  return (
    <section
      aria-labelledby="quick-finder-title"
      className="relative z-20 mx-auto -mt-8 w-full max-w-6xl px-5 sm:-mt-12 sm:px-8 lg:-mt-16"
    >
      <div className="rounded-[2rem] border border-line/90 bg-white p-5 shadow-float sm:p-7 lg:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-line/70 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-2">{t('quickTitle')}</p>
            <p className="max-w-xl text-sm leading-6 text-muted">{t('quickText')}</p>
          </div>
          <p className="flex items-center gap-2 text-[0.72rem] font-semibold text-muted">
            <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
            {t('quickNote')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5" noValidate>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.05fr_1.05fr_0.9fr_0.8fr_auto] xl:items-end">
            <div>
              <label htmlFor="quick-specialty" className="field-label">
                {t('quickSpecialty')} <span className="text-primary">*</span>
              </label>
              <select
                id="quick-specialty"
                className="field-control"
                value={specialty}
                onChange={(event) => handleSpecialtyChange(event.target.value)}
                required
                aria-describedby={error ? 'quick-error' : undefined}
              >
                <option value="">{common('all')}…</option>
                {catalog.specialties.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quick-service" className="field-label">
                {t('quickService')} <span className="text-primary">*</span>
              </label>
              <select
                id="quick-service"
                className="field-control"
                value={service}
                onChange={(event) => handleServiceChange(event.target.value)}
                disabled={!specialty}
                required
              >
                <option value="">{common('all')}…</option>
                {availableServices.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quick-doctor" className="field-label">
                {t('quickDoctor')} <span className="font-normal text-muted">({common('optional')})</span>
              </label>
              <select
                id="quick-doctor"
                className="field-control"
                value={doctor}
                onChange={(event) => setDoctor(event.target.value)}
                disabled={!service}
              >
                <option value="">{t('quickDoctorAny')}</option>
                {availableDoctors.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quick-date" className="field-label">
                {t('quickDate')} <span className="font-normal text-muted">({common('optional')})</span>
              </label>
              <div className="relative">
                <CalendarDays
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                />
                <input
                  id="quick-date"
                  type="date"
                  className="field-control pl-11"
                  value={date}
                  min={bounds.min}
                  max={bounds.max}
                  onChange={(event) => setDate(event.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="button-primary !min-h-12 whitespace-nowrap xl:mb-0"
            >
              <Search aria-hidden="true" className="h-4 w-4" />
              {t('quickSubmit')}
            </button>
          </div>
          {error && (
            <p id="quick-error" role="alert" className="field-error">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
