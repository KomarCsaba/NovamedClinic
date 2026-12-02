import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Check, HeartHandshake, Layers3 } from 'lucide-react';
import type { Locale } from '@/types';

export async function ApproachSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  return (
    <section className="container-page py-20 sm:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-4">{t('introEyebrow')}</p>
          <h2 className="section-title max-w-lg">{t('introTitle')}</h2>
          <p className="lead mt-6 max-w-xl">{t('introText')}</p>
          <div className="relative mt-8 aspect-[5/3] overflow-hidden rounded-[2rem] bg-surface shadow-card">
            <Image
              src="/images/clinic/reception.jpg"
              alt={
                locale === 'hu'
                  ? 'A fogadótér koncepciója: világos, nyitott klinikai recepció'
                  : 'Reception concept: a bright, open clinic entrance area'
              }
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" aria-hidden="true" />
            <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.7rem] font-semibold text-primary-strong">
              {locale === 'hu' ? 'Világos, emberléptékű terek' : 'Bright, human-scale spaces'}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-5">
          <div className="grid gap-4 rounded-[2rem] border border-line/80 bg-white p-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8">
            <span className="icon-tile bg-tint text-primary">
              <HeartHandshake aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{t('introPointOne')}</h3>
              <p className="mt-2 text-[0.96rem] leading-7 text-muted">{t('introPointOneText')}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink/80">
                {[
                  locale === 'hu' ? 'Nyugodt váróterem' : 'Calm waiting area',
                  locale === 'hu' ? 'Diszkrét beszélgetési lehetőség' : 'Private conversation spaces',
                  locale === 'hu' ? 'Akadálymentes közlekedés' : 'Accessible circulation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check aria-hidden="true" className="h-4 w-4 text-green" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 rounded-[2rem] bg-tint p-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8">
            <span className="icon-tile bg-white text-primary">
              <Layers3 aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{t('introPointTwo')}</h3>
              <p className="mt-2 text-[0.96rem] leading-7 text-muted">{t('introPointTwoText')}</p>
            </div>
          </div>

          <figure className="relative overflow-hidden rounded-[2rem] bg-navy px-7 py-8 text-white sm:px-9 sm:py-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10"
            />
            <blockquote className="relative font-display text-[1.45rem] font-medium leading-snug tracking-[-0.025em] text-white/95 sm:text-[1.7rem]">
              {locale === 'hu'
                ? '„A bizalom akkor születik meg, amikor a páciens érti, mi történik vele.”'
                : '“Trust begins when a patient understands what is happening.”'}
            </blockquote>
            <figcaption className="relative mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#8FD4C2]">
              {locale === 'hu' ? 'A NOVAMED tervezési elve' : 'The NOVAMED design principle'}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
