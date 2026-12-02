import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { SpecialtyCatalog } from '@/components/specialties/specialty-catalog';
import { BookingCta } from '@/components/sections/booking-cta';
import {
  getSpecialtyDoctorCount,
  getSpecialtyServiceCount,
  specialties,
} from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'specialties' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/specialties',
  });
}

export default async function SpecialtiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('specialties');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;

  const serviceCounts = Object.fromEntries(
    specialties.map((specialty) => [specialty.id, getSpecialtyServiceCount(specialty.id)]),
  );
  const doctorCounts = Object.fromEntries(
    specialties.map((specialty) => [specialty.id, getSpecialtyDoctorCount(specialty.id)]),
  );

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <dl className="flex flex-wrap gap-3">
          {[
            [String(specialties.length), t('eyebrow')],
            [String(Object.values(serviceCounts).reduce((sum, count) => sum + count, 0)), t('servicesCount', { count: '' }).replace('{count}', '').trim()],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-primary/10 bg-white/80 px-4 py-3">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-xl font-semibold text-primary-strong">{value}</dd>
              <dd className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="container-page py-14 sm:py-20">
        <SpecialtyCatalog
          specialties={specialties}
          locale={typedLocale}
          serviceCounts={serviceCounts}
          doctorCounts={doctorCounts}
        />
      </section>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
