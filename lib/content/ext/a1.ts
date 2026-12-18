import type { TopicExt } from "../../types";

/** a1: reja 4 punktga jamlandi, har bir punkt kengaytirildi (≈1,5–2 bet, Calibri 14) */
export const a1x: TopicExt = {
  plan: [
    "Mashg‘ulotga tayyorgarlik: quloq anatomiyasini mulyajda takrorlash, ish joyi, asboblar va infeksiya xavfsizligi",
    "Otoskopiya o‘tkazish texnikasi va nog‘ora pardaning normal hamda patologik ko‘rinishi",
    "Eshitish funksiyasini tekshirish: shivirlab so‘zlash, kamerton sinamalari, audiometriya va timpanometriya",
    "Bolalar va maxsus holatlarda tekshirish, natijalarni hujjatlashtirish va OSCE amaliy ko‘nikma nazorati",
  ],
  planOf: [0, 0, 1, 1, 2, 3, 3],
  extra: [
    {
      plan: 0,
      heading: "Quloq anatomiyasini mulyajda takrorlash: tuzilmalarni ko‘rsatish tartibi",
      paragraphs: [
        "Amaliy mashg‘ulot boshida talaba quloq mulyaji va anatomik rasmlarda tuzilmalarni tashqaridan ichkariga qarab ketma-ket ko‘rsatadi. Birinchi navbatda quloq suprasi: burama (helix), qarshi burama (antiheliks), uchburchak chuqurcha, quloq chig‘anog‘i (konxa), tragus, antitragus va quloq solindisi (lobulus). Keyin tashqi eshituv yo‘li, uning tog‘ayli va suyakli qismlari, so‘ngra nog‘ora parda va uning orientirlari: bolg‘acha dastasi, kalta o‘simtasi, yorug‘lik konusi va to‘rt kvadrant.",
        "Mulyajning kesim modelida o‘rta quloq (nog‘ora bo‘shlig‘i, uchta eshitish suyakchasi, Yevstaxiy nayi), ichki quloq (chig‘anoq, dahliz, yarim doira kanallar) va VIII nerv ko‘rsatiladi. Talaba tuzilmaning nomini, joylashuvini va klinik ahamiyatini birgalikda aytishi shart: masalan, «yorug‘lik konusi — nog‘ora pardaning old-pastki kvadrantida, o‘rta quloqda bosim buzilsa, yo‘qoladi».",
      ],
    },
    {
      plan: 0,
      heading: "Mashg‘ulotga tayyorgarlik va xavfsizlik qoidalari",
      bullets: [
        "Mashg‘ulot juftliklarda: tekshiruvchi va «bemor», so‘ng rollar almashadi",
        "Otoskop yorug‘ligi va batareya zaryadi muolajadan oldin tekshiriladi",
        "Tirnoqlar qisqa, taqinchoqlar yechilgan, qo‘llar yuvilgan bo‘lishi shart",
        "Og‘riq paydo bo‘lsa, muolaja darhol to‘xtatiladi"
],
      paragraphs: [
        "Mashg‘ulot juftliklarda o‘tkaziladi: bir talaba tekshiruvchi, ikkinchisi «bemor» rolini bajaradi, so‘ng rollar almashadi. «Bemor» tekshiruvga og‘zaki rozilik beradi, quloq teshigida og‘riq, oqma yoki yaqinda kasallik bo‘lsa, o‘qituvchiga xabar qiladi. Talabalar mashg‘ulot oldidan qo‘llarini yuvadi va quritadi, tirnoqlari qisqa, qo‘llarida taqinchoqlar bo‘lmasligi kerak.",
        "Otoskop quvvati tekshiriladi (yorug‘lik yaxshi yonishi, batareya zaryadi), mos o‘lchamdagi bir martalik voronka tanlanadi, ish joyida tozalash salfetkalari va chiqindi uchun idish tayyorlanadi. Tekshiruv paytida talaba bemorning har bir ko‘rsatma va noqulayligiga e’tibor beradi; og‘riq paydo bo‘lsa, muolaja to‘xtatiladi. Barcha asboblar mashg‘ulot tugagach dezinfeksiya qilinadi va sterilizatsiyaga topshiriladi, bir martalik voronkalar tibbiy chiqindi idishiga tashlanadi.",
      ],
    },
    {
      plan: 1,
      heading: "Otoskopiyada asbobni ushlash, yoritish va pnevmatik otoskopiya",
      paragraphs: [
        "Otoskop qalam kabi uch barmoq bilan ushlanadi, kichik barmoq bemorning yuziga tayanib, qo‘lni mustahkamlaydi. Bemor boshini keskin burib yuborsa, qo‘l va asbob birga harakatlanib, voronka chuqur kirib ketmaydi. O‘ng quloq tekshirilganda otoskop odatda o‘ng qo‘lda, chap qo‘l bilan supra tortiladi; chap quloq tekshirilganda esa qo‘llar almashtiriladi yoki bir qo‘l bilan ishlash o‘rganiladi. Voronka tashqi eshituv yo‘lining tog‘ayli qismigacha asta, bevosita ko‘rish nazorati ostida kiritiladi, so‘ngra nog‘ora pardaning hamma kvadrantlari ketma-ket ko‘riladi.",
        "Pnevmatik otoskopiya otoskopga rezina ballon ulab, eshituv yo‘lida bosimni qisqa o‘zgartirish orqali nog‘ora pardaning harakatchanligini baholaydi: sog‘lom pardada bosim berilganda sezilarli siljish ko‘rinadi, o‘rta quloqda suyuqlik bo‘lganda esa parda deyarli qimirlamaydi. Bu usul o‘rta quloqdagi suyuqlikni aniqlashda, ayniqsa bolalarda, amaliy ahamiyatga ega. Talaba tekshiruvda kuzatilgan holatni aniq tavsiflaydi: parda rangi, qalinlashishi, bo‘rtishi, yorug‘lik konusi, teshik va ajralma.",
      ],
      bullets: [
        "Asbob qalam kabi ushlanadi, kichik barmoq bemorning yuziga tayanadi",
        "Voronka faqat tog‘ayli qismga, ko‘rish nazorati ostida kiritiladi",
        "Parda harakatchanligining pasayishi — o‘rta quloqda suyuqlik belgisi",
      ],
    },
    {
      plan: 2,
      heading: "Shivirlab so‘zlash testini o‘tkazish tartibi",
      bullets: [
        "Boshlang‘ich masofa — 6 metr, bemor ko‘zini yumadi yoki boshqa tomonga qaraydi",
        "Tekshirilmayotgan quloq tragus bilan yopiladi (yoki sherik yordamida)",
        "Past va baland tovushli so‘zlar navbatma-navbat qo‘llanadi",
        "Eshitilgan eng uzoq masofa metr hisobida yoziladi"
],
      paragraphs: [
        "Shivirlab so‘zlash testi eshitish o‘tkirligini oddiy sharoitda baholaydi. Bemor tekshiruvchiga yon tomoni bilan, tekshirilmayotgan quloq tragusini barmoq bilan yopgan holda (yoki ikkinchi talaba yordamida) o‘tiradi, ko‘zi yumiladi yoki boshqa tomonga qaratiladi, shunda lab o‘qishi imkoni bo‘lmaydi. Tekshiruvchi 6 metr masofadan boshlab, nafas chiqarish oxirida (zaxira havo bilan) shivirlab sonlarni yoki so‘zlarni aytadi; bemor eshitganini takrorlaydi.",
        "Past tovushli so‘zlar (masalan, «o», «u» tovushlari ko‘p) va baland tovushli so‘zlar («s», «sh», «ch» tovushlari ko‘p) navbatma-navbat taklif qilinadi. Past chastotalar bilan bog‘liq (o‘tkazuvchanlik) buzilishlarda past tovushli so‘zlar yomon eshitiladi, yuqori chastotalar bilan bog‘liq (neyrosensor) buzilishlarda esa baland tovushli so‘zlar. Eshitilgan eng uzoq masofa metr hisobida qayd etiladi. Me’yorda shivir kamida 6 metrdan eshitiladi, 1 metrdan kam bo‘lsa, eshitish sezilarli pasaygan hisoblanadi.",
      ],
    },
    {
      plan: 2,
      heading: "Kamerton sinamalari: texnika, xatolar va natijani talqin qilish",
      paragraphs: [
        "Kamerton tirsak yoki tizza kosasiga yengil urib tebratiladi; qattiq yuzaga urish yoki tishga urish noto‘g‘ri va yuqori obertonlarni keltirib chiqaradi. Tebranayotgan kamerton oyoqchasi aniq nuqtaga — so‘rg‘ichsimon o‘simta yoki bosh tepasiga qo‘yiladi, boshqa asbobga yoki kiyimga tegmasligi kerak. Tovush yo‘qolgandan keyin bemor qo‘l ko‘taradi, Rinne sinamasida kamerton darhol quloq oldiga ko‘chiriladi. Tebranish davomida kamerton tutuvchi qo‘lini uzoq ushlab turmaydi, aks holda so‘ndirib yuboradi.",
        "Talqinga misol: o‘ng quloqda Rinne manfiy (suyak o‘tkazuvchanligi havo o‘tkazuvchanligidan uzoq), Veber sinamasida tovush o‘ng quloqqa lateralizatsiya bo‘lsa, bu o‘ng tomonlama konduktiv eshitish pasayishini bildiradi (masalan, oltingugurt tiqini, o‘rta otit). Rinne ikkala quloqda musbat, Veber sog‘lom quloqqa qaratilgan bo‘lsa, kasal quloqda neyrosensor pasayish bo‘lishi mumkin. Bu oddiy usullar audiometriyani almashtirmaydi, ular faqat dastlabki baholash va yo‘naltirish uchun qo‘llanadi.",
      ],
    },
    {
      plan: 3,
      heading: "Bolalarda eshitishni baholash va otoskopiya: yoshga mos yondashuv",
      paragraphs: [
        "Chaqaloq va kichik yoshdagi bolalarda eshitish xulq-atvor reaksiyalari orqali baholanadi: keskin tovushga cho‘chish, ko‘z qovog‘ini yumish, tovush manbasi tomonga boshni burish, to‘xtab qolish. Yangi tug‘ilgan chaqaloqlarda eshitishning universal skrining usuli — otoakustik emissiya, u bir necha daqiqada, og‘riqsiz va bolaning uyqusida o‘tkaziladi. Maktabgacha yoshdagi bolalarda o‘yin audiometriyasi qo‘llanadi: bola tovush eshitganda o‘yinchoqni qutiga qo‘yadi.",
        "Bolada otoskopiyani bajarishda hamshira ishonchli muhit yaratadi: bolani ota-ona tizzasida, yonma-yon qilib, qo‘llarini ota-ona bilan mahkam ushlab, boshini yengil fiksatsiya qilib o‘tqazadi. Asbobni oldin bolaga ko‘rsatib, uni qo‘g‘irchoqda yoki ota-onaning qulog‘ida namoyish qilish qo‘rquvni kamaytiradi. 3 yoshgacha bolalarda supra pastga va orqaga tortiladi, voronka kichik, eshituv yo‘li esa kalta bo‘lgani uchun ehtiyotkorlik zarur. Muolaja tez va yumshoq bajariladi.",
      ],
    },
    {
      plan: 3,
      heading: "Hujjatlashtirish namunasi va OSCE nazoratining baholash mezonlari",
      bullets: [
        "Har bir quloq natijasi alohida yoziladi (o‘ng/chap)",
        "Katta xato: voronkani chuqur kiritish, bir voronkani ikkala quloqqa ishlatish",
        "OSCE chek-listi: tanishtirish, rozilik, gigiyena, texnika, xavfsizlik, hujjat",
        "Natijalar sana, vaqt va tekshiruvchi imzosi bilan tasdiqlanadi"
],
      paragraphs: [
        "Tibbiy hujjatda quyidagilar qayd etiladi: sana, bemorning F.I.Sh. va yoshi, shikoyat, otoskopiya natijasi har bir quloq uchun alohida, shivirlab so‘zlash masofasi, kamerton sinamalari natijasi va xulosa. Misol: «O‘ng quloq: tashqi eshituv yo‘li erkin, nog‘ora parda sadafsimon-kulrang, yorug‘lik konusi saqlangan; shivir 6 m; Rinne (+). Chap quloq: tashqi eshituv yo‘li torayib qolgan, parda qizargan, yorug‘lik konusi yo‘q; shivir 2 m; Rinne (–)». Qisqartmalardan faqat umumiy qabul qilinganlarini ishlatish lozim.",
        "OSCE stansiyasida talabaning ishi chek-list asosida baholanadi: o‘zini tanishtirish va bemorga muolajani tushuntirish; qo‘l gigiyenasi; asbobni tekshirish; bemorni to‘g‘ri joylashtirish; supraning to‘g‘ri tortilishi; voronka o‘lchami; avval sog‘lom quloqni tekshirish; tuzilmalarni ketma-ket ko‘rish; xavfsizlik va yangi voronka; natijani qayd etish. Voronkani haddan tashqari chuqur kiritish, bir voronkadan ikkala quloqda foydalanish yoki bemorni og‘riq haqida ogohlantirmaslik katta xato hisoblanadi.",
      ],
    },
    {
      plan: 0,
      heading: "Mashg‘ulot natijalari va ko‘nikmalarni baholash mezonlari",
      paragraphs: [
        "Mashg‘ulot yakunida talaba quloq tuzilmalarini mulyajda to‘g‘ri nomlab ko‘rsata olishi, otoskopiyani xavfsiz bajarishi, nog‘ora pardaning asosiy orientirlarini topishi, shivirlab so‘zlash va kamerton sinamalarini o‘tkazishi hamda natijani tibbiy hujjatga yozishi kerak. Bilimlar og‘zaki savol-javob orqali, amaliy ko‘nikmalar esa chek-list asosida kuzatuv orqali baholanadi. Har bir bosqich (tayyorgarlik, bajarish, xavfsizlik, hujjatlashtirish) alohida ballanadi.",
        "Baholashda texnik aniqlik bilan birga bemor bilan muloqot, ehtiyotkorlik va infeksion xavfsizlik qoidalariga rioya qilish ham hisobga olinadi. Xatoga yo‘l qo‘ygan talaba o‘qituvchi izohi bilan ko‘nikmani qayta bajaradi, shu orqali mustahkam malaka shakllanadi.",
      ],
    },
    {
      plan: 3,
      heading: "Eshitishi buzilgan bemor bilan muloqot qoidalari",
      paragraphs: [
        "Eshitishi pasaygan bemor bilan muloqotda hamshira bemorning ko‘z oldida turadi, yuzini yorug‘lik tomonga qaratadi, lablarini ochiq ko‘rsatib, sekin va aniq gapiradi, lekin baqirmaydi: baqirish tovushni buzadi va bemorda noqulaylik tug‘diradi. Fon shovqini kamaytiriladi (eshik yopiladi, televizor o‘chiriladi), bitta gap bitta fikrni ifodalaydi. Muhim ko‘rsatmalar yozma shaklda ham beriladi, bemor tushunganini tasdiqlash uchun ko‘rsatmani o‘z so‘zlari bilan takrorlashi so‘raladi.",
        "Bir tomonlama eshitish pasayishida hamshira yaxshi eshitadigan quloq tomonida turadi. Eshitish apparati bo‘lsa, muloqot oldidan u yoqilgani va to‘g‘ri kiyilgani tekshiriladi. Bola va keksa bemorlarda hurmat va sabr alohida ahamiyatga ega; eshitish buzilishi bemorda yolg‘izlik va ruhiy tushkunlikka sabab bo‘lishi mumkinligini unutmaslik kerak.",
      ],
    },
    {
      plan: 1,
      heading: "Nog‘ora parda holatlarini farqlash: asosiy belgilar",
      paragraphs: [
        "Otoskopiyada nog‘ora pardaning rangi, yorug‘lik konusi, bo‘rtishi yoki tortilishi va yaxlitligi bir vaqtda baholanadi. Qizargan, qalinlashgan va bo‘rtib turgan parda, yorug‘lik konusining yo‘qolishi o‘tkir o‘rta otit uchun xos. Xira, tortilgan (retraksiya) parda va orqasida suyuqlik sathi yoki havo pufakchalari ko‘rinishi eksudativ otit belgisidir.",
        "Markaziy yoki chekka teshik va yiringli ajralma surunkali yiringli o‘rta otitni bildiradi; oq-sadafsimon dog‘lar va chandiqlar (timpanoskleroz) oldingi otitning izi hisoblanadi. Hamshira tavsifni aniq bayon qiladi, tashxis qo‘yish esa shifokor vazifasi ekanini unutmaydi.",
      ],
    },
    {
      plan: 2,
      heading: "Eshitish tekshiruvi natijalarining klinik ahamiyati va yo‘naltirish mezonlari",
      paragraphs: [
        "Shivir 6 metrdan eshitilmasa, kamerton sinamalari patologik bo‘lsa yoki bemor bir tomonlama eshitish pasayishidan shikoyat qilsa, u audiologik tekshiruvga yo‘naltiriladi. To‘satdan, bir necha soat yoki kun ichida paydo bo‘lgan eshitish pasayishi shoshilinch holat hisoblanadi va 72 soat ichida mutaxassis ko‘rigini talab qiladi, chunki dastlabki kunlarda davolash samarasi yuqori.",
        "Bolada nutqning kechikishi, ovoz chiqarishga javobsizlik, maktabda diqqatsizlik yoki televizor ovozini baland qo‘yish ham eshitish tekshiruvi uchun asos bo‘ladi. Hamshira shubhali natijani yashirmaydi, bemor va ota-onaga tinchlantiruvchi, ammo aniq tavsiya beradi va shifokorga yo‘llanma tayyorlaydi.",
      ],
    },
  ],
};
