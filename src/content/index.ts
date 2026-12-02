import { articles, articleBySlug } from '@/content/articles';
import { doctors, doctorById, doctorBySlug } from '@/content/doctors';
import { specialties, specialtyById, specialtyBySlug } from '@/content/specialties';
import { services, serviceById, serviceBySlug } from '@/content/services';
import { normalizeSearch } from '@/lib/utils';
import type { Article, Doctor, Locale, Service, Specialty } from '@/types';

export {
  articles,
  articleBySlug,
  doctors,
  doctorById,
  doctorBySlug,
  specialties,
  specialtyById,
  specialtyBySlug,
  services,
  serviceById,
  serviceBySlug,
};

export function getSpecialty(idOrSlug: string): Specialty | undefined {
  return specialtyById.get(idOrSlug) ?? specialtyBySlug.get(idOrSlug);
}

export function getDoctor(idOrSlug: string): Doctor | undefined {
  return doctorById.get(idOrSlug) ?? doctorBySlug.get(idOrSlug);
}

export function getService(idOrSlug: string): Service | undefined {
  return serviceById.get(idOrSlug) ?? serviceBySlug.get(idOrSlug);
}

export function getServicesBySpecialty(specialtyId: string): Service[] {
  return services.filter((service) => service.specialtyId === specialtyId);
}

export function getDoctorsBySpecialty(specialtyId: string): Doctor[] {
  return doctors.filter((doctor) => doctor.specialtyIds.includes(specialtyId));
}

export function getSpecialtiesByDoctor(doctor: Doctor): Specialty[] {
  return doctor.specialtyIds
    .map((id) => specialtyById.get(id))
    .filter((specialty): specialty is Specialty => Boolean(specialty));
}

export function getServicesByDoctor(doctorId: string): Service[] {
  return services.filter((service) => service.doctorIds.includes(doctorId));
}

export function getDoctorsByService(serviceId: string): Doctor[] {
  const service = getService(serviceId);
  if (!service) return [];
  return service.doctorIds
    .map((id) => doctorById.get(id))
    .filter((doctor): doctor is Doctor => Boolean(doctor));
}

export function getFeaturedDoctors(): Doctor[] {
  return doctors.filter((doctor) => doctor.featured);
}

export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured);
}

export function getDiagnosticServices(): Service[] {
  return services.filter((service) => service.diagnostics);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return articles
    .filter((candidate) => candidate.id !== article.id)
    .sort((a, b) => {
      if (a.category === article.category && b.category !== article.category) return -1;
      if (b.category === article.category && a.category !== article.category) return 1;
      return b.publishedAt.localeCompare(a.publishedAt);
    })
    .slice(0, limit);
}

export type AvailabilityTag = 'weekday' | 'evening' | 'weekend';

export function getDoctorAvailabilityTags(doctor: Doctor): AvailabilityTag[] {
  const tags = new Set<AvailabilityTag>();
  if (doctor.schedule.weekdays.some((day) => day >= 1 && day <= 5)) tags.add('weekday');
  if (doctor.schedule.weekdays.includes(6) || doctor.schedule.weekdays.includes(0)) tags.add('weekend');
  if (doctor.schedule.blocks.some((block) => block.end >= '18:00')) tags.add('evening');
  return [...tags];
}

export function getDoctorPriceRange(doctorId: string): { min: number; max: number } | null {
  const doctorServices = getServicesByDoctor(doctorId);
  if (doctorServices.length === 0) return null;
  const prices = doctorServices.map((service) => service.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export interface DoctorSearchFilters {
  query?: string;
  specialtyId?: string;
  language?: string;
  availability?: string;
}

export function searchDoctors(filters: DoctorSearchFilters): Doctor[] {
  const query = normalizeSearch(filters.query ?? '');
  return doctors.filter((doctor) => {
    if (filters.specialtyId && !doctor.specialtyIds.includes(filters.specialtyId)) return false;
    if (filters.language && !doctor.languages.includes(filters.language as Doctor['languages'][number])) {
      return false;
    }
    if (
      filters.availability &&
      !getDoctorAvailabilityTags(doctor).includes(filters.availability as AvailabilityTag)
    ) {
      return false;
    }
    if (!query) return true;

    const specialtyNames = getSpecialtiesByDoctor(doctor)
      .flatMap((specialty) => [specialty.name.hu, specialty.name.en])
      .join(' ');
    const searchable = normalizeSearch(
      [
        doctor.name,
        doctor.title.hu,
        doctor.title.en,
        doctor.shortBio.hu,
        doctor.shortBio.en,
        doctor.interests.hu.join(' '),
        doctor.interests.en.join(' '),
        specialtyNames,
      ].join(' '),
    );
    return searchable.includes(query);
  });
}

export function searchServices(query: string, specialtyId?: string): Service[] {
  const normalized = normalizeSearch(query);
  return services.filter((service) => {
    if (specialtyId && service.specialtyId !== specialtyId) return false;
    if (!normalized) return true;
    const specialty = specialtyById.get(service.specialtyId);
    const searchable = normalizeSearch(
      [
        service.title.hu,
        service.title.en,
        service.description.hu,
        service.description.en,
        specialty?.name.hu ?? '',
        specialty?.name.en ?? '',
      ].join(' '),
    );
    return searchable.includes(normalized);
  });
}

export function searchSpecialties(query: string): Specialty[] {
  const normalized = normalizeSearch(query);
  if (!normalized) return specialties;
  return specialties.filter((specialty) => {
    const searchable = normalizeSearch(
      [
        specialty.name.hu,
        specialty.name.en,
        specialty.shortDescription.hu,
        specialty.shortDescription.en,
        specialty.tagline.hu,
        specialty.tagline.en,
      ].join(' '),
    );
    return searchable.includes(normalized);
  });
}

export function getSpecialtyServiceCount(specialtyId: string): number {
  return getServicesBySpecialty(specialtyId).length;
}

export function getSpecialtyDoctorCount(specialtyId: string): number {
  return getDoctorsBySpecialty(specialtyId).length;
}

export function getSpecialtyPriceRange(specialtyId: string): { min: number; max: number } | null {
  const items = getServicesBySpecialty(specialtyId);
  if (items.length === 0) return null;
  return {
    min: Math.min(...items.map((item) => item.price)),
    max: Math.max(...items.map((item) => item.price)),
  };
}

export function localized<T>(value: Record<Locale, T>, locale: Locale): T {
  return value[locale];
}

export function getServiceHref(service: Service, locale: Locale): string {
  return `/${locale}/services/${service.slug}`;
}

export function getSpecialtyHref(specialty: Specialty, locale: Locale): string {
  return `/${locale}/specialties/${specialty.slug}`;
}

export function getDoctorHref(doctor: Doctor, locale: Locale): string {
  return `/${locale}/doctors/${doctor.slug}`;
}

export function getArticleHref(article: Article, locale: Locale): string {
  return `/${locale}/journal/${article.slug}`;
}
