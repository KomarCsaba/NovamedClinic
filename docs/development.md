# Fejlesztői dokumentáció

## Architektúra

A projekt a Next.js 15 App Router-re épül, a `[locale]` dinamikus szegmens kezeli a
`hu` / `en` nyelveket a `next-intl` middleware-en keresztül. Minden oldal statikusan
prerenderelődik (`generateStaticParams`), így a teljes oldal SIMD-be kerül — a
`/appointments` a legnagyobb First Load JS-sel (~219 kB), mert az interaktív
foglalási felület és a naptár logika ott él.

A tartalom nem adatbázisból, hanem típusos TypeScript-modulokból (`src/content/`)
jön: `doctors.ts`, `services.ts`, `specialties.ts`, `articles.ts`, `faqs.ts` stb.
A `src/messages/hu.json` és `en.json` a UI-szövegeket tartalmazza; a kulcsok a
`src/i18n` típusdefiníciója miatt fordítási hibára is riasztanak.

## Időpontfoglalási motor

A foglalás logikája két helyen oszlik meg:

- **`src/lib/slots.ts`** – tiszta, oldaltól független funkciók:
  - `generateSlotsForDoctor` / `generateAvailableSlots`: a doctor's `schedule`
    (hétfő–vasárnap + időblokkok) és a vizsgálat `durationMinutes` alapján
    30 perces rácsra igazított szabad helyeket generál a `BOOKING_WINDOW_DAYS` (60)
    napos ablakban, `Europe/Budapest` időzónában.
  - Szűrők: `isSlotInFuture` (legalább `MINIMUM_NOTICE_MINUTES` = 120 perc átfutás),
    `isDateWithinBookingWindow` (ma és ma+60 nap között), `slotOverlapsDemoBusy`.
  - `slotOverlapsDemoBusy` az egyes 30 perces cellákat vizsgálja: ha bármely cella,
    amelyet a jelölt `[start, start+duration)` intervallum érint, determinisztikusan
    foglalt (`isDemoSlotBusy`, stabil hash a `doctorId:date:startTime` hármasból),
    a hely nem kínálható fel. Ez kezeli a részleges átfedést is — pl. egy 60 perces
    vizsgálat nem jelentkezhet be egy 30 perces foglalt blokk közepén.
  - A foglaltság determinisztikus, így szerver- és kliensoldalon ugyanazt mutatja,
    és újratöltés után sem változik.
- **`src/lib/booking.ts`** – `resolveBookingParams`: a szerveroldali oldalon feloldja
  a `?specialty=&service=&doctor=&date=&time=` URL-paramétereket a `BookingSelection`
  állapotra. Érvénytelen vagy nem elérhető paraméter esetén `BookingResolutionNotice`-t
  ad vissza (pl. `invalid-date`, `invalid-time`, `doctor-service-mismatch`), és a
  felhasználó a megfelelő lépésre kerül vissza.

A `BookingFlow` klienskomponens ugyanazokat a `slots.ts` függvényeket használja, így
a URL-ből érkező pontos időpont (`time`) a kliensen is validálódik: a `findSlot`
csak akkor fogadja el, ha az a kiválasztott orvos/szolgáltatás aktuális
időpontlistájában szerepel.

A kiválasztott dátum a teljes folyamat alatt megmarad: a `selectSpecialty`,
`selectService`, `selectDoctor`, `selectDate` és `selectSlot` metódusok csak az
érintett mezőt nullázzák, a dátumot nem. A már megadott személyes adatok (`details`)
azonban bármely választásmódosításkor törlődnek, hogy a véglegesített foglalás
mindig az aktuális kiválasztáshoz tartozzon.

## SEO

- Minden oldal `generateMetadata`-ja a `src/lib/seo.ts`-en keresztül ad
  oldalankénti `title`, `description`, Open Graph és `robots` metát.
