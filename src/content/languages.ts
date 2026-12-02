import type { Language, LanguageCode } from '@/types';

export const languages: Language[] = [
  { code: 'hu', label: { hu: 'Magyar', en: 'Hungarian' } },
  { code: 'en', label: { hu: 'Angol', en: 'English' } },
  { code: 'de', label: { hu: 'Német', en: 'German' } },
  { code: 'fr', label: { hu: 'Francia', en: 'French' } },
  { code: 'es', label: { hu: 'Spanyol', en: 'Spanish' } },
  { code: 'it', label: { hu: 'Olasz', en: 'Italian' } },
];

export const languageByCode: Record<LanguageCode, Language> = Object.fromEntries(
  languages.map((language) => [language.code, language]),
) as Record<LanguageCode, Language>;
