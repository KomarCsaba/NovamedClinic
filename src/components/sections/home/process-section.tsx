import { getTranslations } from 'next-intl/server';
import { CalendarCheck2, DoorOpen, Stethoscope, FileText } from 'lucide-react';
import type { Locale } from '@/types';

export async function ProcessSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const steps = [
    { icon: CalendarCheck2, title: t('processOneTitle'), text: t('processOneText') },
    { icon: DoorOpen, title: t('processTwoTitle'), text: t('processTwoText') },
    { icon: Stethoscope, title: t('processThreeTitle'), text: t('processThreeText') },
    { icon: FileText, title: t('processFourTitle'), text: t('processFourText') },
  ];

  return (
    <section className="container-page py-20 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-4 justify-center">{t('processEyebrow')}</p>
        <h2 className="section-title">{t('processTitle')}</h2>
        <p className="lead mt-5">{t('processText')}</p>
      </div>

      <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-line lg:block"
        />
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="relative">
              <div className="relative z-10 mb-5 flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-full border-8 border-white bg-tint text-primary shadow-sm">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="font-display text-[0.72rem] font-bold uppercase tracking-[0.16em] text-muted">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-[1.1rem] font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 max-w-xs text-[0.9rem] leading-6 text-muted">{step.text}</p>
            </li>
          );
        })}
      </ol>

      <p className="mt-10 rounded-2xl bg-surface px-5 py-4 text-center text-xs leading-5 text-muted lg:mx-auto lg:max-w-2xl">
        {locale === 'hu'
          ? 'A folyamat demonstrációs leírás. Valódi klinikai látogatás esetén a helyszín és a kezelőorvos tájékoztatása irányadó.'
          : 'This process is a demonstration description. In real care, the clinic and treating physician provide the relevant information.'}
      </p>
    </section>
  );
}
