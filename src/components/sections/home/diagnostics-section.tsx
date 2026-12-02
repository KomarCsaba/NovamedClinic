import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, ScanLine, HeartPulse, FlaskConical } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button-link';
import type { Locale } from '@/types';

export async function DiagnosticsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const points = [
    { icon: ScanLine, title: t('diagnosticsPointOne'), text: t('diagnosticsPointOneText') },
    { icon: HeartPulse, title: t('diagnosticsPointTwo'), text: t('diagnosticsPointTwoText') },
    { icon: FlaskConical, title: t('diagnosticsPointThree'), text: t('diagnosticsPointThreeText') },
  ];

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.06]" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-4 text-[#8FD4C2]">{t('diagnosticsEyebrow')}</p>
          <h2 className="section-title max-w-xl text-white">{t('diagnosticsTitle')}</h2>
          <p className="lead mt-5 max-w-xl text-white/70">{t('diagnosticsText')}</p>

          <div className="mt-8 space-y-5">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex gap-4">
                  <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#8FD4C2]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{point.title}</h3>
                    <p className="mt-1 max-w-lg text-sm leading-6 text-white/60">{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <ButtonLink
            href={`/${locale}/diagnostics`}
            variant="navy"
            withArrow
            className="mt-9"
          >
            {t('diagnosticsCta')}
          </ButtonLink>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.2rem] border border-white/10">
            <Image
              src="/images/clinic/ultrasound.jpg"
              alt={
                locale === 'hu'
                  ? 'Ultrahangos vizsgálat modern klinikai környezetben'
                  : 'Ultrasound examination in a modern clinical environment'
              }
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" aria-hidden="true" />
          </div>
          <div className="absolute -bottom-6 -left-4 w-[56%] overflow-hidden rounded-3xl border border-white/20 bg-white p-4 shadow-float sm:-left-6 sm:w-[48%] sm:p-5">
            <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.13em] text-primary">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green" />
              {locale === 'hu' ? 'Diagnosztikai környezet' : 'Diagnostic environment'}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {locale === 'hu'
                ? 'Nyugodt vizsgálat, érthető tájékoztatás, egyértelmű következő lépések.'
                : 'Calm assessment, clear information and straightforward next steps.'}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-primary">
              {locale === 'hu' ? 'Részletek' : 'Learn more'}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
