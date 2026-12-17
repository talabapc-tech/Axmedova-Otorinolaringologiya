import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a3: TopicContent = {
  objectives: [
    "Burun va yondosh bo‘shliqlari kasalliklari bilan og‘rigan bemorni tekshirish (old rinoskopiya) va hamshiralik tashxislarini qo‘yish",
    "Burun furunkuli, tashqi burun saramasi (erizipeli) va burun dahlizi ekzemasini ajratish, parvarishlash",
    "«Xavfli uchburchak» sohasidagi yiringli kasalliklarning asoratlari (kavernoz sinus trombozi, sepsis)ni tushuntirish",
    "Burundan qon ketishda (epistaksis) birinchi tibbiy yordam algoritmini bexato bajarish",
    "Oldingi burun tamponadasi uchun asboblarni tayyorlash va bemor kuzatuvi qoidalarini bilish",
    "Burun jarohati, burun to‘sig‘i gematomasi va yot jismlarda shoshilinch yordam ko‘rsatish",
  ],
  plan: [
    "Burunni tekshirish: old rinoskopiya texnikasi",
    "Burun furunkuli va «xavfli uchburchak»; saramas (erizipel), ekzema",
    "Epistaksis: sabablari va tasnifi",
    "Epistaksisda shoshilinch birinchi yordam va hamshiralik algoritmi",
    "Oldingi tamponada va tamponni olish; orqa tamponada haqida tushuncha",
    "Burun jarohati, to‘siq gematomasi, yot jism",
  ],
  sections: [
    {
      heading: "1. Old rinoskopiya texnikasi",
      paragraphs: [
        "Old rinoskopiya burun ko‘zgusi (Killian, Hartman) va peshona reflektori (yoki yoritgich) yordamida bajariladi. Bemor tekshiruvchi qarshisida o‘tiradi, boshini biroz orqaga qilib turadi. Hamshira chap qo‘lda burun ko‘zgusini ushlab, ko‘zguning tutqichini ushlab, uchlarini birlashtirgan holda ushlaydi; ko‘zgu yopiq holda burun dahlizi kirishiga kiritiladi (chuqur emas), uchlari ehtiyotkorlik bilan ochiladi. O‘ng qo‘l bemor boshini fiksatsiyalaydi.",
        "Uchta bosh holatida ko‘riladi: 1) bosh to‘g‘ri — pastki burun yo‘li, pastki chig‘anoq, to‘siq pastki qismi; 2) bosh orqaga — o‘rta burun yo‘li, o‘rta chig‘anoq; 3) bosh yon tomonga — to‘siq va chig‘anoqlar. Baholanadi: shilliq qavat rangi (pushti — me’yor; qizil — yallig‘lanish; oqish-ko‘kimtir — allergiya), ajralma (shilliq, yiringli, qonli), to‘siq (qiyshayish, bo‘rtma, teshik, qon tomirlar, qobiq), chig‘anoqlar (kattalashgan, atrofik), poliplar, yot jism, ajralma yo‘li.",
      ],
      bullets: [
        "Ko‘zgu yopiq holda kiritiladi, kirishdan chuqur emas",
        "Uch bosh holati: to‘g‘ri, orqaga, yon tomonga",
        "Shilliq qavat rangi, ajralma, to‘siq, chig‘anoqlar baholanadi",
      ],
    },
    {
      heading: "2. Burun furunkuli va xavfli uchburchak",
      paragraphs: [
        "Burun furunkuli — burun dahlizi terisida soch follikulasi va yog‘ bezining stafilokokkli yiringli-nekrotik yallig‘lanishi. Sabablari: burun terisini barmoq bilan kavlash, qillarni yulish, mikrojarohat, qandli diabet, immunitet pasayishi, shaxsiy gigiyena buzilishi. Belgilari: burun uchi yoki qanotida og‘riqli qizil tugun, uning markazida yiring uchi, shish, harorat, quloq oldi va jag‘ osti limfa tugunlarining kattalashishi.",
        "Burun va yuqori lab sohasi «xavfli uchburchak» hisoblanadi: bu yerda yuzning vena tizimi (burchak venasi) orqali ko‘z kosasi venalari va kavernoz sinus bilan aloqa bor, venalarda klapanlar yo‘q. Furunkulni siqish, bosish, qizdirish yoki o‘z-o‘zidan ochishga urinish infeksiyani venoz qon bilan kavernoz sinusga o‘tkazib, tromboz, meningit, ko‘z kosasi abssessi va sepsisga olib kelishi mumkin. Xavfli belgilar: kuchli bosh og‘rig‘i, yuqori isitma, ko‘z qovog‘i va yuz shishi, ko‘z olmasining chiqishi, ko‘rishning pasayishi, ongning buzilishi.",
        "Davolash: shifokor nazorati ostida mahalliy (antibiotikli surtmalar, antiseptiklar), umumiy antibiotik, yotoq rejimi, qattiq ovqat chaynashdan saqlanish va gapirishni cheklash, yiringlagan tugunni faqat shifokor kesadi. Kasalxonada yotqizish ko‘rsatmasi: yuqori harorat, shish tarqalishi, asoratlar belgilari. Hamshira haroratni, yuz shishini, bosh og‘rig‘ini, ko‘z holatini kuzatadi, bemorga qo‘llar bilan yuzga tegmaslikni tushuntiradi.",
      ],
      bullets: [
        "«Xavfli uchburchak»: burun + yuqori lab — kavernoz sinusga venoz yo‘l",
        "Furunkulni SIQISH, bosish va qizdirish TAQIQLANADI",
        "Alomat belgilar: bosh og‘rig‘i, isitma, ko‘z qovog‘i shishi, ko‘z olmasi chiqishi",
      ],
    },
    {
      heading: "3. Tashqi burun saramasi (erizipel) va burun dahlizi ekzemasi",
      paragraphs: [
        "Saramas (erizipel) — A guruh beta-gemolitik streptokokk qo‘zg‘atuvchi o‘tkir teri infeksiyasi; burun va yuzga mikrojarohat orqali kiradi. Belgilari: to‘satdan titroq, harorat 39–40°C, burun va yonoq terisida yorqin qizil, issiq, og‘riqli, aniq chegarali, «alanga tilini» eslatuvchi dog‘, chekkasi ko‘tarilgan; ba’zan pufakchalar. Davolash — penitsillin guruhi antibiotiklari, mahalliy quruq bog‘lamlar; yotoq rejimi; yuqumli (kontaktdan ehtiyot). Asorat — limfostaz, takrorlanish, filyariya o‘xshash fil kasalligi.",
        "Burun dahlizi ekzemasi (dermatiti) — burundan uzoq vaqt ajralma oqishi, doimiy qashish yoki allergik omillar natijasida dahliz terisi va shilliq qavat chegarasida qizarish, shish, yig‘lovchi yoki qobiqli yuza, yoriqlar paydo bo‘ladi. Burunda qichish va og‘riq. Davolash: sababni (rinit, allergiya) bartaraf etish, terini davolovchi, quritadigan va yallig‘lanishga qarshi (kortikosteroidli) surtmalar, antiseptik, burun gigiyenasi, qashimaslik.",
      ],
    },
    {
      heading: "4. Epistaksis: sabablari, tasnifi va baholash",
      paragraphs: [
        "Epistaksis — burundan qon ketishi; simptom, mustaqil kasallik emas. Mahalliy sabablar: burun jarohati, barmoq bilan kavlash, quruq havo va quruq shilliq qavat, to‘siq qiyshayishi, rinit, sinusit, burun poliplari va o‘smalari, yot jism, burun-halqum angiofibromasi (o‘spirin o‘g‘il bolalarda). Umumiy sabablar: arterial gipertoniya, qon kasalliklari (gemofiliya, leykoz, trombotsitopeniya), antikoagulyantlar va antiagregantlar (varfarin, aspirin, klopidogrel), jigar va buyrak kasalliklari, vitamin K, S yetishmovchiligi, infeksiyalar (gripp, qizamiq), issiq urishi, balandlik, homiladorlik, qandli diabet.",
        "Joylashuvi bo‘yicha: oldingi epistaksis (~90%) — Kisselbax sohasidan; yengil, burun teshigidan oqadi, ko‘pincha o‘z-o‘zidan yoki oddiy bosish bilan to‘xtaydi; orqa epistaksis — o‘rta chig‘anoq orqa qismi, Vudruf chigali, sphenopalatina arteriya tarmoqlari; ko‘p, tomoqqa oqib tushadi, qusish va yo‘tal chaqiradi; asosan keksalar, gipertoniklarda uchraydi — kasalxonaga yotqizish va tampon kerak bo‘lishi mumkin.",
        "Qon yo‘qotish bahosi: nabz, arterial bosim, teri rangi, harorati, hushyorlik, siydik chiqishi. Nabz >100 marta/daq, sistolik bosim <100 mm sim. ust., terining oqarishi, sovuq ter, ongning o‘zgarishi — gemorragik shok belgilari. Hamshira bemor, hajmi (qon miqdori), davomiyligi, antikoagulyant qabul qilish, gipertoniya anamnezini aniqlaydi.",
      ],
      bullets: [
        "~90% oldingi qon ketish — Kisselbax sohasi",
        "Orqa qon ketishlar og‘irroq: tomoqqa oqadi, keksalar va gipertoniklar",
        "Gemorragik shok: nabz >100, bosim pasayishi, oqarish, sovuq ter",
        "Antikoagulyant qabul qilganlarda qon ketish davomli bo‘lishi mumkin",
      ],
    },
    {
      heading: "5. Epistaksisda birinchi yordam",
      paragraphs: [
        "Birinchi yordamning asosiy maqsadi — qon ketishini to‘xtatish, qon yo‘qotishni baholash va asoratlarning oldini olish. Bemorni tinchlantirish, o‘tirg‘izish (yotqizmaslik!) va boshini OLDINGA egish: shunda qon tomoqqa tushmaydi, aspiratsiya va qusish xavfi kamayadi. Boshni orqaga tashlash qat’iyan mumkin emas. Og‘izga tushgan qonni yutmay, tupurib turish tavsiya etiladi (yutilgan qon qusish va ko‘ngil aynishini chaqiradi).",
        "Burun qanotlarini bosh va ko‘rsatkich barmoqlar bilan burun to‘sig‘iga mahkam bosib, kamida 10–15 daqiqa to‘xtovsiz ushlab turiladi (soatga qarab, tekshirish uchun vaqti-vaqti bilan bo‘shatmasdan). Burun ustiga va qansharga sovuq (muz xaltacha, sovuq kompress) qo‘yiladi. Qon bosimi, nabz o‘lchanadi; yuqori bo‘lsa — shifokor buyrug‘i bilan gipotenziv dori. Zarur bo‘lsa, burun teshigiga 0,05–0,1% oksimetazolin yoki ksilometazolin yoki 3% vodorod peroksid bilan namlangan paxta turunda kiritilib, qanotlar bosiladi.",
        "Qon 15–20 daqiqa ichida to‘xtamasa yoki yo‘qotish ko‘p, bemor oqargan, nabz tez bo‘lsa — shifokorni/tez yordamni chaqirish; keyingi bosqichlar shifokor qo‘lida: shilliq qavatni koagulyatsiya (kumush nitrat, elektr), oldingi yoki orqa tamponada, jarrohlik ligatura va embolizatsiya.",
      ],
      bullets: [
        "Bemorni o‘tirg‘izing, boshini OLDINGA egdiring (orqaga tashlamang!)",
        "Burun qanotlarini 10–15 daqiqa to‘xtovsiz bosib turing",
        "Qanshar va burun ustiga sovuq qo‘ying",
        "Qonni yutmay, tupurib turishni tushuntiring; nabz va bosimni o‘lchang",
        "15–20 daqiqada to‘xtamasa — shifokor / tez yordam",
      ],
    },
    {
      heading: "6. Oldingi burun tamponadasi",
      paragraphs: [
        "Oldingi tamponada oddiy usullar samarasiz bo‘lganda shifokor (ba’zan o‘qitilgan hamshira) tomonidan bajariladi. Tampon sifatida 1,5–2 sm kenglikdagi, 1–1,5 m uzunlikdagi steril doka lentasi (to‘lqinsimon, vazelin yoki antibiotikli moy bilan namlangan), maxsus gemostatik sponj (gelfoam), puflanadigan balon-tampon yoki Merosel/Rapid Rhino tamponlari ishlatiladi. Anesteziya (lidokain 10% purkagich yoki 2% eritma bilan turunda), vazokonstriktor ishlatiladi.",
        "Texnika: bemor o‘tiradi, boshi oldinga egilgan; qon va ivigan massa aspirator yoki burun chayish bilan tozalanadi; to‘siq va burun pastki qismi ko‘rinadi; doka lentasi pintset yordamida burun bo‘shlig‘iga qavat-qavat, pastdan yuqoriga, tubidan boshlab zich joylashtiriladi (aks holda qon tomoqqa ketadi). Tampon uchi tashqarida qoldiriladi va yopishtiriladi. Burun ostiga steril salfetka (cho‘michsimon bog‘lam) qo‘yiladi.",
        "Kuzatuv: tampon 24–48 soat (ko‘pincha ko‘pi bilan 2–3 kun) qoldiriladi; bemorda og‘iz orqali nafas olish, quruq tomoq, bosh og‘rig‘i bo‘ladi: og‘iz va lablarni namlash, yengil ovqat. Antibiotik profilaktikasi (burun yallig‘lanishi, toksik shok sindromi oldini olish) shifokor buyrug‘i bilan. Hamshira tomoqqa qon oqishini (tez-tez yutinish), harorat, bosh og‘rig‘i, nafas, ko‘z kosasi shishini kuzatadi. Tamponni olishdan oldin namlab yumshatiladi va sekin chiqariladi; olingandan keyin ham 1–2 soat kuzatuv.",
        "Orqa tamponada (Belloc usuli yoki Foley kateteri/balon bilan) kasalxonada, shifokor tomonidan bajariladi — bemor og‘ir, umumiy anesteziya yoki sedatsiya, kislorod, doimiy monitoring zarur; hamshira kuzatuvini (kislorod saturatsiyasi, bosim, nabz) kuchaytiradi.",
      ],
      bullets: [
        "Tampon qavat-qavat, pastdan yuqoriga, zich joylashtiriladi",
        "Tampon 24–48 soat (ko‘pi bilan 2–3 kun)",
        "Antibiotik profilaktikasi shifokor buyrug‘i bilan",
        "Orqa tamponada — kasalxona, shifokor, monitoring",
      ],
    },
    {
      heading: "7. Burun jarohati, to‘siq gematomasi va yot jismlar",
      paragraphs: [
        "Burun suyaklari sinishi: shish, og‘riq, deformatsiya, qon ketishi, ko‘karish («ko‘zoynak» belgisi), burun to‘sig‘i siljishi. Birinchi yordam: sovuq, hamma burun harakati cheklanadi, burunni chayqamaslik, shifokor ko‘rigi va rentgen; 3–7 kun ichida repozitsiya bajarish ma’qul.",
        "Burun to‘sig‘i gematomasi/abssessi — jarohatdan keyin to‘siq yupqa pardalari orasida qon yoki yiring to‘planishi: ikki tomonlama burun bitishi, burun uchi og‘rig‘i, to‘siq shishgan, yumshoq; abssessda harorat. Shoshilinch drenaj kerak — tog‘ay nekrozi (egar burun) va ichki asoratlarning oldini olish uchun.",
        "Burundagi yot jismlar (bolalarda — munchoq, tugma, no‘xat, batareya): bir tomonlama yiringli sassiq ajralma, qon aralash, burun bitishi. Birinchi yordam: bolani tinchlantirish, ikkinchi burun teshigini ushlab burunni yengil chayqatish, bo‘lmasa shifokorga yuborish; yot jismni chuqurga itarishdan saqlanish. Batareya va magnit — SHOSHILINCH (kimyoviy kuyish, tog‘ay nekrozi, to‘siq teshilishi).",
      ],
    },
  ],
  algorithms: [
    {
      title: "Epistaksisda shoshilinch birinchi yordam algoritmi",
      steps: [
        "Bemorni tinchlantiring, tushuntiring va qo‘lqop, niqob (himoya vositalari) kiying; shifokorga xabar bering (zarur bo‘lsa).",
        "Bemorni o‘tirg‘izing; boshini OLDINGA egdiring (orqaga tashlamang!); tagiga lotok yoki idish qo‘ying.",
        "Og‘izga tushgan qonni yutmay, tupurib turishni tushuntiring.",
        "Burun qanotlarini bosh va ko‘rsatkich barmoqlar bilan burun to‘siqqa mahkam bosib, 10–15 daqiqa to‘xtovsiz ushlang (soat bilan).",
        "Burun ustiga yoki qansharga sovuq xaltacha qo‘ying.",
        "Arterial bosim, nabz va nafas olishni o‘lchang, ro‘yxatga oling; yuqori bosimda shifokorga xabar bering.",
        "Zarur bo‘lsa shifokor buyrug‘i bilan vazokonstriktor yoki 3% vodorod peroksid bilan namlangan paxta turundasini burunga kiritib, qanotlarni yana bosing.",
        "15–20 daqiqada to‘xtamasa, qon yo‘qotish ko‘p yoki bemor oqargan bo‘lsa — shifokor/tez yordam chaqiring.",
        "Qon to‘xtagach: bemorni yotqizmang, 1–2 soat kuzating, burunni chayqamaslik va kavlamaslikni tushuntiring.",
        "Hujjatlashtiring: boshlanish vaqti, miqdori, qilingan yordam, bosim va nabz.",
      ],
      note: "Qon bosimi juda baland bo‘lsa va qon to‘xtamasa — orqa epistaksis ehtimoli: darhol shifokor.",
    },
    {
      title: "Oldingi burun tamponadasiga tayyorgarlik va yordam algoritmi",
      steps: [
        "Shifokor buyrug‘ini tekshiring; bemor roziligini oling; qo‘llarni yuvib, qo‘lqop, niqob va ko‘zoynak kiying.",
        "Steril stolni tayyorlang: burun ko‘zgusi, pintset, bayonet-qaychi, steril doka lentasi (vazelin moyi bilan), paxta turundalar, vazokonstriktor va anestetik, lotok, aspirator.",
        "Bemorni o‘tirg‘izing (boshi oldinga), ko‘krak qismiga kleyonka va sochiq yoping.",
        "Burunni qon va ivigan massadan tozalashga yordam bering (aspirator yoki iliq eritma bilan).",
        "Shifokor anesteziya va tamponadani bajarayotganda asboblarni uzatib turing.",
        "Tamponadadan keyin tomoq orqa devorida qon borligini tekshiring; nafas olish va bosimni kuzating.",
        "Tamponni 24–48 soatdan so‘ng shifokor buyrug‘i bilan olishni tayyorlang (nam, yumshatilgan holda).",
        "Bemorga og‘iz bilan nafas olish, tomoqni namlash, tamponni qo‘l bilan ushlamaslik qoidalarini tushuntiring; hujjatlashtiring.",
      ],
    },
    {
      title: "Burun ko‘zgusi bilan old rinoskopiya algoritmi",
      steps: [
        "Qo‘llarni yuving, qo‘lqop kiying; yoritgich yoki reflektorni sozlang.",
        "Bemorni o‘tqazing, muolajani tushuntiring.",
        "Burun ko‘zgusini yopiq holda kirish qismiga kiriting (chuqur emas), sekin oching.",
        "Bosh to‘g‘ri holatda pastki yo‘l va pastki chig‘anoqni ko‘ring.",
        "Boshni biroz orqaga qiling — o‘rta yo‘l va o‘rta chig‘anoqni ko‘ring.",
        "Ko‘zguni ehtiyotkorlik bilan yopib chiqaring; ikkinchi burun yarmida takrorlang.",
        "Natijani hujjatlashtiring va ko‘zguni dezinfeksiya qiling.",
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "28 yoshli yigit soat 14:00 da burnidan qon ketishni boshladi; boshini orqaga tashlab yotib olgan, tomoqqa qon oqib tushmoqda, qusish xuruji bor. Nabz 96, bosim 130/85.",
      questions: ["Xato nima?", "Hamshira qanday yordam beradi?", "Qachon shifokor chaqiriladi?"],
      answer:
        "Xato — boshni orqaga tashlash va yotish: qon aspiratsiyasi, qusish. To‘g‘ri: o‘tirg‘izish, boshni oldinga egdirish, qanotlarni 10–15 daqiqa bosish, sovuq, tupurish; bosim va nabzni kuzatish. 15–20 daqiqada to‘xtamasa, ko‘p qon yo‘qotish yoki shok belgilari bo‘lsa — shifokor/tez yordam.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "Bemor burun uchidagi pufakchani qo‘li bilan siqib yuborgan; ertasiga isitma 39°C, o‘ng ko‘z qovog‘i shishgan, bosh og‘rig‘i kuchli.",
      questions: ["Qaysi asorat shubha qilinadi?", "Hamshiraning birinchi harakati?"],
      answer:
        "Kavernoz sinus trombozi va ko‘z kosasi asorati shubhasi (burun furunkuli siqilgan). Darhol shifokor/tez yordam; bemor yotoq rejimida, xotirjam; harorat, hush, ko‘z holati kuzatiladi; statsionarga shoshilinch gospitalizatsiya.",
    },
  ],
  selfStudy: [
    "Burundan qon ketganda shoshilinch birinchi tibbiy yordam algoritmini sxema shaklida chizing va ota-onalar uchun yo‘riqnoma tayyorlang.",
    "Oldingi tamponada uchun asboblar to‘plami ro‘yxati va bemor kuzatuvi varag‘ini tuzing.",
    "«Xavfli uchburchak» sohasi sxemasi va asoratlar zanjirini (furunkul → kavernoz sinus → sepsis) chizing.",
    "Burunni kavlash va quruq havo epistaksisning oldini olish choralari bo‘yicha qisqa ma’ruza tayyorlang.",
  ],
  nursingPearls: [
    {
      tag: "SHOSHILINCH YORDAM",
      title: "Boshni orqaga tashlamang!",
      text: "Burundan qon ketganda bosh har doim OLDINGA egiladi. Burun furunkulini siqish esa kavernoz sinus trombozi va sepsis xavfi tufayli QAT’IYAN taqiqlanadi.",
      tone: "rose",
    },
    {
      tag: "TEXNIKA",
      title: "Qanotlarni to‘xtovsiz 10–15 daqiqa bosing",
      text: "Qon to‘xtadimi deb har daqiqada bo‘shatmang: laxta hosil bo‘lishi uchun to‘xtovsiz bosim kerak. Vaqtni soat bilan o‘lchang.",
      tone: "cyan",
    },
    {
      tag: "KUZATUV",
      title: "Tomoqqa oqayotgan qon — orqa qon ketish belgisi",
      text: "Burun oldi quruq ko‘rinsa-yu, bemor tez-tez yutinsa va tomoqda qon ko‘rinsa, qon orqa tomondan oqayotgan bo‘lishi mumkin — shoshilinch shifokor ko‘rigi.",
      tone: "rose",
    },
    {
      tag: "BATAREYA",
      title: "Burundagi batareya yoki magnit — shoshilinch",
      text: "Burun yoki quloqdagi tugma batareya va magnit bir necha soatda to‘qimani kuydirishi mumkin: bolani darhol LOR shifokoriga yuboring, o‘zi olishga urinmang.",
      tone: "rose",
    },
  ],
  quiz: quiz("a3", [
    [
      "Burundan qon ketganda bemorning boshi qaysi holatda bo‘lishi kerak?",
      "Biroz oldinga egilgan",
      ["Orqaga tashlangan", "Yotgan holda", "Yonboshga burilgan"],
      "Boshni oldinga egish qonning halqum va nafas yo‘llariga ketishini oldini oladi.",
    ],
    [
      "Epistaksisda burun qanotlari qancha vaqt to‘xtovsiz bosib turiladi?",
      "10–15 daqiqa",
      ["30 soniya", "1 daqiqa", "2 soat"],
      "Laxta hosil bo‘lishi uchun kamida 10–15 daqiqa to‘xtovsiz bosim kerak.",
    ],
    [
      "Epistaksisning eng ko‘p uchraydigan manbai qayer?",
      "Burun to‘sig‘ining oldingi-pastki qismi (Kisselbax sohasi)",
      ["Gaymor bo‘shlig‘i", "Peshona bo‘shlig‘i", "Yevstaxiy nayi"],
      "Taxminan 90% qon ketishlar Kisselbax sohasidan boshlanadi.",
    ],
    [
      "Burun furunkulini siqish nima uchun xavfli?",
      "Infeksiya yuz venalari orqali kavernoz sinusga o‘tib, tromboz va sepsis berishi mumkin",
      ["Faqat teri qurishiga olib keladi", "Hech qanday xavf yo‘q", "Faqat quloqdagi og‘riqni kuchaytiradi"],
      "Yuz venalarida klapanlar yo‘q va ular kavernoz sinus bilan bog‘langan.",
    ],
    [
      "«Xavfli uchburchak» qaysi sohani o‘z ichiga oladi?",
      "Burun va yuqori lab sohasini",
      ["Quloq oldi sohasini", "Bo‘yinning yon sohasini", "Peshona va qoshlarni faqat"],
      "Burun va yuqori lab sohasi venalari kavernoz sinus bilan bog‘langan.",
    ],
    [
      "Tashqi burun saramasi (erizipel) uchun xos belgi qaysi?",
      "Aniq chegarali yorqin qizil, issiq, og‘riqli dog‘, harorat 39–40°C",
      ["Oqish-ko‘kimtir shishgan shilliq qavat va aksirish", "Faqat sariq-oq karash murtakda", "Faqat quloq og‘rig‘i"],
      "Saramas streptokokk infeksiyasi: aniq chegarali qizil «alanga tilsimon» dog‘ va yuqori harorat.",
    ],
    [
      "Epistaksisda sovuq qayerga qo‘yiladi?",
      "Burun ustiga va qansharga",
      ["Oyoqqa", "Qornga", "Quloqqa"],
      "Sovuq mahalliy tomirlarni toraytirib, qon ketishini kamaytiradi.",
    ],
    [
      "Epistaksis paytida bemor og‘ziga tushgan qonni nima qilishi kerak?",
      "Yutmay, tupurib turishi",
      ["Yutishi", "Gargara qilishi issiq suv bilan", "Nafas olmasligi"],
      "Yutilgan qon ko‘ngil aynishi va qusishni chaqiradi; shuningdek, miqdorni baholashga xalaqit beradi.",
    ],
    [
      "Qon ketish 15–20 daqiqa davomida to‘xtamasa, hamshira nima qiladi?",
      "Shifokor yoki tez yordamni chaqiradi",
      ["Qanotlarni bosishni to‘xtatadi", "Boshni orqaga tashlatadi", "Bemorni yotqizib tinch qoldiradi"],
      "Davomli qon ketish shifokor tomonidan tamponada yoki koagulyatsiyani talab qiladi.",
    ],
    [
      "Gemorragik shok belgisi qaysi?",
      "Nabz tezlashishi, bosim pasayishi, oqarish, sovuq ter",
      ["Qizarish va qizish", "Faqat aksirish", "Faqat yo‘tal"],
      "Qon yo‘qotish tufayli nabz tezlashadi, bosim pasayadi, teri oqarib sovuq ter bosadi.",
    ],
    [
      "Oldingi burun tamponi odatda qancha vaqt qoldiriladi?",
      "24–48 soat",
      ["10 daqiqa", "2 hafta", "1 oy"],
      "Tampon 24–48 soat (ko‘pi bilan 2–3 kun) qoldirilib, keyin yumshatilib olinadi.",
    ],
    [
      "Oldingi tamponada vaqtida doka lentasi qanday joylashtiriladi?",
      "Qavat-qavat, pastdan yuqoriga, zich",
      ["Tartibsiz, bo‘sh", "Faqat burun kirishida", "Faqat tomoqqa"],
      "Zich, qavatma-qavat joylashtirish qon ketishini to‘xtatadi va tomoqqa oqishini oldini oladi.",
    ],
    [
      "Orqa epistaksis uchun xos belgi qaysi?",
      "Qon tomoqqa oqib tushadi, tez-tez yutinish va yo‘tal",
      ["Qon faqat burun teshigidan sekin tomadi", "Faqat chap burun yarmida oz qon", "Hech qanday belgi yo‘q"],
      "Orqa qon ketishda qon halqum orqali oqib tushadi; ko‘pincha keksalar va gipertoniklarda uchraydi.",
    ],
    [
      "Antikoagulyant qabul qiluvchi bemorda epistaksis qanday bo‘lishi mumkin?",
      "Uzoq davom etuvchi, kuchli",
      ["Hech qachon uchramaydi", "Faqat bolalarda", "Oson to‘xtaydi, e’tibor kerak emas"],
      "Antikoagulyantlar ivishni pasaytiradi; shu sababli qon ketish uzoq va kuchli bo‘ladi.",
    ],
    [
      "Burun furunkulida quyidagilardan qaysi biri qat’iyan taqiqlanadi?",
      "Furunkulni siqish va bosish",
      ["Antibiotik qabul qilish shifokor ko‘rsatmasi bilan", "Qo‘llarni tez-tez yuvish", "Yotoq rejimi"],
      "Siqish infeksiyani kavernoz sinusga o‘tkazishi mumkin.",
    ],
    [
      "Burun bo‘shlig‘ida yot jism bor bola uchun xarakterli belgi qaysi?",
      "Bir tomonlama yiringli, sassiq ajralma",
      ["Ikki tomonlama quruq burun", "Faqat quloq og‘rig‘i", "Ajralma yo‘q va hidsizlik"],
      "Bir tomonlama sassiq yiringli ajralma bolalarda yot jism belgisi.",
    ],
    [
      "Burundagi tugma batareya nima uchun shoshilinch holat?",
      "Bir necha soatda to‘qimani kimyoviy kuydirib, to‘siq teshilishiga olib kelishi mumkin",
      ["Hech qanday xavf yo‘q", "Faqat hidni yaxshilaydi", "Faqat aksirish chaqiradi"],
      "Batareyalar to‘qima nekrozi va teshilish chaqiradi: shoshilinch LOR yordami.",
    ],
    [
      "Old rinoskopiyada burun ko‘zgusi qanday kiritiladi?",
      "Yopiq holda, burun dahlizi kirishiga, chuqur emas, so‘ng ochiladi",
      ["Ochiq holda burun uchigacha chuqur", "Kuch bilan to‘siqqa tirab", "Faqat og‘iz orqali"],
      "Yopiq ko‘zgu dahlizga kiritilib, ehtiyotkorona ochiladi; chuqur kiritish og‘riq beradi.",
    ],
    [
      "Burun to‘sig‘i gematomasi/abssessida nima xavfli?",
      "Tog‘ay nekrozi (egar burun) va ichki asoratlar",
      ["Faqat teri qizarishi", "Eshitishning yaxshilanishi", "Hech narsa"],
      "Drenaj qilinmasa to‘siq tog‘ayi nobud bo‘ladi va infeksiya asoratlari rivojlanadi.",
    ],
    [
      "Burun jarohatida birinchi yordam sifatida nima qilinadi?",
      "Sovuq qo‘yiladi, burun chayqatilmaydi, shifokorga yuboriladi",
      ["Burun kuchli chayqatiladi", "Burun yopilgan holda uriladi", "Qizdiruvchi kompress qo‘yiladi"],
      "Sovuq shish va qon ketishini kamaytiradi; burunni chayqash va qizdirish zararli.",
    ],
  ]),
};
