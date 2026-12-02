import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Info,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { FAQAccordion } from '@/components/ui/accordion';
import { DoctorCard } from '@/components/doctors/doctor-card';
import { ServiceCard } from '@/components/services/service-card';
import { BookingCta } from '@/components/sections/booking-cta';
import {
  getDoctorsByService,
  getService,
  getServicesBySpecialty,
  getSpecialty,
  getSpecialtiesByDoctor,
  serviceBySlug,
  services,
} from '@/content';
import { formatCurrency, formatDuration } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = serviceBySlug.get(slug);
  if (!service) return {};
  return buildPageMetadata({
    locale: locale as Locale,
    title: service.title[locale as Locale],
    description: service.description[locale as Locale],
    pathname: `/services/${slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getService(slug);
  if (!service) notFound();

  const typedLocale = locale as Locale;
  const t = await getTranslations('services');
  const common = await getTranslations('common');
  const home = await getTranslations('home');
  const specialty = getSpecialty(service.specialtyId);
  const doctors = getDoctorsByService(service.id);
  const related = getServicesBySpecialty(service.specialtyId)
    .filter((item) => item.id !== service.id)
    .slice(0, 3);
  const bookingHref = `/${locale}/appointments?specialty=${service.specialtyId}&service=${service.slug}`;
  const faqItems = service.faq.map((item) => ({
    id: item.id,
    question: item.question[typedLocale],
    answer: item.answer[typedLocale],
  }));

  return (
    <>
      <section className="border-b border-line/60 bg-tint">
        <div className="container-page pb-12 pt-8 sm:pb-16 sm:pt-10">
          <Breadcrumbs
            locale={locale}
            label={common('breadcrumb')}
            items={[
              { label: t('eyebrow'), href: `/${locale}/services` },
              ...(specialty
                ? [{ label: specialty.name[typedLocale], href: `/${locale}/specialties/${specialty.slug}` }]
                : []),
              { label: service.title[typedLocale] },
            ]}
            className="mb-8"
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-primary">
                  {t('detailEyebrow')}
                </span>
                {service.diagnostics && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <ScanLine aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                    {t('diagnosticBadge')}
                  </span>
                )}
              </div>
              <h1 className="section-title mt-5 max-w-3xl sm:text-5xl">{service.title[typedLocale]}</h1>
              <p className="lead mt-5 max-w-2xl">{service.description[typedLocale]}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted">
                <span className="inline-flex items-center gap-2">
                  <Clock3 aria-hidden="true" className="h-4 w-4 text-primary" />
                  {formatDuration(service.durationMinutes, typedLocale)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Stethoscope aria-hidden="true" className="h-4 w-4 text-primary" />
                  {doctors.length} {locale === 'hu' ? 'szakorvos' : 'physicians'}
                </span>
                {specialty && (
                  <Link href={`/${locale}/specialties/${specialty.slug}`} className="text-primary hover:underline">
                    {specialty.name[typedLocale]}
                  </Link>
                )}
              </div>
            </div>

            <div className="rounded-[1.8rem] border border-primary/10 bg-white p-5 shadow-card lg:mb-0">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                {t('priceNote')}
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em] text-ink">
                {formatCurrency(service.price, typedLocale)}
              </p>
              <ButtonLink href={bookingHref} className="mt-4 w-full" withArrow>
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                {t('bookService')}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src={service.image}
              alt={service.imageAlt[typedLocale]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </div>

          <section aria-labelledby="service-general" className="mt-12">
            <p className="eyebrow mb-3">{t('generalInfo')}</p>
            <h2 id="service-general" className="section-title">
              {t('generalInfo')}
            </h2>
            <div className="prose-novamed mt-5 max-w-3xl">
              {service.generalInformation[typedLocale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="service-prep" className="mt-10 rounded-[2rem] border border-primary/15 bg-tint p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-primary">
                <Info aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h2 id="service-prep" className="text-xl font-semibold tracking-[-0.02em]">
                  {t('prepInfo')}
                </h2>
                <div className="mt-3 space-y-3 text-[0.95rem] leading-7 text-muted">
                  {service.preparationInformation[typedLocale].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="service-doctors" className="mt-14">
            <p className="eyebrow mb-3">{t('relatedDoctors')}</p>
            <h2 id="service-doctors" className="section-title">
              {t('relatedDoctors')}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t('relatedDoctorsText')}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  locale={typedLocale}
                  specialtyNames={getSpecialtiesByDoctor(doctor).map((item) => item.name[typedLocale])}
                  bookingHref={`/${locale}/appointments?specialty=${service.specialtyId}&service=${service.slug}&doctor=${doctor.slug}`}
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="service-faq" className="mt-14">
            <p className="eyebrow mb-3">{t('faq')}</p>
            <h2 id="service-faq" className="section-title">
              {t('faq')}
            </h2>
            <FAQAccordion items={faqItems} className="mt-6" />
          </section>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-surface p-5 text-xs leading-5 text-muted">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p>
              {locale === 'hu'
                ? 'A leírás általános tájékoztató jellegű, nem diagnosis és nem kezelési javaslat. Valódi vizsgálat esetén minden esetben a kezelőorvos tájékoztatása irányadó.'
                : 'This description is general information, not a diagnosis or treatment recommendation. For any real examination, always follow the treating physician.'}
            </p>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] border border-line bg-white p-6 shadow-card">
            <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
              {locale === 'hu' ? 'A vizsgálat' : 'The examination'}
            </h2>
            <dl className="mt-4 space-y-4 border-b border-line pb-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{common('duration')}</dt>
                <dd className="font-bold text-ink">{formatDuration(service.durationMinutes, typedLocale)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{common('price')}</dt>
                <dd className="font-bold text-ink">{formatCurrency(service.price, typedLocale)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('relatedDoctors')}</dt>
                <dd className="font-bold text-ink">{doctors.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('available')}</dt>
                <dd className="inline-flex items-center gap-1.5 font-bold text-green">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
                  {service.availability === 'available'
                    ? common('available')
                    : t('consultationOnly')}
                </dd>
              </div>
            </dl>
            <ButtonLink href={bookingHref} className="mt-5 w-full" withArrow>
              {t('bookService')}
            </ButtonLink>
            <p className="mt-3 text-center text-[0.7rem] leading-5 text-muted">{t('priceNote')}</p>
          </div>

          {related.length > 0 && (
            <div className="mt-4 rounded-[2rem] bg-surface p-5">
              <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                {locale === 'hu' ? 'Ugyanebben a szakterületben' : 'In the same specialty'}
              </h2>
              <ul className="mt-3 divide-y divide-line/70">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/${locale}/services/${item.slug}`}
                      className="flex min-h-12 items-center justify-between gap-3 py-1 text-sm font-semibold text-ink transition hover:text-primary"
                    >
                      <span>{item.title[typedLocale]}</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-y border-line/60 bg-surface py-14">
          <div className="container-page">
            <h2 className="section-title mb-6 text-2xl sm:text-3xl">
              {locale === 'hu' ? 'Kapcsolódó vizsgálatok' : 'Related examinations'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard
                  key={item.id}
                  service={item}
                  locale={typedLocale}
                  specialtyName={specialty?.name[typedLocale] ?? ''}
                  doctorCount={item.doctorIds.length}
                />
              ))}
            </div>
          </div>
        </section>
      )}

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
