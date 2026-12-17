import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const n7: TopicContent = {
  objectives: [
    "Adenoid vegetatsiyalar darajalari, klinik belgilari va asoratlarini bilish",
    "Angina tasnifi va etiologiyasini (A guruh beta-gemolitik streptokokk) tushuntirish",
    "Kataral, follikulyar, lakunar va yarali-pardali anginalarni faringoskopik belgilariga ko‘ra ajratish",
    "Anginani difteriya, infeksion mononukleoz va qon kasalliklaridagi angina o‘xshashliklaridan farqlash (qiyosiy tashxis)",
    "Surunkali tonzillit shakllari, mahalliy va umumiy belgilari hamda metatonzillyar asoratlarini (revmatizm, glomerulonefrit, endokardit) tushuntirish",
    "Angina va surunkali tonzillitni davolash, profilaktika va hamshiralik parvarishi tamoyillarini bilish",
  ],
  plan: [
    "Burun-halqum kasalliklari: adenoid vegetatsiyalar, o‘tkir va surunkali faringit",
    "Angina tushunchasi, tasnifi, etiologiyasi va patogenezi",
    "Angina turlari: kataral, follikulyar, lakunar, yarali-pardali",
    "Qiyosiy tashxis: difteriya, infeksion mononukleoz, qon kasalliklari",
    "Anginaning asoratlari va davolash tamoyillari",
    "Surunkali tonzillit: tasnifi, klinikasi, asoratlari, davolash va profilaktika",
  ],
  sections: [
    {
      heading: "1. Adenoid vegetatsiyalar (adenoidlar)",
      paragraphs: [
        "Adenoidlar — burun-halqum (halqum) murtagining patologik kattalashishi. 3–10 yoshdagi bolalarda ko‘p uchraydi, balog‘at yoshida murtak qisqaradi. Sabablari: tez-tez takrorlanadigan o‘tkir respirator infeksiyalar, allergiya, irsiy moyillik, noqulay ekologiya, sun’iy ovqatlantirish.",
        "Klinikasi: burun nafasining qiyinlashuvi, og‘iz ochiq holda uxlash, xurrak, uyquda to‘xtab-to‘xtab nafas (apnoe), burunning «yopiq» tembri bilan gapirish (rinolaliya clausa), eshitishning pasayishi (Yevstaxiy nayi teshigi bekilishi), takroriy otit, bosh og‘rig‘i, charchash, diqqat pasayishi. Uzoq davom etsa «adenoid yuz» shakllanadi: yuz cho‘zinchoq, og‘iz yarim ochiq, burun-lab burmalari silliqlashgan, yuqori jag‘ tor, tishlar noto‘g‘ri o‘sadi, ko‘krak qafasi o‘zgaradi.",
        "Darajalar (burun-halqum bo‘shlig‘ining/xoanalarning yopilishiga ko‘ra): I daraja — xoanalar 1/3 qismigacha (faqat tungi burun bitishi), II daraja — 2/3 qismigacha (kunduzi ham og‘iz orqali nafas, xurrak), III daraja — xoanalar deyarli to‘liq yopiq (burun orqali nafas yo‘q). Tashxis: orqa rinoskopiya, endoskopiya, yon rentgenogramma, palpatsiya.",
        "Davolash: I daraja va allergik komponentda konservativ (burunni yuvish, intranazal steroidlar, allergiyani davolash); II–III daraja yoki asoratlar (eksudativ otit, apnoe, takroriy otit) bo‘lsa — adenotomiya (umumiy yoki mahalliy og‘riqsizlantirishda). Operatsiyadan keyin 1–2 hafta jismoniy zo‘riqish va issiq vannalar cheklanadi, yumshoq sovuq ovqat tavsiya etiladi.",
      ],
      bullets: [
        "Belgilari: og‘iz orqali nafas, xurrak, burunning yopiq tembri, eshitishning pasayishi",
        "Asoratlar: eksudativ va takroriy otit, sinusit, adenoid yuz, apnoe, enurez",
        "Adenotomiya: II–III daraja va asoratlarda",
      ],
    },
    {
      heading: "2. Faringit",
      paragraphs: [
        "Faringit — halqum shilliq qavatining yallig‘lanishi. O‘tkir faringit asosan virusli (rinovirus, adenovirus), kamdan-kam bakterial. Belgilari: tomoqda qirilish, quruqlik, yutinishda og‘riq, yengil isitma; halqum orqa devori giperemiyalangan, shishgan, donachali. Surunkali faringit (kataral, gipertrofik, atrofik) chekish, changli havo, alkogol, reflyuks, burun nafasi buzilishi sharoitida rivojlanadi.",
        "Davolash: mahalliy antiseptiklar (so‘rish tabletkalari, purkagichlar), iliq sho‘r-soda eritmasi bilan chayish, ko‘p iliq ichimlik, tomoqni asrash (o‘tkir, issiq, sovuq ovqatlardan), ingalyatsiya; antibiotik faqat bakterial etiologiya aniq bo‘lsa. Chekishni tashlash va burun nafasini tiklash profilaktika asosi.",
      ],
    },
    {
      heading: "3. Angina: tushuncha, etiologiya, patogenez",
      paragraphs: [
        "Angina (o‘tkir tonzillit) — halqum limfoid halqasi, asosan tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi. Qo‘zg‘atuvchi ko‘pincha A guruh beta-gemolitik streptokokk (Streptococcus pyogenes), kamroq stafilokokk, pnevmokokk, viruslar (adenovirus, Epshteyn–Barr, Koksaki), zamburug‘lar. Yuqish yo‘llari: havo-tomchi, ovqat (sut, salat), kontakt, endogen (surunkali o‘choqdan).",
        "Xavf omillari: sovqotish, immunitet pasayishi, charchoq, noto‘g‘ri ovqatlanish, burun nafasi buzilishi, tish kariesi, surunkali tonzillit. Kasallik kuz-qish va erta bahor oylarida ko‘p uchraydi. Inkubatsiya davri 1–3 kun.",
      ],
    },
    {
      heading: "4. Anginaning klinik turlari",
      paragraphs: [
        "Birlamchi anginalar uch asosiy klinik-morfologik shaklga bo‘linadi. Kataral angina — eng yengil: tomoqda og‘riq, quruqlik, yengil umumiy holsizlik, harorat subfebril; murtaklar giperemiyalangan, biroz shishgan, karashsiz. Follikulyar angina — keskin boshlanadi: harorat 38–40°C, titroq, bosh og‘rig‘i, kuchli yutinishda og‘riq (quloqqa tarqaladi); murtaklar kattalashgan, qip-qizil, yuzasida mayda (1–3 mm) sariq-oq yiringli follikulalar ko‘rinadi («yulduzli osmon»). Lakunar angina — follikulyar singari og‘ir: murtak kriptalaridan chiqadigan sariq-oq karash lakunalarni to‘ldiradi va birlashib, murtak yuzasini qoplashi mumkin (lekin murtaklar chegarasidan chiqmaydi, shpatel bilan oson olinadi va surtilmaydi, qon ketmaydi).",
        "Yarali-pardali (Simanovskiy–Plaut–Vensan) angina — bir tomonlama yaralar va kulrang-sarg‘ish parda, sassiq hid, yengil umumiy holat; qo‘zg‘atuvchi — fuzospirillyar simbioz. Ikkilamchi (simptomatik) anginalar yuqumli kasalliklarda (difteriya, skarlatina, infeksion mononukleoz) va qon kasalliklarida (agranulotsitoz, o‘tkir leykoz) uchraydi.",
        "Aniqlash bo‘yicha muhim bo‘lgan klinik mezonlar (Centor/McIsaac): isitma >38°C, murtaklarda eksudat, bo‘yin oldingi limfa tugunlari kattalashgan va og‘riqli, yo‘talning bo‘lmasligi. Mezonlar soni ko‘p bo‘lsa streptokokk ehtimoli yuqori — tez-test yoki kultura bilan tasdiqlanadi.",
      ],
      bullets: [
        "Kataral: yengil, murtaklar qizargan, karashsiz",
        "Follikulyar: 1–3 mm sariq-oq follikulalar, harorat 38–40°C",
        "Lakunar: kriptalarda sariq-oq karash, murtak chegarasidan chiqmaydi",
        "Yarali-pardali: bir tomonlama yara, sassiq hid, harorat past",
      ],
    },
    {
      heading: "5. Qiyosiy tashxis: difteriya va boshqa kasalliklar",
      paragraphs: [
        "Halqum difteriyasi (qo‘zg‘atuvchi — Corynebacterium diphtheriae, Leffler tayoqchasi) angina bilan adashtirilishi mumkin. Farqi: karash zich, kulrang-oq, murtak chegarasidan chiqib tanglay yoylari, uvula va tanglayga tarqaladi, plyonka qiyin ko‘chadi, ko‘chirilganda yuza qonaydi, suvda cho‘kadi; harorat o‘rtacha (38°C atrofida), yutinishda og‘riq kam, bo‘yin shishi, toksemiya. Tashxis BL surtma (burun va tomoq) bilan tasdiqlanadi. Difteriya shubhasida bemor yuqumli kasalliklar kasalxonasiga yuboriladi, kasallik haqida SES ga shoshilinch xabar beriladi.",
        "Infeksion mononukleoz (Epshteyn–Barr virusi) — uzoq isitma, polilimfadenit (ayniqsa orqa-bo‘yin), jigar va taloq kattalashishi, murtaklarda kulrang-oq karash, qonda atipik mononuklearlar. Agranulotsitar va leykoz anginasida nekroz yaralari, qonda keskin o‘zgarishlar (leykopeniya yoki blastlar). Skarlatinada «yong‘oqsimon» yorqin qizarish, bo‘yin va tanada mayda toshma, «malina tili».",
      ],
      bullets: [
        "Difteriya: zich kulrang parda, murtakdan tashqariga tarqaladi, ko‘chirganda qonaydi",
        "Angina: karash yumshoq, murtak chegarasida, oson ko‘chadi, qon yo‘q",
        "Har qanday shubhali karash — BL surtma + shifokorga xabar",
      ],
    },
    {
      heading: "6. Anginaning asoratlari va davolash",
      paragraphs: [
        "Mahalliy asoratlar: paratonzillit va paratonzillyar abssess (kuchli bir tomonlama og‘riq, trizm, siljigan uvula), parafaringeal va halqum orti abssessi, bo‘yin limfadeniti, o‘tkir otit. Umumiy (metatonzillyar) asoratlar: o‘tkir revmatik isitma (revmatizm), poststreptokokkli glomerulonefrit, miokardit, endokardit, artrit — kasallikdan 2–3 hafta o‘tgach rivojlanishi mumkin; shuning uchun antibiotik kursini to‘liq tugatish shart.",
        "Davolash: yotoq rejimi (ayniqsa dastlabki 3–5 kun), izolyatsiya (alohida idish-tovoq, sochiq, niqob), iliq, yumshoq, vitaminlarga boy ovqat, ko‘p iliq ichimlik, yuqori haroratda antipiretiklar. Etiotrop davo — penitsillin guruhi (fenoksimetilpenitsillin yoki amoksitsillin) 10 kun; penitsillinga allergiyada makrolidlar yoki sefalosporinlar shifokor tanlovi bilan. Mahalliy: antiseptik eritmalar bilan chayish (furatsillin, sho‘r-soda), so‘rish tabletkalari, ingalyatsiya. Issiq kompresslar, spirtli chayishlar va o‘z-o‘zidan antibiotik qabul qilish tavsiya etilmaydi (kompress faqat shifokor ruxsati bilan). Nazorat: kasallikdan keyin umumiy qon va siydik tahlili, EKG (asoratlarni istisno qilish uchun).",
      ],
      bullets: [
        "Antibiotik kursi 10 kun — kerakli muddatni to‘liq o‘tash shart",
        "Izolyatsiya: alohida idish-tovoq, niqob, tez-tez shamollatish",
        "Asoratlarni kuzatish: bo‘g‘im og‘rig‘i, siydik o‘zgarishi, yurak urishi",
      ],
    },
    {
      heading: "7. Surunkali tonzillit",
      paragraphs: [
        "Surunkali tonzillit — tanglay murtaklarining uzoq davom etadigan yallig‘lanishi bo‘lib, infeksiya o‘chog‘i sifatida organizmning sensibilizatsiyasiga olib keladi. Sabablari: takroriy anginalar, burun nafasi buzilishi, tish kariesi, sinusit, immunitet pasayishi. Murtaklar kripta tiqinlari (kazeoz massalar) bilan to‘lgan, ularning kapsulasi qalinlashgan, atrofdagi to‘qima bilan bitishgan.",
        "Preobrazhenskiy tasnifi bo‘yicha: oddiy (kompensatsiyalangan) shakl — faqat mahalliy belgilar; toksik-allergik shakl 1-darajali (mahalliy belgilar + takroriy anginalar, subfebrilitet, charchash) va 2-darajali (qo‘shimcha: yurak sohasida og‘riq, bo‘g‘im og‘rig‘i, buyrak va yurak funksiyasi buzilishi). Mahalliy belgilar: Gize (oldingi tanglay yoylari chetining qizarishi), Zak (yoylar chetining shishishi), Preobrazhenskiy (yoylar yuqori qismida valiksimon qalinlashish) belgilari, kriptalarda yiringli tiqin, bo‘yin regionar limfa tugunlarining kattalashishi.",
        "Bemorlar tomoqda noqulaylik, og‘izdan yoqimsiz hid, tez-tez qaytalanuvchi angina, uzoq davom etuvchi subfebril harorat, tez charchash, yurak sohasida og‘riqdan shikoyat qiladilar. Davolash — konservativ: murtak kriptalarini antiseptik eritma bilan yuvish (shifokor tomonidan), tonzillor apparat, fizioterapiya, immun korreksiya, antibiotiklar kurslari, burun nafasini tiklash va og‘iz bo‘shlig‘i sanatsiyasi. Tonzillektomiya ko‘rsatmalari: konservativ davo samarasizligi; yiliga 3–4 va undan ko‘p angina; paratonzillyar abssess takrorlanishi; toksik-allergik shakl 2-daraja; metatonzillyar asoratlar (revmatizm, glomerulonefrit, endokardit); murtaklar kattaligi tufayli nafas va yutish buzilishi.",
      ],
      bullets: [
        "Oddiy va toksik-allergik (1, 2 daraja) shakllar",
        "Mahalliy belgilar: Gize, Zak, Preobrazhenskiy; kriptalarda yiringli tiqin",
        "Tonzillektomiya: takroriy angina/abssess, 2-daraja toksik-allergik shakl, asoratlar",
        "Eng xavfli asoratlar: revmatizm, miokardit/endokardit, glomerulonefrit",
      ],
    },
    {
      heading: "8. Profilaktika va hamshiralik parvarishi",
      paragraphs: [
        "Profilaktika: chiniqish, toza ovqat va sut mahsulotlarini issiqlik bilan ishlash, burun nafasini tiklash, tish va ichki a’zolar kasalliklarini davolash, surunkali tonzillitni nazoratda ushlash, yil davomida dispanser kuzatuvi, mavsumiy vitamin va immunitetni mustahkamlash. Bemor bilan muloqotda hamshira antibiotik kursini tugatish, asoratlar belgilarini bilish, chayish eritmalarini tayyorlash va ingalyatsiya texnikasini tushuntiradi.",
        "Parvarish: harorat va pulsni muntazam o‘lchash, ichimlik rejimini kuzatish, tomoq chayishda eritma harorati 36–38°C, so‘rish tabletkalari faqat ovqatdan keyin; sovuq va issiq ovqat taqiqlanadi; xonani nam tozalash va shamollatish. Bemor boshqa a’zolar asoratlari (bo‘g‘im og‘rig‘i, yurak urishi, shishlar, siydik rangi o‘zgarishi) paydo bo‘lsa darhol shifokorga murojaat etishi kerakligi tushuntiriladi.",
      ],
    },
  ],
  tables: [
    {
      title: "Angina turlarining qiyosiy tavsifi",
      head: ["Belgi", "Kataral", "Follikulyar", "Lakunar", "Yarali-pardali"],
      rows: [
        ["Harorat", "Subfebril", "38–40°C", "38–40°C", "Past yoki subfebril"],
        ["Murtaklar", "Qizargan, biroz shishgan", "Katta, qizil, 1–3 mm sariq follikulalar", "Kriptalarda sariq-oq karash", "Bir tomonlama yara va kulrang parda"],
        ["Karash", "Yo‘q", "Yo‘q (follikulalar ko‘rinadi)", "Murtak chegarasida, oson ko‘chadi", "Yara usti parda, sassiq hid"],
        ["Umumiy holat", "Yengil", "Og‘ir", "Og‘ir", "Qoniqarli"],
        ["Qo‘zg‘atuvchi", "Virus/bakteriya", "Streptokokk", "Streptokokk", "Fuzospirillyar simbioz"],
      ],
    },
    {
      title: "Angina va difteriyaning qiyosiy tashxisi",
      head: ["Belgi", "Angina", "Halqum difteriyasi"],
      rows: [
        ["Boshlanishi", "O‘tkir, harorat 39–40°C", "Sekin, harorat 37,5–38,5°C"],
        ["Og‘riq", "Kuchli", "Yengil yoki yo‘q"],
        ["Karash", "Sariq-oq, murtak chegarasida, oson ko‘chadi", "Zich, kulrang, tarqaladi, qiyin ko‘chadi, qonaydi"],
        ["Bo‘yin", "Regionar limfa tugunlari og‘riqli", "Shish (toksik shaklda), limfa tugunlari kattalashgan"],
        ["Aniqlash", "Klinik + streptokokk testi", "BL surtma (Leffler tayoqchasi) — shoshilinch"],
        ["Taktika", "Uyda yoki poliklinikada davolash", "Yuqumli kasalliklar shifoxonasi, serum, SES ga xabar"],
      ],
    },
    {
      title: "Adenoid darajalari",
      head: ["Daraja", "Xoanalar yopilishi", "Klinik belgi"],
      rows: [
        ["I", "1/3 gacha", "Tungi burun bitishi, yengil xurrak"],
        ["II", "2/3 gacha", "Kunduzi og‘iz orqali nafas, xurrak, eshitish pasayishi"],
        ["III", "Deyarli to‘liq", "Burun nafasi yo‘q, adenoid yuz, otit, apnoe"],
      ],
    },
    {
      title: "Surunkali tonzillit: Preobrazhenskiy tasnifi",
      head: ["Shakl", "Mahalliy belgilar", "Umumiy belgilar", "Davo"],
      rows: [
        ["Oddiy (kompensatsiyalangan)", "Bor", "Yo‘q", "Konservativ, kuzatuv"],
        ["Toksik-allergik 1-daraja", "Bor", "Takroriy angina, subfebrilitet, charchash", "Konservativ, kurslar; samarasiz bo‘lsa jarrohlik"],
        ["Toksik-allergik 2-daraja", "Bor", "Yurak, bo‘g‘im, buyrak funksiyasi buzilishi, revmatizm", "Tonzillektomiya"],
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "17 yoshli bemorda 2 kun oldin harorat 39,2°C gacha ko‘tarilgan, tomoqda kuchli og‘riq, bo‘yinda limfa tugunlari og‘riqli. Murtaklar qizil, katta, kriptalarda sariq-oq karash, karash shpatel bilan oson olinadi. Yo‘tal yo‘q.",
      questions: ["Tashxis?", "Qaysi tekshiruvlar zarur?", "Hamshira nimalarni tushuntiradi?"],
      answer:
        "Lakunar angina (A guruh streptokokk ehtimoli yuqori — Centor mezonlari 4 ta). Tekshiruv: tomoq va burundan BL surtma (difteriyani istisno qilish), tez-test, umumiy qon tahlili. Hamshira: yotoq rejimi, izolyatsiya, iliq ichimlik, chayish, antibiotik kursini 10 kun to‘liq tugatish, asoratlar belgilari (bo‘g‘im og‘rig‘i, siydik o‘zgarishi, yurak urishi) haqida ogohlantirish.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "Bemorda murtaklarda zich kulrang karash tanglayga tarqalgan, ko‘chirishga uringanda qonaydi; harorat 38°C, bo‘yinda shish.",
      questions: ["Qaysi kasallikni birinchi navbatda istisno qilish kerak?", "Hamshiraning birinchi harakatlari?"],
      answer:
        "Halqum difteriyasi. Bemor izolyatsiya qilinadi, shifokorga xabar beriladi, burun va tomoqdan BL surtma olinadi, yuqumli kasalliklar shifoxonasiga yuborishga tayyorlanadi, SES ga shoshilinch xabarnoma yuboriladi; kontaktlar aniqlanadi.",
    },
  ],
  selfStudy: [
    "Surunkali tonzillit asoratlari (revmatizm, miokardit, nefrit) va ularning oldini olish bo‘yicha referat tayyorlang.",
    "Angina va difteriya qiyosiy jadvalini rasmlar bilan boyiting.",
    "Adenoid vegetatsiyalar bo‘lgan bola ota-onasi uchun maslahatnoma tuzing.",
    "«Insert» jadvalini to‘ldiring: bilganlarim (V), yangi ma’lumot (+), qarama-qarshi (–), tushunarsiz (?).",
  ],
  nursingPearls: [
    {
      tag: "EPIDEMIOLOGIK XUSHYORLIK",
      title: "Har qanday karashli anginada BL surtma",
      text: "Murtaklarda karash aniqlanganda difteriyani istisno qilish uchun antibiotik boshlashdan oldin burun va tomoqdan bakteriologik surtma olinadi.",
      tone: "rose",
    },
    {
      tag: "ASORATLARNI OLDINI OLISH",
      title: "Antibiotik kursini 10 kun to‘liq tugating",
      text: "Streptokokkli anginada davolash erta to‘xtatilsa revmatizm, glomerulonefrit va yurak shikastlanishi xavfi oshadi. Bemorni kursning to‘liq tugatilishiga ishontiring.",
      tone: "amber",
    },
    {
      tag: "PARVARISH",
      title: "Chayish eritmasi harorati",
      text: "Tomoq chayish uchun eritma 36–38°C bo‘lishi kerak; juda issiq yoki sovuq eritma og‘riqni kuchaytiradi. Chayishdan keyin 30 daqiqa ovqat va suv iste’mol qilinmaydi.",
      tone: "cyan",
    },
    {
      tag: "IZOLYATSIYA",
      title: "Angina yuqumli",
      text: "Anginali bemor alohida idish-tovoq, sochiq ishlatadi, niqob taqadi; xona tez-tez shamollatiladi va nam tozalanadi.",
      tone: "cyan",
    },
  ],
  quiz: quiz("n7", [
    [
      "Surunkali tonzillitning eng xavfli tizimli (metatonzillyar) asoratlari qaysilar?",
      "Revmatizm, miokardit, glomerulonefrit",
      ["Katarakta va glaukoma", "Otomikoz va oltingugurt tiqini", "Sinusit va rinit"],
      "A guruh streptokokk toksinlari yurak, bo‘g‘imlar va buyraklarni zararlashi mumkin.",
    ],
    [
      "Anginaning asosiy qo‘zg‘atuvchisi qaysi?",
      "A guruh beta-gemolitik streptokokk",
      ["Klebsiella ozaenae", "Aspergillus", "Escherichia coli faqat"],
      "Ko‘pchilik bakterial anginalar A guruh beta-gemolitik streptokokk (S. pyogenes) tufayli.",
    ],
    [
      "Follikulyar anginada murtaklar yuzasida qanday o‘zgarish ko‘rinadi?",
      "1–3 mm sariq-oq yiringli follikulalar («yulduzli osmon»)",
      ["Zich kulrang parda", "Bir tomonlama chuqur yara va sassiq hid", "Toshma va «malina tili»"],
      "Follikulyar anginada murtak yuzasida mayda sariq-oq follikulalar ko‘rinadi.",
    ],
    [
      "Difteriyada murtaklardagi karashning xarakteri qanday?",
      "Zich kulrang parda, tarqaladi, qiyin ko‘chadi va qonaydi",
      ["Yumshoq, oson ko‘chadi, qon yo‘q", "Faqat sariq-oq nuqtalar", "Karash bo‘lmaydi"],
      "Difteriya plyonkasi murtak chegarasidan chiqadi, qiyin ko‘chadi, ko‘chirganda qonaydi.",
    ],
    [
      "Difteriya shubhasida birinchi navbatda nima qilinadi?",
      "Burun va tomoqdan BL surtma olinadi, bemor izolyatsiya qilinadi",
      ["Faqat chayish buyuriladi", "Kuzatuvsiz uyga jo‘natiladi", "Faqat quloq tomchisi tomiziladi"],
      "Difteriya xavfli yuqumli kasallik — BL surtma, izolyatsiya, SES ga xabar.",
    ],
    [
      "Anginada penitsillin guruhi antibiotiklarini odatda necha kun qabul qilish tavsiya etiladi?",
      "10 kun",
      ["1 kun", "3 kun", "30 kun"],
      "Revmatizm va boshqa asoratlarni oldini olish uchun streptokokkli anginada 10 kunlik kurs zarur.",
    ],
    [
      "Adenoid III darajasida qanday holat kuzatiladi?",
      "Xoanalar deyarli to‘liq yopiq, burun nafasi yo‘q",
      ["Faqat tungi yengil xurrak", "Burun nafasi to‘liq saqlanadi", "Murtak kichraygan"],
      "III darajada burun orqali nafas olish yo‘q, adenoid yuz, otit va apnoe xavfi.",
    ],
    [
      "Adenoidlar nima sababdan eshitishni pasaytirishi mumkin?",
      "Yevstaxiy nayi teshigini bekitib, eksudativ otit chaqiradi",
      ["Hid nervini shikastlaydi", "Ichki quloq chig‘anog‘ini bevosita yemiradi", "Tashqi eshituv yo‘lini to‘ldiradi"],
      "Kattalashgan adenoid nay teshigini yopib, o‘rta quloqda suyuqlik to‘planishiga olib keladi.",
    ],
    [
      "Centor (McIsaac) mezonlariga kirmaydigan belgi qaysi?",
      "Yo‘talning mavjudligi",
      ["Harorat >38°C", "Murtaklarda eksudat", "Bo‘yin oldingi limfa tugunlarining kattalashishi"],
      "Mezonlarga yo‘talning YO‘QLIGI kiradi; yo‘tal bo‘lsa virusli sabab ehtimoli oshadi.",
    ],
    [
      "Yarali-pardali (Simanovskiy–Plaut–Vensan) anginaning o‘ziga xos belgisi qaysi?",
      "Bir tomonlama yara va sassiq hid, harorat past",
      ["Ikki tomonlama follikulalar va harorat 40°C", "Faqat toshma", "Hech qanday mahalliy o‘zgarish yo‘q"],
      "Bu angina bir tomonlama yara va kulrang parda, sassiq hid bilan, umumiy holat qoniqarli.",
    ],
    [
      "Surunkali tonzillitda tonzillektomiya ko‘rsatmasi qaysi?",
      "Konservativ davo samarasizligi, takroriy angina yoki paratonzillyar abssess, 2-daraja toksik-allergik shakl",
      ["Faqat bir marta angina o‘tkazgan bemor", "Oddiy shamollash", "Faqat tomoq quruqligi"],
      "Tonzillektomiya takroriy anginalar, abssess, asoratlar va konservativ davo samarasizligida bajariladi.",
    ],
    [
      "Surunkali tonzillitda Gize belgisi nimani bildiradi?",
      "Tanglay yoylarining qizarishi",
      ["Kriptalardagi tiqinlarning yo‘qligini", "Hiqildoq shishi", "Burun to‘sig‘i qiyshayishini"],
      "Gize belgisi — oldingi tanglay yoylari chetining giperemiyasi.",
    ],
    [
      "Angina bilan og‘rigan bemorni parvarishlashda nima tavsiya etiladi?",
      "Izolyatsiya, yotoq rejimi, iliq ichimlik va yumshoq ovqat, chayish",
      ["Muzdek ichimlik va achchiq ovqat", "Qizg‘in jismoniy mashqlar", "Yo‘l-yo‘riqsiz mustaqil ravishda antibiotik"],
      "Yotoq rejimi, izolyatsiya, ko‘p iliq ichimlik va yumshoq ovqat angina parvarishining asosi.",
    ],
    [
      "Infeksion mononukleozda qonda nima aniqlanadi?",
      "Atipik mononuklearlar",
      ["Faqat gemoglobin pasayishi", "Faqat eritrotsitlar ko‘payishi", "Hech narsa o‘zgarmaydi"],
      "Infeksion mononukleozda atipik mononuklear hujayralar, polilimfadenit, gepatosplenomegaliya xos.",
    ],
    [
      "Anginadan keyin 2–3 hafta o‘tgach qaysi shikoyat metatonzillyar asoratdan darak berishi mumkin?",
      "Bo‘g‘imlar og‘rig‘i, siydik rangining o‘zgarishi, yurak urishi",
      ["Burun bitishi", "Oltingugurt tiqini", "Quloq shovqinining yo‘qolishi"],
      "Revmatik isitma, glomerulonefrit va miokardit belgilari: bo‘g‘im og‘rig‘i, shish, siydik o‘zgarishi, yurak urishi.",
    ],
  ]),
};
