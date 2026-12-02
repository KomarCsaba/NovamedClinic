import type { Article } from '@/types';

/**
 * Hat kétnyelvű, ismeretterjesztő cikk. A tartalom általános tájékoztató jellegű,
 * nem személyre szabott orvosi tanács. A források hivatalos egészségügyi oldalakra mutatnak.
 */
export const articles: Article[] = [
  {
    id: 'prepare-consultation',
    slug: 'how-to-prepare-for-a-medical-consultation',
    title: {
      hu: 'Hogyan készüljünk fel egy orvosi konzultációra?',
      en: 'How to prepare for a medical consultation',
    },
    excerpt: {
      hu: 'Egy kis előkészület segíthet abban, hogy a rendelőben a legfontosabb kérdésekre jusson idő.',
      en: 'A little preparation can help make room for the most important questions in the consulting room.',
    },
    category: 'patient-care',
    coverImage: '/images/clinic/consultation.jpg',
    coverAlt: {
      hu: 'Orvosi konzultáció világos rendelőben',
      en: 'Medical consultation in a bright clinic room',
    },
    publishedAt: '2026-11-18',
    readingMinutes: 6,
    featured: true,
    sections: [
      {
        heading: { hu: 'Kezdjük a saját kérdéseinkkel', en: 'Start with your own questions' },
        paragraphs: {
          hu: [
            'Egy orvosi konzultáció akkor lehet igazán hasznos, ha a rendelkezésre álló időt a legfontosabb kérdésekre tudjuk összpontosítani. Érdemes előre leírni, mi az, ami a leginkább foglalkoztat minket, és mi az, amit mindenképpen szeretnénk megkérdezni. A leírt kérdések segítenek abban, hogy izgalom vagy fáradtság esetén se maradjon ki valami fontos.',
            'A WHO páciensbiztonsági ajánlásai is hangsúlyozzák, hogy a páciens aktív részvétele és a nyitott kommunikáció hozzájárulhat a biztonságosabb ellátáshoz. Ez nem azt jelenti, hogy nekünk kellene megoldanunk a szakmai kérdéseket, hanem azt, hogy a saját tapasztalataink fontos részei a képnek.',
          ],
          en: [
            'A medical consultation is most useful when the available time can focus on the questions that matter most. Beforehand, write down what concerns you and what you definitely want to ask. Having your questions written down helps ensure that nothing important is missed when you feel nervous or tired.',
            'WHO patient safety guidance also highlights that active patient involvement and open communication can contribute to safer care. This does not mean that patients need to solve clinical questions, but that their own experience is an important part of the picture.',
          ],
        },
      },
      {
        heading: { hu: 'Rendezzük az információkat', en: 'Organise the information' },
        paragraphs: {
          hu: [
            'Ha rendelkezésre állnak korábbi leletek, laboreredmények vagy a szedett készítmények listája, érdemes azokat egy helyre gyűjteni. A vizsgálatok időpontja és az eredmények sorrendje segíthet az orvosnak abban, hogy átlássa a folyamatot. Nem kell mindent kinyomtatni: egy rendezett mappa vagy telefonon összegyűjtött dokumentumok is elegendőek lehetnek.',
            'A panaszok időbeli lefolyásáról készített rövid feljegyzés szintén hasznos lehet. Mikor kezdődött, milyen helyzetben jelentkezik, és hogyan változott? Ezek a részletek segíthetik a beszélgetést, de nem helyettesítik a vizsgálatot.',
          ],
          en: [
            'If previous reports, laboratory results or a list of current medications are available, gather them in one place. The dates of tests and the order of results can help the physician see the overall picture. There is no need to print everything: an organised folder or documents collected on a phone can be enough.',
            'A short note about how symptoms have changed over time can also help. When did they start, in what situations do they occur, and how have they changed? These details can support the conversation but do not replace an examination.',
          ],
        },
      },
      {
        heading: { hu: 'Kérdezzünk vissza nyugodtan', en: 'Feel free to ask again' },
        paragraphs: {
          hu: [
            'Ha valamit nem értünk, érdemes visszakérdezni. Az érthető kommunikáció nem luxus, hanem az ellátás része. A WHO egészségügyi tájékoztatással kapcsolatos anyagai kiemelik, hogy az információk akkor hasznosak igazán, ha a páciens meg is érti őket, és a saját helyzetére tudja vonatkoztatni.',
            'A konzultáció végén érdemes összefoglalni, mi a következő lépés: szükség van-e további vizsgálatra, mikor érdemes visszajönni, és kit lehet keresni kérdés esetén. Ha valami nem világos, kérjük meg az orvost, hogy ismételje el vagy írja le egyszerűbben.',
          ],
          en: [
            'If something is unclear, ask again. Understandable communication is not a luxury; it is part of care. WHO materials on health communication emphasise that information is truly useful when patients understand it and can relate it to their own situation.',
            'At the end of the consultation, summarise the next step: is further testing needed, when should you return, and who can you contact with questions? If something is still unclear, ask the physician to repeat it or explain it more simply.',
          ],
        },
      },
      {
        heading: { hu: 'A konzultáció nem vizsga', en: 'A consultation is not an exam' },
        paragraphs: {
          hu: [
            'Sokan attól tartanak, hogy nem tudják jól elmondani a panaszaikat, vagy hogy elfelejtenek valamit. Ez teljesen természetes. A rendelő légköre akkor segít, ha nem kell tökéletesen fogalmazni. A saját tapasztalat őszinte elmondása többet ér, mint a „helyes” válaszok keresése.',
            'Ez a cikk általános ismeretterjesztő tartalom, és nem helyettesíti a személyes orvosi konzultációt. Valódi egészségügyi kérdés esetén mindig a kezelőorvos tájékoztatása irányadó.',
          ],
          en: [
            'Many people worry that they will not explain their concerns well or will forget something. That is entirely natural. A consulting room works best when you do not have to phrase everything perfectly. Honest description of your own experience is more valuable than searching for the “right” answers.',
            'This article is general educational content and does not replace an in-person medical consultation. For any real health concern, always follow the advice of your treating physician.',
          ],
        },
      },
    ],
    sources: [
      { label: 'WHO – Patient safety', url: 'https://www.who.int/news-room/fact-sheets/detail/patient-safety' },
      { label: 'WHO – Health literacy', url: 'https://www.who.int/news-room/fact-sheets/detail/health-literacy' },
    ],
  },
  {
    id: 'question-list',
    slug: 'organising-your-questions-for-a-doctor',
    title: {
      hu: 'Hogyan rendszerezzük az orvosnak szánt kérdéseinket?',
      en: 'How to organise the questions you want to ask your doctor',
    },
    excerpt: {
      hu: 'A jól rendezett kérdéslista nem bonyolítja, hanem könnyíti a beszélgetést.',
      en: 'A well-organised question list does not complicate the conversation; it makes it easier.',
    },
    category: 'patient-care',
    coverImage: '/images/clinic/assessment.jpg',
    coverAlt: {
      hu: 'Páciens és orvos beszélgetése természetes fényben',
      en: 'Patient and physician talking in natural light',
    },
    publishedAt: '2026-10-30',
    readingMinutes: 5,
    featured: false,
    sections: [
      {
        heading: { hu: 'Válasszuk szét a kérdéstípusokat', en: 'Separate the types of question' },
        paragraphs: {
          hu: [
            'A kérdéseket érdemes három csoportba rendezni: ami a panaszokkal kapcsolatos, ami a vizsgálatokkal vagy leletekkel kapcsolatos, és ami a mindennapi élethez kapcsolódik. Ez a felosztás segít abban, hogy a beszélgetés ne kalandozzon el, és minden fontos téma sorra kerüljön.',
            'A legfontosabb kérdést érdemes a lista elejére tenni. Ha kevés az idő, legalább az kerüljön szóba. A kérdéseket nem kell szép mondatokba önteni; elég néhány kulcsszó is.',
          ],
          en: [
            'It helps to group questions into three areas: concerns about symptoms, questions about tests or results, and questions about everyday life. This structure keeps the conversation focused and ensures important topics are covered.',
            'Put the most important question at the top of the list. If time is short, at least that one should be discussed. Questions do not need to be written in polished sentences; a few keywords are enough.',
          ],
        },
      },
      {
        heading: { hu: 'Használjunk saját szavakat', en: 'Use your own words' },
        paragraphs: {
          hu: [
            'A szakmai kifejezések helyett érdemes a saját szavainkkal leírni, mit tapasztalunk. Az orvos feladata, hogy a hétköznapi leírást szakmai keretbe illessze. Ha egy kifejezést nem értünk, kérdezzünk rá bátran.',
            'A WHO egészségügyi írástudással foglalkozó anyagai szerint az egészségügyi kommunikáció akkor eredményes, ha a páciens számára érthető és használható. Ezért nem a „szakszerű” megfogalmazás a cél, hanem a közös megértés.',
          ],
          en: [
            'Rather than using technical terms, describe what you experience in your own words. The physician’s role is to place that everyday description into a clinical framework. If you do not understand a term, ask about it.',
            'WHO guidance on health literacy suggests that health communication is effective when it is understandable and usable for the patient. The goal is therefore shared understanding, not “technical” phrasing.',
          ],
        },
      },
      {
        heading: { hu: 'A döntésekhez kapcsolódó kérdések', en: 'Questions about decisions' },
        paragraphs: {
          hu: [
            'Ha a konzultáció során felmerül egy vizsgálat vagy további lépés, érdemes megkérdezni, mi annak a célja, milyen információt várunk tőle, és mi történik az eredmény ismeretében. Ezek a kérdések segítenek abban, hogy a döntés ne nyomásként, hanem közös megértésként jelenjen meg.',
            'Fontos, hogy a kérdéslista ne váljon merev forgatókönyvvé. A beszélgetés közben új szempontok is felmerülhetnek, és ezekre érdemes nyitottnak maradni.',
          ],
          en: [
            'If a test or next step is discussed during the consultation, ask what its purpose is, what information it is expected to provide and what happens once the result is known. These questions help decisions feel like shared understanding rather than pressure.',
            'It is important that the list does not become a rigid script. New points may arise during the conversation, and it helps to remain open to them.',
          ],
        },
      },
    ],
    sources: [
      { label: 'WHO – Health literacy', url: 'https://www.who.int/news-room/fact-sheets/detail/health-literacy' },
      { label: 'WHO – Patient safety', url: 'https://www.who.int/news-room/fact-sheets/detail/patient-safety' },
    ],
  },
  {
    id: 'clear-health-information',
    slug: 'why-clear-health-information-matters',
    title: {
      hu: 'Miért fontos az egészségügyi tájékoztatás érthetősége?',
      en: 'Why clear health information matters',
    },
    excerpt: {
      hu: 'Az érthető tájékoztatás nem egyszerűsítés, hanem a biztonságos döntések alapja.',
      en: 'Clear information is not oversimplification; it is the basis for safer decisions.',
    },
    category: 'digital-health',
    coverImage: '/images/clinic/reception.jpg',
    coverAlt: {
      hu: 'Modern klinikai recepció világos térben',
      en: 'Modern clinic reception in a bright space',
    },
    publishedAt: '2026-10-12',
    readingMinutes: 6,
    featured: true,
    sections: [
      {
        heading: { hu: 'A megértés az ellátás része', en: 'Understanding is part of care' },
        paragraphs: {
          hu: [
            'Az egészségügyi információk gyakran összetettek. A laborértékek, a kockázatok és a lehetséges lépések megértése nehéz lehet akkor is, ha valaki jól ismeri a saját testét. Az érthető tájékoztatás ezért nem „lebutítás”, hanem annak biztosítása, hogy a döntések valódi megértésen alapuljanak.',
            'A WHO egészségügyi írástudásról szóló összefoglalója szerint az alacsonyabb egészségügyi írástudás nehezítheti az egészségügyi szolgáltatások használatát és a döntéshozatalt. Az egészségügyi szervezeteknek ezért felelősségük van abban, hogy érthető információt nyújtsanak.',
          ],
          en: [
            'Health information is often complex. Understanding laboratory values, risks and possible next steps can be difficult even for someone who knows their own body well. Clear information is therefore not “dumbing down”; it is about ensuring that decisions rest on genuine understanding.',
            'WHO’s overview of health literacy notes that lower health literacy can make it harder to use health services and make decisions. Health organisations therefore have a responsibility to provide understandable information.',
          ],
        },
      },
      {
        heading: { hu: 'Mitől lesz érthető egy szöveg?', en: 'What makes a text understandable?' },
        paragraphs: {
          hu: [
            'Az érthető egészségügyi szöveg rövid mondatokkal, világos szerkezettel és konkrét példákkal dolgozik. Elmagyarázza a szakkifejezéseket, és nem feltételezi, hogy az olvasó ismeri a háttérinformációkat. A jó szöveg megmondja, mi a következő lépés, és hova lehet fordulni kérdéssel.',
            'A vizuális hierarchia is számít: a címek, a kiemelések és a tördelés segítenek abban, hogy az olvasó gyorsan megtalálja a számára fontos részt. Ez különösen mobilon fontos, ahol kevesebb szöveg fér el egyszerre a képernyőn.',
          ],
          en: [
            'Clear health writing uses short sentences, a logical structure and concrete examples. It explains technical terms and does not assume background knowledge. Good writing states the next step and where to go with questions.',
            'Visual hierarchy matters too: headings, emphasis and spacing help readers find the part that matters to them quickly. This is particularly important on mobile, where less text fits on screen at once.',
          ],
        },
      },
      {
        heading: { hu: 'A bizonytalanság kimondása', en: 'Acknowledging uncertainty' },
        paragraphs: {
          hu: [
            'Az érthetőség nem jelenti azt, hogy mindenre biztos választ kell adni. Néha a legőszintébb tájékoztatás az, hogy egy kérdésre csak további vizsgálat után lehet válaszolni. A bizonytalanság kimondása segít elkerülni a hamis bizonyosságot.',
            'Ez a weboldal is ezt a szemléletet követi: a tartalom általános, és nem ígér diagnózist, gyógyulást vagy biztos eredményt. A személyes orvosi értékelés helyét semmilyen általános szöveg nem veheti át.',
          ],
          en: [
            'Clarity does not mean having a certain answer to everything. Sometimes the most honest information is that a question can only be answered after further assessment. Acknowledging uncertainty helps avoid false certainty.',
            'This website follows the same principle: the content is general and does not promise a diagnosis, recovery or a certain outcome. No general text can replace an individual medical assessment.',
          ],
        },
      },
    ],
    sources: [
      { label: 'WHO – Health literacy', url: 'https://www.who.int/news-room/fact-sheets/detail/health-literacy' },
      { label: 'WHO – Communicating for health', url: 'https://www.who.int/initiatives/communicating-for-health' },
    ],
  },
  {
    id: 'person-centred-care',
    slug: 'what-person-centred-care-means',
    title: {
      hu: 'Mit jelent a betegközpontú ellátás?',
      en: 'What does person-centred care mean?',
    },
    excerpt: {
      hu: 'A betegközpontú ellátás nem szlogen: a kommunikáció, a döntések és a környezet együttes szemlélete.',
      en: 'Person-centred care is not a slogan: it is a way of aligning communication, decisions and environment.',
    },
    category: 'patient-care',
    coverImage: '/images/clinic/waiting-room.jpg',
    coverAlt: {
      hu: 'Világos, nyugodt klinikai váróterem',
      en: 'Bright, calm clinic waiting area',
    },
    publishedAt: '2026-09-26',
    readingMinutes: 5,
    featured: false,
    sections: [
      {
        heading: { hu: 'Nem csak a betegségről szól', en: 'It is not only about the condition' },
        paragraphs: {
          hu: [
            'A betegközpontú ellátás kiindulópontja, hogy a páciens nem csupán egy diagnózis vagy egy vizsgálat, hanem saját élethelyzetével, kérdéseivel és céljaival együtt vesz részt az ellátásban. Ez a szemlélet a kommunikációban, az időbeosztásban és a döntések megosztásában is megjelenik.',
            'A WHO integrált, emberközpontú egészségügyi szolgáltatásokról szóló megközelítése szerint a szolgáltatásokat a páciens szükségletei köré kell szervezni, nem pedig kizárólag az intézményi folyamatok köré. Ez a gyakorlatban azt jelentheti, hogy a páciens érti, mi történik, és érdemi szerepet kap a döntésekben.',
          ],
          en: [
            'Person-centred care starts from the idea that a patient is not merely a diagnosis or a test, but participates with their own life situation, questions and goals. This approach shows up in communication, scheduling and the way decisions are shared.',
            'WHO’s approach to integrated, people-centred health services argues that services should be organised around people’s needs, not solely around institutional processes. In practice, this can mean that patients understand what is happening and have a meaningful role in decisions.',
          ],
        },
      },
      {
        heading: { hu: 'A környezet is kommunikál', en: 'The environment communicates too' },
        paragraphs: {
          hu: [
            'A nyugodt, világos tér, az érthető tájékoztatók és a diszkrét beszélgetési lehetőségek mind hozzájárulnak ahhoz, hogy a páciens kevésbé érezze magát kiszolgáltatottnak. Az akadálymentesség ugyanilyen fontos: a jó ellátás nem lehet csak azok számára elérhető, akik könnyen tájékozódnak.',
            'A NOVAMED koncepciójában ezért kap kiemelt szerepet a világos navigáció, a nagy olvasható szöveg, a billentyűzettel is használható foglalási folyamat és a csendes, emberléptékű terek bemutatása.',
          ],
          en: [
            'A calm, clear space, understandable information and private conversation opportunities all help patients feel less vulnerable. Accessibility matters equally: good care cannot be available only to those who find navigation easy.',
            'The NOVAMED concept therefore prioritises clear navigation, readable text, a booking flow usable with a keyboard and the representation of quiet, human-scale spaces.',
          ],
        },
      },
      {
        heading: { hu: 'A részvétel nem nyomás', en: 'Participation is not pressure' },
        paragraphs: {
          hu: [
            'A betegközpontú megközelítés nem azt jelenti, hogy a páciensnek minden döntést egyedül kell meghoznia. Inkább azt jelenti, hogy megkapja azokat az információkat és lehetőségeket, amelyekkel a saját értékei mentén részt vehet a folyamatban. Ha valaki nem szeretne részletesen dönteni, annak is van helye.',
            'A személyes orvosi konzultáció az a tér, ahol a személyes körülmények és a szakmai szempontok találkoznak. Ez az oldal ezt a szemléletet szeretné bemutatni, nem valódi ellátást nyújtani.',
          ],
          en: [
            'A person-centred approach does not mean that patients must make every decision alone. It means receiving the information and options needed to participate in line with their own values. There is also room for someone who prefers not to make detailed decisions.',
            'The individual medical consultation is where personal circumstances and professional perspectives meet. This site aims to present that approach, not to provide real care.',
          ],
        },
      },
    ],
    sources: [
      {
        label: 'WHO – Integrated people-centred health services',
        url: 'https://www.who.int/health-topics/integrated-people-centred-health-services',
      },
      { label: 'WHO – Patient safety', url: 'https://www.who.int/news-room/fact-sheets/detail/patient-safety' },
    ],
  },
  {
    id: 'modern-booking',
    slug: 'how-modern-clinic-booking-works',
    title: {
      hu: 'Hogyan működik egy modern magánklinika időpontfoglalási folyamata?',
      en: 'How a modern private clinic booking process works',
    },
    excerpt: {
      hu: 'Egy jól felépített foglalási folyamat csökkenti a bizonytalanságot, és nem kér felesleges adatokat.',
      en: 'A well-designed booking flow reduces uncertainty and does not ask for unnecessary data.',
    },
    category: 'digital-health',
    coverImage: '/images/clinic/reception.jpg',
    coverAlt: {
      hu: 'Klinikai recepció, ahol a páciensek tájékozódhatnak',
      en: 'Clinic reception where patients can find information',
    },
    publishedAt: '2026-09-08',
    readingMinutes: 6,
    featured: false,
    sections: [
      {
        heading: { hu: 'A döntések sorrendje', en: 'The order of decisions' },
        paragraphs: {
          hu: [
            'Egy jó foglalási folyamat a legnagyobb döntéstől halad a részletek felé: először a szakterület, majd a vizsgálat, ezután az orvos és végül az időpont következik. Ez a sorrend azért hasznos, mert a későbbi választások a korábbiakból következnek, így nem kell olyan lehetőségek között válogatni, amelyek nem is elérhetők.',
            'A folyamat akkor jó, ha bármikor vissza lehet lépni, és a korábbi választások megmaradnak. Ha egy korábbi döntést módosítunk, a rendszernek világosan jeleznie kell, hogy a kapcsolódó későbbi választások érvényüket vesztették.',
          ],
          en: [
            'A good booking flow moves from the biggest decision to the details: specialty first, then service, physician and finally time. This order helps because later choices follow from earlier ones, so users are not offered options that are not actually available.',
            'The flow works best when users can go back at any time and earlier choices are preserved. If an earlier decision changes, the system should clearly indicate that related later choices have become invalid.',
          ],
        },
      },
      {
        heading: { hu: 'A naptár mint bizalomépítő elem', en: 'The calendar as a trust-building element' },
        paragraphs: {
          hu: [
            'A naptár akkor segít, ha egyértelműen mutatja a mai napot, letiltja a múltbeli dátumokat, és csak valóban elérhető időpontokat kínál. A délelőtti és délutáni bontás segít a gyors tájékozódásban. A kiválasztott időpontnak vizuálisan és szövegesen is egyértelműnek kell lennie.',
            'A billentyűzettel használható naptár nem extra funkció, hanem alapkövetelmény. Az akadálymentes foglalás mindenkinek hasznos: kevesebb hibát, világosabb folyamatot és jobb élményt eredményez.',
          ],
          en: [
            'A calendar helps when it clearly marks today, disables past dates and only offers genuinely available times. Morning and afternoon grouping supports quick orientation. The selected time must be unambiguous both visually and in text.',
            'A keyboard-usable calendar is not an extra feature; it is a baseline requirement. Accessible booking benefits everyone: fewer errors, a clearer process and a better experience.',
          ],
        },
      },
      {
        heading: { hu: 'Adatminimalizálás', en: 'Data minimisation' },
        paragraphs: {
          hu: [
            'Egy foglalási felületnek csak azt szabad elkérnie, amire a folyamathoz valóban szükség van. Egészségügyi adat, TAJ-szám vagy dokumentum feltöltése nem indokolt egy egyszerű időpontkéréshez. A cél az, hogy a páciens a lehető legkevesebb személyes információt adja meg.',
            'A NOVAMED demonstrációs folyamata ezt a szemléletet mutatja be: az űrlap csak fiktív mintaadatokat kér, nem küld hálózati kérést, és nem tárol semmit. Valódi klinikán ehhez természetesen megfelelő adatkezelési tájékoztatás és biztonsági háttér szükséges.',
          ],
          en: [
            'A booking interface should ask only for what is genuinely needed for the process. Health data, national insurance numbers or document uploads are not justified for a simple appointment request. The goal is for patients to share as little personal information as possible.',
            'The NOVAMED demonstration flow reflects this principle: the form asks only for fictional sample data, sends no network request and stores nothing. A real clinic would of course require appropriate privacy information and security infrastructure.',
          ],
        },
      },
    ],
    sources: [
      {
        label: 'WHO – Integrated people-centred health services',
        url: 'https://www.who.int/health-topics/integrated-people-centred-health-services',
      },
      { label: 'WHO – Health literacy', url: 'https://www.who.int/news-room/fact-sheets/detail/health-literacy' },
    ],
  },
  {
    id: 'screening-role',
    slug: 'the-general-role-of-health-screening',
    title: {
      hu: 'Az egészségügyi szűrővizsgálatok általános szerepe',
      en: 'The general role of health screening',
    },
    excerpt: {
      hu: 'A szűrés lehet hasznos, de nem minden vizsgálat alkalmas mindenkinek, és nem ad biztosítékot.',
      en: 'Screening can be useful, but not every test suits everyone and it offers no guarantee.',
    },
    category: 'prevention',
    coverImage: '/images/clinic/ultrasound.jpg',
    coverAlt: {
      hu: 'Ultrahangos diagnosztikai vizsgálat',
      en: 'Ultrasound diagnostic examination',
    },
    publishedAt: '2026-08-21',
    readingMinutes: 7,
    featured: true,
    sections: [
      {
        heading: { hu: 'Mit jelent a szűrés?', en: 'What does screening mean?' },
        paragraphs: {
          hu: [
            'A szűrővizsgálat célja, hogy tünetek nélküli embereknél próbáljon korai jeleket találni. Ez nem ugyanaz, mint a diagnózis: a szűrés eredménye további vizsgálatot indokolhat, de önmagában nem bizonyít betegséget. A jó szűrési döntés mindig figyelembe veszi az életkort, a kockázati tényezőket és azt is, hogy a vizsgálatnak milyen következményei lehetnek.',
            'A WHO és más hivatalos szervezetek hangsúlyozzák, hogy a szűrés előnyei és hátrányai egyaránt lehetnek. Túl gyakori vagy nem megfelelő vizsgálat szorongást, felesleges további vizsgálatokat és költségeket okozhat. Ezért a szűrésről érdemes tájékozottan, szakorvossal beszélve dönteni.',
          ],
          en: [
            'Screening aims to find early signs in people without symptoms. This is not the same as diagnosis: a screening result may prompt further assessment, but does not by itself prove disease. A good screening decision considers age, risk factors and the possible consequences of the test.',
            'WHO and other official bodies emphasise that screening can have both benefits and harms. Unnecessary or overly frequent testing may cause anxiety, additional investigations and costs. Decisions about screening are therefore best made with information and specialist discussion.',
          ],
        },
      },
      {
        heading: { hu: 'Nem minden vizsgálat szűrés', en: 'Not every test is screening' },
        paragraphs: {
          hu: [
            'Az ultrahang, az EKG vagy egy laborvizsgálat lehet szűrés, de lehet diagnosztikai vizsgálat is. A különbség a céltól függ: van-e már panasz, konkrét kérdés, vagy éppen tünetmentes állapotban keresünk jeleket. Ugyanaz a vizsgálat más helyzetben más értelmezést kap.',
            'Ezért érdemes tisztázni, miért javasolják a vizsgálatot, milyen információt várunk tőle, és mi a következő lépés, ha eltérést találnak. Ezek a kérdések segítenek abban, hogy a vizsgálat valóban hasznos legyen.',
          ],
          en: [
            'Ultrasound, ECG or a laboratory test can be screening, but can also be diagnostic. The difference lies in the purpose: is there a symptom, a specific question, or are we looking for signs in a symptom-free person? The same test has a different meaning in different contexts.',
            'It is therefore worth clarifying why a test is suggested, what information it is expected to provide and what the next step would be if a finding emerges. These questions help make testing genuinely useful.',
          ],
        },
      },
      {
        heading: { hu: 'A lelki hatás is számít', en: 'The emotional impact matters' },
        paragraphs: {
          hu: [
            'A vizsgálatokkal járó várakozás és bizonytalanság megterhelő lehet. A szűrési döntésnél ezért nem csak az orvosi szempontok számítanak, hanem az is, hogyan illeszkedik a vizsgálat a páciens élethelyzetéhez és milyen támogatást kap az eredmény értelmezéséhez.',
            'A szűrés nem csodaszer, és nem ad biztosítékot arra, hogy valaki egészséges marad. A rendszeres, indokolt ellátás, az egészséges mindennapi szokások és a tünetek komolyan vétele együtt segíthetnek a legtöbbet – de egyéni egészségügyi kérdésben mindig a kezelőorvos véleménye irányadó.',
          ],
          en: [
            'Waiting for tests and uncertainty can be emotionally demanding. Screening decisions therefore involve not only medical factors but also how the test fits the person’s circumstances and what support they receive to interpret the result.',
            'Screening is not a miracle solution and offers no guarantee of remaining healthy. Regular appropriate care, healthy everyday habits and taking symptoms seriously can help most – but for individual health questions, always follow your treating physician’s advice.',
          ],
        },
      },
    ],
    sources: [
      { label: 'WHO – Cancer screening', url: 'https://www.who.int/news-room/fact-sheets/detail/cancer' },
      { label: 'Egészségvonal', url: 'https://egeszsegvonal.gov.hu/' },
      { label: 'CDC – Cancer screening', url: 'https://www.cdc.gov/cancer/dcpc/prevention/screening.htm' },
    ],
  },
];

export const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
