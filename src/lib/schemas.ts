import { z } from 'zod';

export interface FormMessages {
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  consentRequired: string;
  nameMin: string;
  nameMax: string;
}

export function createBookingSchema(messages: FormMessages) {
  return z.object({
    firstName: z
      .string()
      .trim()
      .min(1, messages.required)
      .min(2, messages.nameMin)
      .max(40, messages.nameMax),
    lastName: z
      .string()
      .trim()
      .min(1, messages.required)
      .min(2, messages.nameMin)
      .max(40, messages.nameMax),
    email: z
      .string()
      .trim()
      .min(1, messages.required)
      .email(messages.invalidEmail)
      .max(120),
    phone: z
      .string()
      .trim()
      .min(1, messages.required)
      .regex(/^\+?[0-9()\s-]{7,20}$/, messages.invalidPhone),
    demoConsent: z.boolean().refine((value) => value, { message: messages.consentRequired }),
  });
}

export type BookingFormValues = z.infer<ReturnType<typeof createBookingSchema>>;

export interface ContactMessages {
  required: string;
  invalidEmail: string;
  consentRequired: string;
}

export function createContactSchema(messages: ContactMessages) {
  return z.object({
    name: z.string().trim().min(1, messages.required).max(80),
    email: z.string().trim().min(1, messages.required).email(messages.invalidEmail).max(120),
    subject: z.string().min(1, messages.required).max(60),
    message: z.string().trim().min(10, messages.required).max(1200),
    consent: z.boolean().refine((value) => value, { message: messages.consentRequired }),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
