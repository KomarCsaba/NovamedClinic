import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import { footerNavigation } from '@/config/site';
import { clinicLocation } from '@/content/clinic';
import type { Locale } from '@/types';

interface SiteFooterProps {
  locale: Locale;
}

export async function SiteFooter({ locale }: SiteFooterProps) {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const common = await getTranslations('common');
  const meta = await getTranslations('meta');
  const topbar = await getTranslations('topbar');

  return (
    <footer className="mt-24 bg-navy text-white">
      <div className="border-b border-white/10 bg-white/[0.035]">
        <div className="container-page py-4">
          <p className="flex items-start gap-3 text-sm leading-6 text-white/70">
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8FD4C2]" />
            <span>
              <strong className="font-bold text-white">{t('demoBadge')}</strong> · {t('about')}
            </span>
          </p>
        </div>
      </div>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr] lg:gap-10">
        <div>
          <Logo tone="inverse" />
          <p className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-white/95">
            {meta('tagline')}
          </p>
          <p className="mt-3 max-w-sm text-[0.92rem] leading-6 text-white/60">{t('address')}</p>
          <div className="mt-6 space-y-2.5 text-sm">
            <a
              href={`tel:${clinicLocation.phone.replace(/\s/g, '')}`}
              className="flex min-h-11 items-center gap-3 text-white/75 transition hover:text-white"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-[#8FD4C2]" />
              {clinicLocation.phone}
              <span className="text-xs text-white/70">({common('demo')})</span>
            </a>
            <a
              href={`mailto:${clinicLocation.email}`}
              className="flex min-h-11 items-center gap-3 text-white/75 transition hover:text-white"
            >
              <Mail aria-hidden="true" className="h-4 w-4 text-[#8FD4C2]" />
              {clinicLocation.email}
            </a>
            <p className="flex items-start gap-3 pt-1 text-white/60">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#8FD4C2]" />
              {clinicLocation.district[locale]}
            </p>
          </div>
        </div>

        <FooterColumn title={t('explore')}>
          {footerNavigation.explore.map((item) => (
            <FooterLink key={item.href} href={`/${locale}${item.href}`}>
              {nav(item.key)}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={t('clinic')}>
          {footerNavigation.clinic.map((item) => (
            <FooterLink key={item.href} href={`/${locale}${item.href}`}>
              {nav(item.key)}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={t('contact')}>
          {footerNavigation.contact.map((item) => (
            <FooterLink key={item.href} href={`/${locale}${item.href}`}>
              {nav(item.key)}
            </FooterLink>
          ))}
          <FooterLink href={`/${locale}/appointments`}>{nav('appointments')}</FooterLink>
          <li>
            <span className="mt-2 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white/70">
              {topbar('hoursShort')}
            </span>
            <span className="mt-1 block text-sm text-white/65">{topbar('hours')}</span>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs leading-5 text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
          <p className="max-w-xl sm:text-right">{t('noindex')}</p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0E2C3B]">
        <div className="container-page flex items-start gap-3 py-4 text-xs leading-5 text-white/65">
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#8FD4C2]" />
          <p>{t('emergency')}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.74rem] font-bold uppercase tracking-[0.18em] text-white/70">{title}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-10 items-center text-sm text-white/70 transition hover:text-white hover:underline hover:underline-offset-4"
      >
        {children}
      </Link>
    </li>
  );
}
