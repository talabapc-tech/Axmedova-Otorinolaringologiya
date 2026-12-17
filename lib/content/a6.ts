import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const a6: TopicContent = {
  objectives: [
    "Halqum kasalliklari (faringit, paratonzillit, paratonzillyar va halqum orti abssesslari) bilan og‘rigan bemorni baholash va hamshiralik tashxislarini qo‘yish",
    "Paratonzillyar abssess belgilarini (bir tomonlama kuchli og‘riq, trizm, gipersalivatsiya, uvula siljishi) tanish va shoshilinch choralar ko‘rish",
    "Adenotomiya va tonzillektomiya uchun bemorni tayyorlash (psixologik, laborator, parhez)",
    "Operatsiyadan keyingi davrda bemor holatini, qon ketish belgilarini, ovqatlanish va og‘riq nazoratini ta’minlash",
    "Halqum yot jismi, kuyishi va jarohatida birinchi yordam ko‘rsatish",
    "Klinik keys tahlili asosida hamshiralik parvarishi standartini bajarish va hujjatlashtirish",
  ],
  plan: [
    "Halqum kasalliklarida hamshiralik jarayoni",
    "Paratonzillit va abssesslar: klinikasi va parvarishi",
    "Adenotomiya va tonzillektomiyaga tayyorgarlik",
    "Operatsiyadan keyingi parvarish: qon ketish nazorati, ovqatlanish, og‘riq",
    "Halqum yot jismi va kuyishida shoshilinch yordam",
    "Klinik keys tahlili",
  ],
  sections: [
    {
      heading: "1. Halqum kasalliklarida hamshiralik jarayoni",
      paragraphs: [
        "Halqum kasalliklari (o‘tkir va surunkali faringit, tonzillit, adenoid, abssesslar, yot jismlar, kuyishlar) bilan og‘rigan bemorni parvarishlashda hamshira 5 bosqichli jarayonga amal qiladi. Baholash: shikoyatlar (tomoq og‘rig‘i, yutishda og‘riq, nafas qiyinlashuvi, so‘lak ajralishi, ovoz o‘zgarishi, harorat), og‘riq shkalasi, yutish funksiyasi, nafas holati, ovqatlanish, ichimlik, uyqu va psixologik holat.",
        "Asosiy hamshiralik tashxislari: og‘riq (yallig‘lanish bilan bog‘liq); yutishning buzilishi; ovqatlanishning yetishmasligi; suvsizlanish xavfi; nafas yo‘llari o‘tkazuvchanligining buzilishi xavfi; qon ketish xavfi (operatsiyadan keyin); infeksiya xavfi; xavotir va qo‘rquv; bilim yetishmasligi. Maqsadlar: og‘riqni kamaytirish, yutishni va ovqatlanishni ta’minlash, nafasni saqlash, asoratlarni oldini olish, bemorni o‘rgatish.",
      ],
    },
    {
      heading: "2. Faringit va halqumning boshqa yallig‘lanishlari",
      paragraphs: [
        "O‘tkir faringit — halqum shilliq qavatining yallig‘lanishi: tomoqda qirilish, quruqlik, yutishda og‘riq, yengil isitma; halqum orqa devori qizargan, shishgan. Parvarish: tinch rejim, gaplashishni cheklash, ko‘p iliq ichimlik, yumshoq ovqat, tomoqni chayish, so‘rish tabletkalari, burun nafasini tiklash, chekishni to‘xtatish, xonani namlash.",
        "Surunkali faringit: kataral, gipertrofik (lateral tizmalar va follikulalar kattalashgan, tomoq ortidan shilliq oqishi), atrofik (quruq, yupqa, yaltiroq shilliq qavat) shakllari. Davolash: sababni bartaraf etish (chekish, rinit, sinusit, reflyuks, noqulay mehnat sharoiti), mahalliy namlovchi va yumshatuvchi vositalar, ingalyatsiya, fizioterapiya, tomoqni yengillik bilan chayish.",
      ],
    },
    {
      heading: "3. Paratonzillit va paratonzillyar abssess",
      paragraphs: [
        "Paratonzillit — tanglay murtagi atrofidagi kletchatkaning yallig‘lanishi (anginaning, surunkali tonzillitning asorati). Bosqichlari: infiltrativ (shishgan, qizargan, og‘riq) va abssess (yiring to‘planishi). Paratonzillyar abssess odatda angina o‘tgandan 3–5 kun keyin (bemor «yaxshilangandan keyin yana yomonlashadi») boshlanadi: bir tomonlama kuchli tomoq og‘rig‘i (quloq, tish va jagga tarqaladi), yutish juda og‘riqli, so‘lak yutolmaslik va uni oqizish (gipersalivatsiya), og‘iz ochishning qiyinlashishi (trizm — chaynov mushaklari spazmi), bosh bir tomonga egilgan, «bo‘g‘iq, yopiq» ovoz («og‘izda kartoshka»), og‘izdan sassiq hid, harorat 38–39°C, regionar limfa tugunlari kattalashgan. Faringoskopiyada: tanglay yoyi va yumshoq tanglay bir tomonlama bo‘rtgan, giperemik, uvula sog‘lom tomonga siljigan.",
        "Davolash: statsionarda; abssess ochiladi (punksiya yoki kesish) — shifokor tomonidan, mahalliy anesteziya bilan; antibiotik (penitsillin, sefalosporin, metronidazol bilan) vena yoki mushak ichiga; og‘riq qoldiruvchi; tomoqni chayish; ichimlik. Abssess takrorlansa yoki surunkali tonzillit bo‘lsa — «sovuq» davrda tonzillektomiya (abssessdan keyin 4–6 hafta o‘tgach yoki darhol «issiq» tonzillektomiya).",
        "Hamshira: bemorni tinch yotqizadi (yarim o‘tirgan holat), haroratni, nafasni kuzatadi, ichimlik (suyuqlik) va yumshoq ovqatni ta’minlaydi, abssess ochilgandan keyin tomoqni chayishni davom ettiradi; yiring tomoqqa tushishi mumkinligini (aspiratsiya) tushuntirib, tupurib turishni o‘rgatadi.",
      ],
      bullets: [
        "Belgilar: bir tomonlama og‘riq, trizm, gipersalivatsiya, yopiq ovoz, uvula siljishi",
        "Abssess odatda anginadan 3–5 kun keyin yomonlashuv bilan boshlanadi",
        "Davo: abssess ochish + antibiotik; takrorlansa — tonzillektomiya",
        "Asoratlar: parafaringeal abssess, mediastinit, sepsis, nafas yo‘llari obstruksiyasi",
      ],
    },
    {
      heading: "4. Halqum orti va parafaringeal abssess",
      paragraphs: [
        "Halqum orti abssessi asosan 4–5 yoshgacha bolalarda burun-halqum va burun infeksiyalaridan keyin rivojlanadi: yutishning qiyinlashishi, ovqatdan bosh tortish, bosh holatining majburiy (orqaga yoki yon tomonga) bo‘lishi, nafas shovqinli («xirillab»), bo‘yin harakati cheklangan, harorat. Halqum orqa devori bo‘rtgan. Bu holat nafas yo‘llari obstruksiyasi va mediastinit xavfi tufayli shoshilinch: bolani statsionarga yuborish, kislorod, ochiq holda ushlab yurish, qo‘zg‘atmaslik.",
        "Parafaringeal abssess — halqum yon devori va pastki jag‘ burchagi orasidagi bo‘shliqda yiring; yonda bo‘yin tomirlari bor — qon ketishi va sepsis xavfi. Belgilar: bo‘yinda og‘riqli shish, trizm, yutish va harakat og‘riqli, yuqori harorat. Davolash — jarrohlik drenaj va kuchli antibiotik.",
      ],
    },
    {
      heading: "5. Adenotomiya va tonzillektomiyaga tayyorgarlik",
      paragraphs: [
        "Operatsiyadan oldin bemor (va ota-onasi) operatsiyaning maqsadi, borishi, anesteziya, kutilayotgan belgilar (og‘riq, tomoq noqulayligi, oz qon aralash tupuk) haqida tushuntirish oladi, yozma rozilik beriladi. Laborator tekshiruvlar: umumiy qon va siydik tahlili, koagulogramma (ivish vaqti, protrombin), qon guruhi va rezus, qand, EKG, flyuorografiya (kattalarda), bolalarda — vaktsinatsiya kartasi, so‘nggi 3 haftada kasal bo‘lmaganligi (infeksiyaga kontakt). Anesteziolog va terapevt/pediatr ko‘rigi. Qarshi ko‘rsatmalar: o‘tkir infeksiya, qon kasalliklari, dekompensatsiyalangan surunkali kasalliklar, hayz davri.",
        "Operatsiya kuni: och qoringa (ovqat 6–8 soat, suyuqlik 2–4 soat oldin to‘xtatiladi — anesteziologning ko‘rsatmasi bo‘yicha), og‘iz va tomoqni chayish, harorat, puls, bosim o‘lchanadi, zargarlik buyumlari, ko‘zoynak, tish protezlari olinadi, shifokor buyrug‘i bo‘yicha premedikatsiya, bemor operatsiya bloki hamshirasiga topshiriladi. Hamshira bemorni tinchlantiradi, bolalarda ota-ona yordam beradi.",
      ],
      bullets: [
        "Tekshiruvlar: umumiy qon, koagulogramma, qon guruhi, EKG; bolada vaktsinatsiya kartasi",
        "Operatsiya kuni: och qoringa, protezlar va zargarlik buyumlari olinadi",
        "Bolalarda ota-onaga ruhiy tayyorgarlik va qo‘llab-quvvatlash",
      ],
    },
    {
      heading: "6. Operatsiyadan keyingi parvarish va qon ketish nazorati",
      paragraphs: [
        "Operatsiyadan keyingi dastlabki 2–4 soatda bemor yonboshiga (qaytarma, «tiklanish» holatida) yotqiziladi — qon va so‘lak tashqariga oqadi, aspiratsiya xavfi kamayadi; uyg‘onganda tupukni yutmasdan sochiqqa yoki idishga chiqarishi tushuntiriladi — bu yashirin qon ketishni birinchi daqiqalardanoq aniqlash imkonini beradi. Nabz, bosim, nafas, harorat, hushyorlik, og‘izdan ajralayotgan so‘lakning rangi muntazam (dastlabki soatlarda har 15–30 daqiqada) kuzatiladi. Muzli xaltacha bo‘yin yon sohasiga qo‘yilishi mumkin.",
        "Qon ketish belgilari: og‘izdan qon yoki pushti-qizil so‘lak, tez-tez yutinish (ayniqsa uxlab yotganda), nabzning tezlashishi, bosimning pasayishi, rangning oqarishi, bezovtalik, qusuq massada qon. Eng xavfli muddat — dastlabki 24 soat (birlamchi) va 5–10-kunlar (ikkilamchi, karashning ko‘chishi). Qon ketish aniqlanganda: darhol shifokorni chaqirish, bemorni o‘tirg‘izmay, yonbosh holatda, boshini past qilmay, og‘zini ochtirib qonni tupurtirish, qon ketayotgan joyga tegmaslik, kislorod va venaga yo‘l tayyorlash, shoshilinch gemostaz uchun operatsiya blokiga tayyorgarlik.",
        "Og‘riq nazorati: og‘riq qoldiruvchi (paratsetamol, ibuprofen — qon ketishga ta’siri tufayli shifokor tanlaydi; aspirin QO‘LLANMAYDI), sovuq ichimliklar, muzqaymoq (ko‘p bolalarga yoqadi, shishni kamaytiradi). Ovqatlanish: operatsiyadan 4–6 soat keyin sovuq suyuqliklar, ertasi kuni sovuq-iliq yumshoq ovqat (yogurt, pyure, bulon, bo‘tqa, muz), 1–2 hafta qattiq, o‘tkir, achchiq, juda issiq va kislotali ovqatlardan saqlanish. Ichimlik: yetarli (suvsizlanishning oldini olish uchun). Og‘iz gigiyenasi: ovqatdan keyin yengil chayish, tish yuvish (yumshoq cho‘tka). Jismoniy zo‘riqish, issiq vanna, qiyin ko‘tarish 1–2 hafta cheklanadi. Tomoqda oq-sariq karash (fibrin) normal, 7–10 kunda yo‘qoladi.",
        "Chiqarilishdan oldin bemor va oilaga tushuntiriladi: ogohlantiruvchi belgilar (qon, yuqori harorat >38,5°C, yutolmaslik, nafas qiyinlashuvi, qusish) bo‘lsa darhol shifoxonaga murojaat; keyingi nazorat sanasi.",
      ],
      bullets: [
        "Dastlabki soatlarda yon holat; tupukni yutmaslik, sochiqqa chiqarish",
        "Tez-tez yutinish, oqarish, nabz tezlashishi — yashirin qon ketish",
        "Aspirin va aspirinli dorilar qo‘llanmaydi",
        "Sovuq ichimlik/ovqat, yumshoq parhez; 1–2 hafta qattiq va issiq ovqat taqiqlanadi",
      ],
    },
    {
      heading: "7. Halqum yot jismi, kuyishi va jarohati",
      paragraphs: [
        "Yot jism (baliq suyagi, go‘sht bo‘lagi, tanga) halqumda, noksimon cho‘ntaklarda yoki qizilo‘ngachda qolib ketishi mumkin: yutishda keskin og‘riq, «tikanak turgandek» hissi, so‘lak ajralishi, ba’zan qon aralash. Birinchi yordam: bemorni tinchlantirish, ovqat va ichimlik bermaslik, non bo‘lagini yutishni tavsiya qilmaslik (yot jismni chuqurga itaradi), yutish uchun suyuqlik berilmaydi; o‘zi chiqarishga urinmaslik; shifokorga yuborish, qizilo‘ngachni tekshirish (endoskopiya) kerak bo‘lishi mumkin. Nafas yo‘li obstruksiyasi (yo‘tal, bo‘g‘ilish, ovoz yo‘qolishi) bo‘lsa — Geymlix usuli.",
        "Kimyoviy kuyish (kislota, ishqor, sirka essensiyasi): og‘iz va tomoqda kuchli og‘riq, shilliq qavat oqarishi/qizarishi, so‘lak ajralishi, qusish. Birinchi yordam: bemorni qusdirmaslik, neytrallovchi vositalarni (ishqorga limon/sirka, kislotaga soda) bermaslik — issiqlik ajralib, jarohat kuchayadi; og‘izni toza suv bilan yaxshilab chayish, ko‘p suv yoki sut ichirish (shifokor ko‘rsatmasi bilan), shoshilinch shifoxona. Issiq suyuqlikdan termik kuyishda ham sovuq suv bilan chayish va shifokorga murojaat.",
      ],
      bullets: [
        "Yot jism: ovqat/ichimlik bermang; non bilan «itarishga» urinmang; shifokor",
        "Kimyoviy kuyish: qusdirmang, neytrallovchi bermang; toza suv bilan chaying; shoshilinch yordam",
      ],
    },
  ],
  algorithms: [
    {
      title: "Tonzillektomiyadan keyingi bemor parvarishi algoritmi",
      steps: [
        "Bemorni operatsiya blokidan qabul qiling; hushyorlik, nafas, nabz, bosim, SpO₂ ni baholang.",
        "Bemorni yon (tiklanish) holatida yotqizing; og‘zini sochiq/idish bilan ta’minlang.",
        "Tupukni yutmasdan sochiqqa chiqarishni tushuntiring; so‘lak rangini kuzating.",
        "Nabz, bosim, nafasni dastlabki soatlarda har 15–30 daqiqada, so‘ng belgilangan tartibda o‘lchang va yozing.",
        "Shifokor buyrug‘iga ko‘ra og‘riq qoldiruvchi bering (aspirin berilmaydi); bo‘yin sohasiga sovuq qo‘ying.",
        "4–6 soatdan keyin sovuq suyuqliklarni, ertasi kuni yumshoq ovqatni bering; ichimlikni nazorat qiling.",
        "Qon ketish belgilari (tez-tez yutinish, oqarish, qizil so‘lak, nabz tezlashishi) paydo bo‘lsa — darhol shifokorni chaqiring, bemorni yon holatda saqlang.",
        "Chiqishdan oldin bemorga parhez, rejim, ogohlantiruvchi belgilar haqida yozma yo‘riqnoma bering; hujjatlashtiring.",
      ],
      note: "Operatsiyadan keyingi birinchi 24 soat va 5–10-kunlar — qon ketishning eng xavfli muddatlari.",
    },
    {
      title: "Halqum yot jismida birinchi yordam algoritmi",
      steps: [
        "Bemorni tinchlantiring, nafas holatini baholang (yo‘tal, stridor, sianoz bormi).",
        "Nafas yo‘li to‘liq bekilgan bo‘lsa (gapira olmaydi, yo‘talmaydi) — Geymlix usulini bajaring va tez yordamni chaqiring.",
        "Nafas saqlangan bo‘lsa: ovqat va ichimlik bermang; non bo‘lagi yutishni tavsiya qilmang.",
        "Bemorni o‘tqazing, tinch holatda saqlang; og‘iz bo‘shlig‘ini ko‘ring (ko‘rinadigan yot jism bo‘lsa, ehtiyotkorlik bilan faqat oson olinadiganini).",
        "Bemorni LOR shifokoriga yoki shoshilinch bo‘limga yuboring.",
        "Hujjatlashtiring: vaqt, yot jism turi, bajarilgan yordam.",
      ],
    },
  ],
  cases: [
    {
      title: "Klinik keys 1: paratonzillyar abssess",
      scenario:
        "26 yoshli bemor 5 kun avval angina bilan kasallangan, 2 kun yaxshi bo‘lgan, bugun yana harorat 39°C, o‘ng tomonda kuchli tomoq og‘rig‘i quloqqa beradi, og‘zini 2 barmoq ochadi, so‘lak yutolmaydi, ovozi «yopiq». Faringoskopiya: o‘ng tanglay yoyi bo‘rtgan, uvula chapga siljigan.",
      questions: [
        "Taxminiy tashxis?",
        "Hamshiraning birinchi harakatlari?",
        "Qanday asoratlar xavfi bor va ularning belgilari?",
      ],
      answer:
        "O‘ng tomonlama paratonzillyar abssess. Hamshira: shifokorga xabar, bemorni statsionarga tayyorlash, harorat/nafas/nabz kuzatuvi, yarim o‘tirgan holat, tupuk yutmay tupurish, ichimlik, antibiotik va og‘riq qoldiruvchi buyruq bo‘yicha, abssess ochish uchun asboblarni tayyorlash. Asoratlar: parafaringeal abssess, mediastinit, nafas obstruksiyasi, sepsis — nafas qiyinlashuvi, bo‘yin shishi, yuqori harorat.",
    },
    {
      title: "Klinik keys 2: tonzillektomiyadan keyingi qon ketish",
      scenario:
        "Tonzillektomiyadan 6 soat keyin 9 yoshli bola uxlab yotib tez-tez yutinmoqda, rangi oqargan, nabz 128, og‘iz chetida pushti-qizil so‘lak.",
      questions: ["Bu nimani anglatadi?", "Hamshira qanday ish tutadi?"],
      answer:
        "Yashirin qon ketish belgisi. Bolani yon holatda saqlaydi, qonni tupurtiradi, shifokorni shoshilinch chaqiradi, nabz/bosim/SpO₂ ni o‘lchaydi, kislorod va vena yo‘lini tayyorlaydi, operatsiya blokiga qayta yuborishga tayyorlaydi; bolani ichdirmaydi.",
    },
  ],
  selfStudy: [
    "Paratonzillyar abssessda bemorni parvarishlash va operatsiyadan keyingi kuzatuv bo‘yicha qisqa standart (chek-list) tayyorlang.",
    "Tonzillektomiyadan keyin ota-onaga beriladigan yo‘riqnomani (parhez, rejim, xavfli belgilar) yozing.",
    "Halqum yot jismi va kuyishida birinchi yordam bo‘yicha plakat/eslatma tayyorlang.",
    "Klinik keys: o‘zingiz tahlil uchun vaziyatli masala tuzib, javobi bilan sherigingizga bering.",
  ],
  nursingPearls: [
    {
      tag: "OPERATSIYADAN KEYINGI NAZORAT",
      title: "Tez-tez yutinish — qon ketish belgisi!",
      text: "Tonzillektomiyadan keyin bemorning uxlab yotganida ham tez-tez yutinishi, pulsi tezlashishi va rangining oqarishi yashirin qon ketishdan darak beradi — darhol shifokorni chaqiring.",
      tone: "rose",
    },
    {
      tag: "DORI",
      title: "Aspirin berilmaydi",
      text: "Tonzillektomiyadan keyin aspirin va aspirinli dorilar qon ketish xavfini oshiradi — og‘riq uchun shifokor buyurgan vositalar beriladi.",
      tone: "rose",
    },
    {
      tag: "OVQATLANISH",
      title: "Sovuq va yumshoq",
      text: "Dastlabki kunlarda sovuq suyuqliklar, muzqaymoq, yogurt, pyure — shishni kamaytiradi va og‘riqni yengillashtiradi; achchiq, qattiq va juda issiq ovqat 1–2 hafta taqiqlanadi.",
      tone: "cyan",
    },
    {
      tag: "ABSSESS",
      title: "Yaxshilangandan keyin yomonlashish",
      text: "Angina o‘tgandan 3–5 kun keyin bir tomonlama kuchli tomoq og‘rig‘i, trizm va uvula siljishi — paratonzillyar abssess: shoshilinch shifokor.",
      tone: "amber",
    },
    {
      tag: "KUYISH",
      title: "Neytrallovchi bermang",
      text: "Kislota yoki ishqor ichilganda qusdirmang va neytrallovchi (soda, sirka) bermang: issiqlik ajralib jarohatni kuchaytiradi; og‘izni toza suv bilan chayib, shoshilinch shifokorga yuboring.",
      tone: "rose",
    },
  ],
  quiz: quiz("a6", [
    [
      "Tonzillektomiyadan keyin bemorning tez-tez yutinishi nimadan darak berishi mumkin?",
      "Yashirin qon ketishdan",
      ["Sog‘ayishdan", "Oddiy uyqudan", "Ishtaha ochilishidan"],
      "Tez-tez yutinish halqumdan qon oqib tushayotganining eng erta klinik belgisidir.",
    ],
    [
      "Operatsiyadan keyingi dastlabki soatlarda bemor qanday holatda yotqiziladi?",
      "Yon (tiklanish) holatida",
      ["Orqasida, yostiqsiz", "Qorni ostida, boshi pastda", "Tik turgan holda"],
      "Yon holat so‘lak va qonning tashqariga oqishini ta’minlab, aspiratsiya xavfini kamaytiradi.",
    ],
    [
      "Tonzillektomiyadan keyin bemorga qaysi dori qo‘llanmaydi?",
      "Aspirin va aspirinli dorilar",
      ["Paratsetamol shifokor buyrug‘i bilan", "Ko‘p suyuqlik", "Sovuq ichimlik"],
      "Aspirin qon ivishini pasaytirib, qon ketishni kuchaytiradi.",
    ],
    [
      "Paratonzillyar abssess odatda qachon rivojlanadi?",
      "Angina o‘tgandan 3–5 kun keyin",
      ["Anginadan 1 yil keyin", "Anginadan oldin", "Faqat bolalikda"],
      "Bemor yaxshilangach yana yomonlashishi bilan boshlanadi.",
    ],
    [
      "Trizm nima?",
      "Chaynov mushaklari spazmi tufayli og‘izning ochilmasligi",
      ["Hiqildoq shishi", "Burun bitishi", "Quloq shovqini"],
      "Paratonzillyar abssessda chaynov mushaklari spazmi og‘iz ochishni qiyinlashtiradi.",
    ],
    [
      "Paratonzillyar abssessda uvula qaysi tomonga siljiydi?",
      "Sog‘lom tomonga",
      ["Kasal tomonga", "Siljimaydi", "Yuqoriga"],
      "Bir tomonlama shish uvulani sog‘lom tomonga itaradi.",
    ],
    [
      "Paratonzillyar abssessda bemorning ovozi qanday bo‘ladi?",
      "Yopiq, «og‘izda kartoshka» kabi",
      ["Juda baland va ochiq", "O‘zgarmaydi", "Fisht qilgan"],
      "Og‘iz-halqum shishi va trizm tufayli ovoz yopiq bo‘ladi.",
    ],
    [
      "Halqum orti abssessi asosan kimlarda uchraydi?",
      "4–5 yoshgacha bolalarda",
      ["Faqat keksalarda", "Faqat balog‘at yoshida", "Faqat homilador ayollarda"],
      "Kichik bolalarda halqum orti bo‘shlig‘ida limfa tugunlari bo‘lib, ular yiringlashi mumkin.",
    ],
    [
      "Adenotomiya/tonzillektomiyadan oldin qaysi tekshiruv majburiy hisoblanadi?",
      "Koagulogramma (qon ivishi)",
      ["Faqat audiometriya", "Faqat rentgen son suyagi", "Hech narsa"],
      "Qon ketish xavfi tufayli qon ivishi tekshirilishi shart.",
    ],
    [
      "Operatsiya kuni bemorga nima tavsiya etiladi?",
      "Och qoringa kelish, protezlar va zargarlik buyumlarini olib qo‘yish",
      ["Ko‘p ovqat yeyish", "Aspirin ichish", "Sovuq suv ichish ko‘p"],
      "Aspiratsiya xavfini kamaytirish uchun och qoringa; protezlar olinadi.",
    ],
    [
      "Operatsiyadan keyin tomoqdagi oq-sariq karash (fibrin) nimani bildiradi?",
      "Normal jarayon, 7–10 kunda yo‘qoladi",
      ["Doimo og‘ir asorat", "Difteriya", "Qon ketish"],
      "Fibrin qoplamasi jarohat bitishining oddiy bosqichi.",
    ],
    [
      "Tonzillektomiyadan keyin birinchi kunlarda qanday ovqat tavsiya etiladi?",
      "Sovuq va yumshoq (yogurt, pyure, muzqaymoq)",
      ["Achchiq va qovurilgan", "Juda issiq sho‘rva", "Qattiq non va yong‘oq"],
      "Sovuq ovqat shishni kamaytiradi; qattiq va achchiq shilliq qavatni shikastlaydi.",
    ],
    [
      "Qon ketish ehtimoli yuqori bo‘lgan muddatlar qaysilar?",
      "Dastlabki 24 soat va 5–10-kunlar",
      ["Faqat 1 oy keyin", "Faqat 6 oy keyin", "Muddat ahamiyatsiz"],
      "Birlamchi va ikkilamchi (karash ko‘chishi) qon ketishlar shu muddatlarda uchraydi.",
    ],
    [
      "Halqumda baliq suyagi tiqilib qolgan bo‘lsa, birinchi yordamda nima qilinmaydi?",
      "Non bo‘lagini yutishni tavsiya qilish",
      ["Bemorni tinchlantirish", "Shifokorga yuborish", "Ovqat va ichimlik bermaslik"],
      "Non yot jismni chuqurga itarib, jarohatni kuchaytirishi mumkin.",
    ],
    [
      "Nafas yo‘li yot jism bilan to‘liq bekilganda qanday usul qo‘llanadi?",
      "Geymlix usuli",
      ["Kompress", "Ingalyatsiya", "Burunga tomchi"],
      "Qorin ustiga keskin bosish yot jismni chiqarishga yordam beradi.",
    ],
    [
      "Kislota yoki ishqor ichgan bemorga nima qilmaslik kerak?",
      "Qusdirish va neytrallovchi (soda, sirka) berish",
      ["Og‘izni toza suv bilan chayish", "Shoshilinch shifoxonaga yuborish", "Tinchlantirish"],
      "Neytrallanish reaksiyasi issiqlik ajratib, jarohatni kuchaytiradi; qusdirish yo‘lni yana kuydiradi.",
    ],
    [
      "Operatsiyadan keyin tupukni yutmasdan sochiqqa chiqarish nima uchun tushuntiriladi?",
      "Yashirin qon ketishni erta aniqlash uchun",
      ["Og‘riqni kamaytirish uchun", "Ovozni yaxshilash uchun", "Hech qanday sabab yo‘q"],
      "So‘lakdagi qon rangi yashirin qon ketishdan darak beradi.",
    ],
    [
      "Qon ketish belgilari paydo bo‘lganda hamshira birinchi navbatda nima qiladi?",
      "Shifokorni shoshilinch chaqiradi, bemorni yon holatda saqlaydi, hayotiy ko‘rsatkichlarni o‘lchaydi",
      ["Bemorni ichishga majburlaydi", "Tomoqqa qo‘l bilan bosadi", "Hech narsa qilmaydi"],
      "Shoshilinch shifokorni chaqirish, aspiratsiyadan saqlash va monitoring zarur.",
    ],
    [
      "Operatsiyadan keyin qaysi belgilar uyda ham shoshilinch murojaat sababi?",
      "Qon, harorat >38,5°C, yutolmaslik, nafas qiyinlashuvi",
      ["Tomoqda yengil noqulaylik", "Kam miqdorda og‘riq", "Karashning mavjudligi"],
      "Bu belgilar qon ketish, infeksiya yoki nafas obstruksiyasini bildiradi.",
    ],
    [
      "Surunkali tonzillitda abssessdan keyin takroriy abssessning oldini olish usuli qaysi?",
      "Tonzillektomiya",
      ["Faqat chayish", "Faqat vitaminlar", "Hech narsa kerak emas"],
      "Takroriy abssess tonzillektomiya ko‘rsatmasi hisoblanadi.",
    ],
  ]),
};
