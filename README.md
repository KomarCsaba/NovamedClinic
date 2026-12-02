# NOVAMED Clinic

Fiktív, modern magánklinika bemutató oldala — kétnyelvű (magyar / angol) webfejlesztői portfólióprojekt.
A projekt egy teljes, production-ready Next.js alkalmazást mutat be: statikus oldalak, interaktív
időpontfoglalási felület, orvosi és szolgáltatás-katalógus, blog jellegű „Tudástár”, valamint
akadálymentességi és teljesítménnyel kapcsolatos best practice-ek.

> A klinika és minden benne szereplő adat, orvos és telefonszám kitalált. Az oldal szándékosan
> `noindex` — nem célja keresőoptimalizálás, hanem a kód és a UX bemutatása.

## Képernyőképek

| Asztali | Mobil |
| --- | --- |
| ![Kezdőlap asztali](docs/screenshots/home-desktop.png) | ![Kezdőlap mobil](docs/screenshots/home-mobile.png) |
| ![Orvosok](docs/screenshots/doctors-desktop.png) | ![Időpontfoglalás mobil](docs/screenshots/appointments-mobile.png) |
| ![Szolgáltatások](docs/screenshots/services-desktop.png) | |
| ![Időpontfoglalás](docs/screenshots/appointments-desktop.png) | |

További képernyőképek a `npm run screenshots` paranccsal készíthetők el (lásd lent).

## Funkciók

- **Kétnyelvű tartalom** (`hu` / `en`) a `next-intl` segítségével, típusbiztos üzenetkulcsokkal.
- **Oldalankénti SEO-metaadatok** (cím, leírás, Open Graph, `noindex` a fiktív klinika miatt).
- **Interaktív időpontfoglalás**: szakterület → vizsgálat → orvos → dátum → pontos időpont → adatok → összegzés.
  - Determinisztikus, de valósághű időpontgenerálás (rendelési idő, időtartam, minimális átfutási idő).
  - A generált intervallumok nem fedhetik át a foglalt 30 perces cellákat — a részleges átfedés is kiszűrésre kerül.
  - A foglalási ablak 60 napra korlátozott; a dátum URL-paraméterből is csak érvényes, nem múltbeli,
    az ablakon belüli érték lehet.
  - Mélylinkelés: a kezdőlap gyorskeresője és az orvosprofil pontos időpontja is paraméterezhető
    (`?specialty=&service=&doctor=&date=&time=`), a kiválasztott dátum a teljes folyamat alatt megmarad.
- **Statikus oldalak**: kezdőlap, orvosaink, szolgáltatások, szakterületek, árak, diagnosztika,
  tudástár (cikkek), GYIK, páciensinformációk, kapcsolat, rólunk.
- **Akadálymentesség**: szemantikus HTML, fókuszkezelés, ARIA attribútumok, színkontraszt-A
  (axe-core e2e ellenőrzéssel verifikálva).
- **Biztonsági fejlécek**: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict)
- **next-intl** – internacionalizáció
- **Tailwind CSS** + egyedi dizájtokens (`globals.css`)
- **react-hook-form** + **zod** – űrlapvalidáció
- **Vitest** – unit tesztek (`tests/`)
- **Playwright** – e2e és akadálymentességi (axe-core) tesztek (`e2e/`)
- **date-fns / date-fns-tz** – időzónahelyes időkezelés (Europe/Budapest)

## Telepítés és futtatás

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build és futtatás:

```bash
npm run build
npm run start      # http://localhost:3000
```

## Hasznos parancsok

| Parancs | Leírás |
| --- | --- |
| `npm run check` | Teljes ellenőrzés: typecheck + lint + unit tesztek + build |
| `npm run typecheck` | TypeScript ellenőrzés (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit tesztek |
| `npm run test:watch` | Vitest watch mód |
| `npm run test:e2e` | Playwright e2e tesztek (build-elt appet vár) |
| `npm run test:e2e:ui` | Playwright UI mód |
| `npm run screenshots` | Képernyőképek készítése (`BASE_URL`-lel testreszabható) |
| `npm run images` | Klinikai stockfotók letöltése Unsplash-ről + `sources.json` frissítése |
| `npm run fonts` | Google Fonts woff2 fájlok letöltése |
| `npm run portraits` | Orvosi profilképek (SVG→PNG) generálása `sharp`-pal |

> **Megjegyzés a porthoz:** ha a 3000-es portot már foglalja más folyamat (pl. Docker/WSL
> portforward), az e2e tesztek elronthatók. Ilyenkor futtasd `E2E_PORT=8931 npm run test:e2e`-t —
> a `playwright.config.ts` figyelembe veszi az `E2E_PORT` változót.

## Tesztelés

- **Unit (Vitest, `tests/`)**: tartalomkonzisztencia, időpontgenerálás (munkanapok, blokkok,
  időtartam, foglaltság-átfedés), foglalási paraméterek feloldása, naptár- és URL-segédek.
- **E2E (Playwright, `e2e/`)**: oldalszintű smoke tesztek minden útvonalon × `hu`/`en` nyelven,
  navigáció és nyelvváltás, mobil nézet, teljes foglalási folyamat + űrlapvalidáció,
  axe-core akadálymentességi scan 6 kulcsoldalon.

Részletek és architektúra: [docs/development.md](docs/development.md)

## Projektstruktúra

```
src/
  app/[locale]/        # oldalak (App Router, next-intl szegmens)
  components/          # UI, booking, sections, layout komponensek
  content/             # típusos tartalom (orvosok, szolgáltatások, cikkek…)
  lib/                 # slots, booking, seo, utils
  messages/            # hu.json / en.json fordítások
  types/               # megosztott típusok
tests/                 # Vitest unit tesztek
e2e/                   # Playwright e2e tesztek
scripts/               # asset- és screenshot-scriptek
docs/screenshots/      # README-beli képernyőképek
```

## Teljesítmény és akadálymentesség

- A legutóbbi Lighthouse-mérés (mobil, `/hu` kezdőlap, production build):
  **Performance 88, Accessibility 100, Best Practices 96, SEO 61**.
  A SEO pontszám a szándékos `noindex` és a hiányzó canonical miatt alacsony — demonstrációs
  oldalon ez tervezett. Részletek: [docs/development.md](docs/development.md#lighthouse-mérés).
- Minden oldal statikusan generálódik (SSG), a képek modern formátumban (AVIF/WebP) töltődnek.

## CI

A `.github/workflows/ci.yml` minden push és pull request esetén lefuttatja a typechecket,
lintet, unit teszteket, production buildet és a Playwright e2e suite-ot.
