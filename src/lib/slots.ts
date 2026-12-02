import { addDays, addMinutes, isSameDay } from 'date-fns';
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';
import { stableHash } from '@/lib/utils';
import type { AppointmentSlot, BookingDoctorChoice, Doctor, Service } from '@/types';

export const CLINIC_TIME_ZONE = 'Europe/Budapest';
export const BOOKING_WINDOW_DAYS = 60;
export const SLOT_INTERVAL_MINUTES = 30;
export const MINIMUM_NOTICE_MINUTES = 120;

export function getTodayKey(now: Date = new Date()): string {
  return formatInTimeZone(now, CLINIC_TIME_ZONE, 'yyyy-MM-dd');
}

export function getCurrentMonthKey(now: Date = new Date()): string {
  return formatInTimeZone(now, CLINIC_TIME_ZONE, 'yyyy-MM');
}

export function isValidDateKey(value: string | null | undefined): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = fromZonedTime(`${value}T12:00:00`, CLINIC_TIME_ZONE);
  return !Number.isNaN(parsed.getTime()) && formatInTimeZone(parsed, CLINIC_TIME_ZONE, 'yyyy-MM-dd') === value;
}

export function dateKeyToDate(dateKey: string): Date {
  return fromZonedTime(`${dateKey}T12:00:00`, CLINIC_TIME_ZONE);
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const date = dateKeyToDate(dateKey);
  return formatInTimeZone(addDays(date, days), CLINIC_TIME_ZONE, 'yyyy-MM-dd');
}

export function getWeekday(dateKey: string): number {
  return new Date(`${dateKey}T12:00:00Z`).getUTCDay();
}

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

export function minutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function combineDateAndTime(dateKey: string, time: string): Date {
  return fromZonedTime(`${dateKey}T${time}:00`, CLINIC_TIME_ZONE);
}

export function isSlotInFuture(dateKey: string, time: string, now: Date = new Date()): boolean {
  const slotDate = combineDateAndTime(dateKey, time);
  return slotDate.getTime() >= now.getTime() + MINIMUM_NOTICE_MINUTES * 60 * 1000;
}

export function isDateBeforeToday(dateKey: string, now: Date = new Date()): boolean {
  return dateKey < getTodayKey(now);
}

export function isDateWithinBookingWindow(dateKey: string, now: Date = new Date()): boolean {
  if (!isValidDateKey(dateKey)) return false;
  const today = getTodayKey(now);
  return dateKey >= today && dateKey <= addDaysToDateKey(today, BOOKING_WINDOW_DAYS);
}

/**
 * Determinisztikus foglaltsági minta: egyes időpontokat már foglaltként jelöl.
 * Nem véletlen, így a naptár újratöltés után ugyanazt mutatja.
 */
export function isDemoSlotBusy(doctorId: string, dateKey: string, startTime: string): boolean {
  return stableHash(`${doctorId}:${dateKey}:${startTime}`) % 7 === 0;
}

/**
 * Megadja, ha a jelölt intervallum átfed egy determinisztikusan foglalt
 * 30 perces cellát. A foglalt cella egyfoglalásos blokkot modellez, ezért
 * a nála hosszabb vizsgálatok sem kínálhatók fel átfedésben.
 */
export function slotOverlapsDemoBusy(
  doctorId: string,
  dateKey: string,
  slotStartMinutes: number,
  durationMinutes: number,
): boolean {
  const slotEndMinutes = slotStartMinutes + durationMinutes;
  const firstCell = Math.floor(slotStartMinutes / SLOT_INTERVAL_MINUTES) * SLOT_INTERVAL_MINUTES;
  for (let cell = firstCell; cell < slotEndMinutes; cell += SLOT_INTERVAL_MINUTES) {
    if (cell + SLOT_INTERVAL_MINUTES <= slotStartMinutes) continue;
    if (isDemoSlotBusy(doctorId, dateKey, minutesToTime(cell))) return true;
  }
  return false;
}

interface GenerateSlotsOptions {
  now?: Date;
  days?: number;
}

export function generateSlotsForDoctor(
  service: Pick<Service, 'id' | 'durationMinutes'>,
  doctor: Pick<Doctor, 'id' | 'schedule'>,
  options: GenerateSlotsOptions = {},
): AppointmentSlot[] {
  const now = options.now ?? new Date();
  const days = options.days ?? BOOKING_WINDOW_DAYS;
  const todayKey = getTodayKey(now);
  const slots: AppointmentSlot[] = [];

  for (let dayOffset = 0; dayOffset < days; dayOffset += 1) {
    const dateKey = addDaysToDateKey(todayKey, dayOffset);
    const weekday = getWeekday(dateKey);
    if (!doctor.schedule.weekdays.includes(weekday)) continue;

    for (const block of doctor.schedule.blocks) {
      const blockStart = timeToMinutes(block.start);
      const blockEnd = timeToMinutes(block.end);
      for (
        let start = blockStart;
        start + service.durationMinutes <= blockEnd;
        start += SLOT_INTERVAL_MINUTES
      ) {
        const startTime = minutesToTime(start);
        if (!isSlotInFuture(dateKey, startTime, now)) continue;
        if (slotOverlapsDemoBusy(doctor.id, dateKey, start, service.durationMinutes)) continue;
        slots.push({
          date: dateKey,
          startTime,
          endTime: minutesToTime(start + service.durationMinutes),
          doctorId: doctor.id,
          serviceId: service.id,
          period: start < 12 * 60 ? 'morning' : 'afternoon',
        });
      }
    }
  }
  return slots;
}

