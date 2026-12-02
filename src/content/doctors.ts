import type { Doctor } from '@/types';

/**
 * Tizenkét egyértelműen fiktív orvosi profil. A portrék generált vektorillusztrációk,
 * nem valós személyek fényképei. A rendelési idők a demonstrációs naptár alapját adják.
 */
export const doctors: Doctor[] = [
  {
    id: 'anna-kovacs',
    slug: 'anna-kovacs',
    name: 'Dr. Kovács Anna',
    title: { hu: 'Belgyógyászat és endokrinológia', en: 'Internal medicine and endocrinology' },
    role: { hu: 'Belgyógyászati és endokrinológiai konzultáció', en: 'Internal medicine and endocrinology consultations' },
    specialtyIds: ['internal-medicine', 'endocrinology'],
    shortBio: {
      hu: 'Nyugodt, magyarázatokra épülő konzultációkkal segíti a pácienseket a következő lépések átgondolásában.',
      en: 'Calm, explanation-led consultations that help patients think through the next steps.',
    },
    bio: {
      hu: [
        'A NOVAMED Clinic fiktív csapatának tagjaként a belgyógyászat és az endokrinológia határterületeire fókuszál. Konzultációin arra törekszik, hogy a páciens a saját szavaival is el tudja mondani, mi történt, és tisztában legyen azzal, milyen lehetőségek állnak előtte.',
        'A vizsgálati eredményeket és a panaszokat együtt, érthető összefüggésben tárgyalja. Szemléletének középpontjában a nyugodt kommunikáció és a valósághű elvárások kialakítása áll.',
      ],
      en: [
        'A member of NOVAMED Clinic’s fictional team, focusing on the overlap of internal medicine and endocrinology. Her consultations aim to help patients describe their own situation clearly and understand the options available to them.',
        'She discusses test results and symptoms together in an understandable context. Calm communication and realistic expectations are at the centre of her approach.',
      ],
    },
    interests: {
      hu: ['Anyagcsere és életmód', 'Pajzsmirigy-kérdések', 'Megelőző állapotfelmérés'],
      en: ['Metabolism and lifestyle', 'Thyroid questions', 'Preventive health assessment'],
    },
    languages: ['hu', 'en', 'de'],
    portrait: '/images/doctors/anna-kovacs.png',
    portraitAlt: {
      hu: 'Dr. Kovács Anna fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Anna Kovács',
    },
    accent: '#176B87',
    featured: true,
    schedule: {
      weekdays: [1, 3, 5],
      blocks: [
        { start: '08:30', end: '12:30' },
        { start: '13:30', end: '17:30' },
      ],
    },
  },
  {
    id: 'mate-szabo',
    slug: 'mate-szabo',
    name: 'Dr. Szabó Máté',
    title: { hu: 'Kardiológia', en: 'Cardiology' },
    role: { hu: 'Kardiológiai konzultációk', en: 'Cardiology consultations' },
    specialtyIds: ['cardiology'],
    shortBio: {
      hu: 'A szív- és érrendszeri kérdéseket átlátható, lépésenkénti magyarázatokkal közelíti meg.',
      en: 'Approaches cardiovascular questions with clear, step-by-step explanations.',
    },
    bio: {
      hu: [
        'Fiktív kardiológiai profil, amely a szív- és érrendszeri konzultációk, valamint a nyugalmi EKG és a szívultrahang demonstrációs folyamatát mutatja be.',
        'A konzultáció során kiemelt szerepet kap az előzmények és a kockázati tényezők rendezett áttekintése, valamint annak tisztázása, milyen további információk segíthetik a döntést.',
      ],
      en: [
        'A fictional cardiology profile demonstrating consultations, resting ECG and echocardiography within the site’s concept.',
        'The consultation places emphasis on an organised review of history and risk factors, and on clarifying which further information could support decision-making.',
      ],
    },
    interests: {
      hu: ['Nyugalmi EKG', 'Szívultrahang', 'Kardiovaszkuláris kockázatbeszélgetés'],
      en: ['Resting ECG', 'Echocardiography', 'Cardiovascular risk conversations'],
    },
    languages: ['hu', 'en'],
    portrait: '/images/doctors/mate-szabo.png',
    portraitAlt: {
      hu: 'Dr. Szabó Máté fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Máté Szabó',
    },
    accent: '#B85C67',
    featured: true,
    schedule: {
      weekdays: [2, 4, 6],
      blocks: [
        { start: '09:00', end: '13:00' },
        { start: '14:00', end: '18:00' },
      ],
    },
  },
  {
    id: 'lilla-nemeth',
    slug: 'lilla-nemeth',
    name: 'Dr. Németh Lilla',
    title: { hu: 'Bőrgyógyászat', en: 'Dermatology' },
    role: { hu: 'Bőrgyógyászati konzultációk és anyajegyáttekintés', en: 'Dermatology consultations and mole review' },
    specialtyIds: ['dermatology'],
    shortBio: {
      hu: 'Empatikus kommunikációval segít megérteni a bőrrel kapcsolatos panaszokat és vizsgálati lehetőségeket.',
      en: 'Empathetic communication that helps make sense of skin concerns and assessment options.',
    },
    bio: {
      hu: [
        'Fiktív bőrgyógyászati profil, amely a bőrgyógyászati konzultációk és az anyajegyszűrés demonstrációs élményét szemlélteti.',
        'A vizsgálati helyzetben fontos számára, hogy a páciens kényelmesen érezze magát, és a lehető legegyszerűbb nyelven kapjon magyarázatot arra, mi történik és miért.',
      ],
      en: [
        'A fictional dermatology profile illustrating the demonstration experience of skin consultations and mole screening.',
        'In the examination setting, she prioritises patient comfort and explaining what is happening and why in the simplest possible language.',
      ],
    },
    interests: {
      hu: ['Anyajegyek megfigyelése', 'Bőrállapot és ápolás', 'Érthető betegtájékoztatás'],
      en: ['Mole observation', 'Skin condition and care', 'Clear patient communication'],
    },
    languages: ['hu', 'en', 'fr'],
    portrait: '/images/doctors/lilla-nemeth.png',
    portraitAlt: {
      hu: 'Dr. Németh Lilla fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Lilla Németh',
    },
    accent: '#A4744A',
    featured: true,
    schedule: {
      weekdays: [1, 2, 4],
      blocks: [
        { start: '09:30', end: '13:30' },
        { start: '14:30', end: '19:00' },
      ],
    },
  },
  {
    id: 'bence-toth',
    slug: 'bence-toth',
    name: 'Dr. Tóth Bence',
    title: { hu: 'Ortopédia', en: 'Orthopedics' },
    role: { hu: 'Ortopédiai konzultációk', en: 'Orthopedic consultations' },
    specialtyIds: ['orthopedics'],
    shortBio: {
      hu: 'A mozgásszervi panaszokat a mindennapi terhelés és a valós célok felől közelíti meg.',
      en: 'Approaches musculoskeletal concerns through everyday load and realistic goals.',
    },
    bio: {
      hu: [
        'Fiktív ortopédiai profil, amely a mozgásszervi konzultációk és a kapcsolódó vizsgálatok bemutatását szolgálja.',
        'A konzultáció középpontjában a panaszok pontos megismerése, a mozgásminta áttekintése és a következő lépések közös tisztázása áll.',
      ],
      en: [
        'A fictional orthopedics profile supporting the demonstration of musculoskeletal consultations and related assessments.',
        'The consultation centres on understanding symptoms precisely, reviewing movement patterns and clarifying next steps together.',
      ],
    },
    interests: {
      hu: ['Váll és térd', 'Tartás és mindennapi terhelés', 'Mozgásszervi ultrahang'],
      en: ['Shoulder and knee', 'Posture and daily load', 'Musculoskeletal ultrasound'],
    },
    languages: ['hu', 'en', 'de'],
    portrait: '/images/doctors/bence-toth.png',
    portraitAlt: {
      hu: 'Dr. Tóth Bence fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Bence Tóth',
    },
    accent: '#4F6E9C',
    featured: true,
    schedule: {
      weekdays: [1, 3, 5],
      blocks: [
        { start: '09:00', end: '12:30' },
        { start: '13:30', end: '16:30' },
      ],
    },
  },
  {
    id: 'eszter-horvath',
    slug: 'eszter-horvath',
    name: 'Dr. Horváth Eszter',
    title: { hu: 'Neurológia', en: 'Neurology' },
    role: { hu: 'Neurológiai konzultációk', en: 'Neurology consultations' },
    specialtyIds: ['neurology'],
    shortBio: {
      hu: 'A panaszok időbeli lefolyására és a mindennapi életre gyakorolt hatására összpontosít.',
      en: 'Focuses on symptom timing and the impact on everyday life.',
    },
    bio: {
      hu: [
        'Fiktív neurológiai profil, amely a neurológiai konzultációk nyugodt, alapos felépítését mutatja be.',
        'A beszélgetés során kiemelt figyelmet kap a panaszok időbeli mintázata, a mindennapi működés és az, hogy a páciens kérdéseire kielégítő választ kapjon.',
      ],
      en: [
        'A fictional neurology profile demonstrating the calm, thorough structure of a neurological consultation.',
        'The conversation gives particular attention to symptom patterns over time, everyday function and ensuring that the patient’s questions are addressed.',
      ],
    },
    interests: {
      hu: ['Fejfájás naplózása', 'Alvás és napközbeni fáradtság', 'Neurológiai állapotfelmérés'],
      en: ['Headache tracking', 'Sleep and daytime fatigue', 'Neurological assessment'],
    },
    languages: ['hu', 'en'],
    portrait: '/images/doctors/eszter-horvath.png',
    portraitAlt: {
      hu: 'Dr. Horváth Eszter fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Eszter Horváth',
    },
    accent: '#64649A',
    featured: true,
    schedule: {
      weekdays: [2, 3, 4],
      blocks: [
        { start: '09:00', end: '13:00' },
        { start: '14:00', end: '16:30' },
      ],
    },
  },
  {
    id: 'david-farkas',
    slug: 'david-farkas',
    name: 'Dr. Farkas Dávid',
    title: { hu: 'Fül-orr-gégészet', en: 'Ear, nose and throat' },
    role: { hu: 'Fül-orr-gégészeti konzultációk', en: 'ENT consultations' },
    specialtyIds: ['ent'],
    shortBio: {
      hu: 'A fül-orr-gégészeti panaszokat türelmesen, a hétköznapi hatások felől tekinti át.',
      en: 'Reviews ENT concerns patiently, starting from their everyday impact.',
    },
    bio: {
      hu: [
        'Fiktív fül-orr-gégészeti profil a kapcsolódó konzultációk és vizsgálatok demonstrálásához.',
        'A konzultáció célja a panaszok tiszta áttekintése és annak megbeszélése, milyen további lépések segíthetik a helyzet megértését.',
      ],
      en: [
        'A fictional ENT profile created to demonstrate related consultations and assessments.',
        'The consultation aims to review symptoms clearly and discuss which next steps might help clarify the situation.',
      ],
    },
    interests: {
      hu: ['Hallás és fülpanaszok', 'Orr és felső légutak', 'Hang és torok'],
      en: ['Hearing and ear concerns', 'Nose and upper airways', 'Voice and throat'],
    },
    languages: ['hu', 'en', 'de'],
    portrait: '/images/doctors/david-farkas.png',
    portraitAlt: {
      hu: 'Dr. Farkas Dávid fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Dávid Farkas',
    },
    accent: '#3F8883',
    featured: false,
    schedule: {
      weekdays: [1, 4, 6],
      blocks: [
        { start: '08:30', end: '12:30' },
        { start: '13:30', end: '17:00' },
      ],
    },
  },
  {
    id: 'zsofia-molnar',
    slug: 'zsofia-molnar',
    name: 'Dr. Molnár Zsófia',
    title: { hu: 'Endokrinológia és belgyógyászat', en: 'Endocrinology and internal medicine' },
    role: { hu: 'Endokrinológiai konzultációk', en: 'Endocrinology consultations' },
    specialtyIds: ['endocrinology', 'internal-medicine'],
    shortBio: {
      hu: 'A laboreredmények és a mindennapi tapasztalatok összekapcsolására helyezi a hangsúlyt.',
      en: 'Emphasises connecting laboratory results with everyday experience.',
    },
    bio: {
      hu: [
        'Fiktív endokrinológiai és belgyógyászati profil, amely a hormonális kérdésekhez kapcsolódó konzultációkat szemlélteti.',
        'A megbeszélés során a laborértékek, a panaszok és az életmódbeli szempontok együttes értelmezésére törekszik, a személyes orvosi döntés elsőbbségét hangsúlyozva.',
      ],
      en: [
        'A fictional endocrinology and internal medicine profile illustrating consultations related to hormonal questions.',
        'The discussion aims to interpret laboratory values, symptoms and lifestyle factors together, while emphasising the primacy of individual medical judgement.',
      ],
    },
    interests: {
      hu: ['Cukoranyagcsere', 'Hormonális állapotfelmérés', 'Életmód és mindennapi rutin'],
      en: ['Glucose metabolism', 'Hormonal assessment', 'Lifestyle and daily routines'],
    },
    languages: ['hu', 'en', 'es'],
    portrait: '/images/doctors/zsofia-molnar.png',
    portraitAlt: {
      hu: 'Dr. Molnár Zsófia fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Zsófia Molnár',
    },
    accent: '#32967B',
    featured: false,
    schedule: {
      weekdays: [2, 3, 5],
      blocks: [
        { start: '10:00', end: '13:00' },
        { start: '14:00', end: '18:00' },
      ],
    },
  },
  {
    id: 'aron-varga',
    slug: 'aron-varga',
    name: 'Dr. Varga Áron',
    title: { hu: 'Ultrahang-diagnosztika és belgyógyászat', en: 'Ultrasound diagnostics and internal medicine' },
    role: { hu: 'Ultrahang-diagnosztikai vizsgálatok', en: 'Ultrasound diagnostic examinations' },
    specialtyIds: ['ultrasound', 'internal-medicine', 'endocrinology'],
    shortBio: {
      hu: 'A vizsgálati terület pontos feltérképezésére és a lelet érthető átadására összpontosít.',
      en: 'Focuses on precise examination planning and clearly explained reports.',
    },
    bio: {
      hu: [
        'Fiktív ultrahang-diagnosztikai és belgyógyászati profil, amely a hasi, pajzsmirigy- és lágyrész-ultrahang demonstrációs folyamatát mutatja be.',
        'A vizsgálat során a klinikai kérdés tisztázása és a páciens kényelme egyaránt fontos. A leletek értelmezése minden esetben a kezelőorvossal közösen történik.',
      ],
      en: [
        'A fictional ultrasound diagnostics and internal medicine profile demonstrating abdominal, thyroid and soft-tissue ultrasound.',
        'Both clarifying the clinical question and patient comfort matter during the examination. Reports are always interpreted together with the treating physician.',
      ],
    },
    interests: {
      hu: ['Hasi ultrahang', 'Pajzsmirigy-ultrahang', 'Lágyrész-vizsgálatok'],
      en: ['Abdominal ultrasound', 'Thyroid ultrasound', 'Soft-tissue assessment'],
    },
    languages: ['hu', 'en'],
    portrait: '/images/doctors/aron-varga.png',
    portraitAlt: {
      hu: 'Dr. Varga Áron fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Áron Varga',
    },
    accent: '#3E7C97',
    featured: true,
    schedule: {
      weekdays: [1, 2, 3, 4, 5],
      blocks: [
        { start: '08:00', end: '12:00' },
        { start: '12:30', end: '15:30' },
      ],
    },
  },
  {
    id: 'reka-simon',
    slug: 'reka-simon',
    name: 'Dr. Simon Réka',
    title: { hu: 'Kardiológia és ultrahang-diagnosztika', en: 'Cardiology and ultrasound diagnostics' },
    role: { hu: 'Kardiológiai és szívultrahang-vizsgálatok', en: 'Cardiology and echocardiography' },
    specialtyIds: ['cardiology', 'ultrasound'],
    shortBio: {
      hu: 'A szív egészségét a megelőzés és az érthető kockázatkommunikáció felől közelíti meg.',
      en: 'Approaches heart health through prevention and understandable risk communication.',
    },
    bio: {
      hu: [
        'Fiktív kardiológiai és ultrahang-diagnosztikai profil, amely a szívultrahang és a kardiológiai konzultáció demonstrációját támogatja.',
        'A konzultációk során a nyugodt légkör és a világos magyarázatok segítik a pácienst abban, hogy a saját egészségével kapcsolatos kérdéseket rendezetten tudja átgondolni.',
      ],
      en: [
        'A fictional cardiology and ultrasound diagnostics profile supporting the demonstration of echocardiography and cardiology consultations.',
        'A calm atmosphere and clear explanations help patients consider their own health questions in an organised way.',
      ],
    },
    interests: {
      hu: ['Szívultrahang', 'Női szívegészség', 'Megelőzési beszélgetések'],
      en: ['Echocardiography', 'Women’s heart health', 'Prevention conversations'],
    },
    languages: ['hu', 'en', 'it'],
    portrait: '/images/doctors/reka-simon.png',
    portraitAlt: {
      hu: 'Dr. Simon Réka fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Réka Simon',
    },
    accent: '#B85C67',
    featured: false,
    schedule: {
      weekdays: [3, 5, 6],
      blocks: [
        { start: '08:30', end: '12:30' },
        { start: '13:00', end: '17:00' },
      ],
    },
  },
  {
    id: 'gergo-balogh',
    slug: 'gergo-balogh',
    name: 'Dr. Balogh Gergő',
    title: { hu: 'Ortopédia és ultrahang-diagnosztika', en: 'Orthopedics and ultrasound diagnostics' },
    role: { hu: 'Ortopédiai és mozgásszervi ultrahang-vizsgálatok', en: 'Orthopedic and musculoskeletal ultrasound' },
    specialtyIds: ['orthopedics', 'ultrasound'],
    shortBio: {
      hu: 'A mozgásszervi ultrahangot a mindennapi mozgás és a sportolási szokások összefüggésében szemléli.',
      en: 'Views musculoskeletal ultrasound in the context of daily movement and sport habits.',
    },
    bio: {
      hu: [
        'Fiktív ortopédiai és ultrahang-diagnosztikai profil, amely a mozgásszervi vizsgálatok és az ultrahangos kiegészítés bemutatását segíti.',
        'A konzultáció során a panaszok kiváltó helyzeteit, a terhelési szokásokat és a vizsgálati lehetőségeket tekinti át, reális következő lépéseket javasolva.',
      ],
      en: [
        'A fictional orthopedics and ultrasound diagnostics profile supporting the demonstration of musculoskeletal assessment and ultrasound.',
        'The consultation reviews triggering situations, load patterns and assessment options, with realistic next steps.',
      ],
    },
    interests: {
      hu: ['Sportsérülések megelőzése', 'Mozgásszervi ultrahang', 'Rehabilitációs szemlélet'],
      en: ['Sports injury prevention', 'Musculoskeletal ultrasound', 'Rehabilitation mindset'],
    },
    languages: ['hu', 'en', 'de'],
    portrait: '/images/doctors/gergo-balogh.png',
    portraitAlt: {
      hu: 'Dr. Balogh Gergő fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Gergő Balogh',
    },
    accent: '#4F6E9C',
    featured: false,
    schedule: {
      weekdays: [2, 4, 5],
      blocks: [
        { start: '12:00', end: '16:00' },
        { start: '16:30', end: '20:00' },
      ],
    },
  },
  {
    id: 'nora-kiss',
    slug: 'nora-kiss',
    name: 'Dr. Kiss Nóra',
    title: { hu: 'Bőrgyógyászat', en: 'Dermatology' },
    role: { hu: 'Bőrgyógyászati konzultációk', en: 'Dermatology consultations' },
    specialtyIds: ['dermatology'],
    shortBio: {
      hu: 'A bőrápolási rutin és a bőrgyógyászati vizsgálat kapcsolatát érthetően mutatja be.',
      en: 'Clearly explains the relationship between skincare routines and dermatological assessment.',
    },
    bio: {
      hu: [
        'Fiktív bőrgyógyászati profil a bőrállapot-felmérés és a konzultációk demonstrálásához.',
        'A cél, hogy a páciens a vizsgálat után tisztában legyen azzal, milyen megfigyelések és lépések következhetnek, anélkül hogy az oldal diagnózist állítana fel.',
      ],
      en: [
        'A fictional dermatology profile demonstrating skin assessment and consultations.',
        'The aim is for the patient to understand what observations and next steps may follow, without the site making a diagnosis.',
      ],
    },
    interests: {
      hu: ['Száraz és érzékeny bőr', 'Anyajegymegfigyelés', 'Bőrápolási rutin'],
      en: ['Dry and sensitive skin', 'Mole observation', 'Skincare routines'],
    },
    languages: ['hu', 'en'],
    portrait: '/images/doctors/nora-kiss.png',
    portraitAlt: {
      hu: 'Dr. Kiss Nóra fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Nóra Kiss',
    },
    accent: '#A4744A',
    featured: false,
    schedule: {
      weekdays: [3, 4, 5],
      blocks: [
        { start: '09:00', end: '12:30' },
        { start: '13:30', end: '17:00' },
      ],
    },
  },
  {
    id: 'levente-papp',
    slug: 'levente-papp',
    name: 'Dr. Papp Levente',
    title: { hu: 'Neurológia és belgyógyászat', en: 'Neurology and internal medicine' },
    role: { hu: 'Neurológiai konzultációk', en: 'Neurology consultations' },
    specialtyIds: ['neurology', 'internal-medicine'],
    shortBio: {
      hu: 'A komplex panaszokat is nyugodt, rendszerezett beszélgetésben igyekszik áttekinteni.',
      en: 'Reviews complex concerns through calm, structured conversation.',
    },
    bio: {
      hu: [
        'Fiktív neurológiai és belgyógyászati profil, amely a részletes panaszfeltárás és a következő lépések megbeszélésének demonstrációját szolgálja.',
        'A konzultáció során hangsúlyt kap a panaszok rendszerezése, a korábbi leletek áttekintése és annak tisztázása, milyen információk segíthetik a további döntéseket.',
      ],
      en: [
        'A fictional neurology and internal medicine profile demonstrating detailed symptom review and discussion of next steps.',
        'The consultation emphasises organising symptoms, reviewing previous results and clarifying what information may support further decisions.',
      ],
    },
    interests: {
      hu: ['Perifériás idegek', 'Keringés és idegrendszer', 'Megelőző szemlélet'],
      en: ['Peripheral nerves', 'Circulation and the nervous system', 'Preventive approach'],
    },
    languages: ['hu', 'en', 'fr'],
    portrait: '/images/doctors/levente-papp.png',
    portraitAlt: {
      hu: 'Dr. Papp Levente fiktív, generált portréillusztrációja',
      en: 'Generated fictional portrait illustration of Dr. Levente Papp',
    },
    accent: '#64649A',
    featured: false,
    schedule: {
      weekdays: [1, 2, 4],
      blocks: [
        { start: '08:30', end: '12:30' },
        { start: '13:30', end: '15:30' },
      ],
    },
  },
];

export const doctorById = new Map(doctors.map((doctor) => [doctor.id, doctor]));
export const doctorBySlug = new Map(doctors.map((doctor) => [doctor.slug, doctor]));
