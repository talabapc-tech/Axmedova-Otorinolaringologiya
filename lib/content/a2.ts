import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a2: TopicContent = {
  objectives: [
    "Quloq kasalliklari bilan og‘rigan bemorda hamshiralik jarayonini (baholash, tashxis, reja, bajarish, baho) amalga oshirish",
    "Quloqqa iliq (36–37°C) dori tomizish texnikasini bexato bajarish",
    "Quloqqa turunda qo‘yish va quloqning quruq tualetini o‘tkazish",
    "Quloqqa yarim spirtli isituvchi kompress qo‘yish ketma-ketligini va ko‘rsatma/qarshi ko‘rsatmalarni o‘zlashtirish",
    "Jane shpritsi yordamida tashqi eshituv yo‘lini xavfsiz yuvish (oltingugurt tiqini) qoidalarini bilish",
    "Quloqdagi yot jism, jarohat va quloqdan qon/likvor oqishida shoshilinch yordam ko‘rsatish",
  ],
  plan: [
    "Quloq kasalliklari bilan og‘rigan bemorni baholash va hamshiralik tashxislari",
    "Quloqqa dori tomizish va turunda qo‘yish",
    "Isituvchi (yarim spirtli) kompress qo‘yish",
    "Tashqi eshituv yo‘lini yuvish (oltingugurt tiqini)",
    "Quloqning quruq tualeti, yot jism va shoshilinch holatlar",
    "O‘tkir o‘rta otit, mastoidit va operatsiyadan keyingi parvarish",
  ],
  sections: [
    {
      heading: "1. Quloq kasalliklarida hamshiralik jarayoni",
      paragraphs: [
        "Hamshiralik jarayoni 5 bosqichdan iborat: baholash, hamshiralik tashxisini qo‘yish, rejalashtirish, bajarish, natijani baholash. Baholashda quloq og‘rig‘i (kuchi 0–10 ball shkalasi bo‘yicha), harorat, quloqdan ajralma (rangi, miqdori, hidi), eshitish pasayishi, quloqdagi shovqin, bosh aylanishi, bemorning umumiy holati va tushunchasi hisobga olinadi.",
        "Tipik hamshiralik tashxislari: quloq og‘rig‘i (yallig‘lanish bilan bog‘liq), isitma, eshitishning buzilishi tufayli muloqotda qiyinchilik, quloqdan ajralma sababli infeksiya xavfi, xavotir, bilim yetishmasligi (muolaja va gigiyena qoidalari). Maqsadlar: og‘riqni kamaytirish, haroratni normallashtirish, infeksiya tarqalishining oldini olish, bemor va oila a’zolarini o‘rgatish.",
      ],
    },
    {
      heading: "2. Quloqqa dori tomizish",
      paragraphs: [
        "Ko‘rsatmalar: tashqi va o‘rta quloq yallig‘lanishlari (otit), oltingugurt tiqinini yumshatish, og‘riq qoldirish, zamburug‘li shikastlanish. Dori eritmasi shifokor buyrug‘i bilan tomiziladi; faqat 36–37°C haroratdagi (suv hammomi yoki kaft orasida isitilgan) eritma ishlatiladi — sovuq yoki issiq eritma vestibulyar apparatni ta’sirlab bosh aylanishi va ko‘ngil aynishini keltirib chiqaradi.",
        "Texnika: bemor sog‘lom yonboshiga yotadi yoki boshini qiyshaytiradi, kasal quloq tepada bo‘ladi. Supra kattalarda yuqoriga-orqaga, bolalarda pastga-orqaga tortiladi; 3–5 tomchi (yoki buyurilgan miqdor) eshituv yo‘lining devoriga tomiziladi (nog‘ora pardaga to‘g‘ridan-to‘g‘ri emas); tragus bir necha marta yumshoq bosiladi (tomchi chuqurga o‘tishi uchun), bemor 5–10 daqiqa shu holatda yotadi. Keyin quloqqa yengil paxta bo‘lakchasi (turunda) qo‘yiladi. Pipetka eshituv yo‘li devoriga tegmasin — infeksiya shishaga o‘tadi.",
        "Qarshi ko‘rsatmalar va ehtiyot choralari: nog‘ora parda perforatsiyasi bo‘lsa, spirtli yoki ototoksik (aminoglikozid) tomchilar tomizilmaydi — faqat shifokor tanlagan xavfsiz tomchilar; tashqi eshituv yo‘lida yot jism yoki qon-likvor oqishi bo‘lsa tomizilmaydi. Dori idishi bemor uchun alohida bo‘lishi, ochilgandan keyin muddati hisobga olinishi kerak.",
      ],
      bullets: [
        "Eritma harorati 36–37°C — bosh aylanishining oldini oladi",
        "Tomchi eshituv yo‘li devoriga tomiziladi, pipetka quloqqa tegmaydi",
        "Tomizgach tragus bosiladi, bemor 5–10 daqiqa yotadi",
        "Perforatsiyada spirtli tomchilar mumkin emas",
      ],
    },
    {
      heading: "3. Turunda qo‘yish va quloq quruq tualeti",
      paragraphs: [
        "Quloqning quruq tualeti — yiringli o‘rta otitda quloqdan ajralmani paxta turunda bilan olib tashlash. Turunda — paxtadan yengil burab, ingichka (zondga) o‘ralgan tampon. Quloq suprasi tortiladi, toza turunda eshituv yo‘liga kiritiladi, ajralmani shimadi; turunda har safar yangi olinadi, to quritilguncha takrorlanadi. Keyin shifokor buyrug‘iga ko‘ra dori namlangan turunda 2–3 soatga qoldiriladi.",
        "Quloq atrofi terisi iflos va ajralma bilan shikastlanishi mumkin: toza salfetka bilan artiladi, zarur bo‘lsa himoya kremi. Bemorga quloq tashqi tomondan suvdan himoyalanishi, cho‘milishda quloqqa vazelinli paxta qo‘yish, quloqni o‘zi tozalamaslik o‘rgatiladi.",
      ],
    },
    {
      heading: "4. Isituvchi (yarim spirtli) kompress",
      paragraphs: [
        "Ko‘rsatma: tashqi quloq furunkuli, o‘tkir o‘rta otit boshlang‘ich bosqichi (perforatsiyagacha), quloq oldi limfadeniti — shifokor buyrug‘i bilan. Mahalliy qon aylanishini oshirib, og‘riqni kamaytiradi va yallig‘lanish so‘rilishiga yordam beradi.",
        "Qarshi ko‘rsatmalar: teri yallig‘lanishi, pustulyoz toshmalar, isitma yuqori (>38,5°C) bo‘lganda (shifokor ruxsatisiz), quloqdan yiring oqayotgan bo‘lsa, so‘rg‘ichsimon o‘simta shubhasi (mastoidit), teri sezuvchanligi buzilishi.",
        "Kompress 3 qavatdan iborat: 1) ichki qavat — quloq suprasi uchun teshigi bo‘lgan 8–10 qavatli doka (yoki mato), 40–45% yarim spirtli eritma (96% spirt va iliq suv 1:1) bilan namlanib yaxshi siqiladi; 2) o‘rta qavat — shu o‘lchamdan 2 sm kattaroq kompress qog‘ozi yoki kleyonka; 3) tashqi qavat — paxta qatlami (isituvchi) kattaroq. Hammasi bint bilan mahkam, lekin qisib qo‘ymagan holda boshga bog‘lanadi. Quloq suprasi teshikdan chiqarib qo‘yiladi. Kompress ostida terining qizarishi — me’yor; 6–8 soatdan keyin olinadi, teri quruq artiladi. Teri yallig‘lanishi yoki kuyishda darhol olinadi.",
      ],
      bullets: [
        "3 qavat: nam doka → kompress qog‘ozi/kleyonka → paxta, bint bilan mahkamlanadi",
        "Quloq suprasi doka teshigidan chiqarib qo‘yiladi",
        "Ekspozitsiya: 6–8 soat (shifokor ko‘rsatmasi bilan)",
        "Yiring oqayotgan, isitma yuqori yoki teri yallig‘langan bo‘lsa — qo‘llanmaydi",
      ],
    },
    {
      heading: "5. Tashqi eshituv yo‘lini yuvish (oltingugurt tiqini)",
      paragraphs: [
        "Oltingugurt tiqini — eng ko‘p uchraydigan sabablardan biri. Davolash 2 bosqichda: 1) yumshatish — tiqinni 3–4 kun davomida kuniga 2–3 marta yumshatuvchi tomchilar (masalan, 3% vodorod peroksid eritmasi 2–3 tomchi yoki oltingugurtni yumshatuvchi maxsus tomchi) bilan yumshatish; 2) yuvish — Jane shpritsi (150–200 ml) yordamida 37°C iliq furatsillin eritmasi yoki sterillangan suv bilan eshituv yo‘lining yuqori-orqa devoriga qarab oqim yuboriladi.",
        "Yuvishdan oldin shifokor nog‘ora parda butunligini otoskopiya bilan tekshiradi; perforatsiya, o‘tkir otit, tashqi otit, quloq operatsiyasi anamnezi, yot jism (o‘simlik urug‘lari — shishib ketadi) bo‘lsa yuvish mumkin emas. Bemor kasal quloq tomonidagi yelka ostiga lotok (buyrak shaklidagi idish) olib o‘tiradi, boshi sal egilgan; kattalarda supra yuqoriga-orqaga tortiladi; oqim bosimi o‘rtacha, ehtiyotkorona, nog‘ora pardaga to‘g‘ridan-to‘g‘ri emas. Yuvish davomida bemorda bosh aylanishi, og‘riq, ko‘ngil aynishi paydo bo‘lsa — muolajani to‘xtatish kerak.",
        "Muolajadan keyin quloq quruq paxta turunda bilan artiladi, otoskopiya takrorlanadi, eshitish baholanadi. Bemorga quloqni 1–2 soat sovuq va namlikdan asrash tushuntiriladi. Bolalarda yuvish ehtiyotkorlik bilan, ota-ona ishtirokida.",
      ],
      bullets: [
        "Avval yumshatish (3–4 kun), keyin yuvish",
        "Yuvish uchun eritma 37°C, Jane shpritsi 150–200 ml",
        "Oqim yuqori-orqa devorga; pardaga to‘g‘ri emas",
        "Perforatsiya, o‘tkir otit, operatsiya anamnezi — yuvish mumkin emas",
      ],
    },
    {
      heading: "6. Yot jism, jarohat va shoshilinch holatlar",
      paragraphs: [
        "Quloqdagi yot jism: bolalarda munchoq, no‘xat, kichik o‘yinchoqlar, kattalarda paxta bo‘laklari yoki hasharot. Hasharot tushganida bemorda kuchli shovqin va og‘riq bo‘ladi: quloqqa iliq o‘simlik moyi (yoki vazelin yog‘i) 2–3 tomchi tomizilsa, hasharot halok bo‘lib, so‘ngra shifokor yuvib chiqaradi. O‘simlik urug‘lari (no‘xat, loviya) namlikdan shishadi — suv bilan yuvish va tomizish mumkin emas, bemor shifokorga yuboriladi. Yot jismni pinset yoki tayoqcha bilan o‘zi olishga urinish uni chuqurga itarib, parda shikastlanishiga olib keladi.",
        "Quloq suprasi jarohati: tozalash, 3% vodorod peroksid va antiseptik, steril bog‘lam; yirik jarohat va qon ketishda shifokorga. Quloqdan qon yoki tiniq suyuqlik (likvor) oqishi — bosh suyagi asosi sinishi belgisi: quloq yuvilmaydi, tomchi tomizilmaydi, quloq steril salfetka bilan yengil yopiladi (zich tampon qilinmaydi), bemor boshi ko‘tarilgan holda yotqiziladi, shifokor chaqiriladi. Baxtsiz hodisadan keyin bemor holatini (hush, nafas, bosim) doimiy kuzatish.",
      ],
      bullets: [
        "Hasharot: iliq o‘simlik moyi tomiziladi, so‘ng shifokor yuvadi",
        "Loviya, no‘xat va boshqa o‘simlik urug‘lari — suv yo‘q, shifokorga",
        "Quloqdan qon/likvor — yuvish va tomchi mumkin emas, steril salfetka",
      ],
    },
    {
      heading: "7. O‘tkir o‘rta otit, mastoidit va operatsiyadan keyingi parvarish",
      paragraphs: [
        "O‘tkir o‘rta otitda hamshira bemorni yotoq rejimida kuzatadi, harorat va og‘riqni baholaydi, shifokor buyrug‘i bo‘yicha burunga vazokonstriktor tomchilarini (Yevstaxiy nayi o‘tkazuvchanligini tiklash uchun), og‘riq qoldiruvchi va antibiotiklarni bergan holda dori rejimini nazorat qiladi. Perforatsiyadan keyin quloqning quruq tualetini bajaradi va ajralma miqdorini kuzatadi. Parasentez (pardani kesish) uchun bemorni tayyorlaydi, muolajadan keyin bog‘lam almashtiradi.",
        "Mastoidit (quloq orqasida shish, og‘riq) bo‘lgan bemor shoshilinch statsionarga yuboriladi. Operatsiyadan keyin (mastoidotomiya, timpanoplastika) hamshira bog‘lam holati, qon ketishi, harorat, bosh aylanishi va yuz nervi funksiyasini (yuz simmetriyasi, ko‘zni yumish) kuzatadi; bemorga burunni kuchli chayqamaslik, quloqqa suv tushirmaslik, bosh holati bo‘yicha ko‘rsatma beriladi.",
      ],
    },
    {
      heading: "8. Bemor va oila a’zolariga ta’lim berish",
      paragraphs: [
        "Bemorga tushuntiriladigan asosiy qoidalar: quloqni paxta cho‘p yoki o‘tkir buyum bilan tozalamaslik; quloqqa suv tushganda yengil quritish (yon bosh, quruq salfetka); otit paytida suzishdan va uchishdan (samolyot) saqlanish; shovqinli joyda eshitishni himoya qilish; nog‘ora parda perforatsiyasi bo‘lsa quloqni nam qilmaslik; bolalarda burun tozaligini saqlash; antibiotik kursini oxirigacha tugatish; doktor qabuliga o‘z vaqtida kelish.",
      ],
    },
  ],
  algorithms: [
    {
      title: "Quloqqa dori tomizish algoritmi",
      steps: [
        "Shifokor buyrug‘ini, dori nomi, dozasi, muddati va bemorning allergiyasini tekshiring; qo‘llarni yuvib, qo‘lqop kiying.",
        "Bemorga muolaja haqida tushuntiring, rozilikni oling.",
        "Dori shishachasini suv hammomida yoki kaft orasida 36–37°C gacha isiting (harorati qo‘lning ichki yuzasida tekshiriladi).",
        "Bemorni sog‘lom yonboshiga yotqizing yoki boshini qiyshaytiring (kasal quloq tepada).",
        "Quloq suprasini tozalang va ajralma bo‘lsa turunda bilan quruq tualet qiling.",
        "Supra kattalarda yuqoriga-orqaga, 3 yoshgacha bolalarda pastga-orqaga tortiladi; pipetkani devor yoniga qo‘yib 3–5 tomchi tomizing.",
        "Tragusni 3–4 marta bosib, tomchi chuqurga o‘tishiga yordam bering.",
        "Bemor 5–10 daqiqa shu holatda qolsin; kerak bo‘lsa quloqqa yengil paxta bo‘lakchasi qo‘ying.",
        "Pipetkani dezinfeksiyalang yoki utilizatsiya qiling; qo‘lqopni yechib qo‘llarni yuving.",
        "Muolajani hujjatga yozing, bemor reaksiyasini (bosh aylanishi, og‘riq) kuzating.",
      ],
      note: "Sovuq eritma — bosh aylanishi, ko‘ngil aynishi va nistagmga olib keladi.",
    },
    {
      title: "Quloqqa yarim spirtli isituvchi kompress qo‘yish algoritmi",
      steps: [
        "Shifokor buyrug‘ini tekshiring; teri holatini baholang (yallig‘lanish, toshma bo‘lmasin); qo‘llarni yuving.",
        "Kompress materiallarini tayyorlang: doka (teshikli), spirt eritmasi (1:1), kompress qog‘ozi/kleyonka, paxta, bint.",
        "Dokani yarim spirtli eritmada namlab, yaxshi siqing (tomchi qilmasin).",
        "Quloq suprasini dokaning teshigidan chiqarib, dokani quloq atrofi terisiga qo‘ying.",
        "Ustidan kompress qog‘ozi, so‘ng paxta qatlamini qo‘ying (har bir qatlam oldingisidan 2 sm kattaroq).",
        "Bint bilan boshga mahkam, lekin siqmasdan bog‘lang.",
        "6–8 soatdan keyin kompressni olib, terini quruq artib qo‘ying; teri holatini baholang.",
        "Hujjatlashtiring; bemorga kompress ostidagi nam va qizarishni kuzatishni tushuntiring.",
      ],
    },
    {
      title: "Tashqi eshituv yo‘lini yuvish algoritmi (shifokor ko‘rsatmasi va pardaning butunligi tasdiqlangandan keyin)",
      steps: [
        "Qo‘llarni yuving, himoya vositalarini kiying; Jane shpritsiga (150–200 ml) 37°C eritma torting.",
        "Bemorni o‘tqazing, yelka ostiga lotok qo‘ying va sochiq bilan himoyalang.",
        "Supra kattalarda yuqoriga-orqaga tortiladi.",
        "Shpritsning uchini eshituv yo‘li kirish qismiga qo‘ying (chuqur kiritmang), oqimni yuqori-orqa devorga yo‘naltiring.",
        "Eritmani sekin-asta bosim bilan yuboring; chiqayotgan suvda tiqin bo‘laklari paydo bo‘lishini kuzating.",
        "Bemorda bosh aylanishi yoki og‘riq paydo bo‘lsa — muolajani to‘xtating.",
        "Quloqni quruq paxta turunda bilan artib qo‘ying; otoskopiya orqali natijani tekshiring.",
        "Asboblarni dezinfeksiya qiling; bemorga tavsiyalarni bering va hujjatlashtiring.",
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "40 yoshli bemor 2 kundan beri o‘ng quloqda kuchli og‘riq, chaynaganda og‘riq kuchayadi. Tragusga bosish og‘riqli, eshituv yo‘lida qizil bo‘rtma. Harorat 37,6°C. Nog‘ora parda ko‘rinmaydi.",
      questions: ["Taxminiy tashxis?", "Hamshira qanday muolajalar o‘tkazadi?", "Nima taqiqlanadi?"],
      answer:
        "Tashqi eshituv yo‘li furunkuli. Shifokor buyrug‘i bilan quruq issiqlik, antiseptikli turunda, antibiotik; kompress ko‘rsatma bo‘yicha (yiring bo‘lmasa). Taqiqlanadi: furunkulni siqish, quloqni yuvish, qattiq buyum bilan tozalash.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "Poliklinikaga olib kelingan 5 yoshli bolaning quloqida loviya bor ekan; ota-onasi uyda uni suv bilan yuvib chiqarmoqchi bo‘lgan.",
      questions: ["Bu nima uchun xavfli?", "Hamshira nima qiladi?"],
      answer:
        "Loviya namlikdan shishib, eshituv yo‘lini to‘ldirib qo‘yishi va chiqarilishini qiyinlashtirishi mumkin. Hamshira yuvish va tomchi tomizmaslikni tushuntiradi, bolani tinchlantirib, LOR shifokoriga yuboradi; ota-onaga o‘zi chiqarishga urinmaslikni tushuntiradi.",
    },
  ],
  selfStudy: [
    "Quloqqa dori tomizish, isituvchi kompress qo‘yish va tashqi eshituv yo‘lini yuvish algoritmlarini yozma ravishda yozing va sherigingizga ko‘rsating.",
    "Quloq kasalliklari bilan og‘rigan bemor uchun hamshiralik parvarishi rejasini (5 bosqichli) tuzing.",
    "Quloqqa yot jism tushganda ota-onaga yo‘riqnoma (qilmaslik kerak bo‘lgan ishlar bilan) tayyorlang.",
    "O‘tkir o‘rta otit parvarishi bo‘yicha bemor uchun eslatma kartasi yarating.",
  ],
  nursingPearls: [
    {
      tag: "HARORAT QOIDASI",
      title: "Faqat 36–37°C iliq eritma",
      text: "Quloqqa tomiziladigan tomchi ham, yuvish uchun furatsillin eritmasi ham albatta 37°C haroratda bo‘lishi shart.",
      tone: "amber",
    },
    {
      tag: "QARSHI KO‘RSATMA",
      title: "Perforatsiyada yuvish va spirtli tomchi taqiqlanadi",
      text: "Nog‘ora parda butunligiga shubha bo‘lsa, quloqni yuvmang. Spirtli yoki ototoksik tomchilarni parda teshigi bo‘lganda qo‘llamang.",
      tone: "rose",
    },
    {
      tag: "YOT JISM",
      title: "O‘simlik urug‘lari — suv yo‘q",
      text: "Quloqdagi no‘xat, loviya va boshqa o‘simlik urug‘lari suvdan shishadi. Yuvmang, tomchi tomizmang — shifokorga yuboring.",
      tone: "rose",
    },
    {
      tag: "SHOSHILINCH",
      title: "Quloqdan qon yoki likvor oqishi",
      text: "Bosh jarohatidan keyin quloqdan tiniq suyuqlik yoki qon oqsa, yuvish va tomchi taqiqlanadi: steril salfetka bilan yengil yoping, bemorning boshi ko‘tarilgan holatda, shifokorni chaqiring.",
      tone: "rose",
    },
    {
      tag: "KOMPRESS",
      title: "Teri holatini baholang",
      text: "Kompress olingandan keyin terini quruq artib, qizarish va kuyish belgilarini tekshiring. Yiring oqayotgan quloqqa kompress qo‘ymang.",
      tone: "amber",
    },
  ],
  quiz: quiz("a2", [
    [
      "Quloqqa dori tomizishdan oldin eritma qaysi haroratgacha isitiladi?",
      "36–37°C",
      ["15–20°C", "45–50°C", "Isitish shart emas"],
      "Tana haroratidagi eritma vestibulyar reaksiyani (bosh aylanishini) oldini oladi.",
    ],
    [
      "Quloqqa sovuq tomchi tomizilsa, nima yuz berishi mumkin?",
      "Bosh aylanishi, ko‘ngil aynishi, nistagm",
      ["Eshitishning yaxshilanishi", "Hech narsa bo‘lmaydi", "Faqat quloqda qichish"],
      "Sovuq eritma vestibulyar apparatni ta’sirlaydi (kalorik reaksiya).",
    ],
    [
      "Quloqqa dori tomizishda bemor qanday holatga keltiriladi?",
      "Sog‘lom yonboshi tomonga yotadi, kasal quloq tepada",
      ["Kasal quloq tomonga yotadi", "Tik turadi, boshi orqaga", "Qorni bilan yotadi"],
      "Kasal quloq yuqorida bo‘lsa, tomchi pardagacha yetadi va to‘kilmaydi.",
    ],
    [
      "Quloqqa tomchi tomizilgach tragus nima uchun bosiladi?",
      "Tomchi chuqurga o‘tishi va havo pufakchalari chiqishi uchun",
      ["Og‘riqni kuchaytirish uchun", "Quloqni isitish uchun", "Bemorni uyg‘otish uchun"],
      "Tragusni bosish tomchining eshituv yo‘li chuqurligiga o‘tishiga yordam beradi.",
    ],
    [
      "Nog‘ora parda teshigi (perforatsiya) bo‘lsa, quloqqa nima taqiqlanadi?",
      "Quloqni yuvish va spirtli tomchilar tomizish",
      ["Yengil turunda qo‘yish shifokor buyrug‘i bilan", "Quloqni quruq saqlash", "Shifokor ko‘rigi"],
      "Yuvish va spirtli/ototoksik tomchilar o‘rta quloqqa tushib, asorat beradi.",
    ],
    [
      "Yarim spirtli isituvchi kompressda spirt va suv qanday nisbatda?",
      "1:1",
      ["1:10", "Faqat sof spirt", "Faqat suv"],
      "Yarim spirtli kompress 40–45% spirt eritmasi (spirt va suv 1:1) bilan qo‘yiladi.",
    ],
    [
      "Isituvchi kompressning qatlamlari qaysi ketma-ketlikda joylashtiriladi?",
      "Nam doka → kompress qog‘ozi/kleyonka → paxta → bint",
      ["Paxta → doka → kompress qog‘ozi", "Kompress qog‘ozi → paxta → nam doka", "Faqat paxta → bint"],
      "Ichki — nam doka, o‘rta — kompress qog‘ozi, tashqi — paxta; bint bilan mahkamlanadi.",
    ],
    [
      "Kompress qo‘yilganda quloq suprasi qayerda bo‘ladi?",
      "Dokaning teshigidan chiqarib qo‘yiladi",
      ["Kompress ostida yopiladi", "Kesib olib tashlanadi", "Spirt bilan namlanadi"],
      "Supra kompress ostida qolmasligi uchun teshikdan chiqarib qo‘yiladi.",
    ],
    [
      "Kompress qaysi holatda qo‘llanmaydi?",
      "Quloqdan yiring oqayotganda yoki teri yallig‘langanda",
      ["Tashqi quloq furunkulida shifokor ko‘rsatmasi bilan", "Kataral otitda shifokor ko‘rsatmasi bilan", "Quloq oldi limfadenitida shifokor ko‘rsatmasi bilan"],
      "Yiring oqishi, teri yallig‘lanishi va mastoidit shubhasida kompress qarshi ko‘rsatilgan.",
    ],
    [
      "Kompressni odatda qancha vaqtdan keyin olinadi?",
      "6–8 soat",
      ["10 daqiqa", "24 soatdan ko‘p", "Umuman olinmaydi"],
      "Isituvchi kompress 6–8 soat (shifokor ko‘rsatmasi bo‘yicha) qoldiriladi.",
    ],
    [
      "Oltingugurt tiqinini yuvishdan oldin eng muhim shart qaysi?",
      "Nog‘ora parda butunligi tasdiqlanishi",
      ["Bemor och qoringa bo‘lishi", "Quloq spirt bilan namlanishi", "Bemor yotgan holatda bo‘lishi"],
      "Perforatsiya bo‘lsa, yuvish o‘rta quloqqa infeksiya o‘tkazadi.",
    ],
    [
      "Oltingugurt tiqinini yuvishda eritma oqimi qayerga yo‘naltiriladi?",
      "Eshituv yo‘lining yuqori-orqa devoriga",
      ["Nog‘ora pardaning o‘ziga to‘g‘ridan-to‘g‘ri", "Pastki-old devorga qattiq bosim bilan", "Tashqariga"],
      "Oqim yuqori-orqa devorga yo‘naltirilsa, tiqin orqasidan o‘tib uni tashqariga chiqaradi.",
    ],
    [
      "Jane shpritsining hajmi odatda qancha?",
      "150–200 ml",
      ["5 ml", "10 ml", "1 litr"],
      "Quloqni yuvish uchun 150–200 ml sig‘imli Jane shpritsi ishlatiladi.",
    ],
    [
      "Yuvish paytida bemor bosh aylanishi va ko‘ngil aynishidan shikoyat qilsa, hamshira nima qiladi?",
      "Muolajani to‘xtatadi va bemorni tinch holatga keltiradi",
      ["Bosimni oshirib davom ettiradi", "Bemorga e’tibor bermaydi", "Quloqqa sovuq suv quyadi"],
      "Bosh aylanishi — vestibulyar ta’sirlanish belgisi; muolajani to‘xtatish zarur.",
    ],
    [
      "Quloqqa hasharot tushgan bo‘lsa, birinchi yordam nima?",
      "Iliq o‘simlik moyi tomizish va shifokorga yuborish",
      ["Qattiq buyum bilan olishga urinish", "Quloqni muz bilan sovitish", "Hech narsa qilmaslik"],
      "Moy hasharotni harakatsiz qiladi; keyin shifokor yuvib chiqaradi.",
    ],
    [
      "Quloqdagi loviya yoki no‘xat bo‘lsa nima qilish mumkin emas?",
      "Suv bilan yuvish va tomchi tomizish",
      ["Shifokorga yuborish", "Bolani tinchlantirish", "Yot jismni olib tashlashga shifokor chaqirish"],
      "O‘simlik urug‘lari namlikdan shishib, olishni qiyinlashtiradi.",
    ],
    [
      "Quloqdan qon yoki tiniq suyuqlik (likvor) oqsa, hamshira nima qiladi?",
      "Yuvmaydi, tomchi tomizmaydi, steril salfetka bilan yengil yopadi va shifokorni chaqiradi",
      ["Zich tampon bilan to‘ldiradi", "Quloqni iliq suv bilan yuvadi", "Spirtli tomchi tomizadi"],
      "Bu bosh suyagi asosi sinishi belgisi bo‘lishi mumkin; zich tampon va yuvish xavfli.",
    ],
    [
      "Quloq furunkuliga xos belgi qaysi?",
      "Chaynashda va tragus bosilganda og‘riq",
      ["Og‘riqsiz eshitish pasayishi", "Faqat bosh aylanishi", "Burunning bitishi"],
      "Furunkul tog‘ayli qismda joylashgani uchun chaynashda va tragusga bosilganda og‘riq kuchayadi.",
    ],
    [
      "Operatsiyadan keyin yuz nervi funksiyasi qanday kuzatiladi?",
      "Yuz simmetriyasi va ko‘zni yumish qobiliyati tekshiriladi",
      ["Faqat qon bosimi o‘lchanadi", "Faqat burun tekshiriladi", "Kuzatilmaydi"],
      "Quloq operatsiyasi yuz nervi shikastlanish xavfi bor — yuz asimmetriyasi darhol xabar qilinadi.",
    ],
    [
      "Quloq kasalligida bemor uchun to‘g‘ri tavsiya qaysi?",
      "Quloqni paxta cho‘p yoki o‘tkir buyum bilan tozalamaslik, suvdan asrash",
      ["Quloqni har kuni paxta cho‘p bilan chuqur tozalash", "Quloqqa o‘z-o‘zidan spirt quyish", "Antibiotikni 1 kunda to‘xtatish"],
      "Chuqur tozalash tiqin va parda shikastini keltirib chiqaradi; suvdan himoya infeksiya xavfini kamaytiradi.",
    ],
  ]),
};
