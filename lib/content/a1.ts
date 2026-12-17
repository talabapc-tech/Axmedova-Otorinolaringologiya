import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a1: TopicContent = {
  objectives: [
    "Mulyaj, jadval va rasmlarda tashqi, o‘rta va ichki quloq elementlarini ko‘rsatish va nomlash",
    "Otoskop va quloq voronkalarini tanlash, tayyorlash, dezinfeksiya va sterilizatsiya qilish",
    "Otoskopiya o‘tkazish algoritmini bexato bajarish (kattalar va bolalarda)",
    "Normal nog‘ora parda belgilarini (rang, yorug‘lik konusi, bolg‘acha dastasi, kvadrantlar) baholash va patologik o‘zgarishlarni aniqlash",
    "Shivirlab so‘zlash va kamerton sinamalarini (Rinne, Veber) bajarish va natijani talqin qilish",
    "Tekshiruv natijalarini hujjatlashtirish, bemorga ma’lumot berish va infeksiya xavfsizligini ta’minlash",
  ],
  plan: [
    "Quloq anatomiyasini mulyajda takrorlash: tuzilmalarni identifikatsiya qilish",
    "Ish joyini tayyorlash, asboblar tanlash, shaxsiy himoya va sterilizatsiya",
    "Otoskopiya o‘tkazish texnikasi (kattalar va bolalarda)",
    "Nog‘ora pardaning normal va patologik ko‘rinishi",
    "Eshitish funksiyasini tekshirish: shivir va kamerton sinamalari",
    "OSCE amaliy ko‘nikma nazorati va hujjatlashtirish",
  ],
  sections: [
    {
      heading: "1. Mashg‘ulot maqsadi va tayyorgarlik",
      paragraphs: [
        "Amaliy mashg‘ulotda talaba quloq anatomiyasini nazariy bilimdan klinik ko‘nikmaga aylantiradi. Asosiy ko‘nikmalar: mulyajda tuzilmalarni ko‘rsatish, otoskopiya, eshitish funksiyasini oddiy usullar bilan baholash va natijani yozish. Ushbu ko‘nikmalar poliklinika va statsionarda hamshiraning kundalik ishida zarur: bemorni LOR-shifokor ko‘rigiga tayyorlash, bolalar eshitish skrining, patronaj kuzatuvlari.",
        "Mashg‘ulot boshida talaba tashqi va o‘rta quloq tuzilmalarini (quloq suprasi, tragus, antitragus, burama, tashqi eshituv yo‘li, nog‘ora parda, bolg‘acha dastasi, yorug‘lik konusi, suyakchalar, Yevstaxiy nayi, so‘rg‘ichsimon o‘simta, chig‘anoq, yarim doira kanallar) mulyaj va jadvalda ko‘rsatadi. Har bir tuzilma lotincha va o‘zbekcha nomlari bilan aytiladi.",
      ],
    },
    {
      heading: "2. Ish joyi, asboblar va infeksiya xavfsizligi",
      paragraphs: [
        "Otoskopiya uchun kerak bo‘ladi: otoskop (yoki peshona reflektori bilan quloq voronkasi), turli o‘lchamdagi bir martalik yoki sterilizatsiya qilingan voronkalar (kichik — bolalar, katta — kattalar), qo‘l chiroq yoki yoritgich, kamerton (C128), bir martalik salfetka va qo‘lqop, dezinfeksiya eritmasi, tibbiy hujjatlar (ambulator karta), tibbiy chiqindi konteyneri.",
        "Voronka o‘lchami eshituv yo‘lining diametriga mos tanlanadi: eng kattasi, lekin og‘riq bermaydigani. Har bir bemor uchun alohida (bir martalik) voronka ishlatiladi. Qayta ishlatiladiganlar foydalanishdan keyin dezinfeksiyalanadi, yuviladi, quritiladi va sterilizatsiya qilinadi. Hamshira ishdan oldin va keyin qo‘llarni gigiyenik usulda yuvadi (kamida 30 soniya), qo‘lqop va zarur bo‘lsa niqob kiyadi.",
      ],
      bullets: [
        "Voronka — mos o‘lcham, har bir quloq uchun alohida",
        "Qo‘l gigienasi — muolajadan oldin va keyin",
        "Ishlatilgan bir martalik voronka — tibbiy chiqindi konteyneriga",
      ],
    },
    {
      heading: "3. Otoskopiya texnikasi",
      paragraphs: [
        "Otoskopiya — tashqi eshituv yo‘li va nog‘ora pardani ko‘rish usuli. Bemor stulda yon holatda o‘tiradi, tekshiriladigan quloq tekshiruvchiga qarab turadi, bosh biroz qarama-qarshi tomonga og‘diriladi. Otoskop o‘ng yoki chap qo‘lda qalam kabi ushlanadi; ikkinchi qo‘l bilan quloq suprasi tortiladi, qo‘lning kichik barmog‘i bemor yuziga tayanib turadi — bemor boshini siljitsa, asbob chuqur kirib ketmaydi.",
        "Kattalarda supra yuqoriga va orqaga tortiladi (S-simon yo‘lni to‘g‘rilash uchun). Bolalarda 3 yoshgacha supra pastga va orqaga tortiladi. Avval tashqi eshituv yo‘li terisi (qizarish, shish, ajralma, oltingugurt, yot jism, furunkul, zamburug‘li karash) ko‘riladi, so‘ng voronka ehtiyotkorlik bilan yo‘lning faqat tog‘ayli qismigacha kiritiladi — suyakli qismga bosim og‘riq beradi. Nog‘ora parda: rangi, yorug‘lik konusi, bolg‘acha dastasi va kalta o‘simtasi, teshik yoki chandiqlar, suyuqlik, tortilish yoki bo‘rtish baholanadi.",
        "Tekshiruv avval sog‘lom quloqdan boshlanadi — norma bilan solishtirish va infeksiyani sog‘lom quloqqa o‘tkazmaslik uchun; har bir quloq uchun alohida voronka ishlatiladi. Natija yozma qayd etiladi.",
      ],
      bullets: [
        "Kattalarda supra — yuqoriga va orqaga; 3 yoshgacha bolalarda — pastga va orqaga",
        "Voronka faqat tog‘ayli qismigacha kiritiladi",
        "Avval sog‘lom quloq, har bir quloq uchun alohida voronka",
        "Bemorni og‘riq va noqulaylik haqida ogohlantiring, bosh harakatsiz bo‘lsin",
      ],
    },
    {
      heading: "4. Nog‘ora pardaning normal va patologik ko‘rinishi",
      paragraphs: [
        "Normal nog‘ora parda: sadafsimon-kulrang, yarim shaffof, tekis, yorug‘lik konusi old-pastki kvadrantda aniq (o‘ng quloqda soat 5, chap quloqda soat 7 yo‘nalishda). Bolg‘acha dastasi — pardaga o‘rnashgan oq chiziq (yuqoridan pastga va orqaga), kalta o‘simtasi — yuqori uchida nuqtasimon bo‘rtma. Pars flaccida yuqorida kichik pushti sohada.",
        "Patologik o‘zgarishlar: giperemiya (o‘tkir otit), bo‘rtgan va yorug‘lik konusi yo‘qolgan parda (kataral otit — bosqich 1); markaziy yoki chekka teshik va yiringli ajralma (perforativ-yiringli o‘rta otit); tortilgan parda, qisqargan konus, bolg‘acha dastasi aniq («retraktsiya») — Yevstaxiy nayi buzilishi; to‘q sariq suyuqlik sathi yoki havo pufakchalari — eksudativ otit; oqish-g‘ovak tuzilmalar — timpanoskleroz (chandiqlar); pars flaccida da teshik va oq massalar — xolesteatoma shubhasi; tashqi eshituv yo‘lida qizarish, shish, ajralma — tashqi otit; oltingugurt tiqini pardani ko‘rishga imkon bermaydi.",
      ],
    },
    {
      heading: "5. Eshitish funksiyasini oddiy usullar bilan tekshirish",
      paragraphs: [
        "Shivirlab so‘zlash: bemorga qulog‘i tekshirilmayotgan tomondan boshqa shovqin bo‘lmasligi (tragusni barmoq bilan yopib turish yoki sherik bilan tekshirish), bemor tekshiruvchiga yon tomoni bilan turadi, ko‘zlari yumuq yoki teskari qarab turadi. Tekshiruvchi nafas chiqargandan keyingi qolgan havo bilan 2 xonali sonlarni (masalan, 21, 35, 66...) shivirlab aytadi; bemor takrorlaydi. Me’yor: shivir 6 m dan eshitiladi. Past tovushli (masalan, «bu», «nur») va baland tovushli (masalan, «chi», «sich») so‘zlar ajratib tekshiriladi.",
        "Kamerton sinamalari: C128 kamerton tirsakka yoki tizzaga urib tebratiladi. Rinne sinamasida oyoqcha so‘rg‘ichsimon o‘simtaga, tovush yo‘qolishi bilan quloq oldiga  qo‘yiladi. Veber sinamasida kamerton bosh tepasiga yoki peshonaning o‘rta chizig‘iga qo‘yiladi. Natijalar talqin qilinadi: Rinne (+) va Veber o‘rtada — me’yor; Rinne (–) va Veber kasal quloqqa — konduktiv; Rinne (+) va Veber sog‘lom quloqqa — neyrosensor pasayish.",
        "Audiometriya va timpanometriya bilan tanishish: audiogramma o‘qiladi (havo va suyak chiziqlari), me’yor 0–25 dB chegarasi; timpanometriyada A, B (suyuqlik, bekilish), C (manfiy bosim) egri chiziqlari farqlanadi.",
      ],
      bullets: [
        "Shivirlab: 6 m dan eshitish — me’yor; masofani kamaytirib baholang",
        "Kamerton C128: Rinne va Veber albatta birga talqin qilinadi",
        "Timpanometriya: A — me’yor, B — suyuqlik/teshik, C — manfiy bosim",
      ],
    },
    {
      heading: "6. Bolalar va maxsus holatlarda tekshirish",
      paragraphs: [
        "Bola ota-ona yoki hamshira tizzasida o‘tiradi: bola yonma-yon bo‘lib, qo‘l va oyoqlari mahkam, boshi bir qo‘l bilan yengil fiksatsiya qilinadi. Tushuntirish bolaning yoshiga mos bo‘lishi, bola qo‘rqmasligi uchun avval o‘yinchoq asbobda ko‘rsatish samara beradi. Kichik bolalarda supra pastga va orqaga tortiladi, voronka kichik tanlanadi. Chaqaloqda eshitish skrining otoakustik emissiya bilan o‘tkaziladi.",
        "Keksa bemorlarda eshituv yo‘li torayishi va oltingugurt quruqligi uchraydi; bemor bilan muloqotda sekin va aniq gapirish kerak. Hushsiz yoki harakatsiz bemorlarda ham tekshiruv yon holatda amalga oshiriladi.",
      ],
    },
    {
      heading: "7. Hujjatlashtirish va tez-tez uchraydigan xatolar",
      paragraphs: [
        "Natija qayd etiladi: sana, bemor ma’lumoti, shikoyat, otoskopiya natijasi (o‘ng/chap quloq: tashqi eshituv yo‘li, nog‘ora parda holati), shivir masofasi, kamerton sinamalari natijalari, xulosa va tavsiya. Tibbiy hujjat aniq va o‘qiladigan bo‘lishi, o‘ng quloq «AD», chap quloq «AS» kabi belgilanishi lozim.",
        "Tez-tez xatolar: voronkani chuqur kiritish; supra noto‘g‘ri tortish; bir voronkani ikkala quloqqa ishlatish; kichik o‘lchamli voronka tufayli ko‘rinishning yomonligi; bemor boshini mahkamlamaslik; noto‘g‘ri yoritish; oltingugurt tiqini bor holda pardani «normal» deb yozish; kamerton sinamasida kamertonni noto‘g‘ri ushlash (oyoqchasi emas, shoxlari yopilgan holda).",
      ],
    },
  ],
  algorithms: [
    {
      title: "Otoskopiya o‘tkazish algoritmi (OSCE chek-list)",
      steps: [
        "Qo‘llarni gigiyenik usulda yuving, qo‘lqop kiying; asboblarni tekshiring (otoskop yorug‘lik, voronkalar).",
        "Bemor bilan salomlashing, ismini aniqlang, muolajaning maqsadi va borishini tushuntiring, rozilikni oling.",
        "Bemorni qulay o‘tqazing, tekshiriladigan quloq sizga qaragan, boshi sal qarama-qarshi tomonga egilgan holda; oldin sog‘lom quloqni tekshirishni rejalashtiring.",
        "Mos o‘lchamdagi toza (bir martalik) voronkani otoskopga o‘rnating.",
        "Otoskopni qalamdek ushlang, kichik barmoq bilan bemor yuziga tayaning.",
        "Ikkinchi qo‘l bilan quloq suprasini tortib eshituv yo‘lini to‘g‘rilang: kattalarda yuqoriga-orqaga, 3 yoshgacha bolalarda pastga-orqaga.",
        "Voronkani ko‘rish ostida tog‘ayli qismigacha ehtiyotkorlik bilan kiriting.",
        "Eshituv yo‘li terisini baholang: rangi, shish, ajralma, oltingugurt, yot jism.",
        "Nog‘ora pardani baholang: rangi, yorug‘lik konusi, bolg‘acha dastasi, kvadrantlar, teshik/bo‘rtma/tortilish.",
        "Otoskopni ehtiyotkorlik bilan chiqaring; ikkinchi quloqni yangi voronka bilan xuddi shunday tekshiring.",
        "Voronkani utilizatsiya qiling yoki dezinfeksiyaga yuboring; qo‘llarni yuving.",
        "Natijani hujjatlashtiring va bemorga tushuntiring, zarur bo‘lsa shifokorga yuboring.",
      ],
      note: "Muolaja davomida bemor og‘riq sezsa, tekshiruvni to‘xtating va voronka o‘lchami, bosimni qayta ko‘rib chiqing.",
    },
    {
      title: "Kamerton sinamalari (Rinne va Veber) algoritmi",
      steps: [
        "Bemorga sinamaning maqsadini tushuntiring, tinch xona ta’minlang.",
        "Kamerton C128 ni tirsak yoki tizza ustiga yengil urib tebrating (qo‘l bilan tebranish so‘ndirilmasin).",
        "Rinne: oyoqchani so‘rg‘ichsimon o‘simtaga qo‘ying; bemor tovush yo‘qolishini bildirgach, kamertonni quloq oldiga (kanal yonida) olib keling.",
        "Agar bemor quloq oldida yana eshitsa — Rinne (+), eshitmasa — (–).",
        "Veber: tebrangan kamertonni bosh tepasiga (yoki peshonaning o‘rta chizig‘iga) qo‘ying; bemordan tovush qaysi quloqda baland ekanini so‘rang.",
        "Natijani talqin qiling: konduktiv yoki neyrosensor; hujjatlashtiring.",
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "Poliklinikaga 25 yoshli bemor chap quloqda bitish va eshitish pasayishi bilan kelgan. Otoskopiyada o‘ng quloq normal; chap quloqda eshituv yo‘li to‘liq jigarrang massa bilan to‘lgan, pardani ko‘rib bo‘lmaydi. Rinne chapda (–), Veber chapga lateralizatsiya qiladi.",
      questions: [
        "Eshitish pasayishi turi?",
        "Nima uchun pardani baholash imkonsiz?",
        "Hamshira keyingi qadam sifatida nimani tavsiya etadi?",
      ],
      answer:
        "Konduktiv eshitish pasayishi (oltingugurt tiqini). Massa pardani yopib turibdi. Qadamlar: shifokor ko‘rsatmasi bilan yumshatuvchi tomchilar, so‘ng iliq (37°C) eritma bilan yuvish (parda butunligi tasdiqlangandan keyin), qayta otoskopiya va eshitishni tekshirish; bemorga quloqni paxta cho‘p bilan tozalamaslik tushuntiriladi.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "2 yoshli bola ota-onasi bilan kelgan: 2 kundan beri burni oqadi, quloqlarini ushlab yig‘laydi, harorat 38,3°C. Hamshira otoskopiya uchun supra yuqoriga tortdi, bola yig‘lab chiranmoqda.",
      questions: ["Texnikada qanday xato bor?", "Otoskopiyada nimani ko‘rishni kutish mumkin?"],
      answer:
        "Supra pastga va orqaga tortilishi kerak; bola ota-ona tizzasida mahkam fiksatsiya qilinadi, mos kichik voronka tanlanadi. O‘tkir o‘rta otit bo‘lsa pardada giperemiya, bo‘rtish, yorug‘lik konusi yo‘qolishi kuzatiladi.",
    },
  ],
  selfStudy: [
    "Otoskopiya texnikasi va nog‘ora pardaning normal ko‘rinishini o‘rganing: rasmli albom (normal, otit, perforatsiya, eksudat) tuzing.",
    "Sherigingiz bilan juft bo‘lib otoskopiya algoritmini mashq qiling (mulyajda), bir-biringizga chek-list orqali baho bering.",
    "Shivir va kamerton sinamalari natijalarini yozish uchun namuna protokol tayyorlang.",
    "Bolalar eshitish skrining (otoakustik emissiya) bo‘yicha qisqa axborot tayyorlang.",
  ],
  nursingPearls: [
    {
      tag: "AMALIY KO‘NIKMA",
      title: "Avval sog‘lom quloq tekshiriladi",
      text: "Infeksiyani sog‘lom quloqqa o‘tkazmaslik uchun otoskopiya doimo avval shikoyatsiz (sog‘lom) quloqdan boshlanadi va har bir quloq uchun alohida voronka ishlatiladi.",
      tone: "cyan",
    },
    {
      tag: "TEXNIKA",
      title: "Kichik barmoq tayanchi",
      text: "Otoskopni ushlagan qo‘lingizning kichik barmog‘ini bemor yuziga tayang: bemor boshini harakatlantirsa ham voronka chuqurga kirib ketmaydi.",
      tone: "cyan",
    },
    {
      tag: "BOLALAR",
      title: "Supra pastga-orqaga",
      text: "3 yoshgacha bolalarda supra pastga va orqaga tortiladi; bola yig‘lasa pardasi qizarishi mumkin — bu o‘tkir otit bilan adashtirilmasligi uchun yig‘lashdan keyin qayta ko‘ring.",
      tone: "amber",
    },
    {
      tag: "XAVFSIZLIK",
      title: "Og‘riq — to‘xtash signali",
      text: "Bemor og‘riq sezsa yoki bosh aylansa, tekshiruvni to‘xtating; tashqi eshituv yo‘lining suyakli qismi juda sezgir.",
      tone: "rose",
    },
  ],
  quiz: quiz("a1", [
    [
      "Otoskopiya tekshiruvi avval qaysi quloqdan boshlanadi?",
      "Sog‘lom quloqdan",
      ["Og‘riyotgan quloqdan", "Farqi yo‘q", "Faqat o‘ng quloqdan"],
      "Avval sog‘lom quloq ko‘riladi — ham me’yorni solishtirish, ham infeksiya yuqishini oldini olish uchun.",
    ],
    [
      "Kattalarda otoskopiyada quloq suprasi qaysi tomonga tortiladi?",
      "Yuqoriga va orqaga",
      ["Pastga va oldinga", "Pastga va orqaga", "Faqat oldinga"],
      "Kattalarda S-simon yo‘lni to‘g‘rilash uchun supra yuqoriga-orqaga tortiladi.",
    ],
    [
      "3 yoshgacha bolada otoskopiya paytida quloq suprasi qanday tortiladi?",
      "Pastga va orqaga",
      ["Yuqoriga va orqaga", "Yuqoriga va oldinga", "Tortilmaydi"],
      "Bolalarda eshituv yo‘li boshqa yo‘nalishda, shuning uchun supra pastga-orqaga tortiladi.",
    ],
    [
      "Otoskop voronkasi tashqi eshituv yo‘lining qaysi qismigacha kiritiladi?",
      "Faqat tog‘ayli qismigacha",
      ["Nog‘ora pardagacha deyarli tegguncha", "Suyakli qismning oxirigacha kuch bilan", "Kiritilmaydi, faqat tashqaridan qaraladi"],
      "Suyakli qism terisi yupqa va sezgir — voronkani chuqur kiritish og‘riq beradi.",
    ],
    [
      "Normal nog‘ora pardaning rangi qanday?",
      "Sadafsimon-kulrang",
      ["Yorqin qizil", "To‘q jigarrang", "Qora"],
      "Normal parda yarim shaffof, sadafsimon-kulrang.",
    ],
    [
      "Yorug‘lik konusi o‘ng quloqda qaysi yo‘nalishda ko‘rinadi?",
      "Old-pastki kvadrantda soat 5 yo‘nalishida",
      ["Yuqori kvadrantda soat 12 da", "Orqa-yuqori kvadrantda soat 8 da", "Ko‘rinmaydi"],
      "Yorug‘lik konusi o‘ng quloqda soat 5, chap quloqda 7 yo‘nalishida old-pastki kvadrantda.",
    ],
    [
      "Parda giperemiyalangan, bo‘rtgan, yorug‘lik konusi yo‘q — bu qaysi holatga xos?",
      "O‘tkir o‘rta otitning kataral bosqichiga",
      ["Normal holatga", "Oltingugurt tiqiniga", "Otosklerozga"],
      "Giperemiya, bo‘rtish va konusning yo‘qolishi o‘tkir o‘rta otit boshlanishida kuzatiladi.",
    ],
    [
      "Pardaning tortilgan (retraktsiya), konusi qisqargan ko‘rinishi nimani bildiradi?",
      "Yevstaxiy nayi funksiyasi buzilgan, o‘rta quloqda manfiy bosim",
      ["Nog‘ora parda teshilgan", "Tashqi quloq furunkuli", "Oltingugurt tiqini"],
      "Nay o‘tkazuvchanligi buzilganda o‘rta quloqda manfiy bosim hosil bo‘lib, parda ichkariga tortiladi.",
    ],
    [
      "Pars flaccida da teshik va oq massalar (shubha) qaysi kasallikni ko‘rsatishi mumkin?",
      "Xolesteatomani",
      ["Oddiy oltingugurt tiqinini", "Tashqi quloq otomikozini faqat", "Rinitni"],
      "Pars flaccida teshigi va oq epitelial massa xolesteatoma belgisi bo‘lishi mumkin — shifokor ko‘rigi zarur.",
    ],
    [
      "Rinne sinamasida kamerton oyoqchasi boshida qayerga qo‘yiladi?",
      "So‘rg‘ichsimon o‘simtaga, so‘ng quloq oldiga",
      ["Peshonaga", "Iyakka", "Burun uchiga"],
      "Rinne: avval suyak (so‘rg‘ichsimon o‘simta), keyin havo (quloq oldi) o‘tkazuvchanligi solishtiriladi.",
    ],
    [
      "Veber sinamasida kamerton qayerga qo‘yiladi?",
      "Bosh tepasi yoki peshonaning o‘rta chizig‘iga",
      ["Faqat chap quloq orqasiga", "Tilga", "Bo‘yinga"],
      "Veber sinamasi bosh o‘rta chizig‘ida o‘tkaziladi, tovush lateralizatsiyasi baholanadi.",
    ],
    [
      "Veber sinamasida tovush kasal quloqqa lateralizatsiya qilsa, bu qaysi turga xos?",
      "Konduktiv eshitish pasayishi",
      ["Neyrosensor pasayish", "Me’yor", "Vestibulyar buzilish"],
      "Konduktiv pasayishda tovush yomon eshituvchi quloqqa lateralizatsiya qiladi.",
    ],
    [
      "Me’yorda shivirlab aytilgan so‘z necha metrdan eshitiladi?",
      "6 m",
      ["1 m", "2 m", "30 m"],
      "Sog‘lom eshitishda shivir 6 m masofadan eshitiladi.",
    ],
    [
      "Otoskopiyada bolani tekshirishda eng to‘g‘ri yondashuv qaysi?",
      "Bolani ota-ona tizzasida mahkam, ammo yumshoq ushlab, tushuntirish bilan",
      ["Bolani yolg‘iz qoldirib majburlash", "Qo‘rqitish orqali bo‘ysundirish", "Tekshiruvni qo‘l bilan boshni siqib o‘tkazish"],
      "Ota-ona yordamida yumshoq fiksatsiya va bolaga mos tushuntirish xavfsizlikni va hamkorlikni oshiradi.",
    ],
    [
      "Bir martalik voronkani ishlatgandan so‘ng nima qilinadi?",
      "Tibbiy chiqindi konteyneriga tashlanadi",
      ["Keyingi bemorga ishlatiladi", "Oddiy axlat savatiga tashlanadi", "Sovunli suv bilan yuvilib qayta ishlatiladi"],
      "Bir martalik voronkalar tibbiy chiqindi sifatida utilizatsiya qilinadi.",
    ],
    [
      "Otoskopiya paytida bemor kuchli og‘riq sezsa, hamshira nima qiladi?",
      "Tekshiruvni to‘xtatadi va sababni (voronka o‘lchami, bosim, yallig‘lanish) aniqlaydi",
      ["Voronkani yanada chuqur kiritadi", "Bemorni jim turishga majburlaydi", "Muolajani tezroq tugatadi"],
      "Og‘riq — to‘xtash signali; yallig‘lanish (furunkul, otit) yoki noto‘g‘ri texnika bo‘lishi mumkin.",
    ],
    [
      "Kamerton sinamasida Rinne (+) va Veber sog‘lom quloqqa lateralizatsiya — bu qaysi turga xos?",
      "Neyrosensor eshitish pasayishi",
      ["Konduktiv pasayish", "Me’yor", "Faqat oltingugurt tiqini"],
      "Neyrosensor pasayishda Rinne musbat (nisbat saqlangan), Veber sog‘lom quloqqa.",
    ],
    [
      "Timpanometriyada B turi egri chiziq nimani ko‘rsatadi?",
      "O‘rta quloqda suyuqlik yoki pardaning harakatsizligini",
      ["Me’yorni", "Manfiy bosimni", "Faqat vestibulyar buzilishni"],
      "B turi — yassi egri chiziq: suyuqlik, parda teshigi yoki harakatsizlik.",
    ],
    [
      "Tibbiy hujjatda o‘ng va chap quloq qanday belgilanadi?",
      "AD — o‘ng quloq, AS — chap quloq",
      ["AS — o‘ng, AD — chap", "Faqat «quloq» deb yoziladi", "Belgilash shart emas"],
      "Xalqaro qisqartma: AD (auris dextra) — o‘ng, AS (auris sinistra) — chap quloq.",
    ],
    [
      "Otoskopiyada oltingugurt tiqini pardani to‘liq yopib turgan bo‘lsa, hamshira nima qiladi?",
      "Pardani «normal» deb yozmaydi, tiqinni shifokor ko‘rsatmasi bilan yumshatib olib tashlashni tavsiya etadi",
      ["Tiqinni o‘tkir zond bilan tezda olib tashlaydi", "Pardani «normal» deb qayd etadi", "Quloqqa sovuq suv quyadi"],
      "Pardani ko‘rish imkonsiz bo‘lsa, baholash to‘liq emas: tiqin yumshatilib, xavfsiz usulda olib tashlanadi, so‘ng qayta ko‘riladi.",
    ],
  ]),
};
