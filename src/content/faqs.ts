import type { FAQItem, LocalizedText } from '@/types';

export type FAQCategory = 'booking' | 'visit' | 'payment' | 'tests' | 'accessibility';

export interface CategorizedFAQ extends FAQItem {
  category: FAQCategory;
}

export const faqCategories: Record<FAQCategory, LocalizedText> = {
  booking: { hu: 'Időpontfoglalás', en: 'Booking' },
  visit: { hu: 'Érkezés és vizit', en: 'Arrival and visit' },
  payment: { hu: 'Fizetés', en: 'Payment' },
  tests: { hu: 'Vizsgálatok', en: 'Tests' },
  accessibility: { hu: 'Akadálymentesség', en: 'Accessibility' },
};

export const generalFaqs: CategorizedFAQ[] = [
  {
    id: 'booking-demo',
    category: 'booking',
    question: {
      hu: 'Valódi időpontot foglalok ezen az oldalon?',
      en: 'Am I booking a real appointment on this site?',
    },
    answer: {
      hu: 'Nem. A NOVAMED Clinic fiktív márka, a foglalási folyamat pedig teljes egészében demonstrációs. A folyamat végén egyértelmű visszajelzést kapsz arról, hogy valódi foglalás nem történt, és semmilyen adat nem került továbbításra.',
      en: 'No. NOVAMED Clinic is a fictional brand, and the booking flow is entirely a demonstration. At the end you receive a clear confirmation that no real appointment was made and no data was transmitted.',
    },
  },
  {
    id: 'booking-how',
    category: 'booking',
    question: {
      hu: 'Hogyan működik az időpontfoglalás?',
      en: 'How does booking work?',
    },
    answer: {
      hu: 'A folyamat hat döntési lépésből áll: szakterület, vizsgálat, orvos, dátum és időpont, demonstrációs adatok, majd összesítés. Végül egy demonstrációs visszaigazolást látsz. Bármelyik korábbi lépéshez vissza lehet lépni, a kiválasztások pedig megmaradnak.',
      en: 'The process has six decision steps: specialty, service, physician, date and time, demonstration details, then summary. A demonstration confirmation follows. You can return to any earlier step and your selections are preserved.',
    },
  },
  {
    id: 'booking-change',
    category: 'booking',
    question: {
      hu: 'Módosíthatom a foglalást?',
      en: 'Can I change a booking?',
    },
    answer: {
      hu: 'A demonstrációs folyamatban az összesítő lépésnél minden korábbi választás mellett „Szerkesztés” gomb található. Valódi klinikán a módosítás módját és feltételeit a klinika foglalási tájékoztatója szabályozná.',
      en: 'In the demonstration flow, each earlier choice has an “Edit” control on the summary step. At a real clinic, the clinic’s booking terms would define how changes can be made.',
    },
  },
  {
    id: 'booking-cancel',
    category: 'booking',
    question: {
      hu: 'Hogyan lehet lemondani egy időpontot?',
      en: 'How can an appointment be cancelled?',
    },
    answer: {
      hu: 'Ez az oldal nem kezel valódi foglalásokat, ezért lemondásra sincs lehetőség. Valódi klinikán a lemondás módja és esetleges feltételei a foglalási visszaigazolásban és a klinika tájékoztatójában szerepelnének.',
      en: 'This site does not manage real bookings, so there is no cancellation function. At a real clinic, the method and any conditions for cancellation would appear in the booking confirmation and clinic information.',
    },
  },
  {
    id: 'visit-arrive',
    category: 'visit',
    question: {
      hu: 'Mennyivel érkezzem az időpont előtt?',
      en: 'How early should I arrive?',
    },
    answer: {
      hu: 'A demonstrációs oldal általános javaslata, hogy körülbelül 10–15 perccel az időpont előtt érkezz, ha a recepción történő adminisztrációt is számba vesszük. Valódi klinikán a pontos érkezési időt a foglalási visszaigazolás tartalmazza.',
      en: 'The demonstration site suggests arriving around 10–15 minutes before the appointment to allow for reception administration. At a real clinic, the booking confirmation would state the exact arrival time.',
    },
  },
  {
    id: 'visit-bring',
    category: 'visit',
    question: {
      hu: 'Mit hozzak magammal?',
      en: 'What should I bring?',
    },
    answer: {
      hu: 'Általában hasznos lehet a korábbi leletek, a szedett készítmények listája és a személyazonosításra alkalmas okmány. A konkrét listát valódi klinika esetén mindig a foglalási tájékoztató és a kezelőorvos utasításai határozzák meg.',
      en: 'Previous results, a list of current medications and photo identification can generally be useful. At a real clinic, the booking information and treating physician’s instructions would always define the exact list.',
    },
  },
  {
    id: 'payment-methods',
    category: 'payment',
    question: {
      hu: 'Milyen fizetési lehetőségek jelenhetnek meg?',
      en: 'What payment options might be available?',
    },
    answer: {
      hu: 'A demonstrációs oldal nem kezel fizetést. A megjelenített árak fiktív HUF-összegek, kizárólag a tájékozódást segítik. Valódi klinikán a elfogadott fizetési módokról a szolgáltató adna tájékoztatást.',
      en: 'This demonstration site does not process payments. Displayed prices are fictional HUF amounts for orientation only. At a real clinic, the provider would explain accepted payment methods.',
    },
  },
  {
    id: 'payment-prices',
    category: 'payment',
    question: {
      hu: 'Az árak valós árak?',
      en: 'Are the prices real?',
    },
    answer: {
      hu: 'Nem. Az árlista minden tétele demonstrációs érték. Az árak ugyanabból a központi adatforrásból származnak, ezért az árlistán, a szolgáltatásoldalakon és a foglalási folyamatban ugyanazokat az összegeket látod.',
      en: 'No. Every price in the list is a demonstration value. Prices come from the same central data source, so the price list, service pages and booking flow show identical amounts.',
    },
  },
  {
    id: 'tests-prep',
    category: 'tests',
    question: {
      hu: 'Hogyan készüljek fel egy vizsgálatra?',
      en: 'How should I prepare for an examination?',
    },
    answer: {
      hu: 'A szolgáltatásoldalak általános előkészítési információt adnak. Konkrét előkészítésről, az esetleges kockázatokról és a vizsgálat elhalasztásáról kizárólag a kezelőorvos dönthet. Az oldal nem nyújt személyre szabott egészségügyi utasítást.',
      en: 'Service pages provide general preparation information. Only the treating physician can advise on specific preparation, potential risks or postponing an examination. The site does not provide individual medical instructions.',
    },
  },
  {
    id: 'tests-results',
    category: 'tests',
    question: {
      hu: 'Hol kapom meg az eredményeket?',
      en: 'Where will I receive results?',
    },
    answer: {
      hu: 'A demonstráció nem állít ki leletet és nem küld eredményt. Valódi ellátásban az eredmények átadásának módjáról és időpontjáról a vizsgáló intézmény ad tájékoztatást.',
      en: 'The demonstration does not issue or send results. In real care, the performing clinic would explain how and when results are shared.',
    },
  },
  {
    id: 'access-site',
    category: 'accessibility',
    question: {
      hu: 'A weboldal akadálymentes?',
      en: 'Is the website accessible?',
    },
    answer: {
      hu: 'A projekt a WCAG 2.2 AA irányelveit követi: szemantikus szerkezet, billentyűzettel használható naptár, látható fókusz, megfelelő kontraszt és csökkentett mozgás támogatása. A megfelelőséget automatizált és manuális ellenőrzésekkel vizsgáltuk, de teljes megfelelőséget nem állítunk kizárólag automatizált tesztek alapján.',
      en: 'The project follows WCAG 2.2 AA guidance: semantic structure, a keyboard-usable calendar, visible focus, adequate contrast and reduced-motion support. Compliance was reviewed with automated and manual checks, but full conformance is not claimed on the basis of automated tests alone.',
    },
  },
  {
    id: 'access-building',
    category: 'accessibility',
    question: {
      hu: 'A klinika megközelítése akadálymentes?',
      en: 'Is the clinic accessible?',
    },
    answer: {
      hu: 'A bemutatott budapesti klinika fiktív. A koncepció része az akadálymentes bejárat, a lift és a kerekesszékkel is használható váróterem, de ezek nem valós épület jellemzői. Valódi helyszín esetén mindig érdemes előre egyeztetni az egyéni igényeket.',
      en: 'The Budapest clinic shown is fictional. Accessible entry, a lift and a wheelchair-usable waiting area are part of the concept, not features of a real building. For any real venue, it is always worth discussing individual needs in advance.',
    },
  },
];

export const homeFaqIds = ['booking-demo', 'booking-how', 'visit-bring', 'payment-prices', 'tests-prep'];
