'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { Menu, X, CalendarDays, Phone, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { mainNavigation, secondaryNavigation } from '@/config/site';
import { Logo } from '@/components/ui/logo';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { clinicLocation } from '@/content/clinic';

interface MobileMenuProps {
  locale: 'hu' | 'en';
  appointmentLabel: string;
}

export function MobileMenu({ locale, appointmentLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const t = useTranslations('nav');
  const common = useTranslations('common');
  const topbar = useTranslations('topbar');

  const allItems = [...mainNavigation, ...secondaryNavigation];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-primary transition hover:bg-tint xl:hidden"
          aria-label={common('menu')}
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/40 backdrop-blur-[2px] data-[state=closed]:animate-[fade-up_0.15s_ease-in_reverse] xl:hidden" />
        <Dialog.Content
          className="fixed inset-y-0 right-0 z-[60] flex w-[min(92vw,26rem)] flex-col bg-white shadow-float focus:outline-none xl:hidden"
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title asChild>
              <Logo />
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface text-primary transition hover:bg-tint"
                aria-label={common('close')}
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-6 pt-5">
            <Link
              href={`/${locale}/appointments`}
              onClick={() => setOpen(false)}
              className="button-primary mb-5 w-full"
            >
              <CalendarDays aria-hidden="true" className="h-5 w-5" />
              {appointmentLabel}
            </Link>

            <div className="mb-4 flex items-center justify-between rounded-2xl bg-surface px-4 py-3">
              <span className="text-sm font-bold text-muted">{common('language')}</span>
              <LanguageSwitcher locale={locale} />
            </div>

            <nav aria-label={localizedNavLabel(locale)}>
              <ul className="space-y-1">
                {allItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center justify-between rounded-2xl px-3 text-[1.02rem] font-semibold text-ink transition hover:bg-tint hover:text-primary"
                    >
                      {t(item.key)}
                      <ArrowRight aria-hidden="true" className="h-4 w-4 text-muted/60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 rounded-3xl bg-surface p-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
                {topbar('hoursShort')}
              </p>
              <p className="mt-1 font-semibold text-ink">{topbar('hours')}</p>
              <a
                href={`tel:${clinicLocation.phone.replace(/\s/g, '')}`}
                className="mt-4 flex min-h-11 items-center gap-2 text-sm font-bold text-primary"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                {clinicLocation.phone}
                <span className="text-xs font-medium text-muted">({common('demo')})</span>
              </a>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted">{topbar('demoNote')}</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function localizedNavLabel(locale: 'hu' | 'en') {
  return locale === 'hu' ? 'Fő navigáció' : 'Main navigation';
}
