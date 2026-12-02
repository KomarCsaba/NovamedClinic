/**
 * A NOVAMED Clinic központi típusdefiníciói.
 * Minden entitás azonosítóval és lokalizált tartalommal rendelkezik, hogy az adatok
 * bővítése ne igényeljen komponensmódosítást.
 */

export const locales = ['hu', 'en'] as const;
export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type LanguageCode = 'hu' | 'en' | 'de' | 'fr' | 'es' | 'it';

export interface Language {
  code: LanguageCode;
  label: LocalizedText;
}

export type SpecialtyIconName =
  | 'stethoscope'
  | 'heart-pulse'
  | 'sparkles'
  | 'bone'
  | 'brain'
  | 'ear'
  | 'activity'
  | 'scan';

export interface FAQItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface Specialty {
  id: string;
  slug: string;
  name: LocalizedText;
  shortName: LocalizedText;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  intro: LocalizedText;
  approach: LocalizedList;
  icon: SpecialtyIconName;
  accent: string;
  softAccent: string;
  featured: boolean;
  faq: FAQItem[];
}

export interface ScheduleBlock {
  /** 24 órás formátum, Europe/Budapest időzónában. */
  start: string;
  end: string;
}

export interface DoctorSchedule {
  /** 0 = vasárnap, 1 = hétfő ... 6 = szombat */
  weekdays: number[];
  blocks: ScheduleBlock[];
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  title: LocalizedText;
  role: LocalizedText;
  specialtyIds: string[];
  shortBio: LocalizedText;
  bio: LocalizedList;
  interests: LocalizedList;
  languages: LanguageCode[];
  portrait: string;
  portraitAlt: LocalizedText;
  accent: string;
  featured: boolean;
  schedule: DoctorSchedule;
}

export interface Service {
  id: string;
  slug: string;
  title: LocalizedText;
  specialtyId: string;
  description: LocalizedText;
  generalInformation: LocalizedList;
  preparationInformation: LocalizedList;
  durationMinutes: number;
  price: number;
  doctorIds: string[];
  faq: FAQItem[];
  featured: boolean;
  availability: 'available' | 'consultation-only';
  diagnostics: boolean;
  image: string;
  imageAlt: LocalizedText;
}

export interface ClinicLocation {
  id: string;
  name: LocalizedText;
  district: LocalizedText;
  addressNote: LocalizedText;
  hours: Array<{ days: LocalizedText; hours: LocalizedText }>;
  transport: LocalizedList;
  parking: LocalizedText;
  accessibility: LocalizedText;
  phone: string;
  email: string;
}

export type ArticleCategory =
  | 'patient-care'
  | 'prevention'
  | 'digital-health'
  | 'clinic-life';

export interface ArticleSection {
  heading: LocalizedText;
  paragraphs: LocalizedList;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Article {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  category: ArticleCategory;
  coverImage: string;
  coverAlt: LocalizedText;
  publishedAt: string;
  readingMinutes: number;
  featured: boolean;
  sections: ArticleSection[];
  sources: ArticleSource[];
}

export interface AppointmentSlot {
  date: string;
  startTime: string;
  endTime: string;
  doctorId: string;
  serviceId: string;
  period: 'morning' | 'afternoon';
}

export type BookingDoctorChoice = string | 'any';

export interface BookingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  demoConsent: boolean;
}

export interface BookingSelection {
  specialtyId: string | null;
  serviceId: string | null;
  doctorId: BookingDoctorChoice | null;
  date: string | null;
  startTime: string | null;
  slotDoctorId: string | null;
}

export type BookingStep =
  | 'specialty'
  | 'service'
  | 'doctor'
  | 'time'
  | 'details'
  | 'summary'
  | 'confirmation';

export interface BookingSearchParams {
  specialty?: string;
  service?: string;
  doctor?: string;
  date?: string;
  time?: string;
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  href: string;
}
