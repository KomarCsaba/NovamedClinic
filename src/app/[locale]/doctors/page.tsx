import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { DoctorCatalog } from '@/components/doctors/doctor-catalog';
import { BookingCta } from '@/components/sections/booking-cta';
import { doctors, getServicesByDoctor, getSpecialty, specialties } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export const dynamic = 'force-static';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'doctors' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/doctors',
  });
}

export default async function DoctorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('doctors');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;

  const specialtyOptions = specialties.map((specialty) => ({
    id: specialty.id,
    name: specialty.name[typedLocale],
  }));

  const bookingHrefByDoctor = Object.fromEntries(
    doctors.map((doctor) => {
      const service = getServicesByDoctor(doctor.id)[0];
      const specialty = service ? getSpecialty(service.specialtyId) : undefined;
      const href =
        service && specialty
          ? `/${locale}/appointments?specialty=${specialty.slug}&service=${service.slug}&doctor=${doctor.slug}`
          : `/${locale}/doctors/${doctor.slug}`;
      return [doctor.id, href];
    }),
  );

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="light"
      >
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted">
          <span className="rounded-full bg-surface px-3 py-1.5">
            {doctors.length} {locale === 'hu' ? 'fiktív profil' : 'fictional profiles'}
          </span>
          <span className="rounded-full bg-tint px-3 py-1.5 text-primary">
            {specialties.length} {locale === 'hu' ? 'szakterület' : 'specialties'}
          </span>
          <span className="rounded-full bg-surface px-3 py-1.5">
            {locale === 'hu' ? 'Generált portrék' : 'Generated portraits'}
          </span>
        </div>
      </PageHero>

      <section className="container-page py-12 sm:py-16">
        <DoctorCatalog
          doctors={doctors}
          specialties={specialtyOptions}
          locale={typedLocale}
          bookingHrefByDoctor={bookingHrefByDoctor}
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
