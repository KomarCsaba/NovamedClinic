import type { Locale } from '@/types';

const localeMap: Record<Locale, string> = {
  hu: 'hu-HU',
  en: 'en-GB',
};

export function formatCurrency(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(localeMap[locale], {
    style: 'currency',
    currency: 'HUF',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number, locale: Locale): string {
  return locale === 'hu' ? `${minutes} perc` : `${minutes} min`;
}

export function formatDate(date: Date | string, locale: Locale, options?: Intl.DateTimeFormatOptions): string {
  const value = typeof date === 'string' ? new Date(`${date}T12:00:00Z`) : date;
  return new Intl.DateTimeFormat(localeMap[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Europe/Budapest',
    ...options,
  }).format(value);
}

export function formatShortDate(date: Date | string, locale: Locale): string {
  return formatDate(date, locale, { month: 'short', day: 'numeric', weekday: 'short' });
}

export function formatDateKey(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMap[locale], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Europe/Budapest',
  }).format(date);
}

export function formatMonth(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMap[locale], {
    year: 'numeric',
    month: 'long',
    timeZone: 'Europe/Budapest',
  }).format(date);
}

export function getReadingTimeLabel(minutes: number, locale: Locale): string {
  return locale === 'hu' ? `${minutes} perc olvasás` : `${minutes} min read`;
}
