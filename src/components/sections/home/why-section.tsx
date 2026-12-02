import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { HeartHandshake, ReceiptText, CalendarCheck2, ScanLine, LayoutGrid } from 'lucide-react';
import type { Locale } from '@/types';

export async function WhySection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const values = [
    { icon: HeartHandshake, title: t('whyOneTitle'), text: t('whyOneText') },
    { icon: ReceiptText, title: t('whyTwoTitle'), text: t('whyTwoText') },
    { icon: CalendarCheck2, title: t('whyThreeTitle'), text: t('whyThreeText') },
    { icon: ScanLine, title: t('whyFourTitle'), text: t('whyFourText') },
    { icon: LayoutGrid, title: t('whyFiveTitle'), text: t('whyFiveText') },
  ];

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4">{t('whyEyebrow')}</p>
          <h2 className="section-title max-w-lg">{t('whyTitle')}</h2>
          <p className="lead mt-5 max-w-lg">{t('whyText')}</p>

          <div className="relative mt-9 overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[4/3.2]">
              <Image
                src="/images/clinic/corridor.jpg"
                alt={
                  locale === 'hu'
                    ? 'Világos, csendes klinikai folyosó a koncepcióban'
                    : 'A bright, quiet clinic corridor in the concept'
                }
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <p className="max-w-[15rem] font-display text-lg font-semibold leading-snug text-white">
                {locale === 'hu' ? 'Egy helyszín. Egy összefüggő élmény.' : 'One location. One coherent experience.'}
              </p>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-primary">
                <LayoutGrid aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>

        <ol className="divide-y divide-line/80 border-y border-line/80">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="group grid grid-cols-[auto_1fr] gap-5 py-6 sm:gap-7 sm:py-7">
                <div className="flex flex-col items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-tint text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="mt-3 text-[0.68rem] font-bold tracking-[0.14em] text-muted">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-[1.18rem] font-semibold tracking-[-0.025em]">{item.title}</h3>
                  <p className="mt-1.5 max-w-xl text-[0.94rem] leading-7 text-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
