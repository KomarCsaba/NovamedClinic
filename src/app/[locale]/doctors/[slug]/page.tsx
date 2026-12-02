import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CalendarDays, Clock3, Languages, Stethoscope } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { DoctorSlotPreview } from '@/components/doctors/doctor-slot-preview';
import { BookingCta } from '@/components/sections/booking-cta';
import { languageByCode } from '@/content/languages';
import {
  doctorBySlug,
  doctors,
  getDoctor,
  getServicesByDoctor,
  getSpecialtiesByDoctor,
} from '@/content';
import { formatCurrency, formatDuration } from '@/lib/format';
import { getAvailabilityTags, getPrimaryScheduleLabel } from '@/lib/doctors';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const doctor = doctorBySlug.get(slug);
  if (!doctor) return {};
  return buildPageMetadata({
    locale: locale as Locale,
    title: `${doctor.name} – ${doctor.title[locale as Locale]}`,
    description: doctor.shortBio[locale as Locale],
    pathname: `/doctors/${slug}`,
  });
}

export default async function DoctorProfilePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const typedLocale = locale as Locale;
  const t = await getTranslations('doctors');
  const common = await getTranslations('common');
  const home = await getTranslations('home');
  const services = getServicesByDoctor(doctor.id);
  const specialties = getSpecialtiesByDoctor(doctor);
  const firstService = services[0];
  const primarySpecialty = firstService?.specialtyId ?? doctor.specialtyIds[0];
  const bookingHref =
    firstService && primarySpecialty
      ? `/${locale}/appointments?specialty=${primarySpecialty}&service=${firstService.slug}&doctor=${doctor.slug}`
      : `/${locale}/appointments`;
  const dayNames =
    typedLocale === 'hu'
      ? ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat']
      : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const availabilityTags = getAvailabilityTags(doctor);

  return (
    <>
      <section className="border-b border-line/60 bg-tint">
        <div className="container-page pb-12 pt-8 sm:pb-16 sm:pt-10">
          <Breadcrumbs
            locale={locale}
            label={common('breadcrumb')}
            items={[
              { label: t('eyebrow'), href: `/${locale}/doctors` },
              { label: doctor.name },
            ]}
            className="mb-8"
          />
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2.4rem] border-[6px] border-white bg-white shadow-float">
                <Image
                  src={doctor.portrait}
                  alt={doctor.portraitAlt[typedLocale]}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 shadow-card">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-primary">
                  {common('demo')}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {typedLocale === 'hu' ? 'Generált portré' : 'Generated portrait'}
                </p>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-primary">
                  {common('fictional')} · {common('demo')}
                </span>
                {availabilityTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/15 px-3 py-1.5 text-[0.68rem] font-semibold text-muted"
                  >
                    {tag === 'weekday'
                      ? t('availabilityWeekday')
                      : tag === 'weekend'
                        ? t('availabilityWeekend')
                        : t('availabilityEvening')}
                  </span>
                ))}
              </div>
              <p className="eyebrow mt-6 mb-3">{t('profileEyebrow')}</p>
              <h1 className="display-title !text-[2.8rem] sm:!text-[3.6rem]">{doctor.name}</h1>
              <p className="mt-3 text-lg font-semibold text-primary">{doctor.title[typedLocale]}</p>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{doctor.shortBio[typedLocale]}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {specialties.map((specialty) => (
                  <Link
                    key={specialty.id}
                    href={`/${locale}/specialties/${specialty.slug}`}
                    className="rounded-full bg-white px-3.5 py-2 text-xs font-bold text-ink transition hover:bg-primary hover:text-white"
                  >
                    {specialty.name[typedLocale]}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <Languages aria-hidden="true" className="h-4 w-4 text-primary" />
                  {doctor.languages.map((code) => languageByCode[code].label[typedLocale]).join(', ')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 aria-hidden="true" className="h-4 w-4 text-primary" />
                  {getPrimaryScheduleLabel(doctor, typedLocale)}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={bookingHref} withArrow>
                  <CalendarDays aria-hidden="true" className="h-4 w-4" />
                  {t('bookDoctor')}
                </ButtonLink>
                <ButtonLink href={`/${locale}/doctors`} variant="secondary">
                  {t('backToDoctors')}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <section aria-labelledby="about-doctor">
            <p className="eyebrow mb-3">{t('about')}</p>
            <h2 id="about-doctor" className="section-title">
              {t('about')}
            </h2>
            <div className="prose-novamed mt-5 max-w-3xl">
              {doctor.bio[typedLocale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="doctor-interests" className="mt-10">
            <h2 id="doctor-interests" className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
              {t('interests')}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {doctor.interests[typedLocale].map((interest) => (
                <li key={interest} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink/80">
                  {interest}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="doctor-services" className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">{t('relatedServices')}</p>
                <h2 id="doctor-services" className="section-title">
                  {t('relatedServices')}
                </h2>
                <p className="mt-3 max-w-2xl text-muted">{t('relatedServicesText')}</p>
              </div>
              <Link href={`/${locale}/services`} className="link-arrow">
                {common('viewAll')}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {services.map((service) => (
                <li key={service.id}>
                  <div className="group grid gap-3 py-5 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6">
                    <div>
                      <h3 className="text-[1.03rem] font-semibold text-ink">
                        <Link href={`/${locale}/services/${service.slug}`} className="hover:text-primary">
                          {service.title[typedLocale]}
                        </Link>
                      </h3>
                      <p className="mt-1 max-w-xl text-sm leading-6 text-muted">{service.description[typedLocale]}</p>
                    </div>
                    <span className="text-sm text-muted">{formatDuration(service.durationMinutes, typedLocale)}</span>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="font-bold text-ink">{formatCurrency(service.price, typedLocale)}</span>
                      <Link
                        href={`/${locale}/appointments?specialty=${service.specialtyId}&service=${service.slug}&doctor=${doctor.slug}`}
                        className="grid h-9 w-9 place-items-center rounded-full bg-tint text-primary transition hover:bg-primary hover:text-white"
                        aria-label={`${t('bookWith')}: ${service.title[typedLocale]}`}
                      >
                        <CalendarDays aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14" aria-labelledby="sample-slots">
            <DoctorSlotPreview doctor={doctor} services={services} locale={typedLocale} />
          </section>

          <aside className="mt-12 rounded-3xl border border-primary/15 bg-tint p-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
              <Stethoscope aria-hidden="true" className="h-4 w-4" />
              {common('demo')}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">{t('profileDemo')}</p>
          </aside>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] border border-line bg-white p-6 shadow-card">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
              {t('schedule')}
            </h2>
            <ul className="mt-4 space-y-3 border-b border-line pb-5">
              {[...doctor.schedule.weekdays].sort((a, b) => a - b).map((day) => (
                <li key={day} className="flex items-start justify-between gap-4 text-sm">
                  <span className="font-semibold text-ink">{dayNames[day]}</span>
                  <span className="text-right text-muted">
                    {doctor.schedule.blocks.map((block) => `${block.start}–${block.end}`).join(' · ')}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.72rem] leading-5 text-muted">{t('scheduleNote')}</p>
          </div>

          <div className="rounded-[2rem] bg-surface p-6">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
              {t('consultationFees')}
            </h2>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="max-w-[11rem] text-ink/80">{service.title[typedLocale]}</span>
                  <span className="shrink-0 font-bold text-ink">{formatCurrency(service.price, typedLocale)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-[0.7rem] leading-5 text-muted">{t('feesText')}</p>
            <ButtonLink href={bookingHref} className="mt-5 w-full" withArrow>
              {t('bookDoctor')}
            </ButtonLink>
          </div>
        </aside>
      </div>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={bookingHref}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
