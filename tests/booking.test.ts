import { describe, expect, it } from 'vitest';
import { resolveBookingParams } from '@/lib/booking';
import { addDaysToDateKey, generateAvailableSlots, getTodayKey } from '@/lib/slots';
import { doctors, services, specialties } from '@/content';

const NOW = new Date('2026-06-10T08:00:00Z');

const service = services.find((item) => item.doctorIds.length > 0)!;
const otherSpecialty = specialties.find((item) => item.id !== service.specialtyId)!;

describe('resolveBookingParams', () => {
  it('üres paraméterekkel a kezdőlépésen áll', () => {
    const result = resolveBookingParams({}, NOW);
    expect(result.selection.specialtyId).toBeNull();
    expect(result.step).toBe('specialty');
    expect(result.notices).toEqual([]);
  });

  it('a vizsgálatból visszafejti a szakterületet', () => {
    const result = resolveBookingParams({ service: service.slug }, NOW);
    expect(result.selection.serviceId).toBe(service.id);
    expect(result.selection.specialtyId).toBe(service.specialtyId);
    expect(result.step).toBe('doctor');
  });

  it('ismeretlen paraméterekre figyelmeztet és visszaáll', () => {
    const result = resolveBookingParams(
      { specialty: 'nincs-ilyen', service: 'sem-ilyen', doctor: 'senki' },
      NOW,
    );
    expect(result.notices.map((notice) => notice.type)).toEqual([
      'invalid-specialty',
      'invalid-service',
      'invalid-doctor',
    ]);
    expect(result.step).toBe('specialty');
  });

  it('a szakterület–vizsgálat eltérést a vizsgálat javítja', () => {
    const result = resolveBookingParams(
      { specialty: otherSpecialty.slug, service: service.slug },
      NOW,
    );
    expect(result.notices.map((notice) => notice.type)).toContain('service-specialty-mismatch');
    expect(result.selection.specialtyId).toBe(service.specialtyId);
  });

  it('a vizsgálatot nem végző orvos elutasításra kerül', () => {
    const outsider = doctors.find((item) => !service.doctorIds.includes(item.id))!;
    const result = resolveBookingParams(
      { service: service.slug, doctor: outsider.slug },
      NOW,
    );
    expect(result.notices.map((notice) => notice.type)).toContain('doctor-service-mismatch');
    expect(result.selection.doctorId).toBeNull();
  });

  it('a múltbeli és a távoli dátumokat elutasítja', () => {
    const today = getTodayKey(NOW);
    const past = resolveBookingParams({ date: addDaysToDateKey(today, -1) }, NOW);
    expect(past.selection.date).toBeNull();
    expect(past.notices.map((notice) => notice.type)).toContain('invalid-date');

    const tooFar = resolveBookingParams({ date: addDaysToDateKey(today, 61) }, NOW);
    expect(tooFar.selection.date).toBeNull();
    expect(tooFar.notices.map((notice) => notice.type)).toContain('invalid-date');

    const within = resolveBookingParams({ date: addDaysToDateKey(today, 30) }, NOW);
    expect(within.selection.date).toBe(addDaysToDateKey(today, 30));
  });

  it('a pontos időpontot feloldja és az adatlépésre ugrik', () => {
    const eligible = doctors.filter((item) => service.doctorIds.includes(item.id));
    const slots = generateAvailableSlots(service, eligible, 'any', { now: NOW });
    expect(slots.length).toBeGreaterThan(0);
    const slot = slots[0]!;
    const slotDoctor = doctors.find((item) => item.id === slot.doctorId)!;

    const result = resolveBookingParams(
      { service: service.slug, doctor: slotDoctor.slug, date: slot.date, time: slot.startTime },
      NOW,
    );
    expect(result.selection.startTime).toBe(slot.startTime);
    expect(result.selection.slotDoctorId).toBe(slot.doctorId);
    expect(result.step).toBe('details');
    expect(result.notices).toEqual([]);
  });

  it('orvos nélküli időpontparaméter is feloldható', () => {
    const eligible = doctors.filter((item) => service.doctorIds.includes(item.id));
    const slots = generateAvailableSlots(service, eligible, 'any', { now: NOW });
    const slot = slots[0]!;

    const result = resolveBookingParams(
      { service: service.slug, date: slot.date, time: slot.startTime },
      NOW,
    );
    expect(result.selection.startTime).toBe(slot.startTime);
    expect(result.selection.slotDoctorId).toBeTruthy();
    expect(result.step).toBe('details');
  });

  it('a nem elérhető időpontot elutasítja', () => {
    const today = getTodayKey(NOW);
    const result = resolveBookingParams(
      { service: service.slug, date: today, time: '03:00' },
      NOW,
    );
    expect(result.selection.startTime).toBeNull();
    expect(result.notices.map((notice) => notice.type)).toContain('invalid-time');

    const malformed = resolveBookingParams(
      { service: service.slug, date: today, time: '25:99' },
      NOW,
    );
    expect(malformed.notices.map((notice) => notice.type)).toContain('invalid-time');
  });
});