- A projekt fiktív klinikát mutat be, ezért `src/config/site.ts`-ban
  `noindex: true` van — a `robots.txt` és az oldalmeta is tiltja az indexelést.
- A `sitemap.xml` csak a valós, indexelhető route-okat listázza.

## Akadálymentesség

- Szemantikus HTML5 (`header`, `nav`, `main`, `footer`), hierarchikus címsorok.
- A `skip-link`, a fókuszmanagement a lépésváltásokkor, a `aria-current`,
  `aria-expanded`, `role="dialog"` a mobilmenüben.
- Kontraszt: a Tailwind-tokeneket úgy állítottuk be, hogy a szürke/zöld szövegek
  WCAG AA szinten (≥ 4.5:1) maradjanak — az axe-core e2e tesztek ezt automatikusan
  ellenőrzik 6 kulcsoldalon.

## Tesztelési rétegek

| Réteg | Eszköz | Fájlok | Mit fed le |
| --- | --- | --- | --- |
| Unit | Vitest + Testing Library | `tests/*.test.ts` | Tartalomkonzisztencia, slots.ts, booking.ts |
| E2E | Playwright | `e2e/*.spec.ts` | Navigáció, foglalás, reszponzivitás, axe-core |

Az e2e suite `webServer`-ként `npm run start`-ot indít (production build-elt app),
így a `npm run build` a teszt előtt kötelező. Ha a 3000-es port foglalt, az
`E2E_PORT` környezeti változóval másik portra tehető.

## Eszközök és eszközlánc

- `scripts/fetch-images.mjs` (`npm run images`): az Unsplash-képek letöltése a
  `public/images/clinic/` mappába és a `public/images/sources.json` forráslista
  frissítése.
- `scripts/generate-portraits.cjs` (`npm run portraits`): az orvosportrék
  reprodukálható generálása `sharp`-pal SVG-ből PNG-be.
- `scripts/download-fonts.cjs` (`npm run fonts`): a `public/fonts/` alatti
  Manrope és Plus Jakarta Sans woff2 fájlok letöltése a Google Fonts CSS-ből.
- `scripts/capture-screenshots.mjs` (`npm run screenshots`): a `docs/screenshots/`
  képek és a teljes `screenshots/` kimenet generálása. A `BASE_URL` változóval
  testreszabható a cél.

## Ismert korlátok

- A foglalás demonstrációs: a „foglalt” helyek determinisztikus hash-alapúak, nincs
  valós backend vagy adatbázis.
- A `getMonthDays` naptárhelpers 42 cellás rácsot ad vissza a `monthKey`-hez;
  a 6. hét csak akkor jelenik meg, ha a hónap napjai elférnek 5 sorban.
- A `time` URL-paraméter csak a `generateAvailableSlots` kimenetével egyezik meg —
  tehát ha az orvos `schedule`-ja megváltozik, a régi deep link `invalid-time`
  notice-dzsel tér vissza.

## Lighthouse-mérés

A legutóbbi mérés a production build-en, `next start`-tal, mobil formátumban,
a `/hu` kezdőlapon készült (Lighthouse 12, Chromium):

| Kategória | Pontszám |
| --- | --- |
| Performance | 88 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 61 |

Kulcsmetrikák: FCP 1.5 s, LCP 3.7 s, TBT 120 ms, CLS 0, Speed Index 2.0 s.

A SEO pontszám alacsony, mert a projekt szándékosan `noindex` (fiktív klinika) és
nem rendelkezik canonical URL-lel — mindkettő tervezett döntés, nem hiba.
A teljesítményveszteség főleg a betöltési időhöz és a renderelési költségekhez
kötődik; a képek AVIF/WebP formátumban, a JS bundle pedig 103 kB shared First Load
JS-sel gazdálkodik.

A mérés reprodukálható:

```bash
npm run build && npm run start -- -p 8931
npx lighthouse http://127.0.0.1:8931/hu \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile --screenEmulation.mobile
```
