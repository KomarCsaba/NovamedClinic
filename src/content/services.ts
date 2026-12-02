import type { LocalizedText, Service } from '@/types';

type ServiceSeed = {
  id: string;
  slug: string;
  title: LocalizedText;
  specialtyId: string;
  description: LocalizedText;
  detail: LocalizedText;
  prep: LocalizedText;
  durationMinutes: number;
  price: number;
  doctorIds: string[];
  featured?: boolean;
  diagnostics?: boolean;
  availability?: Service['availability'];
  image: string;
  imageAlt: LocalizedText;
};

const sharedGeneral: LocalizedText = {
  hu: 'A vizsgálat céljáról, a lehetséges eredményekről és a következő lépésekről minden esetben a kezelőorvos ad személyre szabott tájékoztatást. Ez az oldal általános ismertetést nyújt, nem diagnózis és nem kezelési javaslat.',
  en: 'The treating physician provides individual information about the purpose of the examination, possible findings and next steps. This page is a general description, not a diagnosis or treatment recommendation.',
};

const sharedPreparation: LocalizedText = {
  hu: 'Valódi vizsgálat előtt mindig a vizsgáló intézmény és a kezelőorvos előkészítési utasításai irányadók. A demonstrációs foglalás nem tartalmaz valós egészségügyi előkészítést.',
  en: 'For any real examination, always follow the preparation instructions of the performing clinic and treating physician. The demonstration booking does not include real medical preparation.',
};

function defineService(seed: ServiceSeed): Service {
  const duration = seed.durationMinutes;
  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    specialtyId: seed.specialtyId,
    description: seed.description,
    generalInformation: {
      hu: [seed.detail.hu, sharedGeneral.hu],
      en: [seed.detail.en, sharedGeneral.en],
    },
    preparationInformation: {
      hu: [seed.prep.hu, sharedPreparation.hu],
      en: [seed.prep.en, sharedPreparation.en],
    },
    durationMinutes: duration,
    price: seed.price,
    doctorIds: seed.doctorIds,
    faq: [
      {
        id: `${seed.slug}-duration`,
        question: {
          hu: 'Mennyi időt foglal magában ez a vizsgálat?',
          en: 'How much time does this examination involve?',
        },
        answer: {
          hu: `A demonstrációs katalógusban a vizsgálat időtartama ${duration} perc. A tényleges időigényt valódi ellátásban a vizsgálat menete és a szakorvos döntése határozza meg.`,
          en: `In the demonstration catalogue, this service is listed as ${duration} minutes. In real care, actual timing depends on the examination and the physician’s judgement.`,
        },
      },
      {
        id: `${seed.slug}-preparation`,
        question: {
          hu: 'Hogyan készüljek fel a vizsgálatra?',
          en: 'How should I prepare for the examination?',
        },
        answer: {
          hu: 'Az általános tájékoztatót a szolgáltatás oldalán találod. Konkrét előkészítésről, esetleges kockázatokról vagy a vizsgálat elhalasztásáról kizárólag a kezelőorvos tud dönteni.',
          en: 'General information is provided on the service page. Only the treating physician can advise on specific preparation, potential risks or whether to postpone an examination.',
        },
      },
      {
        id: `${seed.slug}-demo`,
        question: {
          hu: 'Ez valódi egészségügyi vizsgálat?',
          en: 'Is this a real medical examination?',
        },
        answer: {
          hu: 'Nem. A NOVAMED Clinic fiktív márka, a szolgáltatások, árak és időpontok demonstrációs célokat szolgálnak. A weboldal nem nyújt egészségügyi ellátást.',
          en: 'No. NOVAMED Clinic is a fictional brand; services, prices and appointments are for demonstration. The website does not provide medical care.',
        },
      },
    ],
    featured: seed.featured ?? false,
    availability: seed.availability ?? 'available',
    diagnostics: seed.diagnostics ?? false,
    image: seed.image,
    imageAlt: seed.imageAlt,
  };
}

/**
 * Huszonnyolc demonstrációs szolgáltatás. Az árak HUF-ban, egyetlen központi
 * adatforrásban élnek; az árlista, a szolgáltatásoldalak és a foglalás innen olvas.
 */
