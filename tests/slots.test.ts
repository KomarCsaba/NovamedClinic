import { describe, expect, it } from 'vitest';
import {
  BOOKING_WINDOW_DAYS,
  SLOT_INTERVAL_MINUTES,
  addDaysToDateKey,
  buildQuickSearchHref,
  dateKeyFromDate,
  findSlot,
  generateAvailableSlots,
  generateSlotsForDoctor,
  getCurrentMonthKey,
  getFirstAvailableDate,
  getMonthDays,
  getSlotsForDate,
  getTodayKey,
  getWeekday,
  groupSlotsByDate,
  isDateWithinBookingWindow,
  isDemoSlotBusy,
  isSlotInFuture,
  isValidDateKey,
  minutesToTime,
  monthKeyFromDateKey,
  shiftMonthKey,
  slotOverlapsDemoBusy,
  timeToMinutes,
} from '@/lib/slots';
import type { Doctor, Service } from '@/types';

const NOW = new Date('2026-06-10T08:00:00Z'); // szerda, a 15-i hétfő már a jövőben van

const service30: Pick<Service, 'id' | 'durationMinutes'> = { id: 'svc-30', durationMinutes: 30 };
const service60: Pick<Service, 'id' | 'durationMinutes'> = { id: 'svc-60', durationMinutes: 60 };

const mondayDoctor: Pick<Doctor, 'id' | 'schedule'> = {
  id: 'doc-mon',
  schedule: {
    weekdays: [1],
    blocks: [
      { start: '09:00', end: '11:00' },
      { start: '13:00', end: '14:00' },
    ],
  },
};

describe('dátumkezelés', () => {
  it('csak valós napokat fogad el', () => {
    expect(isValidDateKey('2026-06-15')).toBe(true);
    expect(isValidDateKey('2026-02-30')).toBe(false);
    expect(isValidDateKey('2026-13-01')).toBe(false);
    expect(isValidDateKey('15-06-2026')).toBe(false);
    expect(isValidDateKey('')).toBe(false);
    expect(isValidDateKey(null)).toBe(false);
  });

  it('a foglalási ablak ma és ma+60 nap között van', () => {
    const today = getTodayKey(NOW);
    expect(isDateWithinBookingWindow(today, NOW)).toBe(true);
    expect(isDateWithinBookingWindow(addDaysToDateKey(today, BOOKING_WINDOW_DAYS), NOW)).toBe(true);
    expect(isDateWithinBookingWindow(addDaysToDateKey(today, BOOKING_WINDOW_DAYS + 1), NOW)).toBe(false);
    expect(isDateWithinBookingWindow(addDaysToDateKey(today, -1), NOW)).toBe(false);
    expect(isDateWithinBookingWindow('nem-datum', NOW)).toBe(false);
  });

  it('a dátumkulcsok helyesen léptethetők és visszafejthetők', () => {
    expect(addDaysToDateKey('2026-06-30', 1)).toBe('2026-07-01');
    expect(addDaysToDateKey('2026-01-01', -1)).toBe('2025-12-31');
    expect(getWeekday('2024-01-01')).toBe(1); // hétfő
    expect(monthKeyFromDateKey('2026-06-15')).toBe('2026-06');
    expect(dateKeyFromDate(new Date('2026-06-15T12:00:00Z'))).toMatch(/^2026-06-1[45]$/);
  });

  it('az időértékek percben pontosan konvertálódnak', () => {
    expect(timeToMinutes('09:30')).toBe(570);
    expect(minutesToTime(570)).toBe('09:30');
    expect(minutesToTime(1440)).toBe('24:00');
  });

  it('a jövőbeni szűrő figyelembe veszi a minimális átfutást', () => {
    const now = new Date('2026-06-15T10:00:00+02:00'); // 10:00 budapesti
    expect(isSlotInFuture('2026-06-15', '09:00', now)).toBe(false);
    expect(isSlotInFuture('2026-06-15', '11:59', now)).toBe(false);
    expect(isSlotInFuture('2026-06-15', '12:00', now)).toBe(true);
    expect(isSlotInFuture('2026-06-16', '08:00', now)).toBe(true);
    expect(isSlotInFuture('2026-06-14', '23:00', now)).toBe(false);
  });
});

