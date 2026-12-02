import { describe, expect, it } from 'vitest';
import { articles } from '@/content/articles';
import { doctors } from '@/content/doctors';
import { services } from '@/content/services';
import { specialties } from '@/content/specialties';
import { validateContent } from '@/content/validate';
import { getDoctorsByService, getService, getServicesBySpecialty } from '@/content';

describe('tartalomkonzisztencia', () => {
  it('nem jelez adat- vagy fordítási hibát', () => {
    expect(validateContent()).toEqual([]);
  });

  it('eléri a kért katalógusméretet', () => {
    expect(specialties.length).toBeGreaterThanOrEqual(8);
    expect(doctors.length).toBeGreaterThanOrEqual(12);
    expect(services.length).toBeGreaterThanOrEqual(24);
    expect(articles.length).toBeGreaterThanOrEqual(6);
  });

  it('minden szolgáltatás ára és időtartama pozitív, HUF-ban tárolt egész', () => {
    for (const service of services) {
      expect(service.price).toBeGreaterThan(0);
      expect(Number.isInteger(service.price)).toBe(true);
      expect(service.durationMinutes).toBeGreaterThan(0);
    }
  });

  it('a vizsgálatot csak a szakterületéhez tartozó orvos végezheti', () => {
    for (const service of services) {
      const doctorsForService = getDoctorsByService(service.id);
      expect(doctorsForService.length).toBe(service.doctorIds.length);
      for (const doctor of doctorsForService) {
        expect(doctor.specialtyIds).toContain(service.specialtyId);
      }
    }
  });

  it('minden szakterülethez tartozik legalább egy vizsgálat', () => {
    for (const specialty of specialties) {
      expect(getServicesBySpecialty(specialty.id).length).toBeGreaterThan(0);
    }
  });

  it('ugyanazt a szolgáltatást adja vissza azonosító és slug alapján', () => {
    const service = services[0];
    expect(service).toBeDefined();
    expect(getService(service!.id)?.price).toBe(service!.price);
    expect(getService(service!.slug)?.id).toBe(service!.id);
  });
});
