import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a5: TopicContent = {
  objectives: [
    "Anginali bemorda hamshiralik jarayonini (baholash, tashxis, reja, bajarish, baho) amalga oshirish",
    "Faringoskopiya o‘tkazish va murtaklar holatini baholash",
    "Tomoqdan va burundan bakteriologik (BL) surtma olish texnikasini bexato bajarish",
    "Tomoqni chayish, ingalyatsiya va murtaklarga antiseptik surtish qoidalarini ko‘rsatish",
    "Anginali bemorni izolyatsiya qilish, parhez va ichimlik rejimini tashkil etish",
    "Difteriya shubhasi, paratonzillit va boshqa asoratlarni erta aniqlash va shoshilinch choralar ko‘rish",
  ],
  plan: [
    "Anginali bemorda hamshiralik jarayoni va parvarish",
    "Faringoskopiya algoritmi",
    "Tomoq va burundan BL surtma olish",
    "Tomoqni chayish, ingalyatsiya, murtaklarga dori surtish",
    "Surunkali tonzillitda muolajalar va profilaktika",
    "Difteriya shubhasi va shoshilinch holatlar",
  ],
  sections: [
    {
      heading: "1. Anginali bemorda hamshiralik jarayoni",
      paragraphs: [
        "Baholash bosqichida hamshira shikoyatlarni (tomoq og‘rig‘i, yutishda og‘riq, harorat, titroq, bosh og‘rig‘i, holsizlik, quloqqa tarqaluvchi og‘riq), kasallik boshlanish vaqti, kontakt (angina bilan og‘rigan), avvalgi anginalar soni, allergik anamnez va dori qabulini aniqlaydi. Obyektiv: harorat, puls, nafas soni, arterial bosim, faringoskopiya, bo‘yin limfa tugunlari, teri toshmasi.",
        "Hamshiralik tashxislari: tomoq og‘rig‘i va yutishda qiyinchilik; isitma (gipertermiya); ichimlik va ovqat iste’molining kamayishi tufayli suvsizlanish xavfi; kasallik tarqalish xavfi; asoratlar xavfi; xavotir; bilim yetishmasligi. Maqsadlar: og‘riqni kamaytirish, haroratni normallashtirish, suyuqlik balansini saqlash, infeksiyaning boshqalarga tarqalishining oldini olish, asoratlarni vaqtida aniqlash.",
        "Parvarish: yotoq rejimi (3–5 kun), alohida xona yoki parda bilan ajratish, alohida idish-tovoq va sochiq, niqob, xonani nam tozalash va shamollatish; ko‘p iliq ichimlik (kuniga 2–3 l: choy, limon, kompot, ishqorli mineral suv), yumshoq, iliq, vitaminlarga boy ovqat (bulon, pyure, yogurt); achchiq, shirin, sovuq va issiq ovqatdan saqlanish; harorat va pulsni kuniga 3–4 marta o‘lchash; antipiretik shifokor buyrug‘i bilan; antibiotik rejasini nazorat qilish.",
      ],
    },
    {
      heading: "2. Faringoskopiya (mezofaringoskopiya) algoritmi",
      paragraphs: [
        "Faringoskopiya og‘iz-halqumni ko‘zdan kechirish usuli. Bemor tekshiruvchi qarshisida o‘tiradi, ro‘parada yaxshi yoritgich yoki peshona reflektori bor. Hamshira qo‘lni yuvadi, qo‘lqop kiyadi; chap qo‘lda toza shpatelni oladi; bemor og‘zini keng ochadi, tilini tinch qo‘yadi; shpatel tilning oldingi 2/3 qismiga bosiladi (til ildiziga tegmaydi, aks holda qayt qilish refleksi), «a-a-a» deyish so‘raladi.",
        "Baholanadi: shilliq qavat rangi (me’yorda och pushti), yumshoq tanglay va uvula (harakatchanligi, simmetriya), tanglay yoylari (qizarish, shish), murtaklar (o‘lchami I–III, rangi, yuzasi, kripta ochiqligi, karash, tiqin), halqum orqa devori (qizarish, granulalar, shilliq qoplama). Karash bo‘lsa — rangi (sariq-oq, kulrang), joylashuvi, ko‘chish oson-qiyinligi (yumshoq tampon bilan, faqat shifokor ko‘rsatmasi bilan). Natija yoziladi.",
      ],
      bullets: [
        "Shpatel — tilning oldingi 2/3 qismiga, til ildiziga tegmaslik",
        "Bemor burun orqali nafas oladi, «a-a-a» deydi",
        "Murtaklar I–III daraja bo‘yicha baholanadi",
        "Karash — rang, joylashuv, ko‘chish; difteriya shubhasi — BL surtma",
      ],
    },
    {
      heading: "3. Tomoq va burundan bakteriologik surtma (BL) olish",
      paragraphs: [
        "Ko‘rsatma: tomoqda karash (difteriya shubhasi), angina, kontaktdan keyin profilaktik tekshirish, streptokokk aniqlash, bakteriya tashuvchanlikni aniqlash. Surtma antibiotik boshlashdan oldin, ovqatlanishdan oldin yoki ovqatdan 2 soat keyin, tomoq chayish va dori surtishdan oldin olinadi.",
        "Asboblar: steril tampon (paxtali cho‘p) probirkada, shpatel, steril probirkalar yoki oziq muhit, yo‘llanma blankasi (bemor ismi, yoshi, tashxis, sana, vaqt), qo‘lqop, niqob. Texnika: bemor o‘tiradi, og‘zini keng ochadi; shpatel tilni bosadi; tampon bilan tanglay murtaklari yuzasi, yoylari va karash bor joy (agar bor bo‘lsa, karash chegarasidan) aylantirib, tilga, lablarga va tishlarga tegmasdan ehtiyotkorlik bilan surtiladi; tampon darhol steril probirkaga solinadi. Burundan alohida tampon bilan har ikkala burun yo‘lidan surtma olinadi. Namuna 2 soat ichida laboratoriyaga yetkaziladi (sovutish talab etilmaydi — xona harorati).",
        "Difteriya shubhasida namuna «Shoshilinch» belgisi bilan, bemor izolyatsiya qilinadi, shifokorga va SES (epidemiologga) xabar beriladi, kontaktdagilar aniqlanadi. Streptokokkka tez-test (ekspress) ham mumkin.",
      ],
      bullets: [
        "Surtma antibiotik, chayish va dori surtishdan oldin olinadi",
        "Tilga, lablarga, tishlarga tegmaslik; steril tampon",
        "Burun va tomoqdan alohida tamponlar bilan",
        "2 soat ichida laboratoriyaga; yo‘llanma to‘liq yoziladi",
      ],
    },
    {
      heading: "4. Tomoqni chayish va ingalyatsiya",
      paragraphs: [
        "Tomoqni chayish — mexanik tozalash va antiseptik ta’sir. Ovqatdan keyin va uxlashdan oldin, kuniga 5–6 marta; eritma 36–40°C (juda issiq emas); har bir chayishda 100–150 ml eritma. Eritmalar: furatsillin 1:5000 (0,02%), sho‘r-soda eritmasi (1 stakan iliq suvga 1/2 choy qoshiq tuz va 1/2 choy qoshiq ichimlik sodasi), shuvoq, romashka, kalendula damlamasi, xlorgeksidin 0,05% (kerak bo‘lsa shifokor tavsiyasi). Texnika: boshni biroz orqaga egib, «a-a-a» deb tovush chiqarib, eritmani tomoqning orqa devoriga tegib turgan holda 15–20 soniya chayiladi, so‘ng tupuriladi; takrorlanadi. Bolalarda (kichik yoshdagilar chaya olmaydi) purkagichlar qo‘llanadi.",
        "Ingalyatsiya — dori moddalarini bug‘ yoki aerozol shaklida nafas yo‘llariga yetkazish. Bug‘li ingalyatsiya (yuzni sochiq bilan yopib, idish ustida) bolalarda kuyish xavfi sababli tavsiya etilmaydi; zamonaviy nebulayzer (kompressorli, ultratovushli) xavfsizroq. Eritmalar: izotonik NaCl, ishqorli mineral suv, antiseptiklar (shifokor buyrug‘i bilan). Muolaja davomiyligi 5–10 daqiqa; ovqatdan 1–1,5 soat keyin; ingalyatsiyadan keyin 30–60 daqiqa gaplashmaslik, ovqat yemaslik, sovuq havoga chiqmaslik. Qarshi ko‘rsatma: yuqori harorat (38°C dan ortiq), qon ketish, og‘ir yurak-o‘pka yetishmovchiligi, individual dorilarga sezuvchanlik.",
        "Murtaklarga antiseptik surtish (Lugol eritmasi, protargol, xlorofillipt) shifokor buyrug‘i bilan, steril paxta tampon bilan yumshoq, surtilgach bemor 30 daqiqa ovqat yemaydi va suv ichmaydi. Surunkali tonzillitda kriptalarni yuvish shifokor tomonidan maxsus shprits va kanyulya bilan bajariladi; hamshira asboblarni tayyorlaydi va bemorni kuzatadi.",
      ],
      bullets: [
        "Chayish: kuniga 5–6 marta, ovqatdan keyin, eritma 36–40°C",
        "Furatsillin 1:5000, sho‘r-soda, o‘simlik damlamalari",
        "Nebulayzer — bug‘li ingalyatsiyadan xavfsizroq (ayniqsa bolalarda)",
        "Dori surtish/chayishdan keyin 30 daqiqa ovqat va suv yo‘q",
      ],
    },
    {
      heading: "5. Surunkali tonzillitda muolajalar va profilaktika",
      paragraphs: [
        "Surunkali tonzillitda konservativ davo kurslari yiliga 1–2 marta o‘tkaziladi: kripta yuvish (10–15 muolaja), tonzillor, fizioterapiya (UVCh, UFO, lazer), mahalliy antiseptiklar, immunokorreksiya, vitaminlar, sanatoriy-kurort davolash. Hamshira bemorni muolajalarga tayyorlaydi, dispanser kuzatuviga chaqiradi, rejimini nazorat qiladi.",
        "Profilaktika: chiniqish, immunitetni mustahkamlash, burun nafasini tiklash, tish kariesi va boshqa infeksiya o‘choqlarini sanatsiya qilish, sovuq ichimliklardan ehtiyot bo‘lish, mavsumiy vitamin, tomoqni gigiyenik chayish, yiliga 2 marta LOR nazorati. Tonzillektomiyadan oldin bemor laborator tekshiruvlar (qon umumiy, koagulogramma, EKG, qon guruhi) va anesteziolog ko‘rigidan o‘tadi.",
      ],
    },
    {
      heading: "6. Difteriya shubhasi va shoshilinch holatlar",
      paragraphs: [
        "Murtaklarda zich kulrang karash, bo‘yin shishi, ovoz bo‘g‘iqligi, shovqinli nafas — halqum difteriyasi, krup (hiqildoq stenozi) belgisi bo‘lishi mumkin. Hamshira bemorni izolyatsiya qiladi, shifokorga xabar beradi, BL surtma oladi, bemorni yuqumli kasalliklar shifoxonasiga yuborishga tayyorlaydi. Immunizatsiya holatini aniqlaydi (emlash kartasi). Kontaktdagilar kuzatuvga olinadi. Kasallik haqida SES ga shoshilinch xabar yuboriladi.",
        "Boshqa shoshilinch holatlar: paratonzillit/abssess (bir tomonlama kuchli og‘riq, ochilmaydigan og‘iz — trizm, uvula siljishi) — shifokorga; allergik shish (Kvinke) — nafas qiyinlashuvi; nafas yo‘llari obstruksiyasi — kislorod, shoshilinch yordam.",
      ],
    },
  ],
  algorithms: [
    {
      title: "Faringoskopiya o‘tkazish algoritmi",
      steps: [
        "Qo‘llarni yuving, qo‘lqop va niqob kiying; yoritgich yoki reflektorni sozlang.",
        "Bemorga muolajani tushuntiring; uni tekshiruvchi qarshisida o‘tqazing.",
        "Bemor og‘zini keng ochadi, tilini tinch qo‘yadi.",
        "Toza shpatelni chap qo‘lda ushlab, tilning oldingi 2/3 qismiga yumshoq bosing (til ildiziga tegmang).",
        "Bemordan «a-a-a» deyishni so‘rang; yumshoq tanglay va uvula harakatini ko‘ring.",
        "Tanglay yoylari, murtaklar (o‘lchami, rangi, karash, kriptalar) va halqum orqa devorini baholang.",
        "Shpatelni olib, utilizatsiya qiling (bir martalik) yoki dezinfeksiyaga yuboring.",
        "Qo‘llarni yuving, natijani hujjatlashtiring.",
      ],
    },
    {
      title: "Tomoqdan bakteriologik (BL) surtma olish algoritmi",
      steps: [
        "Shifokor buyrug‘ini tekshiring; qo‘llarni yuving; qo‘lqop va niqob kiying; yo‘llanmani to‘ldiring.",
        "Bemorga muolajani tushuntiring; antibiotik, chayish va dori surtishdan oldin ekanligini aniqlang.",
        "Bemorni yoritgich qarshisida o‘tqazing; og‘zini keng ochishini so‘rang.",
        "Chap qo‘lda shpatel bilan tilni bosing.",
        "O‘ng qo‘lda steril tamponni tilga, lablarga, tishlarga tegizmasdan, murtaklar va yoylar yuzasi, karash bor joydan aylantirib suring.",
        "Tamponni darhol steril probirkaga soling; uni yo‘llanma bilan belgilang (ism, yosh, sana, vaqt, tashxis).",
        "Burun yo‘llaridan alohida tampon bilan surtma oling (agar buyurilgan bo‘lsa).",
        "Namunani 2 soat ichida laboratoriyaga yetkazing; qo‘llarni yuving; hujjatlashtiring.",
      ],
      note: "Difteriya shubhasida namuna «Shoshilinch» belgisi bilan yuboriladi, bemor izolyatsiya qilinadi.",
    },
    {
      title: "Tomoqni chayish algoritmi",
      steps: [
        "Qo‘llarni yuving; eritmani (36–40°C) tayyorlang: furatsillin 1:5000 yoki sho‘r-soda.",
        "Bemorga stakan (100–150 ml) bering; chayishdan oldin ovqatdan keyin ekanligini tekshiring.",
        "Bemor boshini biroz orqaga egib, «a-a-a» tovushi bilan eritmani tomoq orqa devoriga tegizib 15–20 soniya chayadi.",
        "Eritmani tupuradi (yutmaydi); takrorlaydi (kuniga 5–6 marta).",
        "Chayishdan keyin 30 daqiqa ovqat va suv iste’mol qilinmaydi.",
        "Bemorning holatini va og‘riq o‘zgarishini baholang; hujjatlashtiring.",
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "20 yoshli bemor tomoqda kuchli og‘riq va harorat 39°C bilan murojaat qildi. Murtaklar katta, qizil; chap murtakda sariq-oq karash, shpatel bilan oson ko‘chadi.",
      questions: ["Birinchi navbatda qanday tekshiruv zarur?", "Hamshira qanday maslahat beradi?"],
      answer:
        "BL surtma (tomoq va burun) — difteriyani istisno qilish va streptokokk aniqlash. Maslahat: izolyatsiya, yotoq rejimi, iliq ichimlik, chayish, antibiotik kursini tugatish, asoratlar belgilarini bilish; antibiotikdan oldin surtma olish.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario:
        "Hamshira surtma olishda tamponni bemorning tiliga tegizib oldi va surtmani 6 soatdan keyin laboratoriyaga yubordi.",
      questions: ["Xatolar nimada?", "Qanday oqibatlar bo‘lishi mumkin?"],
      answer:
        "Til va og‘iz mikroflorasi bilan ifloslanish, namunaning 2 soatdan kech yetkazilishi; natija noto‘g‘ri (soxta musbat/manfiy) bo‘lib, kasallik aniqlanmay qolishi yoki noto‘g‘ri davo bo‘lishi mumkin. Surtma qayta olinadi.",
    },
  ],
  selfStudy: [
    "Anginada tomoqni chayish, ingalyatsiya qilish va murtaklarga dori surtish texnikasini bosqichma-bosqich yozing va sherigingizga ko‘rsating.",
    "Bemor uchun «Angina — nima qilish kerak» deb nomlangan eslatma tuzing.",
    "BL surtma olish bo‘yicha chek-list tayyorlang.",
    "Surunkali tonzillitda yillik profilaktik reja (kurslar, nazorat) tuzing.",
  ],
  nursingPearls: [
    {
      tag: "AMALIY QOIDA",
      title: "Tomoq chayishdan keyingi rejim",
      text: "Tomoqni chaygandan yoki murtaklarga dori surtgandan so‘ng bemorga 30 daqiqa davomida ovqat yemaslik va suv ichmaslik tushuntiriladi.",
      tone: "cyan",
    },
    {
      tag: "BL SURTMA",
      title: "Tilga tegmang, antibiotikdan oldin oling",
      text: "Surtma antibiotik, chayish va dori surtishdan oldin olinadi; tampon tilga, lablarga va tishlarga tegmasin; namuna 2 soat ichida laboratoriyaga yetkaziladi.",
      tone: "rose",
    },
    {
      tag: "BOLALAR",
      title: "Bug‘li ingalyatsiya — kuyish xavfi",
      text: "Bolalarda issiq bug‘ ustida ingalyatsiya qilish tavsiya etilmaydi; nebulayzer xavfsizroq. Yuqori haroratda ingalyatsiya qilinmaydi.",
      tone: "amber",
    },
    {
      tag: "IZOLYATSIYA",
      title: "Alohida idish-tovoq, sochiq va niqob",
      text: "Anginali bemor boshqa oila a’zolariga yuqtirmasligi uchun alohida buyumlardan foydalanadi, xona shamollatiladi va nam tozalanadi.",
      tone: "cyan",
    },
  ],
  quiz: quiz("a5", [
    [
      "Tomoqqa antiseptik dori surtilgandan keyin bemor qancha vaqt ovqat va suv ichmasligi kerak?",
      "30 daqiqa",
      ["5 daqiqa", "3 soat", "Cheklov yo‘q"],
      "Dori moddasining mahalliy ta’siri saqlanishi uchun kamida 30 daqiqa kutiladi.",
    ],
    [
      "Faringoskopiyada shpatel qayerga bosiladi?",
      "Tilning oldingi 2/3 qismiga",
      ["Til ildiziga", "Yumshoq tanglayga", "Tishlarga"],
      "Til ildiziga tegish qayt qilish refleksini qo‘zg‘atadi.",
    ],
    [
      "BL surtma qachon olinadi?",
      "Antibiotik, chayish va dori surtishdan oldin",
      ["Antibiotik kursidan keyin", "Faqat kechqurun uxlashdan oldin", "Chayishdan keyin darhol"],
      "Dori va antibiotik mikroblar o‘sishini kamaytirib, natijani buzadi.",
    ],
    [
      "BL surtma tamponi qaysi qismlarga tegmasligi kerak?",
      "Til, lab va tishlarga",
      ["Murtaklarga", "Tanglay yoylariga", "Karash bor joyga"],
      "Til va tishlarga tegish og‘iz mikroflorasi bilan ifloslantiradi.",
    ],
    [
      "BL surtma namunasi laboratoriyaga qancha vaqt ichida yetkaziladi?",
      "2 soat ichida",
      ["5 daqiqa ichida", "24 soat ichida", "1 haftadan keyin"],
      "Mikroblar o‘limini oldini olish uchun namuna 2 soat ichida yetkaziladi.",
    ],
    [
      "BL surtma qaysi kasallikni istisno qilish uchun olinadi?",
      "Difteriyani",
      ["Rinitni", "Otosklerozni", "Oltingugurt tiqinini"],
      "Murtaklarda karash bo‘lsa, difteriya shubhasi tufayli BL surtma olinadi.",
    ],
    [
      "Tomoqni chayish uchun furatsillin eritmasi qaysi konsentratsiyada ishlatiladi?",
      "1:5000 (0,02%)",
      ["1:10", "1:2", "Sof furatsillin"],
      "Standart tomoq chayish eritmasi furatsillin 1:5000.",
    ],
    [
      "Tomoq chayish uchun eritmaning optimal harorati qancha?",
      "36–40°C",
      ["5–10°C", "60–70°C", "Muzdek"],
      "Juda issiq eritma kuydiradi, sovuq esa og‘riqni kuchaytiradi.",
    ],
    [
      "Tomoqni chayish kuniga necha marta tavsiya etiladi?",
      "5–6 marta",
      ["1 marta", "20 marta", "Hech qachon"],
      "Tez-tez chayish mexanik tozalash va antiseptik ta’sir beradi.",
    ],
    [
      "Anginali bemorni parvarishlashda qaysi qoida to‘g‘ri?",
      "Izolyatsiya, yotoq rejimi, ko‘p iliq ichimlik",
      ["Sovuq ichimliklar va muzqaymoq", "Achchiq va tuzli ovqat", "Faol sport mashg‘ulotlari"],
      "Rejim va ichimlik angina parvarishining asosi.",
    ],
    [
      "Bolalarda bug‘li ingalyatsiyaning asosiy xavfi qaysi?",
      "Kuyish",
      ["Hech qanday xavf yo‘q", "Eshitishning yaxshilanishi", "Ovozning kuchayishi"],
      "Issiq bug‘ kuydiradi; nebulayzer xavfsizroq.",
    ],
    [
      "Ingalyatsiyaga qarshi ko‘rsatma qaysi?",
      "Yuqori harorat (38°C dan ortiq) yoki qon ketish",
      ["Normal harorat", "Yengil yo‘tal", "Burun bitishi"],
      "Yuqori harorat va qon ketishda ingalyatsiya xavfli.",
    ],
    [
      "Nebulayzer bilan ingalyatsiya odatda qancha davom etadi?",
      "5–10 daqiqa",
      ["30 soniya", "2 soat", "Butun kun"],
      "Odatda 5–10 daqiqa yetarli.",
    ],
    [
      "Ingalyatsiyadan keyin nima tavsiya etiladi?",
      "30–60 daqiqa gaplashmaslik, ovqat yemaslik, sovuqqa chiqmaslik",
      ["Darhol sovuq suv ichish", "Darhol yugurish", "Baqirib qo‘shiq aytish"],
      "Shilliq qavat sezuvchan bo‘lib, dori ta’siri saqlanishi kerak.",
    ],
    [
      "Murtaklardagi zich kulrang karash, bo‘yin shishi va bo‘g‘iq ovoz qaysi kasallikni ko‘rsatadi?",
      "Difteriyani (krup xavfi bilan)",
      ["Oddiy faringitni", "Rinitni", "Oltingugurt tiqinini"],
      "Zich kulrang parda va bo‘yin shishi — difteriya belgilari; shoshilinch izolyatsiya.",
    ],
    [
      "Difteriya shubhasida hamshira kimga xabar beradi?",
      "Shifokorga va SES (epidemiolog)ga",
      ["Faqat bemorning qarindoshlariga", "Hech kimga", "Faqat dorixonaga"],
      "Difteriya xavfli yuqumli kasallik, majburiy xabarnoma talab qilinadi.",
    ],
    [
      "Paratonzillyar abssessning asosiy belgisi qaysi?",
      "Bir tomonlama kuchli og‘riq, trizm, uvula siljishi",
      ["Ikki tomonlama yengil qizarish", "Faqat burun bitishi", "Faqat quloq shovqini"],
      "Abssessda og‘iz ochish qiyin (trizm), uvula sog‘lom tomon siljiydi.",
    ],
    [
      "Surunkali tonzillitda tonzillektomiyadan oldin qaysi tekshiruvlar o‘tkaziladi?",
      "Qon umumiy tahlili, koagulogramma, EKG, qon guruhi",
      ["Faqat audiometriya", "Faqat rentgen oyoq", "Hech qanday tekshiruv shart emas"],
      "Operatsiya xavfsizligi uchun laboratoriya va EKG zarur.",
    ],
    [
      "Faringoskopiyada «a-a-a» deyish nima uchun so‘raladi?",
      "Yumshoq tanglay ko‘tarilib, halqum orqa devori va murtaklar yaxshi ko‘rinishi uchun",
      ["Bemorni tinchlantirish uchun faqat", "Quloqni tozalash uchun", "Hid bilishni tekshirish uchun"],
      "Tovush chiqarganda yumshoq tanglay ko‘tariladi, ko‘rish yaxshilanadi.",
    ],
    [
      "Qaysi holatda chayish va ingalyatsiya o‘rniga shifokor ko‘rigi shoshilinch kerak?",
      "Nafas qiyinlashuvi, so‘lak yutolmaslik, og‘iz ochilmasligi",
      ["Yengil tomoq qirishi", "Kam yo‘tal", "Uyqusizlik faqat"],
      "Bu belgilar abssess, hiqildoq shishi yoki obstruksiya xavfini bildiradi.",
    ],
  ]),
};
