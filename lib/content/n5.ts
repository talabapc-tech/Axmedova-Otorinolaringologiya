import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const n5: TopicContent = {
  objectives: [
    "Rinit tushunchasi, tasnifi va rivojlanish sabablarini (virusli, bakterial, allergik, neyrovegetativ) bilish",
    "O‘tkir rinitning 3 bosqichini va bolalardagi kechish xususiyatlarini farqlash",
    "Surunkali kataral, gipertrofik, atrofik rinitlar va ozena klinikasini taqqoslash",
    "Allergik va vazomotor rinitlarning belgilari, tasnifi (ARIA) va davolash tamoyillarini tushuntirish",
    "Medikamentoz rinit rivojlanish mexanizmi va profilaktikasini izohlash",
    "Rinitli bemorni tekshirish usullari va vazokonstriktor tomchilardan xavfsiz foydalanish qoidalarini qo‘llash",
  ],
  plan: [
    "Rinit tushunchasi va tasnifi",
    "O‘tkir rinit: etiologiyasi, 3 klinik bosqichi, bolalardagi xususiyatlari, davolash",
    "Surunkali rinitlar: kataral, gipertrofik, atrofik (ozena)",
    "Allergik va vazomotor rinitlar",
    "Medikamentoz rinit, burun to‘sig‘i qiyshayishi va burun polipozi (qisqacha)",
    "Tekshirish usullari, davolash, hamshiralik parvarishi va profilaktika",
  ],
  sections: [
    {
      heading: "1. Rinit tushunchasi va tasnifi",
      paragraphs: [
        "Rinit — burun bo‘shlig‘i shilliq qavatining yallig‘lanishi («tumov»). Bu LOR a’zolarining eng ko‘p uchraydigan kasalligi bo‘lib, ko‘pincha o‘tkir respirator virusli infeksiyaning (gripp, adenovirus, rinovirus) belgisi sifatida kuzatiladi. Rinit burun nafasini buzib, hid bilishni pasaytiradi, bosh og‘rig‘i, uyqu buzilishi va charchoqni keltirib chiqaradi, hamda yondosh bo‘shliqlar va quloqqa tarqalishi mumkin.",
        "Tasnif: oqimiga ko‘ra — o‘tkir va surunkali; sababiga ko‘ra — infeksion (virusli, bakterial), allergik, neyrovegetativ (vazomotor), dori vositalari ta’siridagi (medikamentoz), gormonal (homiladorlik), kasbiy (chang, kimyoviy moddalar). Surunkali rinitlar: kataral, gipertrofik, atrofik (oddiy va ozena), vazomotor, allergik.",
      ],
    },
    {
      heading: "2. O‘tkir rinit",
      paragraphs: [
        "O‘tkir rinit odatda virusli infeksiya fonida sovqotish, immunitet pasayishi, havoning changlanishi, burun nafasi va qon aylanishi buzilishi (adenoid, to‘siq qiyshayishi) sharoitida rivojlanadi. Keyinchalik bakterial flora (stafilokokk, pnevmokokk, gemofil tayoqcha) qo‘shiladi.",
        "Kasallik 3 bosqichda kechadi. 1-bosqich (quruq, qo‘zg‘alish, 1–2 kun): burunda qichish, quruqlik, yonish, aksirish, boshda og‘irlik, hid bilishning pasayishi, subfebril harorat; rinoskopiyada shilliq qavat giperemiyalangan, quruq. 2-bosqich (seroz ajralma, 2–3 kun): ko‘p suvsimon ajralma, burun bitishi, ko‘z yoshi oqishi, ovoz «yopiq», hid yo‘qoladi; shilliq qavat shishgan, ko‘kimtir-qizil. 3-bosqich (shilliq-yiringli ajralma, sog‘ayish, 4–10 kun): ajralma quyuqlashadi, sarg‘ish-yashil; nafas tiklanadi, kasallik o‘tadi. Umumiy davomiyligi — 7–10 kun.",
        "Chaqaloq va yosh bolalarda o‘tkir rinit og‘ir kechadi: burun yo‘llari tor bo‘lgani sababli burun bitishi emishni qiyinlashtiradi, bola bezovta, ozish, uyqu buzilishi, harorat ko‘tarilishi, otit va pnevmoniya rivojlanishi mumkin. Chaqaloqda burun nafasi faqat burun orqali bo‘lgani uchun burun bitishi hayot uchun xavfli bo‘lishi mumkin.",
        "Davolash asosan simptomatik: toza havo va namlik (40–60%), ko‘p iliq ichimlik, burunni izotonik (0,9% NaCl) yoki dengiz suvi eritmalari bilan yuvish, shifokor ko‘rsatmasi bilan qisqa kurs (5–7 kundan oshmasin) vazokonstriktor tomchilar (ksilometazolin, oksimetazolin, nafazolin) va (bolalarda yoshga mos konsentratsiya), antigistamin, isitma tushiruvchilar. Antibiotik faqat bakterial asorat bo‘lganda. Oyoq vannalari va issiq ichimlik harorat yo‘q bo‘lganda yordam beradi.",
      ],
      bullets: [
        "1-bosqich: quruq, qichish, aksirish (1–2 kun)",
        "2-bosqich: ko‘p seroz ajralma, burun bitishi (2–3 kun)",
        "3-bosqich: shilliq-yiringli ajralma, sog‘ayish (4–10 kun)",
        "Bolalarda: emishni qiyinlashtiradi, otit va pnevmoniya xavfi",
      ],
    },
    {
      heading: "3. Surunkali kataral va gipertrofik rinit",
      paragraphs: [
        "Surunkali kataral rinit — shilliq qavatning doimiy yallig‘lanishi, qon tomirlarining kengayishi bilan: burun nafasi ketma-ket yoki o‘zgarib turuvchi bitish, shilliq ajralma, yoqimsiz bosh og‘rig‘i, hid bilishning pasayishi. Sabablari: o‘tkir rinitning takrorlanishi, changli, kimyoviy zararli ish sharoiti, adenoidlar, sinusit, tishlar kasalliklari, chekish va alkogol.",
        "Gipertrofik rinit — shilliq va shilliq osti qavatning (ayniqsa pastki chig‘anoq) o‘sib kattalashishi. Burun nafasi doimiy qiyin, ajralma shilliq-yiringli, hid yo‘qoladi, ovoz «yopiq», tomoq quruqlashadi. Vazokonstriktor ta’siri qisqa. Davolash: konservativ (burunni yuvish, intranazal kortikosteroidlar) samarasiz bo‘lsa — chig‘anoqni qisman kamaytirish (vazotomiya, lazer, radiochastotali koblatsiya, ultratovush dezintegratsiyasi).",
      ],
    },
    {
      heading: "4. Atrofik rinit va ozena",
      paragraphs: [
        "Atrofik rinit — shilliq qavat, bezlar va ba’zan suyak chig‘anoqlarining ingichkalashishi, kiprikchali epiteliyning yassi epiteliyga aylanishi. Bemorlar burunda quruqlik, qaltiroq qobiq (po‘stloq) hosil bo‘lishi, hid bilishning yo‘qolishi, ba’zan burundan qon ketishidan shikoyat qiladilar. Sabablari: noqulay iqlim va kasb sharoiti, takroriy burun operatsiyalari, radioterapiya, uzoq muddatli vazokonstriktorlardan foydalanish.",
        "Ozena («sassiq tumov») — atrofik rinitning og‘ir turi bo‘lib, burun bo‘shlig‘ining keskin kengayishi, qalin sarg‘ish-yashil qobiqlar va o‘ziga xos yoqimsiz hid bilan kechadi; bemor hidni o‘zi sezmaydi. Qo‘zg‘atuvchi sifatida Klebsiella ozaenae ko‘rsatiladi. Davolash — burunni iliq izotonik eritma bilan yuvish va qobiqlarni olish, moylar (shaftoli, dengiz shirinmiya yog‘i), A va E vitaminlar, antibiotik mahalliy, ba’zan jarrohlik (chig‘anoq implantatsiyasi). Vazokonstriktorlar taqiqlanadi.",
      ],
      bullets: [
        "Atrofik rinit: quruqlik, qobiqlar, hidning yo‘qolishi",
        "Ozena: burun bo‘shlig‘i kengaygan, qalin qobiqlar, yoqimsiz hid; bemor hidni sezmaydi",
        "Davolash: yuvish, namlash, moy, vitaminlar; vazokonstriktorlar mumkin emas",
      ],
    },
    {
      heading: "5. Allergik rinit",
      paragraphs: [
        "Allergik rinit — allergen (chang, o‘simlik changi, uy kanalari, hayvon junlari, mog‘or zamburug‘lari) ta’sirida shilliq qavatda IgE vositasidagi yallig‘lanish. Klinikasi: paroksizmal aksirish, ko‘p suvsimon ajralma, burun va ko‘zlar qichishi, burun bitishi, ko‘z yoshi oqishi, ba’zan hid pasayishi. Burun shilliq qavati rangsiz (oqimtir yoki ko‘kimtir), shishgan. Burun ajralmasida eozinofillar topiladi.",
        "ARIA tasnifi bo‘yicha: kechishiga ko‘ra intermittirlovchi (haftada 4 kundan kam yoki yiliga 4 haftadan kam) va persistlovchi (4 kundan ko‘p va 4 haftadan ko‘p); og‘irligiga ko‘ra yengil, o‘rtacha-og‘ir. Mavsumiy (gul changi — bahor-yoz) va yil davomida (uy changi, kanalar, hayvonlar) shakllari farqlanadi. Teri sinamalari (prik-test) va umumiy/maxsus IgE aniqlanadi.",
        "Davolash tamoyillari: 1) allergenni bartaraf etish (eliminatsiya) — namli tozalash, yostiq va ko‘rpa chang-kanaga qarshi qoplamalar, hayvonlardan uzoqlashish; 2) farmakoterapiya — intranazal kortikosteroidlar (birinchi qatorda), 2-3 avlod antigistaminlar, leykotrien antagonistlari, burunni yuvish; vazokonstriktorlar faqat qisqa muddat; 3) allergenga xos immunoterapiya (ASIT) — uzoq muddatli samarali usul.",
      ],
      bullets: [
        "Belgilar: aksirish xurujlari, suvsimon ajralma, qichish, burun bitishi",
        "Tasnif (ARIA): intermittirlovchi / persistlovchi; yengil / o‘rtacha-og‘ir",
        "Birinchi qator — intranazal kortikosteroid + allergenni bartaraf etish",
      ],
    },
    {
      heading: "6. Vazomotor rinit",
      paragraphs: [
        "Vazomotor rinit — burun shilliq qavati tomirlari tonusining neyrovegetativ boshqaruvi buzilishi natijasida paydo bo‘ladi (allergiyasiz). Qo‘zg‘atuvchilar: harorat o‘zgarishi, o‘tkir hid, tutun, stress, endokrin o‘zgarishlar, ba’zi dorilar (antigipertenziv). Belgilari: navbatma-navbat bir yoki ikkala burun yarmining bitishi (ayniqsa yotganda yoki ertalab), suvsimon ajralma, aksirish; allergik testlar manfiy.",
        "Davolash: qo‘zg‘atuvchi omillarni cheklash, burunni yuvish, intranazal kortikosteroid va antigistamin purkagichlar, vegetativ tizimni mustahkamlash (jismoniy mashq, chiniqish). Resistent hollarda jarrohlik: chig‘anoq vazotomiyasi, krioterapiya, lazer.",
      ],
    },
    {
      heading: "7. Medikamentoz rinit, to‘siq qiyshayishi va burun polipozi",
      paragraphs: [
        "Medikamentoz rinit — vazokonstriktorlar (ksilometazolin, oksimetazolin, nafazolin) 7–10 kundan ortiq uzluksiz qo‘llanganda rivojlanadi: tomir toraytiruvchi ta’sir qisqaradi va to‘xtatganda shilliq qavat oldingidan ham ko‘proq shishadi («qaytish» hodisasi), bemor tomchisiz nafas ololmaydi. Davolash: vazokonstriktorni asta-sekin to‘xtatish, intranazal kortikosteroidlar, burunni yuvish; ba’zan qisqa kurs sistemali steroid.",
        "Burun to‘sig‘ining qiyshayishi — tug‘ma yoki jarohatdan keyin; burun nafasi buzilishi, takroriy rinit va sinusit, burundan qon ketishi, xurrak. Davolash — septoplastika. Burun polipozi — shilliq qavatning surunkali eozinofil yallig‘lanishi bilan kechuvchi shish-poliplar; burun bitishi, hid yo‘qolishi, bosh og‘rig‘i. Aspirin triadasi (polipoz + bronxial astma + aspiringa intolerantlik) alohida ahamiyatga ega. Davolash: mahalliy steroid, polipotomiya (endoskopik).",
      ],
      bullets: [
        "Vazokonstriktor: 5–7 kundan oshmasin",
        "Medikamentoz rinit: vazokonstriktorga qaramlik, «qaytish» shishi",
        "Aspirin triadasi: polipoz + bronxial astma + aspiringa intolerantlik",
      ],
    },
    {
      heading: "8. Tekshirish, davolash va parvarish",
      paragraphs: [
        "Rinitli bemorda anamnez (davomiyligi, qo‘zg‘atuvchilar, dori qo‘llash, allergik anamnez), old va orqa rinoskopiya, endoskopiya, ajralma sitologiyasi, allergologik tekshiruv, kerak bo‘lsa KT, rinomanometriya va olfaktometriya o‘tkaziladi. Bolalarda adenoidlarni istisno qilish uchun burun-halqum tekshiriladi.",
        "Hamshira burunga tomchi tomizish, purkagich qo‘llash va burunni yuvish texnikasini o‘rgatadi: tomchi tomizishdan oldin burunni tozalash, boshni biroz orqaga va tomizilayotgan tomonga egish, tomchidan keyin bosh holatini 1–2 daqiqa saqlash; purkagich uchi to‘siqqa emas, tashqi devor tomon yo‘naltiriladi. Bemorga vazokonstriktorlar muddati, burunni yengil chayqash, namlik, ko‘p ichish haqida ma’lumot beradi.",
        "Profilaktika: chiniqish, vitaminlar, yil davomida burun gigiyenasi, kasb zararlarini kamaytirish (niqob, ventilyatsiya), tamaki va changdan saqlanish, allergenlarni bartaraf etish, adenoid va tish kasalliklarini davolash.",
      ],
    },
  ],
  tables: [
    {
      title: "O‘tkir rinitning bosqichlari",
      head: ["Bosqich", "Davomiyligi", "Belgilar", "Rinoskopiya"],
      rows: [
        ["1. Quruq (qo‘zg‘alish)", "Bir necha soat – 2 kun", "Qichish, quruqlik, aksirish, bosh og‘irligi", "Shilliq qavat giperemiya, quruq"],
        ["2. Seroz ajralma", "2–3 kun", "Ko‘p suvsimon ajralma, burun bitishi, hid yo‘qoladi", "Shilliq qavat shishgan, nam"],
        ["3. Shilliq-yiringli", "4–10 kun", "Quyuq sarg‘ish ajralma, nafas tiklanadi", "Shish kamayadi, ajralma quyuq"],
      ],
    },
    {
      title: "Surunkali rinit turlarining qiyosiy tavsifi",
      head: ["Tur", "Asosiy belgi", "Shilliq qavat", "Davolash"],
      rows: [
        ["Kataral", "O‘zgarib turuvchi burun bitishi, shilliq ajralma", "Giperemiya, shish", "Yuvish, mahalliy davo, sababni bartaraf etish"],
        ["Gipertrofik", "Doimiy burun bitishi, hidning pasayishi", "Chig‘anoqlar kattalashgan, zich", "Konservativ; samarasiz bo‘lsa jarrohlik"],
        ["Atrofik / ozena", "Quruqlik, qobiqlar, hidning yo‘qolishi", "Yupqa, rangsiz; kengaygan burun bo‘shlig‘i", "Yuvish, namlash, moylar; jarrohlik"],
        ["Vazomotor", "Navbat bilan bitish, aksirish", "Ko‘kimtir, shishgan (allergiyasiz)", "Steroid purkagich, qo‘zg‘atuvchini cheklash"],
        ["Allergik", "Aksirish, qichish, suvsimon ajralma", "Rangsiz, shishgan; eozinofillar", "Allergenni bartaraf etish, steroid, antigistamin, ASIT"],
      ],
    },
    {
      title: "Vazokonstriktorlar va ularni qo‘llash qoidalari",
      head: ["Qoida", "Mazmuni", "Sababi"],
      rows: [
        ["Muddat", "5–7 kundan oshirmaslik", "Medikamentoz rinit va qaramlik xavfi"],
        ["Bolalarda", "Faqat yoshga mos past konsentratsiyada", "Zaharlanish va tomir toraytirish xavfi"],
        ["Atrofik rinit", "Qo‘llanmaydi", "Quruqlik va qobiqlarni kuchaytiradi"],
        ["Gipertoniya, yurak kasalligi", "Ehtiyotkorlik bilan, shifokor nazoratida", "Tizimli tomir toraytirish ta’siri"],
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "35 yoshli bemor 3 oydan beri har kuni vazokonstriktor tomchi (ksilometazolin) tomizadi: tomchisiz burun bitadi, tomizsa 3–4 soat yengillashadi. Burun shilliq qavati to‘q qizil, shishgan.",
      questions: ["Taxminiy tashxis?", "Davolash taktikasi?", "Hamshira bemorga qanday ma’lumot beradi?"],
      answer:
        "Medikamentoz rinit. Vazokonstriktorni bosqichma-bosqich (avval bir burun teshigida, keyin ikkinchisida) to‘xtatish, intranazal kortikosteroid, izotonik eritma bilan yuvish. Hamshira vazokonstriktorlar 5–7 kundan oshmasligi, qaramlik xavfi, «qaytish» shishi va o‘z-o‘zini davolamaslik haqida tushuntiradi.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "18 yoshli talaba har bahorda aksirish xurujlari, ko‘z qichishi, suvsimon burun ajralmasi bilan kasallanadi. Uyda mushuk bor. Harorat normal.",
      questions: ["Tashxis taxmini?", "Qanday tekshiruv va tavsiyalar kerak?"],
      answer:
        "Mavsumiy allergik rinit (gul changi) ± doimiy allergen (mushuk). Tekshiruv: teri sinamalari/IgE, burun ajralmasida eozinofillar. Tavsiya: allergenni cheklash, bahor-yoz mavsumida kortikosteroid purkagich va antigistamin, burunni yuvish; ASIT haqida allergolog bilan maslahat.",
    },
  ],
  selfStudy: [
    "Vazomotor va allergik rinitlarning zamonaviy profilaktikasi bo‘yicha 5 betlik axborot tayyorlang.",
    "Bemor uchun «Burunni to‘g‘ri yuvish va tomchi tomizish» yo‘riqnomasini (rasmli) tuzing.",
    "Atrofik rinit va ozena parvarishi bo‘yicha hamshiralik rejasi yozing.",
    "O‘tkir va surunkali rinit solishtirma jadvalini mustaqil to‘ldiring.",
  ],
  nursingPearls: [
    {
      tag: "FARMAKOPARVARISH",
      title: "Tomir toraytiruvchi tomchilar chegarasi",
      text: "Burunga tomir toraytiruvchi tomchilarni (ksilometazolin, oksimetazolin) 5–7 kundan ortiq uzluksiz qo‘llash medikamentoz rinitga olib keladi.",
      tone: "amber",
    },
    {
      tag: "TEXNIKA",
      title: "Burunga tomchi tomizish",
      text: "Tomizishdan oldin burunni tozalang, bosh holatini tomizilayotgan burun yarmi tomonga biroz egib, tomchi tomizilgach 1–2 daqiqa shu holatda qoldiring; pipetka uchi burun shilliq qavatiga tegmasin.",
      tone: "cyan",
    },
    {
      tag: "CHAQALOQLAR",
      title: "Chaqaloqda burun bitishi — xavfli",
      text: "Chaqaloqlar asosan burun orqali nafas oladi. Burun bitganda emizishdan oldin burunni izotonik eritma bilan yumshatib, yumshoq aspirator bilan tozalang; vazokonstriktorlar faqat shifokor buyrug‘i bilan.",
      tone: "rose",
    },
    {
      tag: "ALLERGIYA",
      title: "Allergenni bartaraf etish — davoning asosi",
      text: "Namli tozalash, chang yig‘adigan gilam va yumshoq o‘yinchoqlarni kamaytirish, mavsumda derazalarni yopish va burunni yuvish allergik rinit belgilarini kamaytiradi.",
      tone: "cyan",
    },
  ],
  quiz: quiz("n5", [
    [
      "Tomir toraytiruvchi burun tomchilarini uzluksiz 7–10 kundan ortiq qo‘llash qanday asorat beradi?",
      "Medikamentoz rinit",
      ["Otomikoz", "Laringospazm", "Mastoidit"],
      "Uzoq muddatli vazokonstriktorlar shilliq qavatda qaramlik va medikamentoz rinit chaqiradi.",
    ],
    [
      "O‘tkir rinitning birinchi bosqichida qaysi belgilar kuzatiladi?",
      "Burunda qichish, quruqlik, aksirish",
      ["Ko‘p yiringli ajralma", "Qon aralash ajralma", "Hid bilishning to‘liq tiklanishi"],
      "1-bosqich (quruq, qo‘zg‘alish) — qichish, quruqlik, aksirish, bosh og‘irligi.",
    ],
    [
      "O‘tkir rinitning ikkinchi bosqichi uchun xos belgi qaysi?",
      "Ko‘p suvsimon (seroz) ajralma va burun bitishi",
      ["Faqat quruqlik", "Shilliq qavat atrofiyasi", "Qalin qobiqlar va yoqimsiz hid"],
      "2-bosqichda shilliq qavat shishadi, ko‘p seroz ajralma, hid yo‘qoladi.",
    ],
    [
      "O‘tkir rinit odatda necha kun davom etadi?",
      "7–10 kun",
      ["1 kun", "1 oy", "6 oy"],
      "Uch bosqichli o‘tkir rinit umumiy hisobda 7–10 kun davom etadi.",
    ],
    [
      "Qaysi rinit turi qalin qobiqlar va o‘ziga xos yoqimsiz hid bilan kechadi?",
      "Ozena (atrofik rinitning og‘ir turi)",
      ["O‘tkir rinit", "Allergik rinit", "Vazomotor rinit"],
      "Ozenada burun bo‘shlig‘i kengaygan, qalin qobiqlar va yoqimsiz hid bor; bemor hidni sezmaydi.",
    ],
    [
      "Atrofik rinitda qaysi dori guruhi qo‘llanmaydi?",
      "Vazokonstriktorlar",
      ["Burunni yuvish eritmalari", "Namlovchi moylar", "Vitaminlar"],
      "Vazokonstriktorlar shilliq qavatni yanada quritib, qobiqlarni kuchaytiradi.",
    ],
    [
      "Allergik rinit uchun xos klinik belgi qaysi?",
      "Aksirish xurujlari, burun va ko‘zlar qichishi, suvsimon ajralma",
      ["Yiringli ajralma va yuqori isitma", "Quloqdan yiring oqishi", "Faqat burunning bir tomonlama bitishi"],
      "Allergik rinit — aksirish, qichish, suvsimon ajralma va burun bitishi bilan kechadi; ajralmada eozinofillar.",
    ],
    [
      "Allergik rinitni davolashda birinchi qator vositasi qaysi?",
      "Intranazal kortikosteroidlar va allergenni bartaraf etish",
      ["Uzoq muddatli vazokonstriktor tomchilar", "Faqat antibiotiklar", "Quloq tomchilari"],
      "Allergenni bartaraf etish va intranazal steroidlar allergik rinitni davolashning asosi.",
    ],
    [
      "Allergik rinitda ajralma sitologiyasida qaysi hujayralar ko‘paygan bo‘ladi?",
      "Eozinofillar",
      ["Neytrofillar", "Eritrotsitlar", "Trombotsitlar"],
      "Allergik yallig‘lanish uchun eozinofillar ko‘payishi xos.",
    ],
    [
      "Vazomotor rinitning allergik rinitdan farqi qaysi?",
      "Allergologik sinamalar manfiy, sabab — neyrovegetativ tomir tonusi buzilishi",
      ["Faqat bolalarda uchraydi", "Faqat yiringli ajralma bilan kechadi", "Faqat burunning o‘smasi bilan bog‘liq"],
      "Vazomotor rinitda allergen topilmaydi, qo‘zg‘atuvchi — harorat, hid, stress, vegetativ buzilish.",
    ],
    [
      "Burun polipozi, bronxial astma va aspiringa intolerantlik birgalikda qanday nomlanadi?",
      "Aspirin triadasi",
      ["Sharko triadasi", "Menyer triadasi", "Fallo tetradasi"],
      "Aspirin triadasi (Vidal–Samter) — polipoz + bronxial astma + aspiringa intolerantlik.",
    ],
    [
      "Chaqaloqlarda burun bitishi nima uchun ayniqsa xavfli?",
      "Chaqaloqlar asosan burun orqali nafas oladi, emish qiyinlashadi",
      ["Ularda burun bo‘shlig‘i yo‘q", "Ularda faqat og‘iz orqali nafas olish yaxshi rivojlangan", "Burun bitishi hech qanday xavf tug‘dirmaydi"],
      "Chaqaloq burun orqali nafas oladi; burun bitishi emishni va nafasni buzadi.",
    ],
    [
      "Medikamentoz rinitni davolashda nima qilinadi?",
      "Vazokonstriktorni asta-sekin to‘xtatib, intranazal steroid va yuvish qo‘llanadi",
      ["Vazokonstriktor dozasi oshiriladi", "Faqat antibiotik beriladi", "Burun yuvish taqiqlanadi"],
      "Vazokonstriktordan voz kechish va mahalliy steroidlar bilan shilliq qavat tiklanadi.",
    ],
    [
      "Burunga tomchi tomizishda hamshira bemor boshini qanday holatga keltiradi?",
      "Tomizilayotgan burun yarmi tomonga biroz egilgan holatda",
      ["Qattiq orqaga tashlangan, tomoqqa oqishi uchun", "Oldinga qattiq egilgan", "Bosh holatining ahamiyati yo‘q"],
      "Bosh biroz egiladi — tomchi chig‘anoqlar yuzasiga tekis tarqaladi va tomoqqa oqib ketmaydi.",
    ],
    [
      "Burun to‘sig‘i qiyshayishi sababli doimiy burun bitishida qaysi davo usuli qo‘llanadi?",
      "Septoplastika (jarrohlik)",
      ["Faqat quloq tomchilari", "Faqat vitamin D", "Tonzillektomiya"],
      "Sezilarli to‘siq qiyshayishida burun nafasini tiklash uchun septoplastika bajariladi.",
    ],
  ]),
};
