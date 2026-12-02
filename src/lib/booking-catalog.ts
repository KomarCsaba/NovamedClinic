import {
  doctors,
  getSpecialtiesByDoctor,
  services,
  specialties,
} from '@/content';
import type { DoctorSchedule, Locale, SpecialtyIconName } from '@/types';

export interface CatalogSpecialty {
  id: string;
  slug: string;
  name: string;
  description: string;
  serviceCount: number;
  icon: SpecialtyIconName;
  accent: string;
  softAccent: string;
}

export interface CatalogService {
  id: string;
  slug: string;
  title: string;
  description: string;
  specialtyId: string;
  durationMinutes: number;
  price: number;
  doctorIds: string[];
}

export interface CatalogDoctor {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialtyIds: string[];
  portrait: string;
  portraitAlt: string;
  schedule: DoctorSchedule;
  languages: string[];
}

export interface BookingCatalog {
  specialties: CatalogSpecialty[];
  services: CatalogService[];
  doctors: CatalogDoctor[];
}

/**
 * Kliensoldali foglalási katalógus: csak a szükséges, lokalizált mezőket adja át,
 * így a booking UI nem húzza be a teljes kétnyelvű tartalmat.
 */
export function getBookingCatalog(locale: Locale): BookingCatalog {
  return {
    specialties: specialties.map((specialty) => ({
      id: specialty.id,
      slug: specialty.slug,
      name: specialty.name[locale],
      description: specialty.shortDescription[locale],
      serviceCount: services.filter((service) => service.specialtyId === specialty.id).length,
      icon: specialty.icon,
      accent: specialty.accent,
      softAccent: specialty.softAccent,
    })),
    services: services.map((service) => ({
      id: service.id,
      slug: service.slug,
      title: service.title[locale],
      description: service.description[locale],
      specialtyId: service.specialtyId,
      durationMinutes: service.durationMinutes,
      price: service.price,
      doctorIds: service.doctorIds,
    })),
    doctors: doctors.map((doctor) => ({
      id: doctor.id,
      slug: doctor.slug,
      name: doctor.name,
      title: doctor.title[locale],
      specialtyIds: doctor.specialtyIds,
      portrait: doctor.portrait,
      portraitAlt: doctor.portraitAlt[locale],
      schedule: doctor.schedule,
      languages: doctor.languages,
    })),
  };
}

export function getDoctorSpecialtyNames(doctorId: string, locale: Locale): string[] {
  const doctor = doctors.find((item) => item.id === doctorId);
  if (!doctor) return [];
  return getSpecialtiesByDoctor(doctor).map((specialty) => specialty.name[locale]);
}
