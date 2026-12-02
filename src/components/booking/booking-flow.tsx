'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Languages,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { BookingCalendar } from '@/components/booking/calendar';
import { SpecialtyIcon } from '@/components/ui/specialty-icon';
import { languageByCode } from '@/content/languages';
import { formatCurrency, formatDate, formatDuration } from '@/lib/format';
import {
  BOOKING_WINDOW_DAYS,
  findSlot,
  generateAvailableSlots,
  getCurrentMonthKey,
  getSlotsForDate,
  getTodayKey,
  shiftMonthKey,
} from '@/lib/slots';
import { createBookingSchema, type BookingFormValues } from '@/lib/schemas';
import type { BookingCatalog, CatalogDoctor } from '@/lib/booking-catalog';
import type {
  BookingDetails,
  BookingSelection,
  BookingStep,
  Locale,
} from '@/types';
import { cn } from '@/lib/utils';

const steps: BookingStep[] = [
  'specialty',
  'service',
  'doctor',
  'time',
  'details',
  'summary',
  'confirmation',
];

const stepLabelKeys: Record<BookingStep, string> = {
  specialty: 'stepSpecialty',
  service: 'stepService',
  doctor: 'stepDoctor',
  time: 'stepTime',
  details: 'stepDetails',
  summary: 'stepSummary',
  confirmation: 'stepConfirmation',
};

interface BookingFlowProps {
  locale: Locale;
  catalog: BookingCatalog;
  initialSelection: BookingSelection;
  initialStep: BookingStep;
  notices: Array<{ type: string; raw: string }>;
  nowIso: string;
}

