import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a4: TopicContent = {
  objectives: [
    "Gaymorit, frontit, etmoidit va sfenoiditning klinik belgilarini (og‘riq joylashuvi, ajralma, harorat) ajratish",
    "Sinusitli bemorda hamshiralik jarayonini (baholash, tashxis, reja, bajarish, baho) amalga oshirish",
    "Burunga tomchi tomizish, purkagich qo‘llash va burunni izotonik eritma bilan yuvish texnikasini ko‘rsatish",
    "Gaymor bo‘shlig‘i punksiyasiga bemorni tayyorlash, asboblarni tayyorlash va muolajadan keyingi kuzatuv qoidalarini bilish",
    "Sinusitlarda fizioterapiya, ingalyatsiya va issiq muolajalarning ko‘rsatma va qarshi ko‘rsatmalarini bilish",
    "Sinusitlarning orbital va intrakranial asoratlarining xavfli belgilarini erta aniqlash",
  ],
  plan: [
    "Sinusitlar tasnifi, klinik belgilari va tashxis usullari",
    "Sinusitli bemorda hamshiralik jarayoni va parvarish rejasi",
    "Burunga dori tomizish, purkagich va burunni yuvish texnikasi",
    "Gaymor bo‘shlig‘i punksiyasi va yuvish: tayyorgarlik va kuzatuv",
    "Fizioterapiya va ingalyatsiya, ko‘rsatma va qarshi ko‘rsatmalar",
    "Asoratlar va bemorga ta’lim berish",
  ],
  sections: [
    {
      heading: "1. Sinusitlar: tushuncha, sabablari va tasnifi",
      paragraphs: [
        "Sinusit — burun yondosh bo‘shliqlari shilliq qavatining yallig‘lanishi. Bir bo‘shliqni zararlasa — monosinusit (gaymorit, frontit, etmoidit, sfenoidit), bir nechtasini zararlasa — polisinusit, hammasini zararlasa — pansinusit. Hozirgi zamonda burun bo‘shlig‘i shilliq qavatining yallig‘lanishi bilan birga ketishi hisobga olinib, «rinosinusit» atamasi ham qo‘llanadi.",
        "Sabablari: virusli respirator infeksiya fonida sinus teshiklarining shishishi va drenajning buzilishi (rinogen sinusit — eng ko‘p uchraydi); tish kasalliklari (odontogen gaymorit — yuqori katta oziq tishlar); burun to‘sig‘i qiyshayishi, poliplar, adenoidlar, allergiya, immunitet pasayishi, jarohat, barotravma. Qo‘zg‘atuvchilar: pnevmokokk, gemofil tayoqcha, moraksella, stafilokokk, anaeroblar, zamburug‘lar.",
        "Kechishiga ko‘ra: o‘tkir (4 haftagacha), o‘tkir osti (4–12 hafta), surunkali (12 haftadan ortiq), qaytalanuvchi. Morfologik: kataral, seroz, yiringli, poliposis, polipoz-yiringli, polipoz, zamburug‘li.",
      ],
    },
    {
      heading: "2. Klinik belgilar va tashxis",
      paragraphs: [
        "Sinusitning asosiy belgilari: burun bitishi, shilliq-yiringli ajralma (burundan yoki tomoqning orqa devoriga oqib tushadi), yuz og‘rig‘i yoki bosim hissi, hid bilishning pasayishi, bosh og‘rig‘i, harorat, holsizlik, yo‘tal (ayniqsa kechasi). Og‘riq joyi sinus turiga bog‘liq: gaymorit — yonoq va yuqori tishlar sohasida, ko‘z ostida (egilganda kuchayadi); frontit — peshonada, ko‘z usti yoyi sohasida, ertalab kuchayadi; etmoidit — ko‘z kosasi ichki burchagida va burun ildizida; sfenoidit — chuqurda, ensada, bosh tepasida.",
        "O‘tkir yiringli gaymoritda: bir tomonlama yonoq og‘rig‘i, ajralma, harorat 38–39°C, yuz shishi. Tekshiruvlar: old rinoskopiya (o‘rta yo‘lda yiring), endoskopiya, rentgen (Valters holati — suyuqlik sathi, xiralashish), kompyuter tomografiyasi (aniq), diafanoskopiya, bakteriologik ekma, qon umumiy tahlili (leykotsitoz, SOE oshishi), bo‘shliq punksiyasi (diagnostik va davolovchi).",
        "Davolash tamoyillari: drenajni tiklash (vazokonstriktor tomchilar 5–7 kundan oshmasin, burunni yuvish), intranazal kortikosteroidlar, antibiotik (amoksitsillin yoki amoksitsillin/klavulanat) shifokor tanlovi bilan, og‘riq qoldiruvchi va isitmani tushiruvchi, punksiya (kerak bo‘lganda), fizioterapiya (yiringli bosqichda emas), surunkali va asoratli holatlarda — endoskopik jarrohlik (FESS).",
      ],
      bullets: [
        "Gaymorit — yonoq og‘rig‘i; frontit — peshona; etmoidit — ko‘z burchagi; sfenoidit — ensa/bosh tepasi",
        "Rentgen (Valters holati) va KT — suyuqlik va xiralashishni ko‘rsatadi",
        "Vazokonstriktor 5–7 kundan oshmasin",
      ],
    },
    {
      heading: "3. Hamshiralik jarayoni sinusitda",
      paragraphs: [
        "Baholash: shikoyatlar, og‘riq (shkala), harorat, nafas (burun nafasi), ajralma (rangi, hidi, miqdori), uyqu, ishtaha, hid bilish, ruhiy holat. Hamshiralik tashxislari: burun nafasining buzilishi tufayli noqulaylik; yuz og‘rig‘i va bosh og‘rig‘i; isitma; uyqu buzilishi; infeksiya tarqalish xavfi; xavotir; bilim yetishmasligi. Maqsadlar: og‘riqni kamaytirish, burun nafasini tiklash, infeksiya tarqalishining oldini olish, bemorni o‘qitish.",
        "Parvarish choralari: xonani tez-tez shamollatish va namlash (havo namligi 40–60%), ko‘p iliq ichimlik, tinch rejim, bosh yuqori holatda uxlash, burunni yuvish va tomchi/purkagich qo‘llash texnikasini o‘rgatish, haroratni o‘lchash, dori rejimiga rioya qilishni nazorat qilish, chekish va sovuq/changli joydan saqlanish, tish va burun-halqum sanatsiyasini tavsiya etish. Xavfli belgilar (ko‘z qovog‘i shishi, ko‘z olmasi harakati cheklanishi, ikki ko‘rish, kuchli bosh og‘rig‘i, bo‘yin qotishi, ong buzilishi) paydo bo‘lsa — darhol shifokor.",
      ],
    },
    {
      heading: "4. Burunga dori tomizish, purkagich va burunni yuvish",
      paragraphs: [
        "Burunga tomchi tomizish: muolajadan oldin bemor burnini yengil tozalaydi (yoki hamshira turunda bilan). Bemorni o‘tqazib yoki yotqizib, boshini biroz orqaga va tomizilayotgan burun yarmi tomonga egdiradi (o‘ng burun yo‘liga tomizganda — boshni o‘ng yelka tomonga, chap yo‘lga tomizganda — chap tomonga); pipetka burun qanoti ustida tutiladi (shilliq qavatga tegmasin), 2–3 tomchi tomiziladi; bemor 1–2 daqiqa shu holatda qoladi. Boshning bunday holati tomchi o‘rta chig‘anoq va burun yo‘llariga tekis taralishiga yordam beradi.",
        "Purkagich: bemor boshini biroz oldinga egadi; purkagich uchi tashqi devor tomon yo‘naltiriladi (to‘siqqa emas — burun to‘sigi shilliq qavatini shikastlamaslik uchun), nafas olish davomida purkaladi, keyin ehtiyotkorona nafas olinadi.",
        "Burunni izotonik eritma bilan yuvish: 0,9% natriy xlorid yoki dengiz suvi eritmasi; maxsus yuvish idishi (yoki shprits-baloncha) yordamida, bemor boshi lagan ustida oldinga va yon tomonga egilgan, og‘iz ochiq, nafas og‘iz orqali; eritma bir burun teshigiga quyiladi, ikkinchisidan oqib chiqadi. «Kukushka» usuli (Proetz): bemor yotadi, boshi orqaga tashlangan; eritma bir burun yo‘liga quyilib, so‘rg‘ich yordamida siljituvchi bosim bilan sinuslar yuviladi — shifokor ko‘rsatmasi bilan. Yuvishdan keyin burunni yumshoq chayqash tavsiya etiladi.",
      ],
      bullets: [
        "Tomchi tomizishda boshni tomizilayotgan burun tomoniga egish",
        "Pipetka shilliq qavatga tegmasin; muolajadan keyin 1–2 daqiqa holatni saqlash",
        "Purkagichni tashqi devor tomon yo‘naltiring (to‘siqqa emas)",
        "Burunni yuvish: izotonik eritma, og‘iz bilan nafas",
      ],
    },
    {
      heading: "5. Gaymor bo‘shlig‘i punksiyasi va yuvish",
      paragraphs: [
        "Gaymor bo‘shlig‘i punksiyasi diagnostik (yiring olish, ekma) va davolovchi (yiringni olib tashlash, antiseptik va antibiotik yuborish) maqsadda shifokor tomonidan bajariladi. Ko‘rsatmalar: o‘tkir yiringli gaymorit, konservativ davo samarasiz, kuchli og‘riq, harorat, surunkali gaymoritning qaytalanishi. Qarshi ko‘rsatmalar: o‘tkir infeksion kasalliklar, qon kasalliklari va ivish buzilishi, yurak-qon tomir dekompensatsiyasi, bolalik (alohida shifokor qarori), bemor roziligining yo‘qligi.",
        "Tayyorgarlik: bemorga muolajani tushuntirish, yozma rozilik, ovqatdan 1–2 soat oldin, burun tozalash; kerakli asboblar: Kulikovskiy punksiya ignasi, 10–20 ml shprits, anestetik (lidokain/tetrakain), vazokonstriktorli paxta turunda, steril eritmalar (furatsillin 0,02% yoki izotonik), lotok, steril material, tamponlar. Punksiya pastki burun yo‘li orqali, pastki chig‘anoq oldingi uchidan 2 sm orqada, lateral devorda bajariladi; ignani sinus devori orqali o‘tkazish bilan bo‘shliqqa yuboriladi; aspiratsiya qilinadi, yiring bo‘lsa yuviladi.",
        "Asoratlar: havo emboliyasi (eritmani yuborganda bosim haddan oshsa), ko‘z kosasi va yonoq yumshoq to‘qimalariga eritma yoki havo tushishi, qon ketish, hushdan ketish, ignaning sinus devori orqali o‘tishi. Muolajadan keyin 15–30 daqiqa kuzatuv: nabz, bosim, burundan qon ketishi, yonoq shishi, ko‘z holati. Bemor 1–2 soat tinch yotadi, burun chayqamaydi, 24 soat jismoniy zo‘riqishdan saqlanadi.",
      ],
      bullets: [
        "Punksiya — shifokor bajaradi; hamshira tayyorlaydi va kuzatadi",
        "Pastki burun yo‘li orqali, lateral devorda",
        "Eritma sekin yuboriladi: havo emboliyasi, to‘qimalarga tushish xavfi",
        "Kuzatuv: 15–30 daqiqa; nabz, bosim, qon ketishi, yonoq/ko‘z shishi",
      ],
    },
    {
      heading: "6. Fizioterapiya va ingalyatsiya",
      paragraphs: [
        "Fizioterapiya sinusitda yallig‘lanishning o‘tkir yiringli bosqichi o‘tgandan keyin (harorat tushgach va drenaj ta’minlangach) qo‘llanadi: UVCh (ultra yuqori chastotali maydon), UFO (ultrabinafsha nur), Solluks (Minin chirog‘i), lazer, elektroforez, ingalyatsiya. Qarshi ko‘rsatmalar: yuqori harorat, yiringli jarayonning drenajsiz o‘tkir bosqichi, o‘smalar, qon ketish moyilligi, yurak-qon tomir dekompensatsiyasi, homiladorlik (ayrimlari). Isituvchi muolajalar yiring to‘planib qolgan bo‘shliqda jarayonni kuchaytirishi mumkin.",
        "Ingalyatsiya (bug‘li yoki ultratovushli nebulayzer) shilliq qavatni namlash, yumshatish va dori yetkazish uchun, izotonik eritma, mineral suv, antiseptiklar, o‘simlik yog‘li ingalyatsiyalar; harorat ko‘tarilgan, qon ketayotgan, allergiya shubhasi bo‘lgan bemorlarda ehtiyotkorlik bilan; bug‘li ingalyatsiyada kuyish xavfi — bolalarda faqat nebulayzer.",
      ],
    },
    {
      heading: "7. Asoratlar va bemorga ta’lim berish",
      paragraphs: [
        "Sinusitlarning asoratlari: orbital (ko‘z qovog‘i shishi, preseptal selyulit, subperiostal va ko‘z kosasi abssessi — ko‘z olmasi chiqishi, ikki ko‘rish, ko‘rishning pasayishi); osteomielit (peshona suyagi — Pott shishi); intrakranial (meningit, epidural/subdural abssess, miya abssessi, kavernoz sinus trombozi); surunkali bronxit, otit, pnevmoniya. Bunday belgilar paydo bo‘lsa — shoshilinch gospitalizatsiya.",
        "Bemorga tavsiyalar: burunni yuvish rejimi; tomchi va purkagichni to‘g‘ri qo‘llash; antibiotik kursini tugatish; chekish va tutundan saqlanish; tishlar sanatsiyasi; allergiyani davolash; sovuq havo va qo‘l gigienasi; uzoq yo‘lda uchishdan oldin burun nafasini tiklash; surunkali sinusitda yiliga 1–2 marta LOR nazorati.",
      ],
    },
  ],
  algorithms: [
    {
      title: "Burunga tomchi tomizish algoritmi",
      steps: [
        "Shifokor buyrug‘ini tekshiring: dori nomi, doza, muddat, yoshga mosligi. Qo‘llarni yuving.",
        "Bemorga muolajani tushuntiring; burunni yengil tozalashni so‘rang (bolalarda turunda yoki aspirator).",
        "Dori shishachasini xona haroratigacha isiting, pipetkani tekshiring.",
        "Bemorni o‘tqazing yoki yotqizing, boshini biroz orqaga va tomizilayotgan burun yarmi tomonga egdiring.",
        "Pipetkani burun qanoti ustida tuting (shilliq qavatga tegizmang), 2–3 tomchi tomizing.",
        "Bemor 1–2 daqiqa shu holatda qolsin; yengil burun qanotlarini bosib, dori taralishiga yordam bering.",
        "Ikkinchi burun yarmiga ham shu tartibda tomizing (zarur bo‘lsa).",
        "Pipetkani dezinfeksiya qiling; qo‘llarni yuving; muolajani qayd eting va bemorning reaksiyasini baholang.",
      ],
    },
    {
      title: "Burunni izotonik eritma bilan yuvish algoritmi",
      steps: [
        "Qo‘llarni yuving; izotonik eritmani (0,9% NaCl yoki dengiz suvi) 36–37°C gacha isiting.",
        "Bemorni lagan ustida o‘tqazing, boshi oldinga va yon tomonga egilgan, og‘iz ochiq.",
        "Eritma idish uchini bir burun teshigiga qo‘ying; eritmani asta-sekin quying (nafas og‘iz orqali).",
        "Eritma ikkinchi burun teshigidan oqib chiqadi; shuningdek, qo‘llarni lagan ustida tuting.",
        "Burunni yengil chayqatib (navbat bilan) tozalang; ikkinchi tomon uchun takrorlang.",
        "Idishni dezinfeksiya qiling; bemorga kuniga 2–3 marta qo‘llashni tavsiya qiling.",
      ],
    },
    {
      title: "Gaymor bo‘shlig‘i punksiyasiga tayyorlash va kuzatuv algoritmi",
      steps: [
        "Shifokor buyrug‘i va bemor roziligini tekshiring; qarshi ko‘rsatmalarni aniqlang (ivish, allergiya).",
        "Bemorga muolajani tushuntiring, tinchlantiring; burunni tozalatib, qo‘llarni yuving.",
        "Steril asboblar to‘plamini tayyorlang: Kulikovskiy ignasi, shprits, steril eritma (furatsillin 0,02%), anestetik, vazokonstriktor, turundalar, lotok.",
        "Bemorni o‘tqazing; shifokor anesteziya va punksiyani bajaradi; siz asboblarni uzatib turing.",
        "Yuvish vaqtida bemor holatini kuzating (og‘riq, rang, nabz); yiring miqdori va xarakterini qayd eting.",
        "Punksiyadan keyin 15–30 daqiqa kuzating: nabz, bosim, burun qon ketishi, yonoq/ko‘z shishi.",
        "Bemorga tinch rejim, burun chayqamaslik, jismoniy zo‘riqishdan saqlanish tushuntiriladi.",
        "Asboblar dezinfeksiya va sterilizatsiya qilinadi; hujjat to‘ldiriladi.",
      ],
      note: "Bosh aylanishi, oqarish, ko‘ngil aynishi paydo bo‘lsa muolajani to‘xtating va shifokorni chaqiring.",
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "32 yoshli bemor 8 kun avval shamollagan; hozir o‘ng yonoqda og‘riq, egilganda kuchayadi, yiringli ajralma, harorat 38,3°C, burun bitgan. Yuqori o‘ng katta oziq tishida plomba bor.",
      questions: ["Taxminiy tashxis?", "Qanday tekshiruv kerak?", "Hamshira parvarishi?"],
      answer:
        "O‘tkir yiringli gaymorit (rinogen yoki odontogen). Rentgen/KT, qon tahlili, tish ko‘rigi. Parvarish: tinch rejim, ko‘p ichimlik, xonani shamollatish, burunni yuvish, shifokor buyrug‘i bilan vazokonstriktor (5–7 kundan oshmasin) va antibiotik, haroratni o‘lchash; issiq muolajalar qo‘llanmaydi; xavfli belgilar bo‘yicha ogohlantirish.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "Bola sinusit fonida ko‘z qovog‘i shishi, qizarish va kuchli bosh og‘rig‘i, harorat 39,5°C bilan kelgan; ko‘zini ochishga qiynalmoqda.",
      questions: ["Qaysi asorat shubha qilinadi?", "Hamshira nima qiladi?"],
      answer:
        "Orbital asorat (preseptal selyulit / ko‘z kosasi abssessi). Darhol shifokor va gospitalizatsiya; bemor tinch, harorat kuzatiladi; issiq muolajalar va o‘z-o‘zidan davolash taqiqlanadi.",
    },
  ],
  selfStudy: [
    "Gaymorit va frontitlarda fizioterapevtik muolajalarni o‘tkazishda hamshiraning roli bo‘yicha referat tayyorlang.",
    "Sinusitli bemor uchun 5 bosqichli hamshiralik parvarishi rejasi (namuna) yozing.",
    "Burunni yuvish va tomchi tomizish bo‘yicha bemor uchun rasmli yo‘riqnoma tayyorlang.",
    "Sinus og‘riqlari joylashuvi sxemasi (gaymorit, frontit, etmoidit, sfenoidit) va asoratlar belgilarini chizing.",
  ],
  nursingPearls: [
    {
      tag: "PARVARISH STANDARTI",
      title: "Tomchi tomizishda bosh holati",
      text: "O‘ng burun yo‘liga tomizganda bemorning boshi biroz orqaga va o‘ng yelka tomonga egiladi — shunda dori halqumga oqib ketmay, chig‘anoqlar yuzasiga tekis tarqaladi.",
      tone: "cyan",
    },
    {
      tag: "FIZIOTERAPIYA",
      title: "Yiringli bosqichda isitmang",
      text: "O‘tkir yiringli gaymoritda yuqori harorat va drenaj yo‘q paytda issiq fizioterapiya (UVCh, Solluks) qo‘llanilmaydi — avval burun o‘tkazuvchanligi tiklanadi.",
      tone: "amber",
    },
    {
      tag: "XAVFLI BELGILAR",
      title: "Ko‘z kosasi va bosh miya asoratlari",
      text: "Ko‘z qovog‘i shishi, ko‘z olmasi chiqishi, ikki ko‘rish, kuchli bosh og‘rig‘i, bo‘yin qotishi, ong buzilishi — shoshilinch gospitalizatsiya belgilari.",
      tone: "rose",
    },
    {
      tag: "PUNKSIYADAN KEYIN",
      title: "Kuzatuv va tinch rejim",
      text: "Punksiyadan keyin 15–30 daqiqa nabz, bosim va yonoq/ko‘z holatini kuzating; 1–2 soat tinch yotish, burunni chayqamaslik tavsiya etiladi.",
      tone: "cyan",
    },
  ],
  quiz: quiz("a4", [
    [
      "Yuqori jag‘ (gaymor) bo‘shlig‘ining yallig‘lanishi nima deb ataladi?",
      "Gaymorit",
      ["Frontit", "Sfenoidit", "Etmoidit"],
      "Gaymor bo‘shlig‘i yallig‘lanishi — gaymorit (maksillyar sinusit).",
    ],
    [
      "Peshona bo‘shlig‘i yallig‘lanishi qanday ataladi?",
      "Frontit",
      ["Gaymorit", "Otit", "Faringit"],
      "Frontit — peshona bo‘shlig‘i yallig‘lanishi; og‘riq peshona va qosh sohasida.",
    ],
    [
      "Barcha yondosh bo‘shliqlarning yallig‘lanishi nima deb ataladi?",
      "Pansinusit",
      ["Monosinusit", "Rinit", "Faringit"],
      "Pansinusit — barcha sinuslarning birgalikda yallig‘lanishi.",
    ],
    [
      "Sinusitning o‘tkir shakli odatda necha haftagacha davom etadi?",
      "4 haftagacha",
      ["1 kungacha", "12 haftadan ortiq", "1 yil"],
      "O‘tkir — 4 haftagacha, o‘tkir osti — 4–12 hafta, surunkali — 12 haftadan ortiq.",
    ],
    [
      "Odontogen gaymoritning sababi qaysi?",
      "Yuqori jag‘ oziq tishlari kasalliklari",
      ["Quloq oltingugurt tiqini", "Burun suyagi sinishi faqat", "Yurak kasalligi"],
      "Yuqori katta oziq tishlarning ildizlari gaymor tubiga yaqin: tish infeksiyasi sinusga o‘tadi.",
    ],
    [
      "Rentgenda gaymor bo‘shlig‘ini ko‘rishda qaysi holat qo‘llanadi?",
      "Valters holati (burun-iyak)",
      ["Faqat yon proeksiya", "Faqat to‘g‘ri proeksiya ko‘krak", "Shuller holati"],
      "Valters holatida gaymor bo‘shliqlari va suyuqlik sathi yaxshi ko‘rinadi.",
    ],
    [
      "Sinusitni tekshirishda eng aniq tasvir beruvchi usul qaysi?",
      "Kompyuter tomografiyasi (KT)",
      ["Faqat paypaslash", "Audiometriya", "Kamerton sinamasi"],
      "KT sinuslar va osteomeatal kompleksni aniq ko‘rsatadi.",
    ],
    [
      "Burunga tomchi tomizishda bosh qanday holatda bo‘ladi?",
      "Biroz orqaga va tomizilayotgan burun yarmi tomonga egilgan",
      ["Oldinga qattiq egilgan", "To‘g‘ri, harakatsiz", "Orqaga qattiq tashlangan va yotgan"],
      "Bu holat dorining chig‘anoqlar yuzasiga tekis tarqalishini ta’minlaydi.",
    ],
    [
      "Tomchi tomizilgandan keyin bemor qancha vaqt shu holatda turadi?",
      "1–2 daqiqa",
      ["Darhol turadi", "2 soat", "Bir kecha"],
      "Dorining shilliq qavatga ta’sir etishi uchun 1–2 daqiqa kutiladi.",
    ],
    [
      "Burun purkagichining uchi qayerga yo‘naltiriladi?",
      "Burunning tashqi devori tomon",
      ["To‘siqqa qaratilib", "Yuqoriga to‘g‘ri miyaga", "Og‘izga"],
      "To‘siqqa yo‘naltirish shilliq qavatni shikastlab, qon ketishiga olib kelishi mumkin.",
    ],
    [
      "Burunni yuvish uchun qaysi eritma ishlatiladi?",
      "Izotonik (0,9% NaCl) yoki dengiz suvi eritmasi",
      ["Sof spirt", "3% yod eritmasi", "Sirka kislotasi"],
      "Izotonik eritma shilliq qavatni shikastlamay tozalaydi.",
    ],
    [
      "Gaymor bo‘shlig‘i punksiyasi qaysi yo‘l orqali bajariladi?",
      "Pastki burun yo‘li orqali, lateral devor",
      ["Tishlar orqali", "Quloq orqali", "Ko‘z kosasi orqali"],
      "Punksiya pastki burun yo‘li lateral devori orqali Kulikovskiy ignasi bilan bajariladi.",
    ],
    [
      "Punksiyada eritmani yuborishda qaysi asorat xavfi bor?",
      "Havo emboliyasi",
      ["Eshitish yaxshilanishi", "Hech qanday asorat yo‘q", "Faqat aksirish"],
      "Bosim yuqori bo‘lsa, havo yoki eritma qon tomirlar yoki yumshoq to‘qimalarga tushishi mumkin.",
    ],
    [
      "Punksiyadan keyin bemor kuzatuvi qancha vaqt davom etadi?",
      "Kamida 15–30 daqiqa",
      ["Kuzatilmaydi", "5 soniya", "Faqat 1 kun"],
      "Nabz, bosim, qon ketishi, yonoq/ko‘z shishi 15–30 daqiqa kuzatiladi.",
    ],
    [
      "Yiringli gaymoritning o‘tkir bosqichida qaysi muolaja qo‘llanmaydi?",
      "Isituvchi fizioterapiya (UVCh, Solluks)",
      ["Burunni yuvish", "Ko‘p ichimlik", "Shifokor buyurgan antibiotik"],
      "Yiring to‘plangan, drenaj yo‘q bo‘lganda isitish jarayonni kuchaytiradi.",
    ],
    [
      "Frontitda og‘riq asosan qayerda seziladi?",
      "Peshonada, ko‘z usti yoyi sohasida",
      ["Yonoqda faqat", "Quloq ortida", "Bo‘yinda"],
      "Frontit — peshona og‘rig‘i, ayniqsa ertalab kuchayadi.",
    ],
    [
      "Sinusitda ko‘z qovog‘i shishi va ko‘z olmasi chiqishi nimadan darak beradi?",
      "Ko‘z kosasi asorati (shoshilinch)",
      ["Oddiy shamollash", "Quloq tiqinini", "Tish kariesini faqat"],
      "Orbital asoratlar ko‘rishni yo‘qotishga va intrakranial tarqalishga olib kelishi mumkin.",
    ],
    [
      "Sinusitli bemorga qaysi tavsiya to‘g‘ri?",
      "Burunni yuvish, ko‘p ichimlik, xonani namlash, antibiotik kursini tugatish",
      ["Antibiotikni birinchi kuni to‘xtatish", "Vazokonstriktorni 1 oy qo‘llash", "Chekishni davom ettirish"],
      "Bu choralar drenajni yaxshilab, qaytalanish va asoratlarni kamaytiradi.",
    ],
    [
      "Kulikovskiy ignasi nima uchun ishlatiladi?",
      "Gaymor bo‘shlig‘ini punksiya qilish uchun",
      ["Quloq nog‘ora pardasini kesish uchun", "Tomoq murtagini olish uchun", "Hiqildoqni tekshirish uchun"],
      "Kulikovskiy ignasi gaymor bo‘shlig‘i punksiyasi uchun maxsus egilgan igna.",
    ],
    [
      "Sinusitni davolashda vazokonstriktor tomchilar qancha muddatdan oshmasligi kerak?",
      "5–7 kun",
      ["1 oy", "6 oy", "Muddatsiz"],
      "Uzoq qo‘llash medikamentoz rinitga olib keladi.",
    ],
  ]),
};
