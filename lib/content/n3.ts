import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const n3: TopicContent = {
  objectives: [
    "Quloqni tekshirish usullarini (so‘rash, ko‘rish, otoskopiya, shivir, kamerton, audiometriya, timpanometriya) izohlash",
    "Rinne va Veber sinamalari natijalariga ko‘ra konduktiv va neyrosensor eshitish pasayishini farqlash",
    "Tashqi quloq kasalliklari (oltingugurt tiqini, furunkul, diffuz otit, otomikoz) klinikasi va davosini bilish",
    "O‘tkir o‘rta otit bosqichlari, eksudativ otit, surunkali yiringli o‘rta otit (mezotimpanit, epitimpanit) va mastoidit belgilarini ajratish",
    "Ichki quloq kasalliklari: labirintit, Menyer kasalligi, neyrosensor karlik, otoskleroz haqida tushuncha berish",
    "Surdologiya asoslari, karlik darajalari, eshitish apparatlari va koxlear implantatsiyani tushuntirish",
  ],
  plan: [
    "Quloqni tekshirish usullari: anamnez, otoskopiya, shivirlab so‘zlash, kamerton, audiometriya, timpanometriya",
    "Tashqi quloq kasalliklari",
    "O‘rta quloq kasalliklari: o‘tkir va surunkali o‘rta otit, mastoidit, asoratlar",
    "Ichki quloq kasalliklari va vestibulyar buzilishlar",
    "Surdologiya, eshitish darajalari va eshitishni protezlash",
  ],
  sections: [
    {
      heading: "1. Quloqni tekshirish usullari",
      paragraphs: [
        "Tekshiruv shikoyat va anamnezdan boshlanadi: quloq og‘rig‘i, quloqdan ajralma, eshitish pasayishi, quloqda shovqin (tinnitus), bosh aylanishi, quloq bitishi, kasallikning davomiyligi, ilgari o‘tkazilgan otitlar, ototoksik dorilar (aminoglikozidlar, furosemid), shovqinli ishlab chiqarish va bosh jarohati. Bolalarda ota-ona so‘zlaridan nutq rivojlanishi, telefon yoki chaqiriqqa javob berishi aniqlanadi.",
        "Ko‘rish va paypaslash: quloq suprasi, quloq oldi va quloq orqasi sohalari (so‘rg‘ichsimon o‘simta), tragus bosilganda og‘riq (tashqi otitda kuchayadi), regional limfa tugunlari. Keyin otoskopiya o‘tkaziladi — tashqi eshituv yo‘li va nog‘ora pardani voronka yoki otoskop orqali ko‘rish. Normal nog‘ora parda sadafsimon-kulrang, yorug‘lik konusi aniq, bolg‘acha dastasi ko‘rinadi.",
        "Funksional tekshiruv usullari: shivirlab va og‘zaki nutq bilan tekshirish (6 m dan shivirni eshitish — me’yor), kamertonlar (C128 va C2048) bilan Rinne, Veber, Shvabax sinamalari, tonal chegaraviy audiometriya, timpanometriya, otoakustik emissiya, eshitish chaqirilgan potensiallari (ABR). Vestibulyar tekshirishda Romberg holati, ko‘rsatkich barmoq sinamasi, nistagm, Dix–Hallpike sinamasi, kalorik sinama qo‘llanadi.",
      ],
      bullets: [
        "Shivirlab so‘zlash: me’yorda 6 m masofadan eshitiladi",
        "Kamerton C128 — past chastotali (o‘tkazuvchanlik), C2048 — yuqori chastotali (qabul qilish)",
        "Audiometriya: me’yor 0–25 dB (125–8000 Gs)",
        "Timpanometriya: o‘rta quloq bosimi va nog‘ora parda harakatchanligini baholaydi",
        "Otoakustik emissiya: chaqaloqlar eshitish skrining asosiy usuli",
      ],
    },
    {
      heading: "2. Kamerton sinamalari va natijalarni talqin qilish",
      paragraphs: [
        "Rinne sinamasi: tebranayotgan kamerton oyoqchasi so‘rg‘ichsimon o‘simtaga (suyak o‘tkazuvchanligi), tovush yo‘qolgach esa quloq oldiga (havo o‘tkazuvchanligi) qo‘yiladi. Me’yorda havo o‘tkazuvchanligi suyak o‘tkazuvchanligidan uzoqroq davom etadi — Rinne musbat (+). Konduktiv eshitish pasayishida suyak orqali uzoqroq eshitiladi — Rinne manfiy (–). Neyrosensor pasayishda ikkala yo‘l ham qisqaradi, lekin nisbat saqlanadi (Rinne musbat).",
        "Veber sinamasi: kamerton oyoqchasi boshning o‘rta chizig‘iga (bosh tepasi yoki peshona) qo‘yiladi. Me’yorda tovush o‘rtada yoki ikkala quloqda teng eshitiladi. Konduktiv pasayishda tovush yomon eshituvchi (kasal) quloq tomon lateralizatsiya qiladi; neyrosensor pasayishda esa sog‘lom (yaxshi eshituvchi) quloq tomon.",
        "Shvabax sinamasi bemorning suyak o‘tkazuvchanligini tekshiruvchi (me’yorli odam) bilan solishtirishga asoslangan: neyrosensor pasayishda qisqaradi, konduktivda uzayadi.",
      ],
      bullets: [
        "Rinne (+): havo > suyak — me’yor yoki neyrosensor pasayish",
        "Rinne (–): suyak ≥ havo — konduktiv pasayish (tiqin, perforatsiya, otit, otoskleroz)",
        "Veber — kasal quloqqa: konduktiv; sog‘lom quloqqa: neyrosensor",
        "Shvabax: qisqargan — neyrosensor; uzaygan — konduktiv",
      ],
    },
    {
      heading: "3. Tashqi quloq kasalliklari",
      paragraphs: [
        "Oltingugurt tiqini — serumen, epiteliy va chang aralashmasining tashqi eshituv yo‘lida to‘planib, uni to‘sishi. Belgilari: quloq bitishi, eshitish pasayishi (suv kirgach yoki paxta bilan tozalagach birdan kuchayadi), o‘z ovozini quloqda eshitish, ba’zan bosh aylanishi. Davolash: yumshatuvchi tomchilar, so‘ng iliq (37°C) eritma bilan Jane shpritsi yordamida yuvish; nog‘ora parda perforatsiyasi bo‘lsa yuvish qat’iyan mumkin emas.",
        "Tashqi eshituv yo‘lining furunkuli — soch follikulasi va yog‘ bezining stafilokokkli yiringli yallig‘lanishi (faqat tog‘ayli qismda uchraydi). Belgilari: kuchli og‘riq (chaynash va tragusga bosishda kuchayadi), isitma, quloq oldi limfa tugunlari kattalashishi. Davolash: quruq issiqlik, antiseptik (borat spirtiga namlangan turunda), mahalliy va umumiy antibiotik; yiringlagach shifokor kesadi. Furunkulni siqish taqiqlanadi.",
        "Diffuz tashqi otit — eshituv yo‘li terisining tarqoq yallig‘lanishi: qichish, shish, yo‘lning torayishi, seroz-yiringli ajralma. Sabablari: suv tushishi (suzuvchilar qulog‘i), mexanik jarohat, shaxsiy gigiyena buzilishi. Otomikoz — zamburug‘li (Aspergillus, Candida) shikastlanish: qichish, to‘q (kulrang-qora) pardalar. Davolash — zamburug‘ga qarshi mahalliy vositalar, quritish.",
        "Quloq suprasining shikastlari: otogematoma (perixondral qon quyilish — jarrohlik drenaji kerak), perixondrit (tog‘ay yallig‘lanishi — yiringlashda tog‘ay nobud bo‘ladi), muzlash, kuyish. Tashqi eshituv yo‘lidagi yot jismlar (no‘xat, munchoq, hasharot) shifokor tomonidan olinadi; hasharot tushganda yuvishdan oldin yog‘li eritma tomizish mumkin.",
      ],
      bullets: [
        "Oltingugurt tiqini: yumshatish → yuvish (faqat parda butun bo‘lsa)",
        "Furunkul: tragusga bosilganda va chaynashda og‘riq — asosiy belgi",
        "Otomikoz: qichish, kulrang-qora pardalar, namlik va antibiotikdan keyin kuchayadi",
        "Quloq suprasi hematomasi — o‘z vaqtida drenajlanmasa «gul karam» quloq deformatsiyasi",
      ],
    },
    {
      heading: "4. O‘tkir o‘rta otit",
      paragraphs: [
        "O‘tkir o‘rta otit — o‘rta quloq shilliq qavatining o‘tkir yallig‘lanishi. Odatda burun-halqum infeksiyasi (gripp, rinit, adenoid, angina) Yevstaxiy nayi orqali o‘tadi. Bolalarda ko‘p uchraydi. Qo‘zg‘atuvchilar: pnevmokokk, gemofil tayoqcha, moraksella, A guruh streptokokk, viruslar.",
        "Kasallik 3 bosqichda kechadi. 1) Kataral (perforatsiyagacha) bosqichi: quloqda kuchli, pulsatsiyalanuvchi og‘riq (kechasi kuchayadi), isitma, umumiy holsizlik, eshitish pasayishi; otoskopiyada parda giperemiyalangan, bo‘rtgan, belgilari yo‘qolgan. 2) Perforativ-yiringli bosqich: parda teshilib, quloqdan yiring oqadi — og‘riq va isitma keskin pasayadi. 3) Reparativ bosqich: yiring to‘xtaydi, teshik bitadi, eshitish tiklanadi (odatda 2–3 hafta).",
        "Davolash: yotoq rejimi, og‘riq qoldiruvchi va isitma tushiruvchi vositalar, burun vazokonstriktorlari (Yevstaxiy nayi o‘tkazuvchanligini tiklash), antibiotik (amoksitsillin yoki amoksitsillin/klavulanat) shifokor ko‘rsatmasi bilan. Perforatsiyagacha spirtli tomchilar (spirt asosidagi) va isituvchi kompress shifokor ruxsati bilan qo‘llanadi; perforatsiyadan keyin spirtli tomchilar mumkin emas (ototoksik va og‘riq beradi). Yiring chiqmay, parda kuchli bo‘rtsa — parasentez (pardani kesish) bajariladi. Bolalarda og‘riq va yig‘lash, tez-tez qulog‘ini ushlash bilan namoyon bo‘ladi.",
      ],
      bullets: [
        "Kataral → perforativ-yiringli → reparativ bosqich",
        "Asosiy belgi: kechasi kuchayuvchi pulsatsion quloq og‘rig‘i va isitma",
        "Perforatsiyadan so‘ng og‘riq kamayadi, yiring oqadi",
        "Hamshira: isitma, og‘riq, quloq ajralmasi va umumiy holatni kuzatadi",
      ],
    },
    {
      heading: "5. Eksudativ (sekretor) otit va tubootit",
      paragraphs: [
        "Eksudativ otit — o‘rta quloq bo‘shlig‘ida yiringsiz (seroz yoki shilliq) suyuqlik to‘planishi. Asosiy sabab — Yevstaxiy nayi funksiyasi buzilishi: adenoidlar, surunkali rinit, allergiya. Og‘riq bo‘lmaydi yoki juda kam; bolada eshitish pasayishi, «chaqirsa javob bermaydi», televizor ovozini baland qo‘yadi, ta’lim va nutq rivojlanishi orqada qolishi mumkin. Otoskopiyada parda xira, tortilgan, suyuqlik sathi yoki pufakchalar ko‘rinadi, timpanometriyada B turi egri chiziq qayd etiladi.",
        "Davolash: sababni bartaraf etish (adenotomiya, burun nafasini tiklash), Yevstaxiy nayini puflash, fizioterapiya; samara bo‘lmasa shuntlash (timpanostomiya naychasi qo‘yish) bajariladi. Hamshira bolaning eshitishini kuzatadi, ota-onaga muddatida LOR-nazoratning ahamiyatini tushuntiradi.",
      ],
    },
    {
      heading: "6. Surunkali yiringli o‘rta otit",
      paragraphs: [
        "Nog‘ora pardada doimiy teshik va quloqdan davriy yoki doimiy yiring oqishi bilan kechadigan, 6–8 haftadan ko‘p davom etuvchi yallig‘lanish surunkali yiringli o‘rta otit hisoblanadi. Ikki shakli farqlanadi.",
        "Mezotimpanit (tubotimpanal, nisbatan xavfsiz shakl): shilliq qavat yallig‘lanadi, parda markazida teshik bo‘ladi, yiring shilliq, hidsiz, eshitish konduktiv pasayadi; asoratlar kam. Epitimpanit (epitimpano-antral, xavfli shakl): suyak yemirilishi bilan, ko‘pincha xolesteatoma (terisimon massa) bilan kechadi, teshik pardaning yuqori (Shrapnell) qismida yoki chekka bo‘ladi, yiring sassiq hidli, bosh og‘rig‘i, bosh aylanishi, yuz nervi falaji va intrakranial asoratlar xavfi yuqori. Jarrohlik (sanatsiyalovchi operatsiya) kerak.",
        "Davolash: quloqni quruq tozalash (turunda bilan), mahalliy antibiotikli (siprofloksatsin) tomchilar (ototoksik bo‘lmagan), antiseptik yuvish; mezotimpanitda xotirjam davrida timpanoplastika (pardani tiklash). Tashqi quloqqa suv tushishi (cho‘milish) epizodlarni kuchaytiradi — bemorga quloqni suvdan asrash o‘rgatiladi.",
      ],
      bullets: [
        "Mezotimpanit: markaziy teshik, shilliq hidsiz yiring, nisbatan yaxshi prognoz",
        "Epitimpanit: chekka/attik teshik, xolesteatoma, sassiq yiring — xavfli, jarrohlik zarur",
        "Xolesteatoma suyakni yemiradi, asoratlarning asosiy manbai",
      ],
    },
    {
      heading: "7. Mastoidit va otogen asoratlar",
      paragraphs: [
        "O‘tkir mastoidit — so‘rg‘ichsimon o‘simta katakchalarining yiringli yallig‘lanishi; odatda o‘tkir o‘rta otitdan 2–3 hafta keyin, davolash yetarli bo‘lmaganda rivojlanadi. Belgilari: quloq orqasida og‘riq, shish, qizarish, supra oldinga va pastga ketishi, quloqdan ko‘p yiring oqishi, isitma, intoksikatsiya, eshitish pasayishi. Rentgen yoki KT da katakchalar xiralashgan. Davolash — ko‘pincha jarrohlik (antrotomiya, mastoidotomiya) va antibiotik.",
        "Otogen asoratlar ikki guruhga bo‘linadi. Ekstrakranial: yuz nervi parezi, labirintit, bo‘yindagi abssess (Bezold). Intrakranial: otogen meningit, miya abssessi (chakka bo‘lagi, miyacha), sigmasimon sinus trombozi, sepsis. Alomatlar: kuchli bosh og‘rig‘i, qusish, ensa mushaklari qattiqligi, isitma tebranishlari, es-hush o‘zgarishi. Bu holatlar hayot uchun xavfli — shoshilinch gospitalizatsiya zarur.",
      ],
    },
    {
      heading: "8. Ichki quloq kasalliklari va vestibulyar buzilishlar",
      paragraphs: [
        "Labirintit — ichki quloq yallig‘lanishi (otogen, meningogen yoki gematogen). Belgilari: kuchli sistemali bosh aylanishi, nistagm, ko‘ngil aynishi, qusish, eshitish pasayishi, tinnitus. Bemor qimirlamay, sog‘lom quloq tomonga yotishi mumkin. Davolash statsionarda.",
        "Menyer kasalligi — endolimfatik gidropsga bog‘liq: epizodik sistemali bosh aylanishi (20 daqiqadan bir necha soatgacha), tinnitus, tebranuvchan neyrosensor eshitish pasayishi va quloqda to‘lish hissi. Hujum paytida bemor tinch yotqiziladi, ko‘ngil aynishini bartaraf etuvchi va diuretik vositalar, tuz va kofein cheklanadi.",
        "O‘tkir neyrosensor eshitish pasayishi — bir necha soat yoki 3 kun ichida eshitishning keskin pasayishi; shoshilinch holat (kortikosteroidlar, tomir ichi terapiya, bemorni 24–72 soat ichida mutaxassisga yuborish). Sabablari: virusli infeksiya, qon aylanishi buzilishi, akustik shikast. Surunkali shaklda ototoksik dorilar (gentamitsin, streptomitsin, kanamitsin, furosemid, sisplatin), kasbiy shovqin, yosh bilan bog‘liq o‘zgarishlar (presbiakuziya), akustik neyrinoma (VIII nerv o‘smasi) sabab bo‘ladi.",
        "Otoskleroz — ichki quloq suyak kapsulasi va uzangi asosi fiksatsiyasi bilan kechadigan irsiy kasallik; ko‘proq 20–40 yoshli ayollarda, homiladorlikda kuchayadi. Asta-sekin ikki tomonlama konduktiv pasayish va tinnitus; Rinne manfiy. Davo — stapedoplastika yoki eshitish apparati. BPPV (benign paroksizmal pozitsion vertigo) — bosh holati o‘zgarganda qisqa muddatli bosh aylanishi; Epley manyovri bilan davolanadi.",
      ],
      bullets: [
        "Labirintit: kuchli bosh aylanishi + nistagm + eshitish pasayishi",
        "Menyer: epizodik vertigo, tinnitus, tebranuvchan pasayish, quloq to‘liqligi",
        "O‘tkir neyrosensor pasayish — shoshilinch holat (72 soat ichida)",
        "Otoskleroz: ikki tomonlama, asta-sekin konduktiv pasayish, ayollarda ko‘p",
      ],
    },
    {
      heading: "9. Surdologiya: eshitish buzilishi darajalari va protezlash",
      paragraphs: [
        "Eshitish buzilishlari tavsifi bo‘yicha konduktiv (tovushni o‘tkazish buzilishi), neyrosensor (qabul qilish buzilishi) va aralash turlarga bo‘linadi. Darajasi tonal audiometriyada 500, 1000, 2000, 4000 Gs dagi o‘rtacha chegara bo‘yicha aniqlanadi: I daraja — 26–40 dB, II daraja — 41–55 dB, III daraja — 56–70 dB, IV daraja — 71–90 dB, 91 dB dan yuqori — karlik.",
        "Eshitishni protezlash: ko‘rsatmalar bo‘lsa eshitish apparatlari (quloq orqasi, quloq ichi, suyak o‘tkazuvchi) tanlanadi va sozlanadi. Og‘ir ikki tomonlama neyrosensor karlikda, eshitish apparati yordam bermaganda, koxlear implantatsiya o‘tkaziladi — chig‘anoqqa elektrod kiritilib, eshitish nervi to‘g‘ridan-to‘g‘ri rag‘batlantiriladi. Bolalarda imkon qadar erta (1–2 yoshgacha) implantatsiya nutq rivojlanishi uchun muhim; surdopedagogik reabilitatsiya zarur.",
        "Yangi tug‘ilgan chaqaloqlarning universal eshitish skrining (otoakustik emissiya) kar bolalarni 3 oygacha aniqlab, 6 oygacha reabilitatsiya boshlashga imkon beradi. Hamshira ota-onalarga skrining ahamiyatini tushuntiradi, eshitish apparati parvarishini (batareyalar, namlikdan saqlash, tozalash) o‘rgatadi.",
      ],
    },
  ],
  tables: [
    {
      title: "Konduktiv va neyrosensor eshitish pasayishining qiyosiy belgilari",
      head: ["Belgi", "Konduktiv", "Neyrosensor"],
      rows: [
        ["Zararlangan qism", "Tashqi va o‘rta quloq", "Chig‘anoq, VIII nerv, miya yo‘llari"],
        ["Rinne", "Manfiy (suyak ≥ havo)", "Musbat (havo > suyak), ikkala yo‘l qisqargan"],
        ["Veber", "Kasal quloqqa lateralizatsiya", "Sog‘lom quloqqa lateralizatsiya"],
        ["Shvabax", "Uzaygan", "Qisqargan"],
        ["Past tonlar", "Ko‘proq buziladi", "Saqlanadi; baland tonlar buziladi"],
        ["Tipik sabab", "Tiqin, perforatsiya, otit, otoskleroz", "Shovqin, ototoksik dori, presbiakuziya, Menyer"],
        ["Audiometriya", "Havo–suyak oralig‘i (>10–15 dB)", "Havo va suyak egri chiziqlari birga pasaygan"],
      ],
    },
    {
      title: "O‘tkir o‘rta otit bosqichlari",
      head: ["Bosqich", "Belgilar", "Otoskopik manzara", "Hamshiralik e’tibori"],
      rows: [
        ["1. Kataral (perforatsiyagacha)", "Kuchli pulsatsion og‘riq, isitma, eshitish pasayishi", "Parda giperemiyalangan, bo‘rtgan, belgilar yo‘q", "Og‘riq nazorati, harorat, shifokorni chaqirish"],
        ["2. Perforativ-yiringli", "Quloqdan yiring, og‘riq va isitma pasayadi", "Parda teshigi, pulsatsiyalanuvchi yiring", "Quloqning quruq tualeti, yiringni kuzatish"],
        ["3. Reparativ", "Yiring to‘xtaydi, eshitish tiklanadi", "Teshik bitadi, parda tiklanadi", "Nazorat audiometriya, profilaktika"],
      ],
    },
    {
      title: "Surunkali yiringli o‘rta otit shakllari",
      head: ["Belgi", "Mezotimpanit", "Epitimpanit"],
      rows: [
        ["Teshik joyi", "Pardaning markaziy qismida", "Yuqori (Shrapnell) yoki chekka"],
        ["Yiring", "Shilliq, hidsiz", "Sassiq hidli, ko‘pincha xolesteatoma bilan"],
        ["Asoratlar", "Kam", "Ko‘p (suyak yemirilishi, intrakranial)"],
        ["Davolash", "Konservativ, timpanoplastika", "Jarrohlik (sanatsiyalovchi operatsiya)"],
      ],
    },
    {
      title: "Eshitish darajalari (tonal audiometriya, o‘rtacha 500–4000 Gs)",
      head: ["Daraja", "Chegara, dB", "Nutqni idrok etish"],
      rows: [
        ["Me’yor", "0–25", "Shivir 6 m dan"],
        ["I daraja", "26–40", "Suhbat nutqi 4–6 m, shivir 1–3 m"],
        ["II daraja", "41–55", "Suhbat nutqi 2–4 m, shivir quloq oldida"],
        ["III daraja", "56–70", "Suhbat nutqi 1–2 m"],
        ["IV daraja", "71–90", "Baqirib gapirganda quloq yonida"],
        ["Karlik", "91 dan yuqori", "Nutq eshitilmaydi"],
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "4 yoshli bola ikki kundan beri isitma (38,7°C) va tunda kuchayuvchi chap quloq og‘rig‘idan yig‘laydi. Burni bitgan. Otoskopiyada chap nog‘ora parda giperemiyalangan va bo‘rtgan, belgilari yo‘q.",
      questions: [
        "Taxminiy tashxis va kasallik bosqichi?",
        "Hamshira nimalarni kuzatadi va qanday maslahat beradi?",
        "Perforatsiya yuz bergani qaysi belgilar bilan bilinadi?",
      ],
      answer:
        "O‘tkir o‘rta otit, kataral (perforatsiyagacha) bosqichi. Hamshira haroratni, og‘riq kuchini, quloqdan ajralma paydo bo‘lishini, bolaning umumiy holati va ishtahasini kuzatadi, shifokor ko‘rsatmasiga ko‘ra antipiretik, burun vazokonstriktorini (5–7 kundan oshirmay) beradi, antibiotik rejimiga rioya qilishni tushuntiradi, quloqni sovuqdan saqlaydi. Perforatsiya: quloqdan yiring oqishi bilan og‘riq va isitmaning keskin pasayishi.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "42 yoshli bemor bir tomonlama eshitish pasayishi va quloqda shovqin bilan murojaat qildi. Veber sinamasida tovush o‘ng (sog‘lom) quloqqa lateralizatsiya qiladi, Rinne — ikkala quloqda musbat.",
      questions: ["Eshitish pasayishi turi qanday?", "Qanday qo‘shimcha tekshiruv zarur?"],
      answer:
        "Chap quloqda neyrosensor eshitish pasayishi (Veber sog‘lom tomonga, Rinne musbat). Zarur: tonal audiometriya, timpanometriya, VIII nerv va miya MRT (akustik neyrinoma istisno qilish), ototoksik dori va shovqin anamnezi. O‘tkir bo‘lsa — shoshilinch.",
    },
  ],
  selfStudy: [
    "Eshitish o‘tkirligini kamertonlar bilan aniqlash usullari bo‘yicha jadval (Rinne, Veber, Shvabax) tuzing va sherigingiz bilan mashq qiling.",
    "Audiogramma namunalarini o‘rganing: konduktiv va neyrosensor pasayishni ajrating.",
    "O‘tkir o‘rta otit bosqichlari bo‘yicha bemorga tushuntirish uchun qisqa buklet (yo‘riqnoma) tayyorlang.",
    "Eshitish apparati parvarishi qoidalari bo‘yicha eslatma tuzing.",
  ],
  nursingPearls: [
    {
      tag: "OGOHLANTIRISH",
      title: "Quloqdan qon yoki likvor oqishi",
      text: "Bosh jarohatidan keyin quloqdan tiniq suyuqlik yoki qon oqsa, quloqni yuvish va tomchi tomizish QAT’IYAN taqiqlanadi — steril bog‘lam qo‘yib darhol shifokorga yetkaziladi.",
      tone: "rose",
    },
    {
      tag: "PERFORATSIYA",
      title: "Teshilgan pardada yuvish va spirtli tomchi taqiqlanadi",
      text: "Nog‘ora pardada teshik bor yoki shubha qilinsa, quloqni yuvmang va spirt asosidagi tomchi tomizmang — ototoksik va kuchli og‘riq beradi, infeksiya o‘rta quloqqa o‘tadi.",
      tone: "rose",
    },
    {
      tag: "BOLALAR",
      title: "Eshitish pasayishini o‘tkazib yubormang",
      text: "Chaqirganda javob bermaslik, televizor ovozini baland qo‘yish, nutqning kechikishi — eksudativ otit yoki karlik belgisi bo‘lishi mumkin. Bolani audiologik tekshiruvga yo‘naltiring.",
      tone: "amber",
    },
    {
      tag: "SHOSHILINCH",
      title: "Quloq orqasida shish va bosh og‘rig‘i",
      text: "Otit fonida kuchli bosh og‘rig‘i, qusish, ensa mushaklari qattiqligi yoki yuz asimmetriyasi paydo bo‘lsa — otogen asorat (meningit, yuz nervi parezi) shubhasi: darhol shifokor.",
      tone: "rose",
    },
    {
      tag: "ESHITISH APPARATI",
      title: "Apparat parvarishi",
      text: "Eshitish apparatini namlik va issiqlikdan asrang, har kuni quruq mato bilan artib, qolipchasini tozalang; kechasi batareya bo‘limini ochib qo‘ying.",
      tone: "cyan",
    },
  ],
  quiz: quiz("n3", [
    [
      "Havo va suyak o‘tkazuvchanligini solishtiruvchi asosiy kamerton sinamasi qaysi?",
      "Rinne sinamasi",
      ["Sivtsev jadvali", "Romberg sinamasi", "Mantu sinamasi"],
      "Rinne sinamasi bir quloqda havo va suyak o‘tkazuvchanligi davomiyligini solishtiradi.",
    ],
    [
      "Konduktiv eshitish pasayishida Veber sinamasida tovush qaysi tomonga lateralizatsiya qiladi?",
      "Kasal (yomon eshituvchi) quloq tomonga",
      ["Sog‘lom quloq tomonga", "Lateralizatsiya kuzatilmaydi", "Har doim chap quloqqa"],
      "Konduktiv pasayishda tovush kasal quloqqa, neyrosensorda sog‘lom quloqqa lateralizatsiya qiladi.",
    ],
    [
      "Rinne sinamasi manfiy (–) bo‘lsa, bu nimani bildiradi?",
      "Konduktiv eshitish pasayishini",
      ["Me’yorni", "Neyrosensor karlikni", "Faqat vestibulyar buzilishni"],
      "Rinne (–) da suyak o‘tkazuvchanligi havo o‘tkazuvchanligidan uzoq yoki teng — tovush o‘tkazish buzilgan.",
    ],
    [
      "Me’yorda shivirlab aytilgan so‘zlar necha metr masofadan eshitiladi?",
      "6 m",
      ["1 m", "2 m", "20 m"],
      "Sog‘lom quloq shivirni 6 m, suhbat nutqini esa 20 m dan eshitadi.",
    ],
    [
      "Nog‘ora pardada teshik (perforatsiya) bo‘lganda quloqni yuvish mumkinmi?",
      "Yo‘q, qat’iyan taqiqlanadi",
      ["Ha, sovuq suv bilan", "Ha, bosim bilan", "Ha, spirt bilan"],
      "Perforatsiyada yuvish infeksiya va eritmani o‘rta quloqqa o‘tkazib, asorat beradi.",
    ],
    [
      "Tashqi eshituv yo‘li furunkulining asosiy belgisi qaysi?",
      "Chaynashda va tragusga bosilganda og‘riq",
      ["Og‘riqsiz eshitish pasayishi", "Faqat bosh aylanishi", "Quloqda zamburug‘ pardalari"],
      "Furunkul tog‘ayli qismda joylashgani sababli chaynashda, tragus bosilganda og‘riq kuchayadi.",
    ],
    [
      "O‘tkir o‘rta otitning birinchi (kataral) bosqichi uchun qaysi belgi xos?",
      "Kechasi kuchayuvchi pulsatsion quloq og‘rig‘i va isitma",
      ["Quloqdan ko‘p yiring oqishi", "Eshitishning to‘liq tiklanishi", "Yiringning to‘xtashi"],
      "Perforatsiyagacha og‘riq kuchli, isitma yuqori; parda giperemiyalangan va bo‘rtgan.",
    ],
    [
      "O‘tkir o‘rta otitda perforatsiya yuz berganda umumiy holat qanday o‘zgaradi?",
      "Og‘riq va isitma keskin kamayadi",
      ["Og‘riq keskin kuchayadi", "Isitma 40°C gacha ko‘tariladi", "Eshitish darhol me’yorlashadi"],
      "Yiring tashqariga chiqqach bosim pasayadi — og‘riq va isitma kamayadi.",
    ],
    [
      "Bolalarda eksudativ otitning asosiy sababi qaysi?",
      "Adenoidlar va Yevstaxiy nayi funksiyasining buzilishi",
      ["Oltingugurt tiqini", "Quloq suprasi jarohati", "Faqat ichki quloq o‘smasi"],
      "Kattalashgan adenoidlar nay teshigini bekitib, o‘rta quloqda suyuqlik to‘planishiga olib keladi.",
    ],
    [
      "Surunkali yiringli o‘rta otitning xavfli shakli qaysi?",
      "Epitimpanit (xolesteatoma bilan)",
      ["Mezotimpanit", "Oltingugurt tiqini", "Diffuz tashqi otit"],
      "Epitimpanit suyakni yemirib, intrakranial asoratlarga olib kelishi mumkin — jarrohlik zarur.",
    ],
    [
      "Quloq orqasida og‘riq, shish, quloq suprasining oldinga ketishi qaysi kasallikni bildiradi?",
      "O‘tkir mastoiditni",
      ["Oltingugurt tiqinini", "Otosklerozni", "Menyer kasalligini"],
      "Bu belgilar so‘rg‘ichsimon o‘simtaning yiringli yallig‘lanishi — mastoiditga xos.",
    ],
    [
      "Menyer kasalligining klassik belgilari qaysilar?",
      "Epizodik bosh aylanishi, tinnitus, eshitish pasayishi, quloq to‘liqligi",
      ["Faqat quloq og‘rig‘i va yiring", "Burun bitishi va hidsizlik", "Faqat tomoq og‘rig‘i"],
      "Menyer kasalligi endolimfatik gidrops tufayli epizodik vertigo, shovqin va tebranuvchan eshitish pasayishi bilan kechadi.",
    ],
    [
      "O‘tkir neyrosensor eshitish pasayishida eng muhim taktik qoida qaysi?",
      "Shoshilinch davolash (72 soat ichida mutaxassisga yuborish)",
      ["Bir oy kutib ko‘rish", "Faqat quloq tomchisi bilan davolash", "Quloqni spirt bilan yuvish"],
      "O‘tkir neyrosensor pasayish shoshilinch holat: erta kortikosteroid terapiya natijani yaxshilaydi.",
    ],
    [
      "Tonal audiometriyada eshitish chegarasi 56–70 dB bo‘lsa, bu qaysi darajaga mos?",
      "III daraja eshitish pasayishi",
      ["I daraja", "Me’yor", "Karlik"],
      "I — 26–40, II — 41–55, III — 56–70, IV — 71–90 dB; 91 dB dan yuqori karlik.",
    ],
    [
      "Og‘ir ikki tomonlama neyrosensor karlikda eshitish apparati yordam bermasa, qaysi usul qo‘llanadi?",
      "Koxlear implantatsiya",
      ["Quloq isituvchi kompress", "Faqat vitamin terapiya", "Oltingugurt tiqinini yuvish"],
      "Koxlear implant chig‘anoqqa kiritilgan elektrod orqali eshitish nervini to‘g‘ridan-to‘g‘ri rag‘batlantiradi.",
    ],
  ]),
};