export const services: Service[] = [
  defineService({
    id: 'internal-consultation',
    slug: 'internal-medicine-consultation',
    title: { hu: 'Belgyógyászati szakorvosi konzultáció', en: 'Internal medicine consultation' },
    specialtyId: 'internal-medicine',
    description: {
      hu: 'Első vagy visszatérő konzultáció, a panaszok és a korábbi leletek áttekintésével.',
      en: 'A first or follow-up consultation reviewing symptoms and previous results.',
    },
    detail: {
      hu: 'A belgyógyászati konzultáció alkalmat ad a panaszok, az előzmények és a jelenlegi kérdések rendezett áttekintésére. A szakorvos szükség esetén további vizsgálatokat javasolhat, amelyekről külön egyeztetés történik.',
      en: 'An internal medicine consultation provides space to review symptoms, history and current questions in an organised way. The physician may suggest further tests, which are discussed separately.',
    },
    prep: {
      hu: 'Érdemes összegyűjteni a rendelkezésre álló korábbi leleteket és a szedett készítmények listáját, ha van ilyen.',
      en: 'It helps to collect any previous results and a list of current medications, if available.',
    },
    durationMinutes: 40,
    price: 22000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar', 'aron-varga', 'levente-papp'],
    featured: true,
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Világos rendelőben zajló orvosi konzultáció',
      en: 'Medical consultation in a bright clinic room',
    },
  }),
  defineService({
    id: 'internal-assessment',
    slug: 'comprehensive-health-assessment',
    title: { hu: 'Átfogó belgyógyászati állapotfelmérés', en: 'Comprehensive health assessment' },
    specialtyId: 'internal-medicine',
    description: {
      hu: 'Hosszabb konzultáció a teljesebb kép kialakításához, a leletek és életmódbeli szempontok együttes áttekintésével.',
      en: 'A longer consultation to build a fuller picture, reviewing results and lifestyle factors together.',
    },
    detail: {
      hu: 'Az átfogó állapotfelmérés több kérdés együttes áttekintésére ad lehetőséget. A hangsúly a rendelkezésre álló információk rendezésén és a következő lépések megbeszélésén van, nem egyetlen vizsgálat elvégzésén.',
      en: 'A comprehensive assessment allows several questions to be reviewed together. The focus is on organising available information and discussing next steps rather than performing a single test.',
    },
    prep: {
      hu: 'A korábbi leletek, laboreredmények és a gyógyszerlista összegyűjtése segítheti a beszélgetést.',
      en: 'Collecting previous results, laboratory reports and a medication list can support the conversation.',
    },
    durationMinutes: 60,
    price: 38000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar', 'levente-papp'],
    featured: true,
    image: '/images/clinic/assessment.jpg',
    imageAlt: {
      hu: 'Orvos és páciens megbeszélése tágas, természetes fényű rendelőben',
      en: 'Physician and patient talking in a spacious, naturally lit room',
    },
  }),
  defineService({
    id: 'blood-pressure-consultation',
    slug: 'blood-pressure-consultation',
    title: { hu: 'Vérnyomás-konzultáció', en: 'Blood pressure consultation' },
    specialtyId: 'internal-medicine',
    description: {
      hu: 'A vérnyomással kapcsolatos kérdések és otthoni mérések megbeszélése szakorvossal.',
      en: 'Discussing blood pressure questions and home measurements with a physician.',
    },
    detail: {
      hu: 'A konzultáció célja a vérnyomással kapcsolatos tapasztalatok és a rendelkezésre álló mérések értelmezése. A szakorvos a beszélgetés alapján dönthet további vizsgálatok szükségességéről.',
      en: 'The consultation aims to interpret blood pressure experiences and available readings. Based on the conversation, the physician may decide whether further assessment is needed.',
    },
    prep: {
      hu: 'Ha rendelkezésre állnak otthoni vérnyomásmérések, érdemes azokat rendezetten magunkkal hozni.',
      en: 'If home blood pressure readings are available, bring them in an organised form.',
    },
    durationMinutes: 30,
    price: 16000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar', 'levente-papp'],
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Szakorvosi beszélgetés világos rendelőben',
      en: 'Physician consultation in a bright clinic room',
    },
  }),
  defineService({
    id: 'lifestyle-consultation',
    slug: 'lifestyle-consultation',
    title: { hu: 'Életmód-támogató konzultáció', en: 'Lifestyle support consultation' },
    specialtyId: 'internal-medicine',
    description: {
      hu: 'Strukturált beszélgetés a mindennapi szokásokról, reális célokkal és orvosi háttérrel.',
      en: 'A structured conversation about everyday habits, realistic goals and medical context.',
    },
    detail: {
      hu: 'Az életmód-támogató konzultáció a mindennapi rutinok és az egészséggel kapcsolatos kérdések áttekintésére szolgál. A szakorvos általános információt ad, és jelzi, milyen esetben indokolt további vizsgálat.',
      en: 'The lifestyle support consultation reviews daily routines and health-related questions. The physician provides general information and indicates when further assessment may be appropriate.',
    },
    prep: {
      hu: 'Nem szükséges külön dokumentáció, de a saját kérdések és célok előzetes átgondolása segíthet.',
      en: 'No special documentation is required, but thinking about your questions and goals in advance can help.',
    },
    durationMinutes: 45,
    price: 24000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar'],
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Konzultáció természetes fényben, nyugodt környezetben',
      en: 'Consultation in calm surroundings with natural light',
    },
  }),
  defineService({
    id: 'cardiology-consultation',
    slug: 'cardiology-consultation',
    title: { hu: 'Kardiológiai konzultáció', en: 'Cardiology consultation' },
    specialtyId: 'cardiology',
    description: {
      hu: 'A szív- és érrendszeri panaszok, előzmények és kérdések szakorvosi áttekintése.',
      en: 'Specialist review of cardiovascular symptoms, history and questions.',
    },
    detail: {
      hu: 'A kardiológiai konzultáció a szív- és érrendszeri panaszok, a kockázati tényezők és a korábbi vizsgálatok áttekintésére irányul. A szakorvos szükség esetén EKG-t vagy szívultrahangot javasolhat.',
      en: 'A cardiology consultation reviews cardiovascular symptoms, risk factors and previous assessments. The physician may suggest ECG or echocardiography when appropriate.',
    },
    prep: {
      hu: 'A korábbi kardiológiai leletek és a gyógyszerlista magunkkal hozása segítheti az áttekintést.',
      en: 'Bringing previous cardiology results and a medication list can support the review.',
    },
    durationMinutes: 40,
    price: 25000,
    doctorIds: ['mate-szabo', 'reka-simon'],
    featured: true,
    image: '/images/clinic/cardiology.jpg',
    imageAlt: {
      hu: 'Kardiológiai konzultáció modern vizsgálóban',
      en: 'Cardiology consultation in a modern examination room',
    },
  }),
  defineService({
    id: 'resting-ecg',
    slug: 'resting-ecg',
    title: { hu: 'Nyugalmi EKG', en: 'Resting ECG' },
    specialtyId: 'cardiology',
    description: {
      hu: 'A szív elektromos működését rögzítő, rövid, fájdalommentes demonstrációs vizsgálat.',
      en: 'A short, painless demonstration assessment recording the heart’s electrical activity.',
    },
    detail: {
      hu: 'A nyugalmi EKG a szív elektromos jeleit rögzíti rövid ideig, nyugalmi helyzetben. Az eredmény értelmezése mindig a klinikai kép és a kezelőorvos értékelése alapján történik.',
      en: 'Resting ECG records the heart’s electrical signals briefly while at rest. Interpretation always depends on the clinical picture and the treating physician’s assessment.',
    },
    prep: {
      hu: 'A vizsgálat előtti teendőkről valódi ellátásban a vizsgáló intézmény ad tájékoztatást.',
      en: 'In real care, the performing clinic provides instructions about preparation for the examination.',
    },
    durationMinutes: 20,
    price: 12000,
    doctorIds: ['mate-szabo', 'reka-simon'],
    diagnostics: true,
    image: '/images/clinic/cardiology.jpg',
    imageAlt: {
      hu: 'EKG-vizsgálat előkészítése klinikai környezetben',
      en: 'Preparing an ECG assessment in a clinical setting',
    },
  }),
  defineService({
    id: 'echocardiography',
    slug: 'echocardiography',
    title: { hu: 'Szívultrahang', en: 'Echocardiography' },
    specialtyId: 'cardiology',
    description: {
      hu: 'A szív szerkezetének és működésének ultrahangos vizsgálata demonstrációs környezetben.',
      en: 'Ultrasound assessment of heart structure and function in a demonstration setting.',
    },
    detail: {
      hu: 'A szívultrahang hanghullámokkal készít képet a szív struktúráiról és mozgásáról. A vizsgálat klinikai kérdéshez kapcsolódik, amelyet a kezelőorvos fogalmaz meg.',
      en: 'Echocardiography uses sound waves to image heart structures and movement. The examination is linked to a clinical question defined by the treating physician.',
    },
    prep: {
      hu: 'A vizsgálat menetéről és az esetleges előkészítésről valódi ellátásban a vizsgáló intézmény tájékoztat.',
      en: 'In real care, the performing clinic provides information about the examination and any preparation.',
    },
    durationMinutes: 45,
    price: 32000,
    doctorIds: ['mate-szabo', 'reka-simon'],
    featured: true,
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Modern ultrahangos vizsgálat klinikai környezetben',
      en: 'Modern ultrasound assessment in a clinical environment',
    },
  }),
  defineService({
    id: 'cardiovascular-risk',
    slug: 'cardiovascular-risk-consultation',
    title: { hu: 'Kardiovaszkuláris kockázati konzultáció', en: 'Cardiovascular risk consultation' },
    specialtyId: 'cardiology',
    description: {
      hu: 'A szív- és érrendszeri kockázati tényezők áttekintése érthető, megbeszélésre épülő formában.',
      en: 'A conversational review of cardiovascular risk factors in an understandable format.',
    },
    detail: {
      hu: 'A konzultáció a kockázati tényezők és a rendelkezésre álló információk rendezésére összpontosít. Célja a megértés támogatása, nem önálló diagnózis felállítása.',
      en: 'The consultation focuses on organising risk factors and available information. Its purpose is to support understanding, not to establish an independent diagnosis.',
    },
    prep: {
      hu: 'A korábbi labor- és kardiológiai leletek, valamint a gyógyszerlista áttekintése hasznos lehet.',
      en: 'Reviewing previous laboratory and cardiology results, and a medication list, can be useful.',
    },
    durationMinutes: 45,
    price: 26000,
    doctorIds: ['mate-szabo', 'reka-simon'],
    diagnostics: true,
    image: '/images/clinic/cardiology.jpg',
    imageAlt: {
      hu: 'Orvosi megbeszélés kardiológiai vizsgálóban',
      en: 'Medical discussion in a cardiology room',
    },
  }),
  defineService({
    id: 'dermatology-consultation',
    slug: 'dermatology-consultation',
    title: { hu: 'Bőrgyógyászati konzultáció', en: 'Dermatology consultation' },
    specialtyId: 'dermatology',
    description: {
      hu: 'Bőrgyógyászati panaszok, bőrállapot és ápolási kérdések szakorvosi áttekintése.',
      en: 'Specialist review of dermatological concerns, skin condition and care questions.',
    },
    detail: {
      hu: 'A bőrgyógyászati konzultáció a bőr, a haj és a köröm általános állapotának áttekintésére szolgál. A szakorvos a panaszok alapján dönt a vizsgálat részleteiről.',
      en: 'A dermatology consultation reviews the general condition of skin, hair and nails. The physician decides the details of the assessment based on the concerns discussed.',
    },
    prep: {
      hu: 'Ha vannak korábbi bőrgyógyászati leletek vagy releváns információk, érdemes azokat magunkkal hozni.',
      en: 'If previous dermatology reports or relevant information are available, bring them along.',
    },
    durationMinutes: 30,
    price: 21000,
    doctorIds: ['lilla-nemeth', 'nora-kiss'],
    featured: true,
    image: '/images/clinic/dermatology.jpg',
    imageAlt: {
      hu: 'Bőrgyógyászati konzultáció világos rendelőben',
      en: 'Dermatology consultation in a bright clinic room',
    },
  }),
  defineService({
    id: 'mole-screening',
    slug: 'mole-screening',
    title: { hu: 'Anyajegyszűrés', en: 'Mole screening' },
    specialtyId: 'dermatology',
    description: {
      hu: 'Anyajegyek és bőrelváltozások szakorvosi áttekintése, további lépések megbeszélésével.',
      en: 'Specialist review of moles and skin changes, with discussion of next steps.',
    },
    detail: {
      hu: 'Az anyajegyszűrés során a szakorvos áttekinti a bőrelváltozásokat, és szükség esetén további vizsgálatot javasolhat. Az oldal nem állít fel diagnózist és nem garantál eredményt.',
      en: 'During mole screening, the physician reviews skin lesions and may recommend further assessment if needed. The site does not diagnose or guarantee any outcome.',
    },
    prep: {
      hu: 'Érdemes a vizsgált bőrfelületet természetes, kényelmes állapotban hagyni; a konkrét előkészítésről valódi ellátásban a szakorvos tájékoztat.',
      en: 'It helps to leave the skin area in a natural, comfortable state; in real care the physician provides specific preparation advice.',
    },
    durationMinutes: 30,
    price: 24000,
    doctorIds: ['lilla-nemeth', 'nora-kiss'],
    featured: true,
    diagnostics: true,
    image: '/images/clinic/dermatology.jpg',
    imageAlt: {
      hu: 'Bőrgyógyászati vizsgálat előkészítése',
      en: 'Preparing for a dermatology assessment',
    },
  }),
  defineService({
    id: 'skin-follow-up',
    slug: 'skin-condition-follow-up',
    title: { hu: 'Bőrállapot-követés', en: 'Skin condition follow-up' },
    specialtyId: 'dermatology',
    description: {
      hu: 'Visszatérő bőrgyógyászati konzultáció a korábbi megfigyelések áttekintésével.',
      en: 'A follow-up dermatology consultation reviewing earlier observations.',
    },
    detail: {
      hu: 'A követő konzultáció a korábbi bőrgyógyászati megfigyelések és a jelenlegi állapot összevetésére szolgál. A további lépésekről a szakorvos a személyes vizsgálat alapján dönt.',
      en: 'A follow-up consultation compares earlier dermatology observations with the current condition. The physician decides next steps based on an in-person assessment.',
    },
    prep: {
      hu: 'A korábbi leletek és a jelenlegi kérdések összegyűjtése segítheti a konzultációt.',
      en: 'Gathering previous reports and current questions can support the consultation.',
    },
    durationMinutes: 25,
    price: 18000,
    doctorIds: ['lilla-nemeth', 'nora-kiss'],
    image: '/images/clinic/dermatology.jpg',
    imageAlt: {
      hu: 'Bőrgyógyászati követő konzultáció',
      en: 'Dermatology follow-up consultation',
    },
  }),
  defineService({
    id: 'orthopedics-consultation',
    slug: 'orthopedics-consultation',
    title: { hu: 'Ortopédiai konzultáció', en: 'Orthopedics consultation' },
    specialtyId: 'orthopedics',
    description: {
      hu: 'Mozgásszervi panaszok, ízületi kérdések és terhelési szokások áttekintése.',
      en: 'Review of musculoskeletal concerns, joint questions and load patterns.',
    },
    detail: {
      hu: 'Az ortopédiai konzultáció a mozgásszervi panaszok és a mindennapi terhelés áttekintésére irányul. A szakorvos fizikális vizsgálatot végezhet, és szükség esetén ultrahangot javasolhat.',
      en: 'An orthopedics consultation reviews musculoskeletal concerns and everyday load. The physician may perform a physical assessment and suggest ultrasound if appropriate.',
    },
    prep: {
      hu: 'A korábbi képalkotó leletek és a panaszok kiváltó helyzeteinek felidézése segíthet.',
      en: 'Previous imaging reports and a recollection of triggering situations can help.',
    },
    durationMinutes: 40,
    price: 24000,
    doctorIds: ['bence-toth', 'gergo-balogh'],
    featured: true,
    image: '/images/clinic/orthopedics.jpg',
    imageAlt: {
      hu: 'Ortopédiai vizsgálat modern rendelőben',
      en: 'Orthopedic assessment in a modern clinic room',
    },
  }),
  defineService({
    id: 'joint-ultrasound',
    slug: 'joint-ultrasound',
    title: { hu: 'Ízületi ultrahang', en: 'Joint ultrasound' },
    specialtyId: 'orthopedics',
    description: {
      hu: 'Ízületek és lágyrészek ultrahangos áttekintése ortopédiai kérdéshez kapcsolódva.',
      en: 'Ultrasound review of joints and soft tissues in an orthopedic context.',
    },
    detail: {
      hu: 'Az ízületi ultrahang a vizsgált terület struktúráiról ad képet. A vizsgálat értelmezése a klinikai kérdés és a kezelőorvos értékelése alapján történik.',
      en: 'Joint ultrasound provides images of the structures in the examined area. Interpretation depends on the clinical question and the treating physician’s assessment.',
    },
    prep: {
      hu: 'A vizsgálati területről és az esetleges előkészítésről valódi ellátásban a vizsgáló intézmény tájékoztat.',
      en: 'In real care, the performing clinic provides information about the area and any preparation.',
    },
    durationMinutes: 30,
    price: 26000,
    doctorIds: ['bence-toth', 'gergo-balogh'],
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Ultrahangos vizsgálat mozgásszervi kérdésben',
      en: 'Ultrasound assessment of a musculoskeletal concern',
    },
  }),
  defineService({
    id: 'posture-assessment',
    slug: 'posture-and-movement-assessment',
    title: { hu: 'Tartás- és mozgásfelmérés', en: 'Posture and movement assessment' },
    specialtyId: 'orthopedics',
    description: {
      hu: 'A tartás és a mindennapi mozgásminta strukturált áttekintése szakorvosi konzultációval.',
      en: 'A structured review of posture and daily movement patterns with a specialist.',
    },
    detail: {
      hu: 'A felmérés a tartás és a mozgásminta megfigyelésére épül, a panaszokkal összefüggésben. A cél a megértés támogatása és a következő lépések megbeszélése.',
      en: 'The assessment is based on observing posture and movement patterns in relation to symptoms. It supports understanding and discussion of next steps.',
    },
    prep: {
      hu: 'Kényelmes mozgást engedő ruházat segítheti a felmérést; konkrét előkészítésről valódi ellátásban a szakorvos tájékoztat.',
      en: 'Comfortable clothing that allows movement can help; in real care the physician provides specific preparation advice.',
    },
    durationMinutes: 45,
    price: 22000,
    doctorIds: ['bence-toth', 'gergo-balogh'],
    image: '/images/clinic/orthopedics.jpg',
    imageAlt: {
      hu: 'Mozgásszervi felmérés tágas rendelőben',
      en: 'Musculoskeletal assessment in a spacious room',
    },
  }),
  defineService({
    id: 'neurology-consultation',
    slug: 'neurology-consultation',
    title: { hu: 'Neurológiai konzultáció', en: 'Neurology consultation' },
    specialtyId: 'neurology',
    description: {
      hu: 'Idegrendszeri panaszok, azok időbeli lefolyásának és mindennapi hatásának áttekintése.',
      en: 'Review of neurological symptoms, their timing and everyday impact.',
    },
    detail: {
      hu: 'A neurológiai konzultáció a panaszok jellegének és időbeli mintázatának megismerésére összpontosít. A szakorvos célzott vizsgálatot végezhet, és szükség esetén további lépéseket javasolhat.',
      en: 'A neurology consultation focuses on understanding the nature and timing of symptoms. The physician may perform a focused examination and suggest further steps if appropriate.',
    },
    prep: {
      hu: 'A panaszok kezdetének, gyakoriságának és kiváltó helyzeteinek felidézése segíthet.',
      en: 'Recalling when symptoms began, how often they occur and what triggers them can help.',
    },
    durationMinutes: 45,
    price: 27000,
    doctorIds: ['eszter-horvath', 'levente-papp'],
    featured: true,
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Neurológiai konzultáció nyugodt rendelőben',
      en: 'Neurology consultation in a calm clinic room',
    },
  }),
  defineService({
    id: 'headache-consultation',
    slug: 'headache-consultation',
    title: { hu: 'Fejfájás-konzultáció', en: 'Headache consultation' },
    specialtyId: 'neurology',
    description: {
      hu: 'A fejfájás mintázatának és a mindennapi életre gyakorolt hatásának megbeszélése.',
      en: 'Discussing headache patterns and their impact on everyday life.',
    },
    detail: {
      hu: 'A fejfájás-konzultáció a panaszok mintázatának és kísérő körülményeinek áttekintésére szolgál. A szakorvos a beszélgetés alapján dönt a vizsgálat részleteiről.',
      en: 'The headache consultation reviews symptom patterns and accompanying circumstances. The physician decides the details of the assessment based on the conversation.',
    },
    prep: {
      hu: 'Egy egyszerű fejfájásnapló vagy a panaszok időpontjainak felidézése segítheti a megbeszélést.',
      en: 'A simple headache diary or recalling when symptoms occurred can support the discussion.',
    },
    durationMinutes: 40,
    price: 25000,
    doctorIds: ['eszter-horvath', 'levente-papp'],
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Orvosi konzultáció fejfájás kérdésében',
      en: 'Medical consultation about headache concerns',
    },
  }),
  defineService({
    id: 'neurological-assessment',
    slug: 'neurological-status-assessment',
    title: { hu: 'Neurológiai állapotfelmérés', en: 'Neurological status assessment' },
    specialtyId: 'neurology',
    description: {
      hu: 'Célzott neurológiai vizsgálat a rendelőben, a panaszokhoz igazodva.',
      en: 'A focused neurological examination in the clinic, adapted to the concerns.',
    },
    detail: {
      hu: 'A neurológiai állapotfelmérés a szakorvos által végzett célzott vizsgálatot jelent. Eredménye és értelmezése mindig a teljes klinikai kép részeként értékelendő.',
      en: 'A neurological status assessment is a focused examination performed by the physician. Its result and interpretation are always considered as part of the full clinical picture.',
    },
    prep: {
      hu: 'A kényelmes ruházat és a korábbi neurológiai leletek áttekintése segítheti a vizsgálatot.',
      en: 'Comfortable clothing and reviewing previous neurological reports can support the assessment.',
    },
    durationMinutes: 30,
    price: 20000,
    doctorIds: ['eszter-horvath', 'levente-papp'],
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Neurológiai vizsgálat előkészítése',
      en: 'Preparing for a neurological assessment',
    },
  }),
  defineService({
    id: 'ent-consultation',
    slug: 'ent-consultation',
    title: { hu: 'Fül-orr-gégészeti konzultáció', en: 'ENT consultation' },
    specialtyId: 'ent',
    description: {
      hu: 'Fülészeti, orr- és torokpanaszok szakorvosi áttekintése.',
      en: 'Specialist review of ear, nose and throat concerns.',
    },
    detail: {
      hu: 'A fül-orr-gégészeti konzultáció a hallás, az orr és a torok területének panaszait tekinti át. A szakorvos a panaszok alapján határozza meg a vizsgálat menetét.',
      en: 'An ENT consultation reviews concerns related to hearing, the nose and the throat. The physician determines the examination based on the concerns discussed.',
    },
    prep: {
      hu: 'A korábbi fül-orr-gégészeti leletek és a jelenlegi kérdések összegyűjtése segíthet.',
      en: 'Gathering previous ENT reports and current questions can help.',
    },
    durationMinutes: 30,
    price: 22000,
    doctorIds: ['david-farkas'],
    featured: true,
    image: '/images/clinic/ent.jpg',
    imageAlt: {
      hu: 'Fül-orr-gégészeti rendelő modern eszközökkel',
      en: 'ENT examination room with modern equipment',
    },
  }),
  defineService({
    id: 'hearing-screening',
    slug: 'hearing-screening',
    title: { hu: 'Hallásáttekintés', en: 'Hearing review' },
    specialtyId: 'ent',
    description: {
      hu: 'Hallással kapcsolatos panaszok és kérdések szakorvosi áttekintése demonstrációs keretben.',
      en: 'Specialist review of hearing-related concerns and questions in a demonstration setting.',
    },
    detail: {
      hu: 'A hallásáttekintés a hallással kapcsolatos tapasztalatok megbeszélésére és szükség esetén további vizsgálat javaslatára szolgál. Az oldal nem végez önálló diagnosztikát.',
      en: 'A hearing review discusses hearing-related experiences and may suggest further assessment. The site does not perform independent diagnostics.',
    },
    prep: {
      hu: 'A hallással kapcsolatos észrevételek és a korábbi vizsgálatok felidézése segítheti a konzultációt.',
      en: 'Noting hearing-related observations and previous assessments can support the consultation.',
    },
    durationMinutes: 30,
    price: 18000,
    doctorIds: ['david-farkas'],
    diagnostics: true,
    image: '/images/clinic/ent.jpg',
    imageAlt: {
      hu: 'Hallásvizsgálati eszközök klinikai környezetben',
      en: 'Hearing assessment equipment in a clinical setting',
    },
  }),
  defineService({
    id: 'nasal-throat-assessment',
    slug: 'nasal-and-throat-assessment',
    title: { hu: 'Orr- és torokpanaszok áttekintése', en: 'Nose and throat assessment' },
    specialtyId: 'ent',
    description: {
      hu: 'Felső légúti és torokpanaszok célzott szakorvosi áttekintése.',
      en: 'Focused specialist review of upper airway and throat concerns.',
    },
    detail: {
      hu: 'Az orr- és torokpanaszok áttekintése a felső légúti panaszok megismerésére összpontosít. A szakorvos a vizsgálat alapján dönt a további lépésekről.',
      en: 'The nose and throat assessment focuses on understanding upper airway concerns. The physician decides next steps based on the examination.',
    },
    prep: {
      hu: 'A korábbi leletek és a panaszok időbeli lefolyásának felidézése segíthet.',
      en: 'Previous reports and the timing of symptoms can be helpful to review.',
    },
    durationMinutes: 25,
    price: 17000,
    doctorIds: ['david-farkas'],
    image: '/images/clinic/ent.jpg',
    imageAlt: {
      hu: 'Fül-orr-gégészeti vizsgáló berendezés',
      en: 'ENT examination equipment',
    },
  }),
  defineService({
    id: 'endocrinology-consultation',
    slug: 'endocrinology-consultation',
    title: { hu: 'Endokrinológiai konzultáció', en: 'Endocrinology consultation' },
    specialtyId: 'endocrinology',
    description: {
      hu: 'Hormonális kérdések, laboreredmények és panaszok együttes áttekintése.',
      en: 'A combined review of hormonal questions, laboratory results and symptoms.',
    },
    detail: {
      hu: 'Az endokrinológiai konzultáció a hormonális panaszok, a laborértékek és a korábbi vizsgálatok együttes áttekintésére szolgál. A szakorvos a rendelkezésre álló adatok alapján javasolhat további vizsgálatot.',
      en: 'An endocrinology consultation reviews hormonal symptoms, laboratory values and previous assessments together. The physician may suggest further testing based on the available information.',
    },
    prep: {
      hu: 'A korábbi laboreredmények és a gyógyszerlista magunkkal hozása segítheti az áttekintést.',
      en: 'Bringing previous laboratory results and a medication list can support the review.',
    },
    durationMinutes: 40,
    price: 26000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar'],
    featured: true,
    image: '/images/clinic/assessment.jpg',
    imageAlt: {
      hu: 'Endokrinológiai konzultáció világos rendelőben',
      en: 'Endocrinology consultation in a bright clinic room',
    },
  }),
  defineService({
    id: 'thyroid-ultrasound',
    slug: 'thyroid-ultrasound',
    title: { hu: 'Pajzsmirigy-ultrahang', en: 'Thyroid ultrasound' },
    specialtyId: 'endocrinology',
    description: {
      hu: 'A pajzsmirigy ultrahangos áttekintése endokrinológiai kérdéshez kapcsolódva.',
      en: 'Ultrasound review of the thyroid in an endocrinology context.',
    },
    detail: {
      hu: 'A pajzsmirigy-ultrahang a pajzsmirigy struktúrájáról ad képet. Az eredmény értelmezése a laborértékekkel és a klinikai képpel együtt történik.',
      en: 'Thyroid ultrasound provides images of thyroid structure. Findings are interpreted together with laboratory values and the clinical picture.',
    },
    prep: {
      hu: 'A vizsgálat menetéről valódi ellátásban a vizsgáló intézmény ad tájékoztatást.',
      en: 'In real care, the performing clinic provides information about the examination.',
    },
    durationMinutes: 30,
    price: 24000,
    doctorIds: ['anna-kovacs', 'zsofia-molnar', 'aron-varga'],
    featured: true,
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Pajzsmirigy-ultrahang vizsgálat',
      en: 'Thyroid ultrasound assessment',
    },
  }),
  defineService({
    id: 'diabetes-lifestyle',
    slug: 'diabetes-lifestyle-consultation',
    title: { hu: 'Anyagcsere- és életmódkonzultáció', en: 'Metabolism and lifestyle consultation' },
    specialtyId: 'endocrinology',
    description: {
      hu: 'Anyagcsere-kérdések és mindennapi szokások megbeszélése szakorvosi háttérrel.',
      en: 'Discussing metabolic questions and daily habits with specialist support.',
    },
    detail: {
      hu: 'A konzultáció az anyagcsere-kérdések és a mindennapi életmód összefüggéseinek áttekintésére szolgál. A szakorvos általános tájékoztatást ad, személyre szabott kezelési tervet nem.',
      en: 'The consultation reviews metabolic questions in the context of daily lifestyle. The physician offers general information, not a personalised treatment plan.',
    },
    prep: {
      hu: 'A rendelkezésre álló laboreredmények és a jelenlegi rutin áttekintése segíthet.',
      en: 'Reviewing available laboratory results and current routines can help.',
    },
    durationMinutes: 45,
    price: 23000,
    doctorIds: ['zsofia-molnar', 'anna-kovacs'],
    image: '/images/clinic/consultation.jpg',
    imageAlt: {
      hu: 'Életmóddal kapcsolatos orvosi konzultáció',
      en: 'Medical consultation about lifestyle',
    },
  }),
  defineService({
    id: 'hormone-lab-review',
    slug: 'hormone-lab-results-review',
    title: { hu: 'Hormonális laboreredmények áttekintése', en: 'Hormone laboratory results review' },
    specialtyId: 'endocrinology',
    description: {
      hu: 'A rendelkezésre álló hormonális laboreredmények értelmezési keretének átbeszélése.',
      en: 'Discussing the interpretative context of available hormone laboratory results.',
    },
    detail: {
      hu: 'A konzultáció célja a laboreredmények értelmezési keretének átbeszélése. Az értékek önmagukban nem diagnózisok; a teljes képhez a panaszok és a vizsgálatok együttes értékelése szükséges.',
      en: 'The consultation aims to discuss the interpretative context of laboratory results. Values alone are not diagnoses; the full picture requires symptoms and examinations to be assessed together.',
    },
    prep: {
      hu: 'A laborleletek és a vizsgálatok időpontjának rendezett áttekintése segíthet.',
      en: 'An organised review of laboratory reports and the dates of testing can help.',
    },
    durationMinutes: 30,
    price: 19000,
    doctorIds: ['zsofia-molnar', 'anna-kovacs'],
    image: '/images/clinic/lab.jpg',
    imageAlt: {
      hu: 'Laboratóriumi eredmények áttekintése orvosi környezetben',
      en: 'Reviewing laboratory results in a clinical setting',
    },
  }),
  defineService({
    id: 'abdominal-ultrasound',
    slug: 'abdominal-ultrasound',
    title: { hu: 'Hasi ultrahang', en: 'Abdominal ultrasound' },
    specialtyId: 'ultrasound',
    description: {
      hu: 'A hasi szervek ultrahangos áttekintése klinikai kérdéshez kapcsolódva.',
      en: 'Ultrasound review of abdominal organs in relation to a clinical question.',
    },
    detail: {
      hu: 'A hasi ultrahang a hasi szervek struktúráiról készít képet. A vizsgálat célját és értelmezését a klinikai kérdés és a kezelőorvos értékelése határozza meg.',
      en: 'Abdominal ultrasound images the structures of the abdominal organs. The purpose and interpretation are determined by the clinical question and the treating physician’s assessment.',
    },
    prep: {
      hu: 'A hasi vizsgálatoknál az előkészítés a vizsgálati területtől függ; valódi ellátásban a vizsgáló intézmény utasítása irányadó.',
      en: 'For abdominal examinations, preparation depends on the area; in real care, follow the performing clinic’s instructions.',
    },
    durationMinutes: 30,
    price: 26000,
    doctorIds: ['aron-varga', 'gergo-balogh'],
    featured: true,
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Hasi ultrahangvizsgálat modern rendelőben',
      en: 'Abdominal ultrasound in a modern clinic room',
    },
  }),
  defineService({
    id: 'soft-tissue-ultrasound',
    slug: 'soft-tissue-ultrasound',
    title: { hu: 'Lágyrész-ultrahang', en: 'Soft tissue ultrasound' },
    specialtyId: 'ultrasound',
    description: {
      hu: 'Lágyrészek és felszíni struktúrák ultrahangos áttekintése.',
      en: 'Ultrasound review of soft tissues and superficial structures.',
    },
    detail: {
      hu: 'A lágyrész-ultrahang a felszíni struktúrákról ad képet, a klinikai kérdésnek megfelelően. A lelet értelmezése mindig a kezelőorvos feladata.',
      en: 'Soft tissue ultrasound images superficial structures according to the clinical question. Interpreting the findings is always the treating physician’s role.',
    },
    prep: {
      hu: 'A vizsgált terület és az esetleges előkészítés valódi ellátásban a vizsgáló intézménytől függ.',
      en: 'The area examined and any preparation depend on the performing clinic in real care.',
    },
    durationMinutes: 30,
    price: 24000,
    doctorIds: ['gergo-balogh', 'aron-varga'],
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Lágyrész-ultrahang készülék vizsgálatra készen',
      en: 'Soft tissue ultrasound equipment ready for assessment',
    },
  }),
  defineService({
    id: 'kidney-urinary-ultrasound',
    slug: 'kidney-and-urinary-tract-ultrasound',
    title: { hu: 'Vese- és húgyúti ultrahang', en: 'Kidney and urinary tract ultrasound' },
    specialtyId: 'ultrasound',
    description: {
      hu: 'A vesék és a húgyúti rendszer ultrahangos áttekintése demonstrációs keretben.',
      en: 'Ultrasound review of the kidneys and urinary tract in a demonstration setting.',
    },
    detail: {
      hu: 'A vese- és húgyúti ultrahang a szervek struktúrájáról ad képet. A vizsgálat klinikai kérdéshez kapcsolódik, eredménye önmagában nem diagnózis.',
      en: 'Kidney and urinary tract ultrasound images organ structures. The examination relates to a clinical question, and a finding alone is not a diagnosis.',
    },
    prep: {
      hu: 'A vizsgálati terület előkészítéséről valódi ellátásban a vizsgáló intézmény tájékoztat.',
      en: 'In real care, the performing clinic provides preparation information for the area examined.',
    },
    durationMinutes: 30,
    price: 25000,
    doctorIds: ['aron-varga', 'gergo-balogh'],
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Ultrahangos vizsgálat a vese területén',
      en: 'Ultrasound assessment of the kidney area',
    },
  }),
  defineService({
    id: 'vascular-doppler',
    slug: 'vascular-doppler-ultrasound',
    title: { hu: 'Ér- és keringés-ultrahang', en: 'Vascular Doppler ultrasound' },
    specialtyId: 'ultrasound',
    description: {
      hu: 'A vérkeringés ultrahangos áttekintése kardiológiai vagy érrendszeri kérdéshez kapcsolódva.',
      en: 'Ultrasound review of circulation in a cardiovascular context.',
    },
    detail: {
      hu: 'Az ér- és keringés-ultrahang a véráramlásról ad képet. A vizsgálat értelmezése a klinikai kérdés és a kezelőorvos értékelése alapján történik.',
      en: 'Vascular Doppler ultrasound provides information about blood flow. Interpretation depends on the clinical question and the treating physician’s assessment.',
    },
    prep: {
      hu: 'A vizsgálat menetéről valódi ellátásban a vizsgáló intézmény ad felvilágosítást.',
      en: 'In real care, the performing clinic provides information about the examination.',
    },
    durationMinutes: 40,
    price: 29000,
    doctorIds: ['aron-varga', 'reka-simon'],
    featured: true,
    diagnostics: true,
    image: '/images/clinic/ultrasound.jpg',
    imageAlt: {
      hu: 'Ér- és keringés-ultrahang készülék',
      en: 'Vascular Doppler ultrasound equipment',
    },
  }),
];

export const serviceById = new Map(services.map((service) => [service.id, service]));
export const serviceBySlug = new Map(services.map((service) => [service.slug, service]));
