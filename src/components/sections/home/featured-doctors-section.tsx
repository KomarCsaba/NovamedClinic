import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { DoctorCard } from '@/components/doctors/doctor-card';
import {
  doctors,
  getFeaturedDoctors,
  getServicesByDoctor,
  getSpecialtiesByDoctor,
  getSpecialty,
} from '@/content';
import type { Locale } from '@/types';

export async function FeaturedDoctorsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const common = await getTranslations('common');
  const featured = getFeaturedDoctors().slice(0, 4);

  return (
    <section className="border-y border-line/60 bg-surface py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">{t('doctorsEyebrow')}</p>
            <h2 className="section-title">{t('doctorsTitle')}</h2>
            <p className="lead mt-5 max-w-xl">{t('doctorsText')}</p>
          </div>
          <Link href={`/${locale}/doctors`} className="link-arrow shrink-0">
            {common('viewAll')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((doctor, index) => {
            const firstService = getServicesByDoctor(doctor.id)[0];
            const primarySpecialty = getSpecialty(doctor.specialtyIds[0] ?? '');
            const bookingHref =
              firstService && primarySpecialty
                ? `/${locale}/appointments?specialty=${primarySpecialty.slug}&service=${firstService.slug}&doctor=${doctor.slug}`
                : `/${locale}/doctors/${doctor.slug}`;
            return (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                locale={locale}
                specialtyNames={getSpecialtiesByDoctor(doctor).map((item) => item.name[locale])}
                bookingHref={bookingHref}
                priority={index < 2}
              />
            );
          })}
        </div>

        <p className="mt-6 text-xs leading-5 text-muted">
          {locale === 'hu'
            ? `A katalógusban ${doctors.length} fiktív szakorvosi profil szerepel.`
            : `The catalogue contains ${doctors.length} fictional physician profiles.`}
        </p>
      </div>
    </section>
  );
}
