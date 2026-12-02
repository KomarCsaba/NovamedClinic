'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import { createContactSchema, type ContactFormValues } from '@/lib/schemas';
import { cn } from '@/lib/utils';
import type { Locale } from '@/types';

export function ContactForm({ locale }: { locale: Locale }) {
  const t = useTranslations('contact');
  const [submitted, setSubmitted] = useState(false);

  const messages = useMemo(
    () => ({
      required: t('required'),
      invalidEmail: t('invalidEmail'),
      consentRequired: t('consentRequired'),
    }),
    [t],
  );
  const schema = useMemo(() => createContactSchema(messages), [messages]);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      subject: 'general',
      message: '',
      consent: false,
    },
  });

  function onValid() {
    setSubmitted(true);
  }

  function onInvalid() {
    const order: Array<keyof ContactFormValues> = ['name', 'email', 'subject', 'message', 'consent'];
    const firstError = order.find((key) => form.formState.errors[key]);
    if (firstError) {
      document.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
    }
  }

  function reset() {
    form.reset();
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        aria-live="polite"
        className="rounded-[2rem] border border-green/25 bg-[#ECF7F2] p-7 text-center sm:p-9"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-green shadow-card">
          <CheckCircle2 aria-hidden="true" className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{t('successTitle')}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{t('successText')}</p>
        <button type="button" onClick={reset} className="button-secondary mt-6">
          {t('reset')}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit(onValid, onInvalid)}
      noValidate
      className="rounded-[2rem] border border-line bg-white p-5 shadow-card sm:p-7"
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="text-xl font-semibold tracking-[-0.02em]">
        {t('formTitle')}
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">{t('formText')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            {t('name')} <span className="text-primary">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            className={cn(
              'field-control',
              form.formState.errors.name && 'border-[#B85C67] focus:border-[#B85C67]',
            )}
            aria-invalid={Boolean(form.formState.errors.name)}
            aria-describedby={form.formState.errors.name ? 'contact-name-error' : undefined}
            {...form.register('name')}
          />
          {form.formState.errors.name && (
            <p id="contact-name-error" role="alert" className="field-error">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">
            {t('email')} <span className="text-primary">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={cn(
              'field-control',
              form.formState.errors.email && 'border-[#B85C67] focus:border-[#B85C67]',
            )}
            aria-invalid={Boolean(form.formState.errors.email)}
            aria-describedby={form.formState.errors.email ? 'contact-email-error' : undefined}
            {...form.register('email')}
          />
          {form.formState.errors.email && (
            <p id="contact-email-error" role="alert" className="field-error">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-subject" className="field-label">
          {t('subject')} <span className="text-primary">*</span>
        </label>
        <select id="contact-subject" className="field-control" {...form.register('subject')}>
          <option value="general">{t('subjectOptions.general')}</option>
          <option value="appointment">{t('subjectOptions.appointment')}</option>
          <option value="service">{t('subjectOptions.service')}</option>
          <option value="access">{t('subjectOptions.access')}</option>
          <option value="feedback">{t('subjectOptions.feedback')}</option>
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="field-label">
          {t('message')} <span className="text-primary">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder={t('messagePlaceholder')}
          className={cn(
            'field-control min-h-32 resize-y',
            form.formState.errors.message && 'border-[#B85C67] focus:border-[#B85C67]',
          )}
          aria-invalid={Boolean(form.formState.errors.message)}
          aria-describedby={
            form.formState.errors.message ? 'contact-message-error' : 'contact-message-help'
          }
          {...form.register('message')}
        />
        <p id="contact-message-help" className="mt-1 text-[0.7rem] leading-5 text-muted">
          {locale === 'hu'
            ? 'Kérjük, ne adjon meg egészségügyi adatot.'
            : 'Please do not include health information.'}
        </p>
        {form.formState.errors.message && (
          <p id="contact-message-error" role="alert" className="field-error">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-surface p-4">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line text-primary accent-[#176B87]"
            aria-invalid={Boolean(form.formState.errors.consent)}
            aria-describedby={form.formState.errors.consent ? 'contact-consent-error' : undefined}
            {...form.register('consent')}
          />
          <span className="text-sm leading-6 text-ink/85">{t('consent')}</span>
        </label>
        {form.formState.errors.consent && (
          <p id="contact-consent-error" role="alert" className="field-error">
            {form.formState.errors.consent.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl bg-tint px-4 py-3 text-xs leading-5 text-primary">
        <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        {t('formText')}
      </div>

      <button type="submit" className="button-primary mt-5 w-full">
        <Send aria-hidden="true" className="h-4 w-4" />
        {t('submit')}
      </button>
    </form>
  );
}