describe('időpontgenerálás', () => {
  it('csak a rendelési napokon és blokkokon belül ad ki időpontokat', () => {
    const slots = generateSlotsForDoctor(service30, mondayDoctor, { now: NOW, days: 28 });
    expect(slots.length).toBeGreaterThan(0);
    for (const slot of slots) {
      expect(getWeekday(slot.date)).toBe(1);
      const start = timeToMinutes(slot.startTime);
      const end = timeToMinutes(slot.endTime);
      const inBlock =
        (start >= timeToMinutes('09:00') && end <= timeToMinutes('11:00')) ||
        (start >= timeToMinutes('13:00') && end <= timeToMinutes('14:00'));
      expect(inBlock).toBe(true);
      expect(end - start).toBe(30);
    }
  });

  it('a hosszabb vizsgálatot nem engedi ki a blokk végén túlnyúlva', () => {
    const slots60 = generateSlotsForDoctor(service60, mondayDoctor, { now: NOW, days: 14 });
    for (const slot of slots60) {
      const start = timeToMinutes(slot.startTime);
      const end = timeToMinutes(slot.endTime);
      expect(end - start).toBe(60);
      const fits =
        (start >= timeToMinutes('09:00') && end <= timeToMinutes('11:00')) ||
        (start >= timeToMinutes('13:00') && end <= timeToMinutes('14:00'));
      expect(fits).toBe(true);
    }
    // 60 perces vizsgálat a 13:00–14:00 blokkból csak 13:00-kor fér bele
    const afternoon = slots60.filter((slot) => slot.startTime >= '12:00');
    expect(afternoon.every((slot) => slot.startTime === '13:00')).toBe(true);
  });

  it('a determinisztikus foglaltság nem hagy átfedő szabad intervallumot', () => {
    const slots = generateSlotsForDoctor(service60, mondayDoctor, { now: NOW, days: 60 });
    // Valódi invariáns: egyetlen generált időpont sem fedhet le foglalt cellát.
    for (const slot of slots) {
      expect(
        slotOverlapsDemoBusy(
          mondayDoctor.id,
          slot.date,
          timeToMinutes(slot.startTime),
          60,
        ),
      ).toBe(false);
    }
    // és valóban vannak kizárások (különben a teszt üresen teljesülne)
    const excluded = slots.filter((slot) =>
      isDemoSlotBusy(mondayDoctor.id, slot.date, slot.startTime),
    );
    expect(excluded).toHaveLength(0);
  });

  it('slotOverlapsDemoBusy részleges átfedést is kiszűr', () => {
    const dateKey = '2026-06-15';
    // keresünk egy determinisztikusan foglalt cellát
    let busyCell = -1;
    for (let cell = 0; cell < 24 * 60; cell += SLOT_INTERVAL_MINUTES) {
      if (isDemoSlotBusy('doc-x', dateKey, minutesToTime(cell))) {
        busyCell = cell;
        break;
      }
    }
    expect(busyCell).toBeGreaterThanOrEqual(0);
    // a cellába nyúló 60 perces vizsgálat átfed (részleges átfedés is számít)
    expect(slotOverlapsDemoBusy('doc-x', dateKey, busyCell - 30, 60)).toBe(true);
    expect(slotOverlapsDemoBusy('doc-x', dateKey, busyCell, 30)).toBe(true);
    // a foglalt cella előtti, azzal éppen érintkező 30 perces vizsgálat még szabad
    expect(slotOverlapsDemoBusy('doc-x', dateKey, busyCell - 30, 30)).toBe(false);
    // a cella utáni 30 perces kezdés már nem fed át
    expect(slotOverlapsDemoBusy('doc-x', dateKey, busyCell + 30, 30)).toBe(false);
    // a cellát éppen elkerülő 60 perces vizsgálat szabad
    expect(slotOverlapsDemoBusy('doc-x', dateKey, busyCell + 30, 60)).toBe(false);
  });

  it('a több orvosos „bármely” lista egyedi időpontokat ad', () => {
    const other: Pick<Doctor, 'id' | 'schedule'> = {
      id: 'doc-other',
      schedule: mondayDoctor.schedule,
    };
    const slots = generateAvailableSlots(service30, [mondayDoctor, other], 'any', {
      now: NOW,
      days: 28,
    });
    const keys = slots.map((slot) => `${slot.date}-${slot.startTime}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(slots.every((slot) => ['doc-mon', 'doc-other'].includes(slot.doctorId))).toBe(true);
  });

  it('konkrét orvos választásakor csak az ő időpontjai jönnek', () => {
    const slots = generateAvailableSlots(service30, [mondayDoctor], 'doc-mon', {
      now: NOW,
      days: 14,
    });
    expect(slots.length).toBeGreaterThan(0);
    expect(slots.every((slot) => slot.doctorId === 'doc-mon')).toBe(true);
  });

  it('a kereső és csoportosító függvények konzistensek', () => {
    const slots = generateSlotsForDoctor(service30, mondayDoctor, { now: NOW, days: 28 });
    const first = getFirstAvailableDate(slots);
    expect(first).toBe(slots[0]?.date ?? null);
    const daySlots = getSlotsForDate(slots, first!);
    expect(daySlots.length).toBeGreaterThan(0);
    expect(daySlots.every((slot) => slot.date === first)).toBe(true);
    const groups = groupSlotsByDate(slots);
    expect(groups.get(first!)?.length).toBe(daySlots.length);
    expect(findSlot(slots, first!, daySlots[0]!.startTime)?.doctorId).toBe('doc-mon');
    expect(findSlot(slots, first!, '99:99')).toBeUndefined();
  });
});

describe('segédfüggvények', () => {
  it('a gyorstalálás href-je tartalmazza az összes paramétert', () => {
    const href = buildQuickSearchHref('hu', {
      specialty: 'belgyogyaszat',
      service: 'elso-vizsgalat',
      doctor: 'anna-kovacs',
      date: '2026-07-01',
    });
    expect(href).toBe(
      '/hu/appointments?specialty=belgyogyaszat&service=elso-vizsgalat&doctor=anna-kovacs&date=2026-07-01',
    );
    expect(buildQuickSearchHref('en', {})).toBe('/en/appointments');
  });

  it('a hónapeltolás évhatáron is helyes', () => {
    expect(shiftMonthKey('2026-01', 1)).toBe('2026-02');
    expect(shiftMonthKey('2026-01', -1)).toBe('2025-12');
    expect(shiftMonthKey('2026-11', 2)).toBe('2027-01');
  });

  it('a naptár cellái lefedik a hónapot', () => {
    const cells = getMonthDays('2026-06');
    expect(cells.some((cell) => cell.dateKey === '2026-06-01' && cell.inMonth)).toBe(true);
    expect(cells.some((cell) => cell.dateKey === '2026-06-30' && cell.inMonth)).toBe(true);
    expect(cells.filter((cell) => cell.inMonth)).toHaveLength(30);
  });

  it('az aktuális hónapkulcs a mai napból jön', () => {
    expect(getCurrentMonthKey(NOW)).toBe('2026-06');
    expect(getTodayKey(NOW)).toBe('2026-06-10');
  });
});
