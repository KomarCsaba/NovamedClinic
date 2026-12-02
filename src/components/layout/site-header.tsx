'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ChevronDown, Clock3, Phone, CalendarDays } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/ui/logo';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { MobileMenu } from '@/components/layout/mobile-menu';
import { mainNavigation, secondaryNavigation } from '@/config/site';
import { clinicLocation } from '@/content/clinic';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  locale: 'hu' | 'en';
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const common = useTranslations('common');
  const topbar = useTranslations('topbar');
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreContainerRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    function onPointerDown(event: MouseEvent) {
      if (!moreContainerRef.current?.contains(event.target as Node)) setMoreOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const appointmentLabel = t('appointments');
  const isSecondaryActive = secondaryNavigation.some((item) =>
    pathname.startsWith(`/${locale}${item.href}`),
  );

  return (
    <>
      <div className="bg-navy text-white">
        <div className="container-page flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-[0.72rem] font-semibold tracking-wide">
          <p className="flex items-center gap-2 text-white/75">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5DC5A5]" />
            {topbar('demoNote')}
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden items-center gap-1.5 text-white/75 sm:flex">
              <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
              {topbar('hours')}
            </p>
            <a
              href={`tel:${clinicLocation.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 text-white transition hover:text-[#A9DCEB]"
              aria-label={`${topbar('phoneLabel')}: ${clinicLocation.phone} (${common('demo')})`}
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{clinicLocation.phone}</span>
              <span className="md:hidden">{common('phone')}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-white">
        <div className="container-page flex h-[4.9rem] items-center justify-between gap-5">
          <Link href={`/${locale}`} className="shrink-0 rounded-2xl focus-visible:outline-offset-4">
            <Logo />
            <span className="sr-only"> – {common('home')}</span>
          </Link>

          <nav aria-label={locale === 'hu' ? 'Fő navigáció' : 'Main navigation'} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNavigation.map((item) => {
                const href = `/${locale}${item.href}`;
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.86rem] font-semibold transition hover:bg-surface hover:text-primary xl:px-4',
                        active ? 'bg-tint text-primary' : 'text-ink/80',
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                );
              })}
              <li className="relative" ref={moreContainerRef}>
                <button
                  type="button"
                  ref={moreButtonRef}
                  onClick={() => setMoreOpen((previous) => !previous)}
                  aria-expanded={moreOpen}
                  aria-controls="more-navigation"
                  className={cn(
                    'inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-[0.86rem] font-semibold transition hover:bg-surface hover:text-primary xl:px-4',
                    isSecondaryActive ? 'bg-tint text-primary' : 'text-ink/80',
                  )}
                >
                  {t('more')}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('h-3.5 w-3.5 transition-transform', moreOpen && 'rotate-180')}
                  />
                </button>
                {moreOpen && (
                  <div
                    id="more-navigation"
                    className="absolute right-0 top-[calc(100%+0.6rem)] w-64 rounded-3xl border border-line bg-white p-2 shadow-float"
                  >
                    <ul>
                      {secondaryNavigation.map((item) => {
                        const href = `/${locale}${item.href}`;
                        return (
                          <li key={item.href}>
                            <Link
                              href={href}
                              className="flex min-h-11 items-center rounded-2xl px-3 text-sm font-semibold text-ink transition hover:bg-tint hover:text-primary"
                            >
                              {t(item.key)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher locale={locale} className="hidden sm:inline-flex" />
            <Link
              href={`/${locale}/appointments`}
              className="button-primary hidden !min-h-11 !px-5 !py-2.5 text-[0.86rem] md:inline-flex"
            >
              <CalendarDays aria-hidden="true" className="h-4 w-4" />
              {appointmentLabel}
            </Link>
            <MobileMenu locale={locale} appointmentLabel={appointmentLabel} />
          </div>
        </div>
      </header>
    </>
  );
}