export function BookingFlow({
  locale,
  catalog,
  initialSelection,
  initialStep,
  notices,
  nowIso,
}: BookingFlowProps) {
  const t = useTranslations('booking');
  const common = useTranslations('common');
  const now = useMemo(() => new Date(nowIso), [nowIso]);
  const todayKey = useMemo(() => getTodayKey(now), [now]);
  const maxMonth = useMemo(() => shiftMonthKey(getCurrentMonthKey(now), 2), [now]);

  const [selection, setSelection] = useState<BookingSelection>(initialSelection);
  const [stepIndex, setStepIndex] = useState(() =>
    Math.max(0, steps.indexOf(initialStep)),
  );
  const [monthKey, setMonthKey] = useState(() =>
    initialSelection.date ? initialSelection.date.slice(0, 7) : getCurrentMonthKey(now),
  );
  const [details, setDetails] = useState<BookingDetails | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [showNotices, setShowNotices] = useState(notices.length > 0);
  const [slotError, setSlotError] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMountedRef = useRef(false);

  const messages = useMemo(
    () => ({
      required: t('requiredField'),
      invalidEmail: t('invalidEmail'),
      invalidPhone: t('invalidPhone'),
      consentRequired: t('consentRequired'),
      nameMin: t('nameMin'),
      nameMax: t('nameMax'),
    }),
    [t],
  );
  const schema = useMemo(() => createBookingSchema(messages), [messages]);
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      demoConsent: false,
    },
  });

  const currentStep = steps[stepIndex] ?? 'specialty';
  const specialty = catalog.specialties.find((item) => item.id === selection.specialtyId);
  const service = catalog.services.find((item) => item.id === selection.serviceId);
  const eligibleDoctors = useMemo(
    () =>
      service
        ? catalog.doctors.filter((doctor) => service.doctorIds.includes(doctor.id))
        : [],
    [catalog.doctors, service],
  );
  const selectedDoctor = catalog.doctors.find((doctor) => doctor.id === selection.doctorId);
  const slotDoctor =
    catalog.doctors.find((doctor) => doctor.id === selection.slotDoctorId) ?? null;

  const slotDoctors = useMemo(() => {
    if (!service) return [] as CatalogDoctor[];
    if (selection.doctorId && selection.doctorId !== 'any') {
      return eligibleDoctors.filter((doctor) => doctor.id === selection.doctorId);
    }
    return eligibleDoctors;
  }, [eligibleDoctors, selection.doctorId, service]);

  const slots = useMemo(() => {
    if (!service || slotDoctors.length === 0) return [];
    return generateAvailableSlots(service, slotDoctors, selection.doctorId ?? 'any', {
      now,
      days: BOOKING_WINDOW_DAYS,
    });
  }, [now, selection.doctorId, service, slotDoctors]);

  const availabilityCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const slot of slots) counts[slot.date] = (counts[slot.date] ?? 0) + 1;
    return counts;
  }, [slots]);

  const slotsForSelectedDate = useMemo(
    () => (selection.date ? getSlotsForDate(slots, selection.date) : []),
    [selection.date, slots],
  );
  const selectedSlot = findSlot(slots, selection.date, selection.startTime);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [stepIndex]);

  useEffect(() => {
    if (selection.date) setMonthKey(selection.date.slice(0, 7));
  }, [selection.date]);

  const canContinue = (() => {
    switch (currentStep) {
      case 'specialty':
        return Boolean(selection.specialtyId);
      case 'service':
        return Boolean(selection.serviceId);
      case 'doctor':
        return Boolean(selection.doctorId);
      case 'time':
        return Boolean(selection.date && selection.startTime && selectedSlot);
      case 'details':
        return true;
      case 'summary':
        return Boolean(selectedSlot);
      default:
        return false;
    }
  })();

  function selectSpecialty(id: string) {
    if (selection.specialtyId === id) return;
    setDetails(null);
    setSelection({
      specialtyId: id,
      serviceId: null,
      doctorId: null,
      date: selection.date,
      startTime: null,
      slotDoctorId: null,
    });
  }

  function selectService(id: string) {
    if (selection.serviceId === id) return;
    setDetails(null);
    setSelection((previous) => ({
      ...previous,
      serviceId: id,
      doctorId: null,
      startTime: null,
      slotDoctorId: null,
    }));
  }

  function selectDoctor(id: string) {
    if (selection.doctorId === id) return;
    setDetails(null);
    setSelection((previous) => ({
      ...previous,
      doctorId: id,
      startTime: null,
      slotDoctorId: null,
    }));
  }

  function selectDate(dateKey: string) {
    if (selection.date === dateKey) return;
    setDetails(null);
    setSelection((previous) => ({
      ...previous,
      date: dateKey,
      startTime: null,
      slotDoctorId: null,
    }));
    setSlotError(false);
  }

  function selectSlot(slot: (typeof slotsForSelectedDate)[number]) {
    setDetails(null);
    setSelection((previous) => ({
      ...previous,
      startTime: slot.startTime,
      slotDoctorId: slot.doctorId,
    }));
    setSlotError(false);
  }

  function goToStep(step: BookingStep) {
    const index = steps.indexOf(step);
    if (index >= 0 && index <= stepIndex) setStepIndex(index);
  }

  function handleBack() {
    if (stepIndex === 0) return;
    setStepIndex((previous) => Math.max(0, previous - 1));
    setSlotError(false);
  }

  function handleContinue() {
    if (currentStep === 'time' && !selectedSlot) {
      setSlotError(true);
      return;
    }
    if (currentStep === 'summary') {
      confirmBooking();
      return;
    }
    if (!canContinue) return;
    setStepIndex((previous) => Math.min(steps.length - 1, previous + 1));
  }

  function handleInvalid() {
    const order: Array<keyof BookingFormValues> = [
      'firstName',
      'lastName',
      'email',
      'phone',
      'demoConsent',
    ];
    const firstError = order.find((key) => form.formState.errors[key]);
    if (firstError) {
      const element = document.querySelector<HTMLElement>(`[name="${firstError}"]`);
      element?.focus();
    }
  }

  function handleDetailsSubmit(values: BookingFormValues) {
    setDetails({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      demoConsent: values.demoConsent,
    });
    setStepIndex(steps.indexOf('summary'));
  }

  function confirmBooking() {
    if (!selectedSlot) {
      setSlotError(true);
      setStepIndex(steps.indexOf('time'));
      return;
    }
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const compactDate = selectedSlot.date.replaceAll('-', '').slice(2);
    setBookingId(`NM-DEMO-${compactDate}-${suffix}`);
    form.reset();
    setDetails(null);
    setStepIndex(steps.indexOf('confirmation'));
  }

  function startNewBooking() {
    setSelection({
      specialtyId: null,
      serviceId: null,
      doctorId: null,
      date: null,
      startTime: null,
      slotDoctorId: null,
    });
    setDetails(null);
    setBookingId(null);
    setSlotError(false);
    setShowNotices(false);
    setMonthKey(getCurrentMonthKey(now));
    form.reset();
    setStepIndex(0);
  }

  function fillDemoData() {
    form.setValue('firstName', locale === 'hu' ? 'Anna' : 'Anna');
    form.setValue('lastName', locale === 'hu' ? 'Kovács' : 'Kovács');
    form.setValue('email', 'anna.kovacs@example.com');
    form.setValue('phone', '+36 30 000 0000');
    form.setValue('demoConsent', true);
    void form.trigger();
  }

  const stepTitle = t(
    currentStep === 'specialty'
      ? 'specialtyTitle'
      : currentStep === 'service'
        ? 'serviceTitle'
        : currentStep === 'doctor'
          ? 'doctorTitle'
          : currentStep === 'time'
            ? 'timeTitle'
            : currentStep === 'details'
              ? 'detailsTitle'
              : currentStep === 'summary'
                ? 'summaryTitle'
                : 'confirmationTitle',
  );
  const stepText = t(
    currentStep === 'specialty'
      ? 'specialtyText'
      : currentStep === 'service'
        ? 'serviceText'
        : currentStep === 'doctor'
          ? 'doctorText'
          : currentStep === 'time'
            ? 'timeText'
            : currentStep === 'details'
              ? 'detailsText'
              : currentStep === 'summary'
                ? 'summaryText'
                : 'confirmationText',
  );
  const displayDoctor =
    selection.doctorId === 'any' ? slotDoctor : (selectedDoctor ?? slotDoctor);
  const price = service ? formatCurrency(service.price, locale) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <aside aria-label={t('progressLabel')} className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-line bg-white p-4 shadow-card sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
              {t('stepOf', { current: stepIndex + 1, total: steps.length })}
            </p>
            <p className="text-xs font-bold text-primary">{t(stepLabelKeys[currentStep])}</p>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface lg:hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
          <ol className="mt-4 hidden space-y-1 lg:block">
            {steps.map((step, index) => {
              const complete = index < stepIndex;
              const active = index === stepIndex;
              return (
                <li key={step}>
                  <button
                    type="button"
                    onClick={() => complete && goToStep(step)}
                    disabled={!complete}
                    aria-current={active ? 'step' : undefined}
                    className={cn(
                      'flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm transition',
                      active && 'bg-tint font-bold text-primary',
                      complete && 'text-ink hover:bg-surface',
                      !active && !complete && 'cursor-default text-muted',
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.68rem] font-bold',
                        active && 'bg-primary text-white',
                        complete && 'bg-green/15 text-green',
                        !active && !complete && 'bg-surface text-muted',
                      )}
                    >
                      {complete ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    <span>{t(stepLabelKeys[step])}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-4 rounded-3xl bg-surface p-5">
          <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-primary">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" />
            {common('demo')}
          </p>
          <p className="mt-2 text-xs leading-5 text-muted">{t('demoNotice')}</p>
        </div>
      </aside>

      <div className="min-w-0">
        {showNotices && (
          <div
            role="alert"
            className="mb-5 rounded-2xl border border-[#B85C67]/25 bg-[#FBEEF0] px-5 py-4 text-sm text-[#7D2E3A]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bold">{t('invalidParams')}</p>
                <ul className="mt-1 space-y-1">
                  {notices.map((notice, index) => (
                    <li key={`${notice.type}-${index}`}>
                      {notice.type === 'invalid-specialty' && t('invalidSpecialty')}
                      {notice.type === 'invalid-service' && t('invalidService')}
                      {notice.type === 'invalid-doctor' && t('invalidDoctor')}
                      {notice.type === 'invalid-date' && t('invalidDate')}
                      {notice.type === 'invalid-time' && t('invalidTime')}
                      {notice.type === 'service-specialty-mismatch' && t('serviceSpecialtyMismatch')}
                      {notice.type === 'doctor-service-mismatch' && t('doctorServiceMismatch')}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setShowNotices(false)}
                className="min-h-9 rounded-full px-2 text-xs font-bold underline underline-offset-4"
              >
                {common('close')}
              </button>
            </div>
          </div>
        )}

        <article className="rounded-[2.25rem] border border-line bg-white p-5 shadow-soft sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.13em] text-primary">
              {t('stepOf', { current: stepIndex + 1, total: steps.length })}
            </p>
            <span className="demo-watermark">{common('demo')}</span>
          </div>

          <div className="mt-4">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="section-title text-[1.9rem] outline-none sm:text-[2.30rem]"
            >
              {stepTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-[0.98rem] leading-7 text-muted">{stepText}</p>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="mt-8"
            >
              {currentStep === 'specialty' && (
                <fieldset>
                  <legend className="sr-only">{t('specialtyTitle')}</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {catalog.specialties.map((item) => {
                      const selected = selection.specialtyId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectSpecialty(item.id)}
                          aria-pressed={selected}
                          className={cn(
                            'group relative flex min-h-32 flex-col rounded-3xl border p-5 text-left transition',
                            selected
                              ? 'border-primary bg-tint/65 ring-2 ring-primary/20'
                              : 'border-line bg-white hover:border-primary/30 hover:bg-surface/70',
                          )}
                        >
                          <span
                            className="icon-tile mb-3 !h-10 !w-10"
                            style={{ backgroundColor: item.softAccent, color: item.accent }}
                          >
                            <SpecialtyIcon name={item.icon} className="h-5 w-5" />
                          </span>
                          <span className="font-semibold text-ink">{item.name}</span>
                          <span className="mt-1 line-clamp-2 text-xs leading-5 text-muted">
                            {item.description}
                          </span>
                          <span className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-primary">
                            {item.serviceCount} {locale === 'hu' ? 'vizsgálat' : 'examinations'}
                          </span>
                          {selected && (
                            <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-primary text-white">
                              <Check aria-hidden="true" className="h-4 w-4" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {currentStep === 'service' && (
                <fieldset>
                  <legend className="sr-only">{t('serviceTitle')}</legend>
                  {!specialty ? (
                    <p className="text-muted">{t('emptyServices')}</p>
                  ) : (
                    <div className="grid gap-3">
                      {catalog.services
                        .filter((item) => item.specialtyId === specialty.id)
                        .map((item) => {
                          const selected = selection.serviceId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectService(item.id)}
                              aria-pressed={selected}
                              className={cn(
                                'grid gap-3 rounded-3xl border p-4 text-left transition sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:p-5',
                                selected
                                  ? 'border-primary bg-tint/65 ring-2 ring-primary/20'
                                  : 'border-line bg-white hover:border-primary/30 hover:bg-surface/70',
                              )}
                            >
                              <span>
                                <span className="block font-semibold text-ink">{item.title}</span>
                                <span className="mt-1 block text-sm leading-6 text-muted">{item.description}</span>
                                <span className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                                  <span className="inline-flex items-center gap-1">
                                    <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
                                    {formatDuration(item.durationMinutes, locale)}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Stethoscope aria-hidden="true" className="h-3.5 w-3.5" />
                                    {item.doctorIds.length} {locale === 'hu' ? 'orvos' : 'physicians'}
                                  </span>
                                </span>
                              </span>
                              <span className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                                <span className="font-display text-lg font-semibold text-ink">
                                  {formatCurrency(item.price, locale)}
                                </span>
                                <span
                                  className={cn(
                                    'inline-flex min-h-8 items-center rounded-full px-3 text-[0.68rem] font-bold uppercase tracking-[0.08em]',
                                    selected ? 'bg-primary text-white' : 'bg-surface text-muted',
                                  )}
                                >
                                  {selected ? t('selected') : t('select')}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      {catalog.services.filter((item) => item.specialtyId === specialty.id).length === 0 && (
                        <p className="text-muted">{t('emptyServices')}</p>
                      )}
                    </div>
                  )}
                </fieldset>
              )}

              {currentStep === 'doctor' && (
                <fieldset>
                  <legend className="sr-only">{t('doctorTitle')}</legend>
                  {!service ? (
                    <p className="text-muted">{t('emptyDoctors')}</p>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => selectDoctor('any')}
                        aria-pressed={selection.doctorId === 'any'}
                        className={cn(
                          'flex min-h-28 items-start gap-4 rounded-3xl border p-4 text-left transition',
                          selection.doctorId === 'any'
                            ? 'border-primary bg-tint/65 ring-2 ring-primary/20'
                            : 'border-line bg-white hover:border-primary/30 hover:bg-surface/70',
                        )}
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                          <Sparkles aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block font-semibold text-ink">{t('anyDoctor')}</span>
                          <span className="mt-1 block text-xs leading-5 text-muted">{t('anyDoctorText')}</span>
                        </span>
                        {selection.doctorId === 'any' && (
                          <span className="ml-auto mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-white">
                            <Check aria-hidden="true" className="h-4 w-4" />
                          </span>
                        )}
                      </button>

                      {eligibleDoctors.map((doctor) => {
                        const selected = selection.doctorId === doctor.id;
                        return (
                          <button
                            key={doctor.id}
                            type="button"
                            onClick={() => selectDoctor(doctor.id)}
                            aria-pressed={selected}
                            className={cn(
                              'relative flex min-h-28 items-start gap-4 rounded-3xl border p-4 text-left transition',
                              selected
                                ? 'border-primary bg-tint/65 ring-2 ring-primary/20'
                                : 'border-line bg-white hover:border-primary/30 hover:bg-surface/70',
                            )}
                          >
                            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-surface">
                              <Image
                                src={doctor.portrait}
                                alt={doctor.portraitAlt}
                                fill
                                sizes="56px"
                                className="object-cover object-top"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-semibold text-ink">{doctor.name}</span>
                              <span className="mt-0.5 block text-xs leading-5 text-muted">{doctor.title}</span>
                              <span className="mt-1.5 flex items-center gap-1 text-[0.68rem] text-muted">
                                <Languages aria-hidden="true" className="h-3 w-3" />
                                {doctor.languages
                                  .map(
                                    (code) =>
                                      languageByCode[code as keyof typeof languageByCode]?.label[locale] ?? code,
                                  )
                                  .join(', ')}
                              </span>
                            </span>
                            {selected && (
                              <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-primary text-white">
                                <Check aria-hidden="true" className="h-4 w-4" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </fieldset>
              )}

              {currentStep === 'time' && (
                <div>
                  <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
                    <BookingCalendar
                      monthKey={monthKey}
                      onMonthChange={setMonthKey}
                      minMonth={getCurrentMonthKey(now)}
                      maxMonth={maxMonth}
                      todayKey={todayKey}
                      selectedDate={selection.date}
                      onSelectDate={selectDate}
                      availabilityCounts={availabilityCounts}
                      locale={locale}
                      labels={{
                        calendarLabel: t('calendarLabel'),
                        previousMonth: t('previousMonth'),
                        nextMonth: t('nextMonth'),
                        today: t('today'),
                        noAvailableDays: t('noAvailableDays'),
                        availableSlot: t('availableSlot'),
                      }}
                    />

                    <div className="rounded-3xl border border-line bg-surface/60 p-4 sm:p-5">
                      {!selection.date ? (
                        <div className="flex min-h-48 flex-col items-center justify-center text-center">
                          <CalendarDays aria-hidden="true" className="h-8 w-8 text-primary/60" />
                          <p className="mt-3 max-w-xs text-sm text-muted">{t('selectDateFirst')}</p>
                        </div>
                      ) : (
                        <>
                          <p className="font-semibold text-ink">{formatDate(selection.date, locale)}</p>
                          <p className="mt-1 text-xs text-muted">
                            {selectedDoctor
                              ? selectedDoctor.name
                              : t('anyDoctor')}
                          </p>
                          {slotsForSelectedDate.length === 0 ? (
                            <p className="mt-6 rounded-2xl bg-white px-4 py-5 text-sm leading-6 text-muted">
                              {t('noSlots')}
                            </p>
                          ) : (
                            <div className="mt-4 space-y-5">
                              {(['morning', 'afternoon'] as const).map((period) => {
                                const items = slotsForSelectedDate.filter((slot) => slot.period === period);
                                if (items.length === 0) return null;
                                return (
                                  <div key={period}>
                                    <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                                      {period === 'morning' ? t('morning') : t('afternoon')}
                                    </h3>
                                    <div className="mt-2 grid grid-cols-3 gap-2">
                                      {items.map((slot) => {
                                        const selected =
                                          selection.startTime === slot.startTime &&
                                          selection.date === slot.date;
                                        return (
                                          <button
                                            key={`${slot.date}-${slot.startTime}-${slot.doctorId}`}
                                            type="button"
                                            onClick={() => selectSlot(slot)}
                                            aria-pressed={selected}
                                            className={cn(
                                              'min-h-11 rounded-xl border px-2 text-sm font-bold transition',
                                              selected
                                                ? 'border-primary bg-primary text-white'
                                                : 'border-line bg-white text-ink hover:border-primary/40 hover:bg-tint',
                                            )}
                                            aria-label={`${slot.startTime}–${slot.endTime}${
                                              selection.doctorId === 'any'
                                                ? `, ${catalog.doctors.find((doctor) => doctor.id === slot.doctorId)?.name ?? ''}`
                                                : ''
                                            }`}
                                          >
                                            {slot.startTime}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  {slotError && (
                    <p role="alert" className="field-error">
                      {t('slotTaken')}
                    </p>
                  )}
                </div>
              )}

              {currentStep === 'details' && (
                <form
                  id="booking-details-form"
                  noValidate
                  onSubmit={form.handleSubmit(handleDetailsSubmit, handleInvalid)}
                  aria-describedby="booking-demo-data-note"
                >
                  <div className="mb-5 flex flex-col justify-between gap-3 rounded-2xl bg-surface p-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-sm font-semibold text-ink">{t('demoFillNote')}</p>
                      <p className="mt-0.5 text-xs text-muted">{t('privacyNote')}</p>
                    </div>
                    <button
                      type="button"
                      onClick={fillDemoData}
                      className="button-secondary !min-h-10 shrink-0 !px-4 text-xs"
                    >
                      <RefreshCcw aria-hidden="true" className="h-3.5 w-3.5" />
                      {t('fillDemo')}
                    </button>
                  </div>

                  <p
                    id="booking-demo-data-note"
                    className="mb-5 flex items-start gap-2 rounded-2xl border border-[#B85C67]/20 bg-[#FBEEF0] p-4 text-xs leading-5 text-[#7D2E3A]"
                  >
                    <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                    {t('noHealthData')}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                      label={t('firstName')}
                      id="firstName"
                      autoComplete="given-name"
                      error={form.formState.errors.firstName?.message}
                      {...form.register('firstName')}
                    />
                    <TextField
                      label={t('lastName')}
                      id="lastName"
                      autoComplete="family-name"
                      error={form.formState.errors.lastName?.message}
                      {...form.register('lastName')}
                    />
                    <TextField
                      label={t('email')}
                      id="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      error={form.formState.errors.email?.message}
                      {...form.register('email')}
                    />
                    <TextField
                      label={t('phone')}
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      error={form.formState.errors.phone?.message}
                      {...form.register('phone')}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-white p-4">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-5 w-5 shrink-0 rounded border-line text-primary accent-[#176B87]"
                        aria-invalid={Boolean(form.formState.errors.demoConsent)}
                        aria-describedby={
                          form.formState.errors.demoConsent ? 'demoConsent-error' : undefined
                        }
                        {...form.register('demoConsent')}
                      />
                      <span className="text-sm leading-6 text-ink/85">{t('demoConsent')}</span>
                    </label>
                    {form.formState.errors.demoConsent && (
                      <p id="demoConsent-error" role="alert" className="field-error">
                        {form.formState.errors.demoConsent.message}
                      </p>
                    )}
                  </div>
                </form>
              )}

              {currentStep === 'summary' && (
                <div aria-labelledby="booking-step-heading">
                  <dl className="divide-y divide-line rounded-3xl border border-line bg-white">
                    <SummaryRow
                      label={t('summarySpecialty')}
                      onEdit={() => goToStep('specialty')}
                      editLabel={common('edit')}
                    >
                      {specialty?.name}
                    </SummaryRow>
                    <SummaryRow
                      label={t('summaryService')}
                      onEdit={() => goToStep('service')}
                      editLabel={common('edit')}
                    >
                      {service?.title}
                    </SummaryRow>
                    <SummaryRow
                      label={t('summaryDoctor')}
                      onEdit={() => goToStep('doctor')}
                      editLabel={common('edit')}
                    >
                      {selection.doctorId === 'any'
                        ? `${t('anyDoctor')}${displayDoctor ? ` · ${displayDoctor.name}` : ''}`
                        : selectedDoctor?.name}
                    </SummaryRow>
                    <SummaryRow
                      label={t('summaryDate')}
                      onEdit={() => goToStep('time')}
                      editLabel={common('edit')}
                    >
                      {selectedSlot ? formatDate(selectedSlot.date, locale) : t('notProvided')}
                    </SummaryRow>
                    <SummaryRow
                      label={t('summaryTime')}
                      onEdit={() => goToStep('time')}
                      editLabel={common('edit')}
                    >
                      {selectedSlot ? `${selectedSlot.startTime}–${selectedSlot.endTime}` : t('notProvided')}
                    </SummaryRow>
                    <SummaryRow
                      label={t('summaryDuration')}
                      onEdit={() => goToStep('service')}
                      editLabel={common('edit')}
                    >
                      {service ? formatDuration(service.durationMinutes, locale) : t('notProvided')}
                    </SummaryRow>
                    <SummaryRow label={t('summaryPrice')}>{price}</SummaryRow>
                  </dl>

                  <div className="mt-6 rounded-3xl bg-surface p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-muted">
                        {t('summaryDetails')}
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToStep('details')}
                        className="text-xs font-bold text-primary underline underline-offset-4"
                      >
                        {common('edit')}
                      </button>
                    </div>
                    {details ? (
                      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-muted">{t('firstName')}</dt>
                          <dd className="font-semibold text-ink">{details.firstName}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">{t('lastName')}</dt>
                          <dd className="font-semibold text-ink">{details.lastName}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">{t('email')}</dt>
                          <dd className="break-all font-semibold text-ink">{details.email}</dd>
                        </div>
                        <div>
                          <dt className="text-muted">{t('phone')}</dt>
                          <dd className="font-semibold text-ink">{details.phone}</dd>
                        </div>
                      </dl>
                    ) : (
                      <p className="mt-2 text-sm text-muted">{t('notProvided')}</p>
                    )}
                  </div>

                  <div className="mt-6 rounded-2xl border border-primary/15 bg-tint p-4 text-xs leading-5 text-muted">
                    {t('confirmationEmailNote')} {t('noHealthData')}
                  </div>
                </div>
              )}

              {currentStep === 'confirmation' && (
                <div aria-live="polite" className="text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#ECF7F2] text-green">
                    <CheckCircle2 aria-hidden="true" className="h-10 w-10" />
                  </span>
                  <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                    {t('confirmationTitle')}
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-[0.98rem] leading-7 text-muted">
                    {t('confirmationText')}
                  </p>

                  <div className="mx-auto mt-7 max-w-md rounded-3xl border border-line bg-surface p-5 text-left">
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                      {t('bookingId')}
                    </p>
                    <p className="mt-1 break-all font-display text-xl font-semibold tracking-[-0.02em] text-primary-strong">
                      {bookingId}
                    </p>
                    <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('summaryService')}</dt>
                        <dd className="text-right font-semibold text-ink">{service?.title}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('summaryDoctor')}</dt>
                        <dd className="text-right font-semibold text-ink">{displayDoctor?.name}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('summaryDate')}</dt>
                        <dd className="text-right font-semibold text-ink">
                          {selectedSlot ? formatDate(selectedSlot.date, locale) : '—'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('summaryTime')}</dt>
                        <dd className="text-right font-semibold text-ink">
                          {selectedSlot ? `${selectedSlot.startTime}–${selectedSlot.endTime}` : '—'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">{t('summaryPrice')}</dt>
                        <dd className="text-right font-semibold text-ink">{price}</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mx-auto mt-5 max-w-xl rounded-2xl bg-tint px-4 py-3 text-xs font-semibold leading-5 text-primary">
                    {t('confirmationNotice')}
                  </p>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={startNewBooking} className="button-primary">
                      <RefreshCcw aria-hidden="true" className="h-4 w-4" />
                      {t('newBooking')}
                    </button>
                    <Link href={`/${locale}/services`} className="button-secondary">
                      {common('viewAll')}
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {currentStep !== 'confirmation' && (
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={stepIndex === 0}
                className="button-ghost !justify-start disabled:invisible"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                {t('back')}
              </button>
              <button
                type={currentStep === 'details' ? 'submit' : 'button'}
                form={currentStep === 'details' ? 'booking-details-form' : undefined}
                onClick={currentStep === 'details' ? undefined : handleContinue}
                disabled={currentStep !== 'details' && !canContinue}
                className="button-primary sm:min-w-48"
              >
                {currentStep === 'summary' ? t('confirm') : t('continue')}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}

function SummaryRow({
  label,
  children,
  onEdit,
  editLabel,
}: {
  label: string;
  children: React.ReactNode;
  onEdit?: () => void;
  editLabel?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 px-4 py-3.5 sm:px-5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="max-w-[65%] text-right text-sm font-semibold text-ink">
        {children}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="ml-3 align-middle text-[0.68rem] font-bold text-primary underline underline-offset-4"
          >
            {editLabel}
          </button>
        )}
      </dd>
    </div>
  );
}

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

function TextField({ label, id, error, ...props }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} <span className="text-primary">*</span>
      </label>
      <input
        id={id}
        className={cn('field-control', error && 'border-[#B85C67] focus:border-[#B85C67] focus:ring-[#B85C67]/15')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
