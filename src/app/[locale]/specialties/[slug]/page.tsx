import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CalendarDays, Check, Clock3, Stethoscope } from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { FAQAccordion } from '@/components/ui/accordion';
import { SpecialtyCard } from '@/components/specialties/specialty-card';
import { DoctorCard } from '@/components/doctors/doctor-card';
import { BookingCta } from '@/components/sections/booking-cta';
import {
  getDoctorsBySpecialty,
  getServicesBySpecialty,
  getSpecialty,
  getSpecialtyDoctorCount,
  getSpecialtyServiceCount,
  specialties,
  specialtyBySlug,
} from '@/content';
import { formatCurrency, formatDuration } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return specialties.map((specialty) => ({ slug: specialty.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const specialty = specialtyBySlug.get(slug);
  if (!specialty) return {};
  return buildPageMetadata({
    locale: locale as Locale,
    title: specialty.name[locale as Locale],
    description: specialty.shortDescription[locale as Locale],
    pathname: `/specialties/${slug}`,
  });
}

export default async function SpecialtyDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const specialty = getSpecialty(slug);
  if (!specialty) notFound();

  const typedLocale = locale as Locale;
  const t = await getTranslations('specialties');
  const common = await getTranslations('common');
  const services = getServicesBySpecialty(specialty.id);
  const doctors = getDoctorsBySpecialty(specialty.id);
  const home = await getTranslations('home');
  const faqItems = specialty.faq.map((item) => ({
    id: item.id,
    question: item.question[typedLocale],
    answer: item.answer[typedLocale],
  }));
  const lowestPrice = Math.min(...services.map((service) => service.price));

  return (
    <>
      <PageHero
        eyebrow={t('detailEyebrow')}
        title={specialty.name[typedLocale]}
        description={specialty.tagline[typedLocale]}
        tone="tint"
        breadcrumbs={
          <Breadcrumbs
            locale={locale}
            label={common('breadcrumb')}
            items={[{ label: t('eyebrow'), href: `/${locale}/specialties` }, { label: specialty.name[typedLocale] }]}
          />
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink
            href={`/${locale}/appointments?specialty=${specialty.slug}`}
            withArrow
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
            {t('bookCta')}
          </ButtonLink>
          <ButtonLink href={`/${locale}/doctors`} variant="secondary">
            {t('relatedDoctors')}
          </ButtonLink>
        </div>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-muted">
          <span className="rounded-full bg-white px-3 py-1.5">{t('servicesCount', { count: services.length })}</span>
          <span className="rounded-full bg-white px-3 py-1.5">{t('doctorsCount', { count: doctors.length })}</span>
          <span className="rounded-full bg-white px-3 py-1.5">{common('from', { price: formatCurrency(lowestPrice, typedLocale) })}</span>
        </div>
      </PageHero>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <section aria-labelledby="overview-title">
            <h2 id="overview-title" className="section-title">
              {t('overview')}
            </h2>
            <p className="prose-novamed mt-5 max-w-3xl">{specialty.intro[typedLocale]}</p>
            <div className="mt-8 rounded-3xl bg-surface p-6 sm:p-8">
              <h3 className="text-[0.76rem] font-bold uppercase tracking-[0.14em] text-primary">
                {t('approach')}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-1">
                {specialty.approach[typedLocale].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-6 text-ink/85">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-green">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="services-title" className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">{t('relatedServices')}</p>
                <h2 id="services-title" className="section-title">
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
                  <Link
                    href={`/${locale}/services/${service.slug}`}
                    className="group grid gap-3 py-5 transition sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6"
                  >
                    <div>
                      <h3 className="text-[1.05rem] font-semibold leading-snug text-ink transition group-hover:text-primary">
                        {service.title[typedLocale]}
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">{service.description[typedLocale]}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                      <Clock3 aria-hidden="true" className="h-4 w-4 text-primary/60" />
                      {formatDuration(service.durationMinutes, typedLocale)}
                    </span>
                    <span className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="font-bold text-ink">{formatCurrency(service.price, typedLocale)}</span>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-tint text-primary transition group-hover:bg-primary group-hover:text-white">
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="doctors-title" className="mt-16">
            <p className="eyebrow mb-3">{t('relatedDoctors')}</p>
            <h2 id="doctors-title" className="section-title">
              {t('relatedDoctors')}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t('relatedDoctorsText')}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {doctors.slice(0, 3).map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  locale={typedLocale}
                  specialtyNames={[specialty.name[typedLocale]]}
                  bookingHref={
                    services[0]
                      ? `/${locale}/appointments?specialty=${specialty.slug}&service=${services[0].slug}&doctor=${doctor.slug}`
                      : `/${locale}/doctors/${doctor.slug}`
                  }
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="prices-title" className="mt-16">
            <p className="eyebrow mb-3">{t('prices')}</p>
            <h2 id="prices-title" className="section-title">
              {t('prices')}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t('pricesText')}</p>
            <div className="mt-6 overflow-hidden rounded-3xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-[0.7rem] font-bold uppercase tracking-[0.1em] text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      {common('duration')}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {common('duration')}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      {common('price')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id} className="border-t border-line/70">
                      <td className="px-4 py-3 font-semibold text-ink">{service.title[typedLocale]}</td>
                      <td className="px-4 py-3 text-muted">{formatDuration(service.durationMinutes, typedLocale)}</td>
                      <td className="px-4 py-3 text-right font-bold text-ink">{formatCurrency(service.price, typedLocale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted">{t('allPricesDemo')}</p>
          </section>

          <section aria-labelledby="process-title" className="mt-16">
            <p className="eyebrow mb-3">{t('process')}</p>
            <h2 id="process-title" className="section-title">
              {t('process')}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t('processText')}</p>
            <ol className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                [t('processStepOne'), t('processStepOneText')],
                [t('processStepTwo'), t('processStepTwoText')],
                [t('processStepThree'), t('processStepThreeText')],
              ].map(([title, text], index) => (
                <li key={title} className="rounded-3xl bg-surface p-5">
                  <span className="font-display text-xs font-bold tracking-[0.12em] text-primary">0{index + 1}</span>
                  <h3 className="mt-2 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="faq-title" className="mt-16">
            <p className="eyebrow mb-3">{t('faq')}</p>
            <h2 id="faq-title" className="section-title">
              {t('faq')}
            </h2>
            <FAQAccordion items={faqItems} className="mt-6" />
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] border border-line bg-white p-6 shadow-card">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">{t('detailEyebrow')}</p>
            <h2 className="mt-2 font-display text-xl font-semibold">{specialty.name[typedLocale]}</h2>
            <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('servicesCount', { count: '' }).replace('{count}', '').trim()}</dt>
                <dd className="font-bold text-ink">{services.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t('relatedDoctors')}</dt>
                <dd className="font-bold text-ink">{doctors.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{common('from')}</dt>
                <dd className="font-bold text-ink">{formatCurrency(lowestPrice, typedLocale)}</dd>
              </div>
            </dl>
            <ButtonLink
              href={`/${locale}/appointments?specialty=${specialty.slug}`}
              className="mt-6 w-full"
              withArrow
            >
              {t('bookCta')}
            </ButtonLink>
            <p className="mt-3 text-center text-[0.7rem] leading-5 text-muted">{t('bookCtaText')}</p>
          </div>

          <div className="mt-4 rounded-[2rem] bg-tint p-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
              <Stethoscope aria-hidden="true" className="h-4 w-4" />
              {common('demo')}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {locale === 'hu'
                ? 'A szakorvosok, árak és időpontok fiktívek. A weboldal nem nyújt egészségügyi ellátást.'
                : 'The physicians, prices and appointments are fictional. This website does not provide medical care.'}
            </p>
          </div>
        </aside>
      </div>

      {specialties.filter((candidate) => candidate.id !== specialty.id).length > 0 && (
        <section aria-labelledby="related-specialties" className="border-y border-line/60 bg-surface py-14">
          <div className="container-page">
            <h2 id="related-specialties" className="section-title mb-6 text-2xl sm:text-3xl">
              {locale === 'hu' ? 'További szakterületek' : 'Other specialties'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specialties
                .filter((candidate) => candidate.id !== specialty.id)
                .slice(0, 4)
                .map((candidate) => (
                  <SpecialtyCard
                    key={candidate.id}
                    specialty={candidate}
                    locale={typedLocale}
                    serviceCount={getSpecialtyServiceCount(candidate.id)}
                    doctorCount={getSpecialtyDoctorCount(candidate.id)}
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
        primaryHref={`/${locale}/appointments?specialty=${specialty.slug}`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
