export const siteConfig = {
  name: 'NOVAMED Clinic',
  slogan: {
    hu: 'Szakértelem. Emberi odafigyelés.',
    en: 'Expert care. Human connection.',
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://novamed-clinic.vercel.app',
  locale: 'hu_HU',
  demo: true,
  noindex: true,
  phone: '+36 1 000 0000',
  email: 'hello@novamed.example',
  ogImage: '/images/clinic/consultation.jpg',
} as const;

export const mainNavigation = [
  { key: 'specialties', href: '/specialties' },
  { key: 'doctors', href: '/doctors' },
  { key: 'services', href: '/services' },
  { key: 'prices', href: '/prices' },
  { key: 'patientInfo', href: '/patient-information' },
  { key: 'contact', href: '/contact' },
] as const;

export const secondaryNavigation = [
  { key: 'diagnostics', href: '/diagnostics' },
  { key: 'about', href: '/about' },
  { key: 'journal', href: '/journal' },
  { key: 'faq', href: '/faq' },
] as const;

export const footerNavigation = {
  explore: [
    { key: 'specialties', href: '/specialties' },
    { key: 'doctors', href: '/doctors' },
    { key: 'services', href: '/services' },
    { key: 'prices', href: '/prices' },
  ],
  clinic: [
    { key: 'about', href: '/about' },
    { key: 'diagnostics', href: '/diagnostics' },
    { key: 'journal', href: '/journal' },
    { key: 'faq', href: '/faq' },
  ],
  contact: [
    { key: 'contact', href: '/contact' },
    { key: 'patientInfo', href: '/patient-information' },
  ],
} as const;