export function generateAvailableSlots(
  service: Pick<Service, 'id' | 'durationMinutes'>,
  doctors: Array<Pick<Doctor, 'id' | 'schedule'>>,
  doctorChoice: BookingDoctorChoice = 'any',
  options: GenerateSlotsOptions = {},
): AppointmentSlot[] {
  const eligible = doctorChoice === 'any' ? doctors : doctors.filter((doctor) => doctor.id === doctorChoice);
  const all = eligible.flatMap((doctor) => generateSlotsForDoctor(service, doctor, options));
  if (doctorChoice !== 'any') return all.sort(compareSlots);

  const unique = new Map<string, AppointmentSlot>();
  for (const slot of all.sort(compareSlots)) {
    const key = `${slot.date}-${slot.startTime}`;
    if (!unique.has(key)) unique.set(key, slot);
  }
  return [...unique.values()].sort(compareSlots);
}

export function compareSlots(a: AppointmentSlot, b: AppointmentSlot): number {
  return `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`);
}

export function groupSlotsByDate(slots: AppointmentSlot[]): Map<string, AppointmentSlot[]> {
  const groups = new Map<string, AppointmentSlot[]>();
  for (const slot of slots) {
    const group = groups.get(slot.date) ?? [];
    group.push(slot);
    groups.set(slot.date, group);
  }
  return groups;
}

export function getSlotsForDate(slots: AppointmentSlot[], dateKey: string): AppointmentSlot[] {
  return slots.filter((slot) => slot.date === dateKey).sort(compareSlots);
}

export function getFirstAvailableDate(slots: AppointmentSlot[]): string | null {
  return slots[0]?.date ?? null;
}

export function findSlot(
  slots: AppointmentSlot[],
  dateKey: string | null,
  startTime: string | null,
): AppointmentSlot | undefined {
  if (!dateKey || !startTime) return undefined;
  return slots.find((slot) => slot.date === dateKey && slot.startTime === startTime);
}

export function buildQuickSearchHref(
  locale: string,
  values: { specialty?: string; service?: string; doctor?: string; date?: string },
): string {
  const params = new URLSearchParams();
  if (values.specialty) params.set('specialty', values.specialty);
  if (values.service) params.set('service', values.service);
  if (values.doctor) params.set('doctor', values.doctor);
  if (values.date) params.set('date', values.date);
  const query = params.toString();
  return `/${locale}/appointments${query ? `?${query}` : ''}`;
}

export function isSameCalendarDay(a: Date, b: Date): boolean {
  return isSameDay(a, b);
}

export function formatSlotRange(slot: AppointmentSlot): string {
  return `${slot.startTime}–${slot.endTime}`;
}

export function dateKeyFromDate(date: Date): string {
  return formatInTimeZone(date, CLINIC_TIME_ZONE, 'yyyy-MM-dd');
}

export function endTimeFromStart(startTime: string, durationMinutes: number): string {
  const date = fromZonedTime(`2000-01-01T${startTime}:00`, CLINIC_TIME_ZONE);
  return formatInTimeZone(addMinutes(date, durationMinutes), CLINIC_TIME_ZONE, 'HH:mm');
}

export function monthKeyFromDateKey(dateKey: string): string {
  return dateKey.slice(0, 7);
}

export function shiftMonthKey(monthKey: string, offset: number): string {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(Date.UTC(year ?? 2000, (month ?? 1) - 1 + offset, 1, 12));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function getMonthDays(monthKey: string): Array<{ dateKey: string; inMonth: boolean }> {
  const [year, month] = monthKey.split('-').map(Number);
  const firstDay = `${monthKey}-01`;
  const firstWeekday = getWeekday(firstDay);
  const mondayOffset = firstWeekday === 0 ? -6 : 1 - firstWeekday;
  const daysInMonth = new Date(Date.UTC(year ?? 2000, month ?? 1, 0)).getUTCDate();
  const cells: Array<{ dateKey: string; inMonth: boolean }> = [];

  for (let index = 0; index < 42; index += 1) {
    const dateKey = addDaysToDateKey(firstDay, mondayOffset + index);
    const cellMonth = dateKey.slice(0, 7);
    cells.push({ dateKey, inMonth: cellMonth === monthKey });
    if (index >= 34 && Number(dateKey.slice(8, 10)) >= daysInMonth - 6 && cellMonth !== monthKey) {
      // A 6. hét csak akkor kell, ha az aktuális hónap napjai elférnek 5 sorban.
      if (index >= 35) continue;
    }
  }
  return cells;
}
