import { doctors, getDoctor, getService, getSpecialty } from '@/content';
import {
  findSlot,
  generateAvailableSlots,
  isDateWithinBookingWindow,
} from '@/lib/slots';
import type {
  BookingDoctorChoice,
  BookingSearchParams,
  BookingSelection,
  BookingStep,
  Doctor,
  Service,
  Specialty,
} from '@/types';

export * from '@/lib/slots';

export const bookingSteps: BookingStep[] = [
  'specialty',
  'service',
  'doctor',
  'time',
  'details',
  'summary',
  'confirmation',
];

export interface BookingResolutionNotice {
  type:
    | 'invalid-specialty'
    | 'invalid-service'
    | 'invalid-doctor'
    | 'invalid-date'
    | 'invalid-time'
    | 'service-specialty-mismatch'
    | 'doctor-service-mismatch';
  raw: string;
}

export interface BookingResolution {
  selection: BookingSelection;
  step: BookingStep;
  notices: BookingResolutionNotice[];
}

export function resolveBookingParams(
  params: BookingSearchParams,
  now: Date = new Date(),
): BookingResolution {
  const notices: BookingResolutionNotice[] = [];

  let specialty: Specialty | undefined = params.specialty
    ? getSpecialty(params.specialty)
    : undefined;
  if (params.specialty && !specialty) {
    notices.push({ type: 'invalid-specialty', raw: params.specialty });
  }

  const service: Service | undefined = params.service ? getService(params.service) : undefined;
  if (params.service && !service) {
    notices.push({ type: 'invalid-service', raw: params.service });
  }

  if (service) {
    if (specialty && specialty.id !== service.specialtyId) {
      notices.push({ type: 'service-specialty-mismatch', raw: params.specialty ?? '' });
    }
    specialty = getSpecialty(service.specialtyId);
  }

  let doctor: Doctor | undefined = params.doctor ? getDoctor(params.doctor) : undefined;
  if (params.doctor && !doctor) {
    notices.push({ type: 'invalid-doctor', raw: params.doctor });
  }

  if (doctor && (!service || !service.doctorIds.includes(doctor.id))) {
    if (service) notices.push({ type: 'doctor-service-mismatch', raw: params.doctor ?? '' });
    doctor = undefined;
  }

  let date: string | null = null;
  if (params.date) {
    if (isDateWithinBookingWindow(params.date, now)) {
      date = params.date;
    } else {
      notices.push({ type: 'invalid-date', raw: params.date });
    }
  }

  let startTime: string | null = null;
  let slotDoctorId: string | null = null;
  if (params.time && service && date) {
    if (/^\d{2}:\d{2}$/.test(params.time)) {
      const eligibleDoctors = doctor
        ? [doctor]
        : doctors.filter((item) => service.doctorIds.includes(item.id));
      const slots = generateAvailableSlots(
        service,
        eligibleDoctors,
        doctor?.id ?? 'any',
        { now },
      );
      const slot = findSlot(slots, date, params.time);
      if (slot) {
        startTime = slot.startTime;
        slotDoctorId = slot.doctorId;
      } else {
        notices.push({ type: 'invalid-time', raw: params.time });
      }
    } else {
      notices.push({ type: 'invalid-time', raw: params.time });
    }
  }

  const selection: BookingSelection = {
    specialtyId: specialty?.id ?? null,
    serviceId: service?.id ?? null,
    doctorId: doctor?.id ?? null,
    date,
    startTime,
    slotDoctorId,
  };

  let step: BookingStep = 'specialty';
  if (selection.specialtyId) step = 'service';
  if (selection.specialtyId && selection.serviceId) step = 'doctor';
  if (selection.specialtyId && selection.serviceId && selection.doctorId) step = 'time';
  if (startTime) step = 'details';

  return { selection, step, notices };
}

export type { BookingDoctorChoice };
