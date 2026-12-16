export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface VideoChapter {
  time: number;
  label: string;
  tag: string;
}

export interface LectureSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Topic {
  slug: string;
  code: string;
  num: number;
  kind: "Nazariy" | "Amaliy";
  hours: number;
  title: string;
  shortTitle: string;
  independentTask: string;
  independentHours: number;
  assessment: string;
  hasVideo?: boolean;
  videoDuration?: string;
  videoChapters?: VideoChapter[];
  objectives: string[];
  plan: string[];
  sections: LectureSection[];
  nursingPearls: { tag: string; title: string; text: string; tone: "cyan" | "amber" | "rose" }[];
  quiz: QuizItem[];
}

export const MODULE = {
  title: "Otorinolaringologiya",
  fullTitle: "Otorinolaringologiyada hamshiralik ishi",
  specCode: "50910302",
  specName: "Hamshiralik ishi",
  semester: "V semestr",
  year: "2026–2027-o‘quv yili",
  teacher: "Axmedova Roxila",
  department: "«Tibbiy-klinik fanlar» kafedrasi",
  deputy: "Raximov M.N.",
  org: "Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi",
  hours: {
    total: 60,
    classroom: 42,
    theory: 16,
    practice: 26,
    independent: 18,
  },
};

export const TOPICS: Topic[] = [
  {
    slug: "n1",
    code: "N-1",
    num: 1,
    kind: "Nazariy",
    hours: 2,
    title: "Otorinolaringologiya fani va uning rivojlanish tarixi",
    shortTitle: "Fan va uning rivojlanish tarixi",
    independentTask: "O‘zbekistonda otorinolaringologiya fanining rivojlanishiga hissa qo‘shgan olimlar",
    independentHours: 1,
    assessment: "Og‘zaki savol-javob, blits-so‘rov, tayanch iboralar tahlili",
    objectives: [
      "Otorinolaringologiya fanining predmeti, maqsadi va tibbiyotdagi o‘rnini tushuntirish",
      "Abu Ali ibn Sinoning quloq, burun va tomoq kasalliklarini davolashdagi merosini bilish",
      "O‘zbekistonda LOR maktabi va zamonaviy endoskopik texnologiyalarni ta’riflash",
    ],
    plan: [
      "Otorinolaringologiya tushunchasi va uning klinik bo‘limlari",
      "Qadimgi tibbiyot va Abu Ali ibn Sinoning «Tib qonunlari»dagi LOR bilimlari",
      "O‘zbekistonda otorinolaringologiya fanining shakllanishi va zamonaviy yutuqlari",
    ],
    sections: [
      {
        heading: "1. Otorinolaringologiya fanining mazmuni",
        paragraphs: [
          "Otorinolaringologiya (yunoncha: otos — quloq, rhinos — burun, larynx — hiqildoq, logos — ta’limot) quloq, burun, burun yondosh bo‘shliqlari, halqum va hiqildoqning anatomiyasi, fiziologiyasi, kasalliklari hamda ularni oldini olish va davolash usullarini o‘rganuvchi klinik tibbiyot fanidir.",
          "Bu a’zolar anatomik va funksional jihatdan bir-biri bilan chambarchas bog‘liq: burun orqali kirgan havo halqum va hiqildoqqa o‘tadi, halqum esa Yevstaxiy nayi orqali o‘rta quloq bilan tutashadi.",
        ],
      },
      {
        heading: "2. Rivojlanish tarixi va o‘zbek olimlari hissasi",
        paragraphs: [
          "Buyuk alloma Abu Ali ibn Sino «Tib qonunlari» asarida quloq og‘rig‘i, eshitish pasayishi, burundan qon ketishi, angina va bo‘g‘ilish holatlarining belgilari hamda davolash usullarini batafsil bayon etgan.",
          "XX asrda O‘zbekistonda LOR xizmati va ilmiy maktabi jadal rivojlanib, surdologiya, foniatriya, mikroxirurgiya va zamonaviy endoskopik rinosinuso-jarrohlik yo‘nalishlari yo‘lga qo‘yildi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "KLINIK BOG‘LIQLIK",
        title: "LOR a’zolari yaxlit tizimdir",
        text: "Burun-halqumdagi oddiy shamollash o‘z vaqtida parvarishlanmasa, Yevstaxiy nayi orqali o‘rta quloqqa (otit) yoki pastki nafas yo‘llariga (laringit) tarqalishi mumkin.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "«Otorinolaringologiya» atamasidagi «rhinos» so‘zi qaysi a’zoni anglatadi?",
        options: ["Quloq", "Burun", "Hiqildoq", "Halqum"],
        answer: 1,
        explain: "Yunoncha otos — quloq, rhinos — burun, larynx — hiqildoq demakdir.",
      },
    ],
  },
  {
    slug: "n2",
    code: "N-2",
    num: 2,
    kind: "Nazariy",
    hours: 2,
    title: "Quloqning tuzilishi va vazifalari. Tashqi, o‘rta va ichki quloqning tuzilishi",
    shortTitle: "Quloqning tuzilishi va vazifalari",
    independentTask: "Eshitish va muvozanat analizatorlarining yoshga xos anatomik-fiziologik xususiyatlari",
    independentHours: 1,
    assessment: "Anatomik jadvallar va mulyajlar bilan ishlash, tezkor test",
    hasVideo: true,
    videoDuration: "03:35",
    videoChapters: [
      { time: 0, label: "Kirish va mavzu maqsadi", tag: "01" },
      { time: 22, label: "Quloqning 3 ta asosiy bo‘limi", tag: "02" },
      { time: 44, label: "Tashqi quloq va eshituv yo‘li", tag: "03" },
      { time: 72, label: "O‘rta quloq: suyakchalar va Yevstaxiy nayi", tag: "04" },
      { time: 101, label: "Ichki quloq: chig‘anoq va vestibulyar apparat", tag: "05" },
      { time: 131, label: "Tovush to‘lqinidan nerv impulsigacha", tag: "06" },
      { time: 161, label: "Hamshiralik parvarishida 3 oltin qoida", tag: "07" },
      { time: 191, label: "Xulosa va mustaqil ta’lim topshirig‘i", tag: "08" },
    ],
    objectives: [
      "Tashqi, o‘rta va ichki quloqning anatomik tuzilishini aniq farqlash",
      "Eshitish suyakchalari va Yevstaxiy nayining fiziologik vazifalarini tushuntirish",
      "Kortiy a’zosi va vestibulyar apparatning ishlash mexanizmini izohlash",
      "Kattalar va bolalarda quloq anatomiyasining hamshiralik amaliyotidagi ahamiyatini qo‘llash",
    ],
    plan: [
      "Quloqning umumiy tuzilishi va ikki asosiy vazifasi (eshitish va muvozanat)",
      "Tashqi quloq: quloq suprasi, S-simon tashqi eshituv yo‘li va nog‘ora parda",
      "O‘rta quloq: nog‘ora bo‘shlig‘i, eshitish suyakchalari (bolg‘acha, sandon, uzangi) va Yevstaxiy nayi",
      "Ichki quloq (labirint): chig‘anoq, Kortiy a’zosi, dahliz, yarim doira kanallar va VIII nerv",
    ],
    sections: [
      {
        heading: "1. Tashqi quloq anatomiyasi",
        paragraphs: [
          "Tashqi quloq quloq suprasi (auricula) va tashqi eshituv yo‘lidan (meatus acusticus externus) iborat. Quloq suprasi elastik tog‘aydan tashkil topgan bo‘lib, tovush to‘lqinlarini tutish va tovush manbaini aniqlash vazifasini bajaradi.",
          "Tashqi eshituv yo‘li kattalarda 2,5–3,0 sm uzunlikda, S-simon egilgan shaklga ega. Uning tashqi 1/3 qismi tog‘ayli, ichki 2/3 qismi esa suyakli qismdir. Tog‘ayli qism terisida oltingugurt (serumen) bezlari joylashib, chang va mikroblardan himoya qiladi.",
        ],
        bullets: [
          "Chegara: sadafsimon-kulrang, oval shakldagi nog‘ora parda (membrana tympani)",
          "Otoskopiyada normal nog‘ora pardada yorug‘lik konusi aniq ko‘rinadi",
        ],
      },
      {
        heading: "2. O‘rta quloq va tovushni kuchaytirish mexanizmi",
        paragraphs: [
          "O‘rta quloq chakka suyagining piramida qismidagi nog‘ora bo‘shlig‘idan, so‘rg‘ichsimon o‘simta katakchalaridan va Yevstaxiy (eshituv) nayidan iborat.",
          "Nog‘ora bo‘shlig‘ida inson tanasidagi eng kichik uchta suyakcha — bolg‘acha (malleus), sandon (incus) va uzangi (stapes) zanjir hosil qiladi. Ular nog‘ora pardadan kelgan tovush bosimini taxminan 20 marta kuchaytirib, ichki quloqning oval darchasiga uzatadi.",
        ],
        bullets: [
          "Yevstaxiy nayi o‘rta quloqni burun-halqum bilan bog‘laydi va yutinishda bosimni tenglashtiradi",
          "Bolalarda Yevstaxiy nayi kalta, keng va gorizontal — shuning uchun o‘rta otit tez rivojlanadi",
        ],
      },
      {
        heading: "3. Ichki quloq: eshitish va muvozanat analizatori",
        paragraphs: [
          "Ichki quloq suyak va parda labirintdan tashkil topgan bo‘lib, perilimfa va endolimfa suyuqliklari bilan to‘lgan. Chig‘anoq (cochlea) 2,5 marta o‘ralgan spiral kanal bo‘lib, ichida eshitish retseptori — Kortiy a’zosi joylashgan.",
          "Dahliz va uchta o‘zaro perpendikulyar tekislikda joylashgan yarim doira kanallar vestibulyar apparatni hosil qiladi. Hosil bo‘lgan bioelektrik signallar VIII juft bosh miya nervi (dahliz-chig‘anoq nervi) orqali bosh miya chakka bo‘lagiga yetkaziladi.",
        ],
        bullets: [
          "Inson qulog‘i 16 Gs dan 20 000 Gs gacha tovush chastotalarini idrok etadi",
          "Havo o‘tkazuvchanligi va suyak o‘tkazuvchanligi Rinne hamda Veber kamerton sinamalari asosini tashkil etadi",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "OTOSKOPIYA VA TOMCHI",
        title: "Quloq suprasini to‘g‘ri tortish qoidasi",
        text: "Kattalarda quloq suprasi yuqoriga va orqaga, chaqaloq va 3 yoshgacha bolalarda esa pastga va orqaga tortilib eshituv yo‘li tekislanadi.",
        tone: "cyan",
      },
      {
        tag: "PEDIATRIYA XUSUSIYATI",
        title: "Bolalarda o‘rta otit xavfi yuqori",
        text: "Yevstaxiy nayi kalta va keng bo‘lgani uchun rinit yoki angina tezda o‘rta quloq yallig‘lanishiga o‘tishi mumkin. Emizishda bolaning boshi biroz ko‘tarilgan holatda bo‘lishi kerak.",
        tone: "amber",
      },
      {
        tag: "XAVFSIZLIK",
        title: "Chuqur mexanik tozalash taqiqlanadi",
        text: "Paxtali cho‘p yoki qattiq buyumni eshituv yo‘liga chuqur kiritish oltingugurtni ichkariga surib tiqin hosil qiladi va nog‘ora pardani teshib qo‘yishi mumkin.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "O‘rta quloqdagi eshitish suyakchalarining to‘g‘ri ketma-ketligini toping:",
        options: [
          "Uzangi → Sandon → Bolg‘acha",
          "Bolg‘acha → Sandon → Uzangi",
          "Sandon → Bolg‘acha → Uzangi",
          "Bolg‘acha → Uzangi → Sandon",
        ],
        answer: 1,
        explain: "Tebranish nog‘ora pardadan avval bolg‘achaga, so‘ng sandonga va uzangi orqali oval darchaga o‘tadi.",
      },
      {
        q: "Kattalarda otoskopiya yoki quloqqa dori tomizishda quloq suprasi qaysi tomonga tortiladi?",
        options: [
          "Pastga va oldinga",
          "Pastga va orqaga",
          "Yuqoriga va orqaga",
          "Faqat oldinga",
        ],
        answer: 2,
        explain: "Kattalarda tashqi eshituv yo‘lini tekislash uchun quloq suprasi yuqoriga va orqaga tortiladi (yosh bolalarda pastga va orqaga).",
      },
      {
        q: "Eshitish retseptori — Kortiy a’zosi quloqning qaysi qismida joylashgan?",
        options: [
          "Tashqi eshituv yo‘lida",
          "Nog‘ora bo‘shlig‘ida",
          "Yarim doira kanallarda",
          "Ichki quloq chig‘anog‘ida",
        ],
        answer: 3,
        explain: "Kortiy a’zosi ichki quloqdagi 2,5 o‘ramli chig‘anoq (cochlea) ichida joylashgan.",
      },
      {
        q: "O‘rta quloq bo‘shlig‘idagi havo bosimini atmosfera bosimi bilan qaysi tuzilma tenglashtiradi?",
        options: [
          "Yevstaxiy (eshituv) nayi",
          "Yarim doira kanallar",
          "Tashqi eshituv yo‘li",
          "VIII bosh miya nervi",
        ],
        answer: 0,
        explain: "Yevstaxiy nayi o‘rta quloqni burun-halqum bilan bog‘lab, yutinish paytida ochilib bosimni tenglashtiradi.",
      },
      {
        q: "Inson qulog‘i normal sharoitda qaysi chastota diapazonidagi tovushlarni eshitadi?",
        options: [
          "1 – 100 Gs",
          "16 – 20 000 Gs",
          "500 – 50 000 Gs",
          "100 – 5 000 Gs",
        ],
        answer: 1,
        explain: "Sog‘lom inson qulog‘i 16 Gs dan 20 000 Gs gacha bo‘lgan tovush to‘lqinlarini idrok etadi.",
      },
    ],
  },
  {
    slug: "n3",
    code: "N-3",
    num: 3,
    kind: "Nazariy",
    hours: 2,
    title: "Quloqni tekshirish usullari. Tashqi, o‘rta va ichki quloq kasalliklari. Surdologiya va eshitishni protezlash",
    shortTitle: "Quloq kasalliklari va surdologiya",
    independentTask: "Eshitish o‘tkirligini kamertonlar va audiometriya yordamida aniqlash usullari",
    independentHours: 1,
    assessment: "Test savollari, muammoli vaziyatli masalalar yechish",
    objectives: [
      "Otoskopiya, kamerton (Rinne, Veber) va audiometriya tekshiruvlarini izohlash",
      "Tashqi otit, o‘tkir va surunkali o‘rta otit, labirintit klinik belgilarini farqlash",
      "Surdologiya va eshitish apparatlari (protezlash) tushunchasini bilish",
    ],
    plan: [
      "Quloqni tekshirish usullari: otoskopiya, shivirlab so‘zlash, kamerton va audiometriya",
      "Tashqi quloq kasalliklari: oltingugurt tiqini, furunkul, otomikoz",
      "O‘tkir va surunkali yiringli o‘rta otit, mastoidit, ichki quloq kasalliklari",
      "Surdologiya asoslari, neyrosensor karlik va eshitishni protezlash",
    ],
    sections: [
      {
        heading: "Asosiy klinik yo‘nalishlar",
        paragraphs: [
          "Eshitish buzilishlari konduktiv (tovush o‘tkazish — tashqi va o‘rta quloq) hamda neyrosensor (tovush qabul qilish — chig‘anoq va VIII nerv) turlarga bo‘linadi. Kamertonlar (Rinne, Veber) va tonal chegaraviy audiometriya bu turlarni aniq ajratib beradi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "OGOHLANTIRISH",
        title: "Quloqdan qon yoki likvor oqishi",
        text: "Bosh jarohatidan keyin quloqdan tiniq suyuqlik yoki qon oqsa, quloqni yuvish va tomchi tomizish QAT’IYAN taqiqlanadi — steril bog‘lam qo‘yib darhol shifokorga yetkaziladi.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "Havo va suyak o‘tkazuvchanligini solishtiruvchi asosiy kamerton sinamasi qaysi?",
        options: ["Rinne sinamasi", "Sivtsev jadvali", "Romberg sinamasi", "Mantou sinamasi"],
        answer: 0,
        explain: "Rinne sinamasi bir quloqda havo va suyak o‘tkazuvchanligi davomiyligini solishtiradi.",
      },
    ],
  },
  {
    slug: "n4",
    code: "N-4",
    num: 4,
    kind: "Nazariy",
    hours: 2,
    title: "Burun va uning yondosh bo‘shliqlari tuzilishi va vazifalari",
    shortTitle: "Burun va yondosh bo‘shliqlar anatomiyasi",
    independentTask: "Burun bo‘shlig‘ining himoya, nafas olish va hid bilish funksiyalarining ahamiyati",
    independentHours: 1,
    assessment: "Og‘zaki so‘rov, klaster va «Bumerang» interfaol usuli",
    objectives: [
      "Tashqi burun, burun bo‘shlig‘i, chig‘anoqlar va yo‘llarning tuzilishini bilish",
      "4 juft yondosh bo‘shliqlar (gaymor, peshona, g‘alvirsimon, ponasimon) joylashuvini tushuntirish",
      "Kisselbax chigali va burunning 4 ta funksiyasini izohlash",
    ],
    plan: [
      "Tashqi burun va burun bo‘shlig‘i devorlari, Kisselbax sohasi",
      "Burun chig‘anoqlari va burun yo‘llari",
      "Burun yondosh bo‘shliqlari (sinuslar) anatomiyasi",
      "Burunning nafas olish, himoya, hid bilish va rezonator vazifalari",
    ],
    sections: [
      {
        heading: "Burun yondosh bo‘shliqlari va funksiyalari",
        paragraphs: [
          "Burun bo‘shlig‘i nafas olinadigan havoni isitadi, namlaydi va kiprikli epiteliy yordamida chang-mikroblardan tozalaydi. Burun to‘sig‘ining oldingi-pastki qismida joylashgan Kisselbax tomir chigali burundan qon ketishlarining 90% manbai hisoblanadi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "ANATOMIK NUQTA",
        title: "Kisselbax sohasi",
        text: "Burundan qon ketganda (epistaksis) qon odatda burun to‘sig‘ining oldingi-pastki qismidagi Kisselbax chigalidan keladi.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "Burundan qon ketishlarining aksariyati qaysi tomir chigalidan boshlanadi?",
        options: ["Kisselbax chigali", "Pirogov halqasi", "Kortiy a’zosi", "Yevstaxiy nayi"],
        answer: 0,
        explain: "Burun to‘sig‘ining oldingi-pastki qismidagi Kisselbax sohasi mayda kapillyarlarga boy.",
      },
    ],
  },
  {
    slug: "n5",
    code: "N-5",
    num: 5,
    kind: "Nazariy",
    hours: 2,
    title: "Burun bo‘shlig‘i kasalliklari. O‘tkir va surunkali rinitlar, sabablari, klinik belgilari, tekshirish usullari",
    shortTitle: "O‘tkir va surunkali rinitlar",
    independentTask: "Vazomotor va allergik rinitlarning zamonaviy profilaktikasi va parvarishi",
    independentHours: 1,
    assessment: "Klinik masalalar tahlili, qisqa yozma nazorat",
    objectives: [
      "O‘tkir rinitning 3 bosqichini va klinik kechishini farqlash",
      "Surunkali kataral, gipertrofik, atrofik va allergik rinitlarni taqqoslash",
      "Oldingi rinoskopiya va vazokonstriktor tomchilarni xavfsiz qo‘llash qoidalarini bilish",
    ],
    plan: [
      "O‘tkir rinit etiologiyasi va 3 klinik bosqichi",
      "Surunkali rinit turlari: kataral, gipertrofik, atrofik (ozena)",
      "Allergik va vazomotor rinitlar hamda medikamentoz rinit profilaktikasi",
    ],
    sections: [
      {
        heading: "O‘tkir rinitning uch bosqichi",
        paragraphs: [
          "O‘tkir rinit 3 ketma-ket bosqichda kechadi: 1) quruq tirnalish bosqichi (bir necha soatdan 1–2 kungacha), 2) seroz ajralma bosqichi (ko‘p suvli ajralma, aksirish), 3) shilliq-yiringli ajralma va sog‘ayish bosqichi (7–10 kun).",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "FARMAKOPARVARISH",
        title: "Tomir toraytiruvchi tomchilar chegarasi",
        text: "Burunga tomir toraytiruvchi tomchilarni (ksilometazolin, oksimetazolin) 5–7 kundan ortiq uzluksiz qo‘llash medikamentoz rinitga olib keladi.",
        tone: "amber",
      },
    ],
    quiz: [
      {
        q: "Tomir toraytiruvchi burun tomchilarini uzluksiz 7 kundan ortiq qo‘llash qanday asorat beradi?",
        options: ["Medikamentoz rinit", "Otomikoz", "Laringospazm", "Mastoidit"],
        answer: 0,
        explain: "Uzoq muddatli vazokonstriktorlar shilliq qavatda qaramlik va medikamentoz rinit chaqiradi.",
      },
    ],
  },
  {
    slug: "n6",
    code: "N-6",
    num: 6,
    kind: "Nazariy",
    hours: 2,
    title: "Halqumning anatomik vazifalari, fiziologiyasi, tekshirish usullari, zamonaviy asbob-uskunalari bilan tanishtirish",
    shortTitle: "Halqum anatomiyasi va LOR asboblari",
    independentTask: "Halqumning limfadenoid halqasi (Pirogov–Valdeyer halqasi) va uning immunologik ahamiyati",
    independentHours: 1,
    assessment: "Savol-javob, LOR-asboblarini nomlash va vazifasini izohlash",
    objectives: [
      "Halqumning 3 bo‘limini (burun-halqum, og‘iz-halqum, hiqildoq-halqum) bilish",
      "Pirogov–Valdeyer limfadenoid halqasidagi 6 ta murtakni sanash",
      "Faringoskopiya texnikasi va asosiy LOR asboblarini (shpatel, reflektor, oynalar) qo‘llash",
    ],
    plan: [
      "Halqumning 3 qismi va devor qatlamlari",
      "Pirogov–Valdeyer limfadenoid halqasi va immun himoya",
      "Faringoskopiya va zamonaviy LOR-kombayn hamda endoskopik uskunalar",
    ],
    sections: [
      {
        heading: "Pirogov–Valdeyer limfadenoid halqasi",
        paragraphs: [
          "Halqum kirish qismida 6 ta murtakdan iborat immun himoya halqasi joylashgan: 2 ta tanglay murtagi, 2 ta nay murtagi, 1 ta halqum murtagi (adenoid) va 1 ta til murtagi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "FARINGOSKOPIYA",
        title: "Shpatelni to‘g‘ri qo‘yish",
        text: "Shpatel tilning oldingi 2/3 qismiga yumshoq bosiladi; til ildiziga tegish qayt qilish refleksini qo‘zg‘atadi.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "Pirogov–Valdeyer limfadenoid halqasi nechta murtakdan iborat?",
        options: ["2 ta", "4 ta", "6 ta", "8 ta"],
        answer: 2,
        explain: "Halqa 2 tanglay, 2 nay, 1 halqum va 1 til murtagidan — jami 6 ta murtakdan tashkil topgan.",
      },
    ],
  },
  {
    slug: "n7",
    code: "N-7",
    num: 7,
    kind: "Nazariy",
    hours: 2,
    title: "Burun-halqum kasalliklari. Tanglay murtaklarining yallig‘lanishi – angina, surunkali tonzillitlar",
    shortTitle: "Angina va surunkali tonzillitlar",
    independentTask: "Surunkali tonzillit asoratlari (revmatizm, miokardit, nefrit) va ularning oldini olish",
    independentHours: 1,
    assessment: "Test nazorati, «Insert» jadvali va differensial tashxis",
    objectives: [
      "Kataral, follikulyar va lakunar anginalarni faringoskopik belgilariga ko‘ra ajratish",
      "Anginani difteriyadan differensial diagnostika qilish qoidalarini bilish",
      "Surunkali tonzillitning metatonzillyar asoratlari (revmatizm, glomerulonefrit, miokardit) profilaktikasini tushuntirish",
    ],
    plan: [
      "Angina (o‘tkir tonzillit) tasnifi va etiologiyasi (beta-gemolitik streptokokk)",
      "Kataral, follikulyar, lakunar angina va difteriya bilan qiyosiy tashxis",
      "Surunkali tonzillit shakllari va og‘ir tizimli asoratlar",
    ],
    sections: [
      {
        heading: "Angina turlari va difteriyadan farqi",
        paragraphs: [
          "Anginada karash odatda tanglay murtaklari chegarasidan chiqmaydi va shpatel bilan oson ko‘chadi. Difteriyada esa zich kulrang parda murtaklardan tashqariga tarqaladi, qiyin ko‘chadi va o‘rni qonaydi — bunda darhol tomoqdan surtma (BL) olinadi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "EPIDEMIOLOGIK XUSHYYORLIK",
        title: "Har qanday karashli anginada BL surtma",
        text: "Murtaklarda karash aniqlanganda difteriyani istisno qilish uchun antibiotik boshlashdan oldin burun va tomoqdan bakteriologik surtma olinadi.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "Surunkali tonzillitning eng xavfli tizimli (metatonzillyar) asoratlari qaysilar?",
        options: [
          "Revmatizm, miokardit, glomerulonefrit",
          "Katarakta va glaukoma",
          "Otomikoz va oltingugurt tiqini",
          "Sinusit va rinit",
        ],
        answer: 0,
        explain: "Beta-gemolitik streptokokk toksinlari yurak, bo‘g‘imlar va buyraklarni zararlashi mumkin.",
      },
    ],
  },
  {
    slug: "n8",
    code: "N-8",
    num: 8,
    kind: "Nazariy",
    hours: 2,
    title: "Hiqildoqning tuzilishi va vazifalari, fiziologiyasi, tekshirish usullari",
    shortTitle: "Hiqildoq anatomiyasi va tekshirish",
    independentTask: "Ovoz gigiyenasi va ovoz boylamlarini kasbiy zararlardan asrash qoidalari",
    independentHours: 1,
    assessment: "Og‘zaki savol-javob, mustaqil ish taqdimoti (referat)",
    objectives: [
      "Hiqildoqning toq (qalqonsimon, uzuksimon, hiqildoq usti) va juft tog‘aylarini bilish",
      "Hiqildoqning 3 bo‘limi va ovoz hosil bo‘lish (fonatsiya) fiziologiyasini tushuntirish",
      "Bilvosita va to‘g‘ridan-to‘g‘ri laringoskopiya asoslarini izohlash",
    ],
    plan: [
      "Hiqildoq tog‘aylari, boylamlari va mushaklari",
      "Hiqildoqning nafas olish, himoya va ovoz hosil qilish funksiyalari",
      "Laringoskopiya va ovoz gigiyenasi qoidalari",
    ],
    sections: [
      {
        heading: "Hiqildoqning 3 asosiy vazifasi",
        paragraphs: [
          "Hiqildoq IV–VI bo‘yin umurtqalari ro‘parasida joylashib, nafas olish, pastki nafas yo‘llarini yot jismlardan himoya qilish (yo‘tal refleksi) hamda ovoz boylamlari tebranishi orqali ovoz hosil qilish vazifalarini bajaradi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "BOLALAR ANATOMIYASI",
        title: "Ovoz boylami osti g‘ovak qatlami",
        text: "Yosh bolalarda ovoz boylamlari ostidagi shilliq osti qavati juda yumshoq va shishga moyil — bu o‘tkir stenozlovchi laringotraxeit (soxta krup) xavfini oshiradi.",
        tone: "amber",
      },
    ],
    quiz: [
      {
        q: "Qaysi tog‘ay yutinish paytida hiqildoq kirishini yopib, ovqatning nafas yo‘liga tushishini oldini oladi?",
        options: ["Hiqildoq usti (epiglottis)", "Uzuksimon tog‘ay", "Cho‘michsimon tog‘ay", "Burun to‘sig‘i"],
        answer: 0,
        explain: "Hiqildoq usti tog‘ayi (epiglottis) yutinishda qopqoq kabi yopiladi.",
      },
    ],
  },
  {
    slug: "a1",
    code: "A-1",
    num: 9,
    kind: "Amaliy",
    hours: 4,
    title: "Quloqning tuzilishi va vazifalari, tashqi, o‘rta va ichki quloqning tuzilishi, eshitish va muvozanat analizatorlarining fiziologiyasi",
    shortTitle: "Amaliy: Otoskopiya va quloq anatomiyasi",
    independentTask: "Otoskopiya o‘tkazish texnikasi va quloq pardasining normal ko‘rinishini o‘rganish",
    independentHours: 2,
    assessment: "Amaliy ko‘nikmani namoyish etish (otoskopiya), og‘zaki so‘rov",
    objectives: [
      "Mulyaj va jadvallarda tashqi, o‘rta va ichki quloq elementlarini ko‘rsatish",
      "Otoskopiya o‘tkazish algoritmini bexato namoyish etish",
      "Normal nog‘ora parda belgilarini (rangi, yorug‘lik konusi, bolg‘acha dastasi) baholash",
    ],
    plan: [
      "Quloq mulyajida barcha anatomik tuzilmalarni identifikatsiya qilish",
      "Otoskop va quloq voronkalarini tanlash hamda sterilizatsiya qoidalari",
      "Otoskopiya o‘tkazish bo‘yicha OSCE amaliy ko‘nikmasi",
    ],
    sections: [
      {
        heading: "Otoskopiya amaliy algoritmi",
        paragraphs: [
          "1. Bemor bilan salomlashish va muolajani tushuntirish. 2. Qo‘llarni gigiyenik yuvish va mos o‘lchamdagi steril voronka tanlash. 3. Kattalarda quloq suprasini yuqoriga-orqaga, bolalarda pastga-orqaga tortish. 4. Voronkani ehtiyotkorlik bilan kiritib, eshituv yo‘li devorlari va nog‘ora pardaning yorug‘lik konusini baholash.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "AMALIY KO‘NIKMA",
        title: "Avval sog‘lom quloq tekshiriladi",
        text: "Infeksiyani sog‘lom quloqqa o‘tkazmaslik uchun otoskopiya doimo avval shikoyatsiz (sog‘lom) quloqdan boshlanadi va har bir quloq uchun alohida voronka ishlatiladi.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "Otoskopiya tekshiruvi avval qaysi quloqdan boshlanadi?",
        options: ["Og‘riyotgan quloqdan", "Sog‘lom quloqdan", "Farqi yo‘q", "Faqat o‘ng quloqdan"],
        answer: 1,
        explain: "Avval sog‘lom quloq ko‘riladi — ham me’yorni solishtirish, ham infeksiya yuqishini oldini olish uchun.",
      },
    ],
  },
  {
    slug: "a2",
    code: "A-2",
    num: 10,
    kind: "Amaliy",
    hours: 4,
    title: "Quloq kasalliklari. Quloq kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi",
    shortTitle: "Amaliy: Quloq muolajalari va parvarish",
    independentTask: "Quloqqa dori tomizish, isituvchi kompress qo‘yish va tashqi eshituv yo‘lini yuvish algoritmi",
    independentHours: 2,
    assessment: "Hamshiralik muolajasi algoritmini bajarish, vaziyatli masala",
    objectives: [
      "Quloqqa iliq (37°C) dori tomizish texnikasini bajarish",
      "Quloqqa yarim spirtli isituvchi kompress qo‘yish ketma-ketligini o‘zlashtirish",
      "Jane shpritsi yordamida tashqi eshituv yo‘lini xavfsiz yuvish qoidalarini bilish",
    ],
    plan: [
      "Quloqqa dori tomizish algoritmi va qarshi ko‘rsatmalar",
      "Isituvchi kompressning 3 qatlami va qo‘llash qoidalari",
      "Oltingugurt tiqinida quloqni yuvish texnikasi",
    ],
    sections: [
      {
        heading: "Quloqqa dori tomizish standart algoritmi",
        paragraphs: [
          "Dori eritmasi suv hammomida tana haroratigacha (36–37°C) isitiladi — sovuq tomchi vestibulyar apparatni ta’sirlab bosh aylanishi va ko‘ngil aynishini keltirib chiqaradi. Bemor sog‘lom yonboshiga yotqiziladi, tomizilgach quloq tragusiga (ko‘zgu) yumshoq bosiladi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "HARORAT QOIDASI",
        title: "Faqat 36–37°C iliq eritma",
        text: "Quloqqa tomiziladigan tomchi ham, yuvish uchun furatsillin eritmasi ham albatta 37°C haroratda bo‘lishi shart.",
        tone: "amber",
      },
    ],
    quiz: [
      {
        q: "Quloqqa dori tomizishdan oldin eritma qaysi haroratgacha isitiladi?",
        options: ["15–20°C", "36–37°C", "45–50°C", "Isitish shart emas"],
        answer: 1,
        explain: "Tana haroratidagi (36–37°C) eritma vestibulyar reaksiyani (bosh aylanishini) oldini oladi.",
      },
    ],
  },
  {
    slug: "a3",
    code: "A-3",
    num: 11,
    kind: "Amaliy",
    hours: 4,
    title: "Burun va uning yondosh bo‘shliqlarining kasalliklari. Tashqi burun erizipeli, bo‘g‘oz ekzemasi, furunkuli, davolash va hamshiralik parvarishi",
    shortTitle: "Amaliy: Burun furunkuli va epistaksis",
    independentTask: "Burundan qon ketganda (epistaksis) shoshilinch birinchi tibbiy yordam ko‘rsatish va oldingi tamponada",
    independentHours: 2,
    assessment: "Shoshilinch yordam ko‘nikmasini baholash, rinoskopiya texnikasi",
    objectives: [
      "Burun furunkulining xavfli «o‘lim uchburchagi» asoratlarini (kavernoz sinus trombozi) tushuntirish",
      "Epistaksisda to‘g‘ri birinchi yordam ko‘rsatish (boshni oldinga egish, qanotni bosish, sovuq qo‘yish)",
      "Oldingi burun tamponadasi uchun asboblarni tayyorlash",
    ],
    plan: [
      "Tashqi burun furunkuli, saramasi (erizipel) va ekzemasida parvarish",
      "Burundan qon ketishda (epistaksis) shoshilinch hamshiralik algoritmi",
      "Oldingi rinoskopiya va oldingi tamponada texnikasi",
    ],
    sections: [
      {
        heading: "Epistaksisda shoshilinch birinchi yordam",
        paragraphs: [
          "Bemorni o‘tirg‘izib, boshini biroz OLDINGA egish kerak (orqaga tashlash taqiqlanadi — qon tomoqqa oqib aspiratsiya yoki qusishga sabab bo‘ladi!). Burun qanotlarini to‘siqqa 10–15 daqiqa bosish, qansharga sovuq muz xaltacha qo‘yish va qon bosimini o‘lchash zarur.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "SHOSHILINCH YORDAM",
        title: "Boshni orqaga tashlamang!",
        text: "Burundan qon ketganda bosh har doim OLDINGA egiladi. Burun furunkulini siqish esa kavernoz sinus trombozi va sepsis xavfi tufayli QAT’IYAN taqiqlanadi.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "Burundan qon ketganda bemorning boshi qaysi holatda bo‘lishi kerak?",
        options: ["Orqaga tashlangan", "Biroz oldinga egilgan", "Yotgan holda", "Yonboshga burilgan"],
        answer: 1,
        explain: "Boshni oldinga egish qonning halqum va nafas yo‘llariga ketishini oldini oladi.",
      },
    ],
  },
  {
    slug: "a4",
    code: "A-4",
    num: 12,
    kind: "Amaliy",
    hours: 4,
    title: "Burun va uning yondosh bo‘shliqlarining kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi",
    shortTitle: "Amaliy: Sinusitlarda hamshiralik parvarishi",
    independentTask: "Gaymorit va frontitlarda fizioterapevtik muolajalarni o‘tkazishda hamshiraning roli",
    independentHours: 1,
    assessment: "Hamshiralik parvarishi rejasini tuzish, amaliy ko‘nikma nazorati",
    objectives: [
      "Gaymorit, frontit va etmoiditda bemor parvarish rejasini tuzish",
      "Burunga tomchi tomizish va izotonik eritma bilan yuvish texnikasini ko‘rsatish",
      "Sinusitlarda fizioterapiya (UVCh, ingalyatsiya) ko‘rsatma va qarshi ko‘rsatmalarini bilish",
    ],
    plan: [
      "Sinusitlarda hamshiralik tashxisi va parvarish rejasi",
      "Burunga dori tomizish va burunni chayish texnikasi",
      "Gaymor bo‘shlig‘i punksiyasiga bemorni tayyorlash va kuzatuv",
    ],
    sections: [
      {
        heading: "Sinusitli bemorlarni parvarishlash",
        paragraphs: [
          "O‘tkir yiringli gaymoritda yuqori harorat va yiring chiqishi qiyinlashgan davrda issiq fizioterapiya (UVCh) qo‘llanilmaydi — avval burun o‘tkazuvchanligi tiklanadi va drenaj ta’minlanadi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "PARVARISH STANDARTI",
        title: "Tomchi tomizishda bosh holati",
        text: "O‘ng burun yo‘liga tomizganda bemorning boshi biroz orqaga va o‘ng yelka tomonga egiladi — shunda dori halqumga oqib ketmay, chig‘anoqlar yuzasiga tekis tarqaladi.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "Yuqori jag‘ (gaymor) bo‘shlig‘ining yallig‘lanishi nima deb ataladi?",
        options: ["Frontit", "Gaymorit", "Sfenoidit", "Etmoidit"],
        answer: 1,
        explain: "Gaymor bo‘shlig‘i yallig‘lanishi — gaymorit (maksillyar sinusit).",
      },
    ],
  },
  {
    slug: "a5",
    code: "A-5",
    num: 13,
    kind: "Amaliy",
    hours: 4,
    title: "Burun-halqum kasalliklari. Tanglay murtaklarining yallig‘lanishi – angina, surunkali tonzillitlar",
    shortTitle: "Amaliy: Anginada muolaja algoritmlari",
    independentTask: "Anginada tomoqni chayish, ingalyatsiya qilish va murtaklarga dori surtish texnikasi",
    independentHours: 1,
    assessment: "Faringoskopiya o‘tkazish, muolaja algoritmini baholash, test",
    objectives: [
      "Faringoskopiya o‘tkazish va murtaklar holatini baholash",
      "Tomoqdan bakteriologik surtma (BL) olish texnikasini bajarish",
      "Tomoqni chayish, ingalyatsiya va murtaklarga antiseptik surtish qoidalarini ko‘rsatish",
    ],
    plan: [
      "Anginali bemorda hamshiralik parvarishi (izolyatsiya, ko‘p iliq suyuqlik, parhez)",
      "Faringoskopiya va tomoqdan surtma olish algoritmi",
      "Tomoqni chayish va murtaklarga ishlov berish ko‘nikmasi",
    ],
    sections: [
      {
        heading: "Anginada mahalliy muolajalar",
        paragraphs: [
          "Tomoqni iliq antiseptik eritmalar (furatsillin, tuz-soda eritmasi) bilan ovqatdan keyin kuniga 5–6 marta chayish shilliq qavatdagi yiring va mikroblarni mexanik yuvib chiqaradi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "AMALIY QOIDA",
        title: "Tomoq chayishdan keyingi rejim",
        text: "Tomoqni chaygandan yoki murtaklarga dori surtgandan so‘ng bemorga 30 daqiqa davomida ovqat yemaslik va suv ichmaslik tushuntiriladi.",
        tone: "cyan",
      },
    ],
    quiz: [
      {
        q: "Tomoqqa antiseptik dori surtilgandan keyin bemor qancha vaqt ovqat va suv ichmasligi kerak?",
        options: ["5 daqiqa", "30 daqiqa", "3 soat", "Cheklov yo‘q"],
        answer: 1,
        explain: "Dori moddasining mahalliy ta’siri saqlanishi uchun kamida 30 daqiqa kutish tavsiya etiladi.",
      },
    ],
  },
  {
    slug: "a6",
    code: "A-6",
    num: 14,
    kind: "Amaliy",
    hours: 4,
    title: "Halqum kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi",
    shortTitle: "Amaliy: Paratonzillyar abssess va parvarish",
    independentTask: "Paratonzillyar abssessda bemorni parvarishlash va operatsiyadan keyingi kuzatuv",
    independentHours: 1,
    assessment: "Klinik keys tahlili, parvarish standartlarini bajarish",
    objectives: [
      "Paratonzillyar abssess belgilarini (bir tomonlama kuchli og‘riq, trizm, gipersalivatsiya) tanish",
      "Tonzillektomiya va abssess ochilgandan keyingi operatsiyadan keyingi kuzatuv qoidalarini bajarish",
      "Qon ketish belgilarini erta aniqlash (tez-tez yutinish, qonli tupuk)",
    ],
    plan: [
      "Paratonzillyar va halqum orti abssessida klinik kuzatuv",
      "Tonzillektomiyadan keyin bemor holati, ovqatlanishi va qon ketish nazorati",
      "Klinik keys tahlili va hamshiralik parvarishi standarti",
    ],
    sections: [
      {
        heading: "Operatsiyadan keyingi hamshiralik kuzatuvi",
        paragraphs: [
          "Tonzillektomiyadan keyin bemor dastlabki soatlarda yonboshiga yotqiziladi, og‘ziga toza sochiq beriladi va tupukni yutmasdan sochiqqa chiqarish tushuntiriladi — bu yashirin qon ketishni birinchi daqiqalardanoq aniqlash imkonini beradi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "OPERATSIYADAN KEYINGI NAZORAT",
        title: "Tez-tez yutinish — qon ketish belgisi!",
        text: "Tonzillektomiyadan keyin bemorning uxlab yotganida ham tez-tez yutinishi, pulsi tezlashishi va rangining oqarishi yashirin qon ketishdan darak beradi — darhol shifokorni chaqiring.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "Tonzillektomiyadan keyin bemorning tez-tez yutinishi nimadan darak berishi mumkin?",
        options: ["Sog‘ayishdan", "Yashirin qon ketishdan", "Oddiy uyqudan", "Ishtaha ochilishidan"],
        answer: 1,
        explain: "Tez-tez yutinish halqumdan qon oqib tushayotganining eng erta klinik belgisidir.",
      },
    ],
  },
  {
    slug: "a7",
    code: "A-7",
    num: 15,
    kind: "Amaliy",
    hours: 2,
    title: "Hiqildoqni tekshirish usullari. Hiqildoq shikastlari va yot jismlar tushganda hamshira tomonidan ko‘rsatiladigan shoshilinch tibbiy yordam",
    shortTitle: "Amaliy: Hiqildoq stenozi va traxeostoma",
    independentTask: "Hiqildoq stenozida (bo‘g‘ilishda) shoshilinch yordam ko‘rsatish va traxeostomani parvarishlash",
    independentHours: 1,
    assessment: "Yakuniy amaliy ko‘nikmalar nazorati (OSCE), vaziyatli masalalar",
    objectives: [
      "Hiqildoq stenozining 4 bosqichini (kompensatsiya, subkompensatsiya, dekompensatsiya, asfiksiya) farqlash",
      "Yot jism tushganda Geymlix usuli va shoshilinch hamshiralik yordamini qo‘llash",
      "Traxeostoma naychasini tozalash, sanatsiya qilish va teri parvarishini bajarish",
    ],
    plan: [
      "O‘tkir hiqildoq stenozi darajalari va shoshilinch yordam taktikasi",
      "Nafas yo‘llariga yot jism tushganda birinchi yordam (Geymlix usuli)",
      "Traxeostoma kanulasini parvarishlash bo‘yicha yakuniy OSCE ko‘nikmasi",
    ],
    sections: [
      {
        heading: "Traxeostoma parvarishi standarti",
        paragraphs: [
          "Traxeostomali bemorda ichki kanula muntazam ravishda olinib, steril eritmada tozalanadi, nafas yo‘li ehtiyotkorlik bilan aspiratsiya (sanatsiya) qilinadi, stoma atrofidagi teri antiseptik bilan ishlanib steril salfetka almashtiriladi va xona havosi namlanadi.",
        ],
      },
    ],
    nursingPearls: [
      {
        tag: "HAYOTIY SHOSHILINCH",
        title: "Inspirator hansirash — signal!",
        text: "Nafas olishda shovqinli stridor, bo‘yin chuqurchalarining ichkariga tortilishi va sianoz o‘tkir hiqildoq stenozi belgisidir: darhol kislorod berib, shifokor va traxeostomiya to‘plamini tayyorlang.",
        tone: "rose",
      },
    ],
    quiz: [
      {
        q: "O‘tkir hiqildoq stenozi uchun qaysi turdagi hansirash xos?",
        options: [
          "Inspirator hansirash (nafas olish qiyinlashishi)",
          "Faqat nafas chiqarish qiyinlashishi",
          "Hansirash bo‘lmaydi",
          "Faqat jismoniy mashqda",
        ],
        answer: 0,
        explain: "Hiqildoq torayishida havo kirishi qiyinlashadi — bu shovqinli inspirator hansirash (stridor) beradi.",
      },
    ],
  },
];

export const GLOSSARY: { term: string; def: string; group: string }[] = [
  { term: "Adenoidlar", def: "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi).", group: "A" },
  { term: "Angina (O‘tkir tonzillit)", def: "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi.", group: "A" },
  { term: "Anosmiya", def: "Hid bilish qobiliyatining to‘liq yo‘qolishi.", group: "A" },
  { term: "Audiometriya", def: "Eshitish o‘tkirligini maxsus asbob (audiometr) yordamida aniq o‘lchash usuli.", group: "A" },
  { term: "Bolg‘acha (Malleus)", def: "O‘rta quloqdagi nog‘ora pardaga birikkan birinchi eshitish suyakchasi.", group: "B" },
  { term: "Chig‘anoq (Cochlea)", def: "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi.", group: "C" },
  { term: "Dahliz (Vestibulum)", def: "Ichki quloq labirintining markaziy bo‘shlig‘i, muvozanat tizimining bir qismi.", group: "D" },
  { term: "Disfoniya", def: "Ovozning bo‘g‘ilishi, xirillashi yoki sifatining buzilishi.", group: "D" },
  { term: "Endolimfa", def: "Ichki quloq parda labirinti ichini to‘ldirib turuvchi maxsus suyuqlik.", group: "E" },
  { term: "Epistaksis", def: "Burundan qon ketishi (ko‘pincha Kisselbax chigalidan).", group: "E" },
  { term: "Faringit", def: "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi.", group: "F" },
  { term: "Faringoskopiya", def: "Shpatel va yorug‘lik manbai yordamida og‘iz-halqum va murtaklarni ko‘zdan kechirish usuli.", group: "F" },
  { term: "Frontit", def: "Peshona yondosh bo‘shlig‘ining yallig‘lanishi.", group: "F" },
  { term: "Gaymorit", def: "Yuqori jag‘ (gaymor) yondosh bo‘shlig‘ining o‘tkir yoki surunkali yallig‘lanishi.", group: "G" },
  { term: "Geymlix usuli", def: "Nafas yo‘llariga yot jism tushganda qorin ustiga keskin bosish orqali uni chiqarib yuborish shoshilinch usuli.", group: "G" },
  { term: "Hiqildoq (Larynx)", def: "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo.", group: "H" },
  { term: "Kamerton", def: "Havo va suyak o‘tkazuvchanligini tekshirish uchun qo‘llaniladigan tovush beruvchi asbob.", group: "K" },
  { term: "Kisselbax sohasi", def: "Burun to‘sig‘ining oldingi-pastki qismidagi mayda qon tomirlar chigali.", group: "K" },
  { term: "Kortiy a’zosi", def: "Chig‘anoq ichidagi mexanik tebranishni nerv impulsiga aylantiruvchi eshitish retseptori.", group: "K" },
  { term: "Labirintit", def: "Ichki quloq tuzilmalarining yallig‘lanishi (bosh aylanishi va eshitish pasayishi bilan kechadi).", group: "L" },
  { term: "Laringit", def: "Hiqildoq shilliq qavatining yallig‘lanishi.", group: "L" },
  { term: "Laringoskopiya", def: "Hiqildoq oynasi yoki endoskop yordamida hiqildoq va ovoz boylamlarini tekshirish usuli.", group: "L" },
  { term: "Mastoidit", def: "Chakka suyagining so‘rg‘ichsimon o‘simtasi katakchalarining yiringli yallig‘lanishi.", group: "M" },
  { term: "Nog‘ora parda", def: "Tashqi eshituv yo‘lini o‘rta quloqdan ajratib turuvchi sadafsimon-kulrang parda.", group: "N" },
  { term: "Otit", def: "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi.", group: "O" },
  { term: "Otomikoz", def: "Tashqi eshituv yo‘lining zamburug‘li zararlanishi.", group: "O" },
  { term: "Otoskopiya", def: "Otoskop yoki quloq voronkasi orqali tashqi eshituv yo‘li va nog‘ora pardani ko‘rish usuli.", group: "O" },
  { term: "Paratonzillyar abssess", def: "Tanglay murtagi atrofidagi kletchatkada yiring to‘planishi (angina asorati).", group: "P" },
  { term: "Perilimfa", def: "Suyak va parda labirint oralig‘ini to‘ldirib turuvchi suyuqlik.", group: "P" },
  { term: "Pirogov–Valdeyer halqasi", def: "Halqum kirish qismida joylashgan 6 ta murtakdan iborat limfadenoid immun halqa.", group: "P" },
  { term: "Rinit", def: "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov).", group: "R" },
  { term: "Rinne sinamasi", def: "Kamerton yordamida havo va suyak o‘tkazuvchanligini solishtirish tekshiruvi.", group: "R" },
  { term: "Rinoskopiya", def: "Burun ko‘zgusi yordamida burun bo‘shlig‘ini ko‘zdan kechirish usuli.", group: "R" },
  { term: "Sandon (Incus)", def: "Bolg‘acha va uzangi o‘rtasida joylashgan o‘rta eshitish suyakchasi.", group: "S" },
  { term: "Sinusit", def: "Burun yondosh bo‘shliqlarining yallig‘lanishi.", group: "S" },
  { term: "Stridor", def: "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin.", group: "S" },
  { term: "Surdologiya", def: "Eshitish buzilishlarini diagnostika qilish, davolash va eshitishni protezlash bilan shug‘ullanuvchi bo‘lim.", group: "S" },
  { term: "Tamponada", def: "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish.", group: "T" },
  { term: "Traxeostoma", def: "Hiqildoq stenozi va bo‘g‘ilishda nafasni tiklash uchun traxeyaga jarrohlik yo‘li bilan qo‘yilgan teshik va naycha.", group: "T" },
  { term: "Uzangi (Stapes)", def: "Inson tanasidagi eng kichik suyakcha; tebranishni oval darchaga uzatadi.", group: "U" },
  { term: "Vestibulyar apparat", def: "Ichki quloqdagi dahliz va 3 ta yarim doira kanallardan iborat muvozanat organi.", group: "V" },
  { term: "Yevstaxiy nayi", def: "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi.", group: "Y" },
];

export const EXAM_BANK: QuizItem[] = [
  ...TOPICS.flatMap((t) => t.quiz),
];

export const LITERATURE = [
  "Xasanov S. A., Qodirov Sh. K. Otorinolaringologiya: tibbiyot kollejlari va texnikumlari uchun darslik. – Toshkent.",
  "Palchun V. T., Magomedov M. M., Luchixin L. A. Otorinolaringologiya. – Moskva: GEOTAR-Media.",
  "Hamshiralik ishi asoslari va klinik parvarish standartlari. – Toshkent: O‘zR SSV, 2024.",
  "Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi: «Otorinolaringologiya» fani taqvimiy-mavzular rejasi (2026–2027).",
];
