import type { Specialty } from '@/types';

/**
 * Nyolc demonstrációs szakterület. A szövegek általános tájékoztató jellegűek,
 * nem helyettesítik a vizsgálatot végző orvos tájékoztatását.
 */
export const specialties: Specialty[] = [
  {
    id: 'internal-medicine',
    slug: 'internal-medicine',
    name: { hu: 'Belgyógyászat', en: 'Internal Medicine' },
    shortName: { hu: 'Belgyógyászat', en: 'Internal medicine' },
    tagline: {
      hu: 'Átfogó szemlélet a mindennapi egészségért',
      en: 'A whole-person approach to everyday health',
    },
    shortDescription: {
      hu: 'Első konzultáció, állapotfelmérés és további vizsgálatok összehangolása egy helyen.',
      en: 'First consultations, health assessments and coordinated follow-up testing in one place.',
    },
    intro: {
      hu: 'A belgyógyászat a felnőttkori egészség széles spektrumával foglalkozik. A konzultáció célja, hogy megismerjük a páciens panaszait, korábbi leleteit és életmódbeli szempontjait, majd közösen áttekintsük a lehetséges következő lépéseket. Szükség esetén a szakorvos további vizsgálatokat javasolhat, és kapcsolódó szakterületek felé irányíthat.',
      en: 'Internal medicine covers a broad spectrum of adult health. A consultation is an opportunity to understand the patient’s concerns, previous results and lifestyle context, and to review possible next steps together. When appropriate, the physician may recommend further tests or involve related specialties.',
    },
    approach: {
      hu: [
        'A panaszok és az egészségtörténet áttekintése kényelmes tempóban.',
        'A korábbi leletek és a jelenlegi kérdések közös értelmezése.',
        'Világos következő lépések, szükség esetén további vizsgálatok javaslata.',
      ],
      en: [
        'A calm review of your concerns and health history.',
        'A shared interpretation of previous results and current questions.',
        'Clear next steps, with further testing suggested only when appropriate.',
      ],
    },
    icon: 'stethoscope',
    accent: '#176B87',
    softAccent: '#E8F3F8',
    featured: true,
    faq: [
      {
        id: 'internal-first-visit',
        question: {
          hu: 'Mivel érdemes érkezni az első belgyógyászati konzultációra?',
          en: 'What should I bring to a first internal medicine consultation?',
        },
        answer: {
          hu: 'Ha rendelkezésre állnak, érdemes magunkkal hozni a korábbi leleteket, a szedett készítmények listáját és a kérdéseket, amelyeket át szeretnénk beszélni. A konkrét vizsgálati előkészítésről minden esetben a kezelőorvos tájékoztatása irányadó.',
          en: 'If available, bring previous results, a list of current medications and the questions you would like to discuss. For any specific preparation, always follow the instructions of the treating physician.',
        },
      },
      {
        id: 'internal-referral',
        question: {
          hu: 'Kaphatok beutalót más szakterületre?',
          en: 'Can I be referred to another specialty?',
        },
        answer: {
          hu: 'A konzultáció során a szakorvos szükség esetén javasolhat kapcsolódó vizsgálatot vagy más szakterület bevonását. A döntés mindig az egyéni állapot és a rendelkezésre álló információk alapján születik.',
          en: 'During the consultation, the physician may suggest a related test or another specialty when appropriate. That decision is always based on the individual situation and the information available.',
        },
      },
      {
        id: 'internal-demo',
        question: {
          hu: 'Ez a konzultáció valódi egészségügyi szolgáltatás?',
          en: 'Is this consultation a real medical service?',
        },
        answer: {
          hu: 'Nem. A NOVAMED Clinic teljes weboldala fiktív demonstrációs projekt. Az orvosok, árak és időpontok nem valósak, és a felület nem nyújt egészségügyi ellátást.',
          en: 'No. The entire NOVAMED Clinic website is a fictional demonstration project. The physicians, prices and appointments are not real, and the site does not provide medical care.',
        },
      },
    ],
  },
  {
    id: 'cardiology',
    slug: 'cardiology',
    name: { hu: 'Kardiológia', en: 'Cardiology' },
    shortName: { hu: 'Kardiológia', en: 'Cardiology' },
    tagline: {
      hu: 'A szív és a keringés nyugodt, alapos vizsgálata',
      en: 'A calm, thorough look at heart and circulation',
    },
    shortDescription: {
      hu: 'Kardiológiai konzultáció, nyugalmi EKG és szívultrahang demonstrációs keretben.',
      en: 'Cardiology consultations, resting ECG and echocardiography in a demonstration setting.',
    },
    intro: {
      hu: 'A kardiológiai vizsgálatok a szív működésének és a keringési rendszernek a megismerését segítik. A konzultáció során a szakorvos áttekinti a panaszokat, a kockázati tényezőket és a korábbi vizsgálatokat, majd szükség esetén további diagnosztikai lépéseket javasol. A cél a nyugodt, érthető tájékoztatás, nem a helyszíni diagnózis felállítása.',
      en: 'Cardiology assessments help build a picture of heart function and circulation. The physician reviews symptoms, risk factors and previous tests, and may suggest further diagnostic steps. The aim is calm, understandable information rather than an immediate on-the-spot diagnosis.',
    },
    approach: {
      hu: [
        'A szív- és érrendszeri előzmények célzott áttekintése.',
        'Nyugalmi EKG és szükség esetén szívultrahang a klinikán.',
        'Az eredmények közös átbeszélése, további lépések tisztázása.',
      ],
      en: [
        'A focused review of cardiovascular history.',
        'Resting ECG and, where appropriate, echocardiography at the clinic.',
        'A shared discussion of findings and clear next steps.',
      ],
    },
    icon: 'heart-pulse',
    accent: '#B85C67',
    softAccent: '#FBEEF0',
    featured: true,
    faq: [
      {
        id: 'cardio-ekg',
        question: {
          hu: 'Milyen hosszú egy kardiológiai konzultáció?',
          en: 'How long does a cardiology consultation take?',
        },
        answer: {
          hu: 'A demonstrációs katalógusban a konzultációk és a kiegészítő vizsgálatok külön időtartammal szerepelnek. A tényleges időigényt a választott vizsgálat és az orvos szakmai döntése határozza meg.',
          en: 'In the demonstration catalogue, consultations and add-on tests have separate durations. Actual timing depends on the selected service and the physician’s clinical judgement.',
        },
      },
      {
        id: 'cardio-preparation',
        question: {
          hu: 'Kell készülni a vizsgálatra?',
          en: 'Do I need to prepare for the examination?',
        },
        answer: {
          hu: 'A szolgáltatásoldalon szerepel az általános előkészítési tájékoztató. Valódi vizsgálat esetén mindig a kezelőorvos vagy a vizsgálatot végző intézmény utasításai irányadók.',
          en: 'The service page includes general preparation information. For any real examination, always follow the instructions of the treating physician or the performing institution.',
        },
      },
      {
        id: 'cardio-emergency',
        question: {
          hu: 'Mi a teendő súlyos, hirtelen szívpanasz esetén?',
          en: 'What should I do in case of severe, sudden heart symptoms?',
        },
        answer: {
          hu: 'Ez az oldal nem sürgősségi ellátásra szolgál. Magyarországon életveszélyes helyzetben azonnal hívd a 112-es segélyhívó számot, vagy fordulj a legközelebbi sürgősségi osztályhoz.',
          en: 'This site is not for emergency care. In a life-threatening situation in Hungary, call 112 immediately or go to the nearest emergency department.',
        },
      },
    ],
  },
  {
    id: 'dermatology',
    slug: 'dermatology',
    name: { hu: 'Bőrgyógyászat', en: 'Dermatology' },
    shortName: { hu: 'Bőrgyógyászat', en: 'Dermatology' },
    tagline: {
      hu: 'Figyelmes bőrgyógyászati konzultáció és anyajegyszűrés',
      en: 'Attentive dermatology consultations and mole screening',
    },
    shortDescription: {
      hu: 'Bőrgyógyászati konzultáció, anyajegy-áttekintés és bőrállapot-felmérés.',
      en: 'Dermatology consultations, mole review and skin assessments.',
    },
    intro: {
      hu: 'A bőrgyógyászati konzultáció a bőr, a haj és a köröm általános állapotának áttekintésére szolgál. A szakorvos a panaszok és az előzmények alapján dönt arról, milyen további vizsgálat vagy megfigyelés lehet indokolt. Az anyajegyszűrés demonstrációs leírása általános tájékoztatást ad, és nem helyettesíti a személyes orvosi értékelést.',
      en: 'A dermatology consultation reviews the general condition of skin, hair and nails. Based on symptoms and history, the physician decides whether further assessment or observation may be appropriate. The mole screening description is general information and does not replace an in-person medical assessment.',
    },
    approach: {
      hu: [
        'A bőrpanaszok és a kórtörténet nyugodt áttekintése.',
        'Anyajegyek és bőrelváltozások szakorvosi megfigyelése.',
        'Érthető magyarázat és szükség esetén további lépések.',
      ],
      en: [
        'A calm review of skin concerns and medical history.',
        'Physician review of moles and skin changes.',
        'Clear explanations and further steps where appropriate.',
      ],
    },
    icon: 'sparkles',
    accent: '#A4744A',
    softAccent: '#F8F1E9',
    featured: true,
    faq: [
      {
        id: 'derm-mole',
        question: {
          hu: 'Minden anyajegyet érdemes megmutatni?',
          en: 'Should every mole be checked?',
        },
        answer: {
          hu: 'A vizsgálat során a szakorvos dönti el, mely elváltozások igényelnek közelebbi áttekintést. Új, változó vagy aggodalmat keltő bőrelváltozás esetén érdemes szakorvoshoz fordulni; a konkrét teendőkről a személyes vizsgálat ad biztos alapot.',
          en: 'During the examination, the physician decides which lesions need closer review. For a new, changing or concerning skin lesion, it is worth seeing a specialist; an in-person examination provides the reliable basis for advice.',
        },
      },
      {
        id: 'derm-photos',
        question: {
          hu: 'Készülhet fotó a vizsgálat során?',
          en: 'Can photographs be taken during the examination?',
        },
        answer: {
          hu: 'Ez a weboldal nem rögzít és nem továbbít egészségügyi adatot vagy fotót. A demonstrációs leírás nem tartalmaz ilyen folyamatot; valódi ellátásban minden adatkezelésről külön tájékoztatás szükséges.',
          en: 'This website does not record or transmit health data or photographs. The demonstration description includes no such process; in real care, separate information about data handling would be required.',
        },
      },
      {
        id: 'derm-demo',
        question: {
          hu: 'Az itt szereplő orvosok valódi szakorvosok?',
          en: 'Are the physicians listed here real specialists?',
        },
        answer: {
          hu: 'Nem. Minden profil fiktív, és kizárólag a weboldal demonstrációs működését szemlélteti. A portrék generált illusztrációk.',
          en: 'No. Every profile is fictional and exists only to demonstrate how the website works. The portraits are generated illustrations.',
        },
      },
    ],
  },
  {
    id: 'orthopedics',
    slug: 'orthopedics',
    name: { hu: 'Ortopédia', en: 'Orthopedics' },
    shortName: { hu: 'Ortopédia', en: 'Orthopedics' },
    tagline: {
      hu: 'Mozgás, tartás és ízületek – szakmai szemmel',
      en: 'Movement, posture and joints from a specialist perspective',
    },
    shortDescription: {
      hu: 'Ortopédiai konzultáció, mozgásszervi állapotfelmérés és ultrahangos háttér.',
      en: 'Orthopedic consultations, musculoskeletal assessment and ultrasound support.',
    },
    intro: {
      hu: 'Az ortopédiai konzultáció a mozgásszervi panaszok, a tartás és az ízületek működésének megismerésére irányul. A szakorvos a panaszok, a korábbi vizsgálatok és a mindennapi terhelés szempontjai alapján alakítja ki a következő lépéseket. Szükség esetén képalkotó vagy ultrahangos vizsgálat is szóba kerülhet.',
      en: 'An orthopedic consultation focuses on musculoskeletal concerns, posture and joint function. The physician considers symptoms, previous tests and everyday load when discussing next steps. Imaging or ultrasound may be part of the assessment when appropriate.',
    },
    approach: {
      hu: [
        'A mozgásszervi panaszok és a mindennapi terhelés áttekintése.',
        'Fizikális vizsgálat és szükség esetén ultrahangos kiegészítés.',
        'Reális, lépésről lépésre felépített következő lépések.',
      ],
      en: [
        'A review of musculoskeletal concerns and everyday load.',
        'Physical assessment and, where useful, ultrasound support.',
        'Realistic, step-by-step next steps.',
      ],
    },
    icon: 'bone',
    accent: '#4F6E9C',
    softAccent: '#EDF2F9',
    featured: true,
    faq: [
      {
        id: 'ortho-imaging',
        question: {
          hu: 'Minden esetben szükség van röntgenre?',
          en: 'Is an X-ray always necessary?',
        },
        answer: {
          hu: 'Nem. A vizsgálat típusáról a szakorvos a panaszok és a fizikális lelet alapján dönt. Ez az oldal nem állít fel diagnózist, és nem ír elő vizsgálatot.',
          en: 'No. The physician chooses the type of assessment based on symptoms and physical findings. This site does not diagnose or prescribe tests.',
        },
      },
      {
        id: 'ortho-movement',
        question: {
          hu: 'Mozgásszervi panasz esetén mozoghatok?',
          en: 'Can I stay active with a musculoskeletal complaint?',
        },
        answer: {
          hu: 'A mozgás mértéke és formája egyéni, ezért erről mindig a kezelőorvos vagy gyógytornász tud biztos iránymutatást adni. A weboldal általános tájékoztatást nyújt, nem személyre szabott tanácsot.',
          en: 'The amount and type of movement is individual, so specific guidance should come from your treating physician or physiotherapist. This website provides general information, not personalised advice.',
        },
      },
      {
        id: 'ortho-demo',
        question: {
          hu: 'Lehet valódi időpontot foglalni ezen az oldalon?',
          en: 'Can I book a real appointment on this site?',
        },
        answer: {
          hu: 'Nem. Az időpontfoglalás teljes egészében demonstrációs folyamat, amely nem küld adatot és nem hoz létre valódi foglalást.',
          en: 'No. The booking process is entirely a demonstration. It sends no data and creates no real appointment.',
        },
      },
    ],
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: { hu: 'Neurológia', en: 'Neurology' },
    shortName: { hu: 'Neurológia', en: 'Neurology' },
    tagline: {
      hu: 'Idegrendszeri panaszok megértése, nyugodt tempóban',
      en: 'Understanding neurological concerns at a calm pace',
    },
    shortDescription: {
      hu: 'Neurológiai konzultáció, panaszfeltárás és a következő lépések áttekintése.',
      en: 'Neurology consultations, symptom review and discussion of next steps.',
    },
    intro: {
      hu: 'A neurológiai konzultáció során a szakorvos a panaszok jellegét, időbeli lefolyását és a mindennapi működésre gyakorolt hatását tekinti át. A cél a lehető legpontosabb kép kialakítása, amelyhez szükség esetén további vizsgálatok kapcsolódhatnak. Az oldal tartalma általános, nem diagnosztikai eszköz.',
      en: 'A neurology consultation reviews the nature and timing of symptoms and their impact on daily life. The aim is to build as clear a picture as possible, with further tests added when appropriate. The content here is general and is not a diagnostic tool.',
    },
    approach: {
      hu: [
        'A panaszok időbeli lefolyásának és mindennapi hatásának áttekintése.',
        'Célzott neurológiai vizsgálat a rendelőben.',
        'A lehetséges következő lépések közös, érthető átbeszélése.',
      ],
      en: [
        'A review of symptom timing and everyday impact.',
        'A focused neurological examination in the clinic.',
        'A clear, shared discussion of possible next steps.',
      ],
    },
    icon: 'brain',
    accent: '#64649A',
    softAccent: '#F0F0F8',
    featured: false,
    faq: [
      {
        id: 'neuro-first',
        question: {
          hu: 'Hogyan készüljek a neurológiai konzultációra?',
          en: 'How should I prepare for a neurology consultation?',
        },
        answer: {
          hu: 'Érdemes felidézni, mikor kezdődtek a panaszok, milyen helyzetekben jelentkeznek, és milyen gyógyszereket szedsz. A pontos előkészítésről valódi ellátás esetén a kezelőorvos tájékoztat.',
          en: 'It helps to note when symptoms began, the situations in which they occur and any medications you take. For real care, the treating physician provides precise preparation instructions.',
        },
      },
      {
        id: 'neuro-tests',
        question: {
          hu: 'Milyen vizsgálatokat javasolhat az orvos?',
          en: 'What tests might the physician suggest?',
        },
        answer: {
          hu: 'A javaslat mindig egyéni. Lehet például további laboratóriumi vizsgálat, képalkotás vagy más szakterület bevonása. Ez az oldal nem tartalmaz személyre szabott diagnosztikai tervet.',
          en: 'Recommendations are always individual. They may include further laboratory tests, imaging or another specialty. This site does not provide a personalised diagnostic plan.',
        },
      },
      {
        id: 'neuro-demo',
        question: {
          hu: 'A demonstrációs időpontok valódiak?',
          en: 'Are the demonstration slots real?',
        },
        answer: {
          hu: 'Nem. A naptár a rendelési idők és a vizsgálatok időtartama alapján generált mintaidőpontokat mutat, kizárólag a foglalási folyamat bemutatására.',
          en: 'No. The calendar shows sample slots generated from schedule patterns and service durations, solely to demonstrate the booking flow.',
        },
      },
    ],
  },
  {
    id: 'ent',
    slug: 'ent',
    name: { hu: 'Fül-orr-gégészet', en: 'Ear, Nose & Throat' },
    shortName: { hu: 'Fül-orr-gégészet', en: 'ENT' },
    tagline: {
      hu: 'Hallás, légzés és hang – egymásra figyelve',
      en: 'Hearing, breathing and voice in focus',
    },
    shortDescription: {
      hu: 'Fül-orr-gégészeti konzultáció, fülészeti és felső légúti panaszok áttekintése.',
      en: 'ENT consultations and review of ear and upper airway concerns.',
    },
    intro: {
      hu: 'A fül-orr-gégészeti konzultáció a hallás, az orr és a torok területének panaszait tekinti át. A szakorvos a tünetek és a kórtörténet alapján határozza meg a vizsgálat menetét, és szükség esetén további diagnosztikai lehetőségeket javasol. A weboldal csak általános tájékoztatást nyújt.',
      en: 'ENT consultations review concerns related to hearing, the nose and the throat. The physician determines the examination based on symptoms and history, and may suggest further diagnostic options. This website provides general information only.',
    },
    approach: {
      hu: [
        'A fülészeti és felső légúti panaszok célzott áttekintése.',
        'A szükséges vizsgálatok nyugodt, lépésenkénti elvégzése.',
        'Érthető összefoglaló és a további teendők tisztázása.',
      ],
      en: [
        'A focused review of ear and upper airway concerns.',
        'A calm, step-by-step approach to required examinations.',
        'A clear summary and discussion of next steps.',
      ],
    },
    icon: 'ear',
    accent: '#3F8883',
    softAccent: '#ECF7F5',
    featured: false,
    faq: [
      {
        id: 'ent-hearing',
        question: {
          hu: 'Hallásvizsgálat is elérhető?',
          en: 'Is hearing testing available?',
        },
        answer: {
          hu: 'A demonstrációs katalógusban a fül-orr-gégészeti konzultációkhoz kapcsolódó mintavizsgálatok szerepelnek. A tényleges elérhetőséget valódi klinikán mindig érdemes előre egyeztetni.',
          en: 'The demonstration catalogue includes sample assessments related to ENT consultations. At a real clinic, availability should always be confirmed in advance.',
        },
      },
      {
        id: 'ent-prep',
        question: {
          hu: 'Van előkészítési teendőm?',
          en: 'Is there anything I need to do beforehand?',
        },
        answer: {
          hu: 'A választott szolgáltatás oldalán található általános előkészítési tájékoztató. Valódi vizsgálat előtt mindig kövesd a vizsgáló intézmény és a kezelőorvos utasításait.',
          en: 'The chosen service page includes general preparation information. Before any real examination, always follow the instructions of the clinic and treating physician.',
        },
      },
      {
        id: 'ent-demo',
        question: {
          hu: 'Ez az oldal valódi klinikát képvisel?',
          en: 'Does this site represent a real clinic?',
        },
        answer: {
          hu: 'Nem. A NOVAMED Clinic fiktív márka, a weboldal webfejlesztési koncepció. Sem a szakorvosok, sem a szolgáltatások nem valósak.',
          en: 'No. NOVAMED Clinic is a fictional brand and the website is a web development concept. Neither the specialists nor the services are real.',
        },
      },
    ],
  },
  {
    id: 'endocrinology',
    slug: 'endocrinology',
    name: { hu: 'Endokrinológia', en: 'Endocrinology' },
    shortName: { hu: 'Endokrinológia', en: 'Endocrinology' },
    tagline: {
      hu: 'Hormonális egyensúly, érthető magyarázatokkal',
      en: 'Hormonal balance, explained clearly',
    },
    shortDescription: {
      hu: 'Endokrinológiai konzultáció, pajzsmirigy-ultrahang és laboreredmények áttekintése.',
      en: 'Endocrinology consultations, thyroid ultrasound and review of laboratory results.',
    },
    intro: {
      hu: 'Az endokrinológia a belső elválasztású mirigyek működésével foglalkozik. A konzultáció során a szakorvos áttekinti a panaszokat, a laboreredményeket és a korábbi vizsgálatokat, majd közösen értelmezik a lehetséges összefüggéseket. A diagnózis és a kezelés mindig személyes orvosi értékelést igényel.',
      en: 'Endocrinology focuses on the function of the endocrine glands. During a consultation, the physician reviews symptoms, laboratory results and previous assessments, then discusses possible connections together. Diagnosis and treatment always require an individual medical assessment.',
    },
    approach: {
      hu: [
        'A panaszok, laborértékek és előzmények együttes áttekintése.',
        'Pajzsmirigy-ultrahang és egyéb vizsgálatok szükség szerint.',
        'A leletek érthető, közös értelmezése.',
      ],
      en: [
        'A combined review of symptoms, laboratory values and history.',
        'Thyroid ultrasound and other assessments when appropriate.',
        'A clear, shared interpretation of results.',
      ],
    },
    icon: 'activity',
    accent: '#32967B',
    softAccent: '#ECF7F2',
    featured: true,
    faq: [
      {
        id: 'endo-labs',
        question: {
          hu: 'Hozzam magammal a laboreredményeket?',
          en: 'Should I bring my laboratory results?',
        },
        answer: {
          hu: 'Ha vannak korábbi laboreredmények, azok segíthetik a konzultációt. A szakorvos a rendelkezésre álló információk alapján dönt arról, milyen további vizsgálatok lehetnek hasznosak.',
          en: 'Previous laboratory results can support the consultation if available. The physician decides which further tests may be useful based on the information available.',
        },
      },
      {
        id: 'endo-ultrasound',
        question: {
          hu: 'A pajzsmirigy-ultrahang fájdalmas?',
          en: 'Is thyroid ultrasound painful?',
        },
        answer: {
          hu: 'Az ultrahangos vizsgálat általában nem jár fájdalommal. A pontos menetéről és az esetleges előkészítésről valódi vizsgálat esetén a kezelőorvos és a vizsgáló szakember tájékoztat.',
          en: 'Ultrasound examination is generally not painful. For the exact process and any preparation, the treating physician and sonographer will provide information in real care.',
        },
      },
      {
        id: 'endo-demo',
        question: {
          hu: 'A foglalás során megadott adataim hova kerülnek?',
          en: 'Where does my booking information go?',
        },
        answer: {
          hu: 'Sehova. A foglalási űrlap kizárólag a böngészőben működik, nem küld hálózati kérést, és nem tárol személyes adatot.',
          en: 'Nowhere. The booking form runs only in the browser, sends no network request and stores no personal data.',
        },
      },
    ],
  },
  {
    id: 'ultrasound',
    slug: 'ultrasound',
    name: { hu: 'Ultrahang-diagnosztika', en: 'Ultrasound Diagnostics' },
    shortName: { hu: 'Ultrahang', en: 'Ultrasound' },
    tagline: {
      hu: 'Finom részletek, világos magyarázatok',
      en: 'Fine detail, clear explanations',
    },
    shortDescription: {
      hu: 'Hasi, pajzsmirigy-, lágyrész- és szívultrahang vizsgálatok demonstrációs kínálata.',
      en: 'A demonstration range of abdominal, thyroid, soft-tissue and cardiac ultrasound.',
    },
    intro: {
      hu: 'Az ultrahang-diagnosztika hanghullámokkal készít képet a test belső struktúráiról. A vizsgálatokat a szakorvos kérésének és a klinikai kérdésnek megfelelően végzik. A demonstrációs oldal általános tájékoztatást ad a vizsgálatok céljáról és menetéről; diagnosztikai pontosságra vagy garantált eredményre vonatkozó állítást nem tesz.',
      en: 'Ultrasound diagnostics uses sound waves to create images of internal structures. Examinations are performed according to the physician’s request and the clinical question. This demonstration page provides general information about purpose and process; it makes no claims about diagnostic accuracy or guaranteed outcomes.',
    },
    approach: {
      hu: [
        'A klinikai kérdés és a vizsgálati terület tisztázása.',
        'Nyugodt, kényelmes ultrahangos vizsgálat.',
        'A lelet értelmezése a kezelőorvossal közösen.',
      ],
      en: [
        'Clarifying the clinical question and the area to examine.',
        'A calm, comfortable ultrasound examination.',
        'Interpreting the report together with the treating physician.',
      ],
    },
    icon: 'scan',
    accent: '#3E7C97',
    softAccent: '#EBF4F8',
    featured: true,
    faq: [
      {
        id: 'us-prep',
        question: {
          hu: 'Melyik vizsgálat igényel előkészítést?',
          en: 'Which examinations require preparation?',
        },
        answer: {
          hu: 'Az előkészítés a vizsgált területtől függ. A hasi ultrahangnál például gyakran kérnek éhgyomrot, de ez nem általános szabály. Minden esetben a vizsgálatot végző intézmény és a kezelőorvos utasítása irányadó.',
          en: 'Preparation depends on the area being examined. For abdominal ultrasound, fasting is often requested, but this is not a universal rule. Always follow the instructions of the performing clinic and treating physician.',
        },
      },
      {
        id: 'us-results',
        question: {
          hu: 'Mikor kapom meg az eredményt?',
          en: 'When will I receive the result?',
        },
        answer: {
          hu: 'A demonstrációs folyamat nem állít ki leletet. Valódi ellátásban az eredmény átadásának módjáról és időpontjáról a vizsgáló intézmény tájékoztat.',
          en: 'The demonstration process does not issue a report. In real care, the performing clinic provides information about how and when results will be shared.',
        },
      },
      {
        id: 'us-demo',
        question: {
          hu: 'A vizsgálati leírások orvosi tanácsadásnak számítanak?',
          en: 'Is the examination information medical advice?',
        },
        answer: {
          hu: 'Nem. A tartalom általános ismeretterjesztő jellegű, és nem helyettesíti a személyes orvosi vizsgálatot vagy tanácsadást.',
          en: 'No. The content is general educational information and does not replace an in-person medical examination or consultation.',
        },
      },
    ],
  },
];

export const specialtyById = new Map(specialties.map((specialty) => [specialty.id, specialty]));
export const specialtyBySlug = new Map(specialties.map((specialty) => [specialty.slug, specialty]));
