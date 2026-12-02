import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, HeartHandshake, Scale, ShieldCheck, Accessibility } from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { BookingCta } from '@/components/sections/booking-cta';
import { getFeaturedDoctors, getSpecialtyDoctorCount, getSpecialtyServiceCount, specialties } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/about',
    image: '/images/clinic/reception.jpg',
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const home = await getTranslations('home');
  const common = await getTranslations('common');
  const typedLocale = locale as Locale;
  const team = getFeaturedDoctors().slice(0, 6);

  const values = [
    { icon: HeartHandshake, title: t('valueOne'), text: t('valueOneText') },
    { icon: Scale, title: t('valueTwo'), text: t('valueTwoText') },
    { icon: ShieldCheck, title: t('valueThree'), text: t('valueThreeText') },
    { icon: Accessibility, title: t('valueFour'), text: t('valueFourText') },
  ];

  const gallery = [
    { src: '/images/clinic/reception.jpg', caption: t('galleryOne') },
    { src: '/images/clinic/waiting-room.jpg', caption: t('galleryTwo') },
    { src: '/images/clinic/orthopedics.jpg', caption: t('galleryThree') },
    { src: '/images/clinic/ultrasound.jpg', caption: t('galleryFour') },
  ];

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <ButtonLink href={`/${locale}/appointments`} withArrow>
          {home('ctaButton')}
        </ButtonLink>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow mb-4">{t('conceptTitle')}</p>
            <h2 className="section-title max-w-2xl">{t('title')}</h2>
            <div className="prose-novamed mt-6 max-w-2xl">
              <p>{t('conceptTextOne')}</p>
              <p>{t('conceptTextTwo')}</p>
            </div>
          </div>
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] bg-surface">
            <Image
              src="/images/clinic/waiting-room.jpg"
              alt={
                typedLocale === 'hu'
                  ? 'A NOVAMED klinikai váróterem koncepciója'
                  : 'The NOVAMED clinic waiting area concept'
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line/60 bg-surface py-16 sm:py-20">
        <div className="container-page">
          <p className="eyebrow mb-4">{t('valuesTitle')}</p>
          <h2 className="section-title max-w-2xl">{t('valuesTitle')}</h2>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-3xl bg-white p-6">
                  <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
                  <h3 className="mt-4 font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">{t('galleryTitle')}</p>
            <h2 className="section-title">{t('galleryTitle')}</h2>
            <p className="mt-4 text-muted">{t('galleryText')}</p>
          </div>
          <p className="rounded-full bg-surface px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-muted">
            {common('demo')}
          </p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          {gallery.map((image, index) => (
            <figure
              key={image.src}
              className={
                index === 0
                  ? 'relative overflow-hidden rounded-[2rem] sm:col-span-2 lg:row-span-2'
                  : 'relative overflow-hidden rounded-[2rem]'
              }
            >
              <div className={index === 0 ? 'relative aspect-[4/3] lg:aspect-[4/4.7]' : 'relative aspect-[4/3]'}>
                <Image
                  src={image.src}
                  alt={image.caption}
                  fill
                  sizes={index === 0 ? '(max-width: 1024px) 100vw, 45vw' : '(max-width: 1024px) 50vw, 25vw'}
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary-strong">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-line/60 bg-surface py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow mb-3">{t('teamTitle')}</p>
              <h2 className="section-title">{t('teamTitle')}</h2>
              <p className="mt-4 max-w-2xl text-muted">{t('teamText')}</p>
            </div>
            <Link href={`/${locale}/doctors`} className="link-arrow">
              {common('viewAll')}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((doctor) => (
              <Link
                key={doctor.id}
                href={`/${locale}/doctors/${doctor.slug}`}
                className="group flex items-center gap-4 rounded-3xl bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src={doctor.portrait}
                    alt={doctor.portraitAlt[typedLocale]}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </span>
                <span>
                  <span className="block font-semibold text-ink transition group-hover:text-primary">
                    {doctor.name}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">{doctor.title[typedLocale]}</span>
                  <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.1em] text-primary">
                    {common('fictional')}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-3">{t('specialtiesTitle')}</p>
            <h2 className="section-title">{t('specialtiesTitle')}</h2>
            <p className="mt-4 max-w-2xl text-muted">{t('specialtiesText')}</p>
          </div>
          <Link href={`/${locale}/specialties`} className="link-arrow">
            {common('viewAll')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((specialty) => (
            <Link
              key={specialty.id}
              href={`/${locale}/specialties/${specialty.slug}`}
              className="group rounded-2xl border border-line bg-white p-4 transition hover:border-primary/30 hover:bg-tint"
            >
              <span className="block font-semibold text-ink group-hover:text-primary">
                {specialty.name[typedLocale]}
              </span>
              <span className="mt-1 block text-xs text-muted">
                {getSpecialtyServiceCount(specialty.id)} · {getSpecialtyDoctorCount(specialty.id)}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-xs leading-5 text-muted">{t('demo')}</p>
      </section>

      <BookingCta
        title={t('ctaTitle')}
        text={t('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
