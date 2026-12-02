import type { ClinicLocation } from '@/types';

/**
 * Fiktív klinikai lokáció. Valós utcacím, telefonszám és e-mail helyett
 * egyértelműen demonstrációs adatokat használunk.
 */
export const clinicLocation: ClinicLocation = {
  id: 'novamed-budapest',
  name: { hu: 'NOVAMED Clinic Budapest', en: 'NOVAMED Clinic Budapest' },
  district: {
    hu: 'Budapest XI. kerület · Duna-parti klinikai negyed (fikció)',
    en: 'Budapest District XI · Riverside medical quarter (fiction)',
  },
  addressNote: {
    hu: 'A pontos cím demonstrációs adat. Ez a helyszín nem létező klinikát jelöl.',
    en: 'The exact address is demonstration data. This location does not represent a real clinic.',
  },
  hours: [
    {
      days: { hu: 'Hétfő – péntek', en: 'Monday – Friday' },
      hours: { hu: '08:00 – 20:00', en: '08:00 – 20:00' },
    },
    {
      days: { hu: 'Szombat', en: 'Saturday' },
      hours: { hu: '09:00 – 14:00', en: '09:00 – 14:00' },
    },
    {
      days: { hu: 'Vasárnap', en: 'Sunday' },
      hours: { hu: 'Zárva', en: 'Closed' },
    },
  ],
  transport: {
    hu: [
      'Metróval és villamossal is jól megközelíthető, fiktív városi elhelyezkedés.',
      'A koncepció része a rövid sétára lévő tömegközlekedési megálló.',
      'Kerékpártároló és akadálymentes bejárat a tervezett szolgáltatási élmény része.',
    ],
    en: [
      'An easily reachable fictional urban location by metro and tram.',
      'A public transport stop within a short walk is part of the concept.',
      'Bicycle parking and an accessible entrance are part of the intended service experience.',
    ],
  },
  parking: {
    hu: 'A koncepció szerint a közelben fizetős parkolási lehetőség érhető el. Ez nem valós parkolási információ.',
    en: 'The concept includes paid parking nearby. This is not real parking information.',
  },
  accessibility: {
    hu: 'A tervezett klinikai tér akadálymentes bejárattal, lifttel és szélesebb közlekedőfelületekkel jelenik meg a koncepcióban. Valódi helyszín esetén az egyéni igényeket előre érdemes egyeztetni.',
    en: 'The conceptual clinic space includes an accessible entrance, lift and wider circulation areas. For any real venue, individual needs should be discussed in advance.',
  },
  phone: '+36 1 000 0000',
  email: 'hello@novamed.example',
};

export const clinicFacts = {
  specialties: 8,
  doctors: 12,
  services: 28,
  languages: 4,
} as const;

export const openingHours = {
  weekdays: { hu: 'H–P 08:00–20:00', en: 'Mon–Fri 08:00–20:00' },
  saturday: { hu: 'Szo 09:00–14:00', en: 'Sat 09:00–14:00' },
} as const;
