import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SpecialtyCard } from '@/components/specialties/specialty-card';
import {
  getSpecialtyDoctorCount,
  getSpecialtyServiceCount,
  specialties,
} from '@/content';
import type { Locale } from '@/types';

export async function SpecialtiesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const common = await getTranslations('common');

  return (
    <section className="border-y border-line/60 bg-surface py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">{t('specialtiesEyebrow')}</p>
            <h2 className="section-title">{t('specialtiesTitle')}</h2>
            <p className="lead mt-5 max-w-xl">{t('specialtiesText')}</p>
          </div>
          <Link href={`/${locale}/specialties`} className="link-arrow shrink-0">
            {common('viewAll')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((specialty, index) => (
            <SpecialtyCard
              key={specialty.id}
              specialty={specialty}
              locale={locale}
              serviceCount={getSpecialtyServiceCount(specialty.id)}
              doctorCount={getSpecialtyDoctorCount(specialty.id)}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
