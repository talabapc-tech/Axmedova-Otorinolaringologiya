import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const n8: TopicContent = {
  objectives: [
    "Hiqildoqning toq (qalqonsimon, uzuksimon, hiqildoq usti) va juft (cho‘michsimon, shoxsimon, ponasimon) tog‘aylarini va ularning vazifasini bilish",
    "Hiqildoq mushaklari, uch qavati (vestibulyar, ovoz, boylam osti) va ovoz yorig‘ini tushuntirish",
    "Hiqildoqning qon bilan ta’minlanishi va innervatsiyasi (yuqori va qaytuvchi nervlar)ni bayon etish",
    "Nafas olish, himoya va ovoz hosil qilish (fonatsiya) fiziologiyasini izohlash",
    "Bolalar hiqildog‘ining anatomik xususiyatlari va ularning klinik ahamiyatini asoslash",
    "Bilvosita va to‘g‘ridan-to‘g‘ri laringoskopiya, fibrolaringoskopiya, stroboskopiya asoslarini bilish; ovoz gigiyenasi qoidalarini qo‘llash",
  ],
  plan: [
    "Hiqildoqning joylashuvi va tog‘aylari, bo‘g‘imlari va boylamlari",
    "Hiqildoq mushaklari va bo‘shlig‘i (3 qavat)",
    "Qon bilan ta’minlanish va innervatsiya",
    "Hiqildoq funksiyalari: nafas, himoya, ovoz hosil qilish",
    "Bolalar hiqildog‘ining xususiyatlari",
    "Hiqildoqni tekshirish usullari va ovoz gigiyenasi",
  ],
  sections: [
    {
      heading: "1. Hiqildoqning joylashuvi va umumiy tuzilishi",
      paragraphs: [
        "Hiqildoq (larynx) — nafas yo‘lining boshlang‘ich qismi, bo‘yinning old tomonida, kattalarda IV–VI bo‘yin umurtqalari ro‘parasida joylashgan tog‘ayli naycha. Yuqorida til osti suyagiga osilib turadi va halqumning hiqildoq qismiga ochiladi, pastda traxeyaga o‘tadi. Old tomondan teri, teri osti kletchatkasi va bo‘yin mushaklari bilan qoplangan, yon tomonlarda qalqonsimon bezning ikki bo‘lagi va bo‘yinning katta tomirlari-nervlari (uyqu arteriyasi, bo‘yinturuq venasi, adashgan nerv) yaqin joylashadi, orqada halqum-hiqildoq qismi va qizilo‘ngachga taqaladi. Hiqildoq yutinishda yuqoriga ko‘tariladi — bu uning paypaslanuvchi harakati orqali ovqat yutganini aniqlashda qo‘llanadi.",
        "Hiqildoq skeleti tog‘aylardan tashkil topgan: 3 ta toq (qalqonsimon, uzuksimon, hiqildoq usti) va 3 juft (cho‘michsimon, shoxsimon, ponasimon) tog‘ay. Tog‘aylar bo‘g‘imlar va boylamlar bilan bog‘langan, mushaklar yordamida harakatlanadi.",
      ],
    },
    {
      heading: "2. Hiqildoq tog‘aylari",
      paragraphs: [
        "Qalqonsimon tog‘ay (cartilago thyroidea) — eng katta tog‘ay, ikkita to‘rtburchak plastinkadan iborat, old tomonda o‘zaro birlashib burchak hosil qiladi; erkaklarda bu burchak o‘tkirroq (taxminan 90°) va oldinga turtib chiqadi («Odam olmasi», Adam’s apple), ayollarda to‘mtoqroq (~120°). Uzuksimon tog‘ay (cartilago cricoidea) — hiqildoq asosi, nafas yo‘lidagi yagona to‘liq halqasimon tog‘ay (orqa tomoni kengaygan, old tomoni ingichka); uning ostida traxeya boshlanadi. Uzuksimon tog‘ay torayishi nafas yo‘lini to‘liq to‘sishi mumkin (shu sababli konikotomiya uzuksimon-qalqonsimon boylamdan o‘tkaziladi).",
        "Hiqildoq usti (epiglottis) — bargsimon elastik tog‘ay, til ildizi orqasida joylashgan; yutinishda hiqildoq kirishini yopib, ovqatning nafas yo‘liga tushishidan saqlaydi. Cho‘michsimon tog‘aylar (arytenoid) — juft, uzuksimon tog‘ay yuqori chetida joylashgan; ularga ovoz boylamlari biriktiriladi, ularning harakati ovoz yorig‘ining ochilishi va yopilishini ta’minlaydi. Shoxsimon va ponasimon tog‘aylar — mayda, shilliq burmalarda joylashgan.",
        "Tog‘aylar o‘zaro bo‘g‘imlar bilan (uzuksimon-qalqonsimon va uzuksimon-cho‘michsimon) bog‘langan, qalqonsimon-til osti pardasi va uzuksimon-qalqonsimon boylam bilan mustahkamlanadi.",
      ],
      bullets: [
        "Toq tog‘aylar: qalqonsimon, uzuksimon, hiqildoq usti",
        "Juft tog‘aylar: cho‘michsimon, shoxsimon, ponasimon",
        "Uzuksimon tog‘ay — nafas yo‘lidagi yagona to‘liq halqa",
        "Hiqildoq usti suyagi yutinishda hiqildoq kirishini yopadi",
      ],
    },
    {
      heading: "3. Hiqildoq mushaklari va bo‘shlig‘i",
      paragraphs: [
        "Hiqildoq mushaklari tashqi (hiqildoqni yuqoriga-pastga siljituvchi, til osti suyagi bilan bog‘liq) va ichki (tog‘aylarning o‘zaro holatini o‘zgartiruvchi) guruhlarga bo‘linadi. Ichki mushaklar uch vazifani bajaradi: ovoz yorig‘ini ochish (orqa uzuksimon-cho‘michsimon mushak — yagona kengaytiruvchi, «xavfsizlik mushagi»), yopish (yon uzuksimon-cho‘michsimon, ko‘ndalang va qiya cho‘michsimon mushaklar) va ovoz boylamlarini tarang qilish/bo‘shashtirish (uzuksimon-qalqonsimon, qalqonsimon-cho‘michsimon mushaklar).",
        "Hiqildoq bo‘shlig‘i uch qavatga bo‘linadi. Yuqori — vestibulyar qavat (hiqildoq dahlizi) — kirish va yolg‘on (vestibulyar) boylamlargacha. O‘rta — qorincha qavati: yolg‘on va haqiqiy ovoz boylamlari o‘rtasida (Morganyi qorinchalari); eng tor joyi — ovoz yorig‘i (rima glottidis), ovoz boylamlari orasida. Pastki — ovoz boylamlari osti qavati — ovoz boylamlaridan traxeyagacha; bolalarda bu qavatda shilliq osti to‘qima ancha g‘ovak, shu sababli shish tez rivojlanadi.",
        "Ovoz boylamlari (haqiqiy) — oq, yaltiroq shilliq burmalar bo‘lib, ovoz hosil bo‘lishida tebranadi. Kattalarda ovoz yorig‘i uzunligi erkaklarda taxminan 18–24 mm, ayollarda 16–19 mm. Nafas olishda yorig‘ keng (tinch nafasda uchburchak), fonatsiyada yopiladi.",
      ],
      bullets: [
        "Yagona kengaytiruvchi mushak — m. cricoarytenoideus posterior («xavfsizlik mushagi»)",
        "3 qavat: vestibulyar, qorincha (ovoz yorig‘i bilan), boylam osti",
        "Boylam osti qavat bolalarda g‘ovak — shishga moyil (soxta krup)",
        "Ovoz yorig‘i — hiqildoqning eng tor joyi (kattalarda)",
      ],
    },
    {
      heading: "4. Qon bilan ta’minlanish va innervatsiya",
      paragraphs: [
        "Hiqildoq yuqori va pastki hiqildoq arteriyalaridan (qalqonsimon arteriya tarmoqlari) qon oladi, vena qoni shu nomli venalar orqali ichki bo‘yinturuq venasiga oqadi. Limfa oqimi chuqur bo‘yin limfa tugunlariga yo‘naladi; ovoz boylamlarida limfa tomirlari deyarli yo‘q — shuning uchun boylamlar saratoni kech metastaz beradi.",
        "Hiqildoq adashgan nerv (X juft) tarmoqlari bilan innervatsiya qilinadi. Yuqori hiqildoq nervi (n. laryngeus superior) sezuvchi tolalar (hiqildoq shilliq qavati va ovoz boylamlari ustida) va uzuksimon-qalqonsimon mushakka harakat tolalarini beradi. Pastki (qaytuvchi) hiqildoq nervi (n. laryngeus recurrens) qolgan barcha ichki mushaklarni harakatlantiradi va ovoz boylamlari ostidagi sohaning sezgisini ta’minlaydi. Chap qaytuvchi nerv aorta yoyi, o‘ng qaytuvchi nerv o‘ng subklavian arteriya atrofidan o‘tib yuqoriga ko‘tariladi — shuning uchun qalqonsimon bez operatsiyasi, aorta anevrizmasi, qizilo‘ngach va o‘pka o‘smalari bu nervni shikastlashi va ovoz boylamining falajiga olib kelishi mumkin.",
      ],
      bullets: [
        "Yuqori hiqildoq nervi: sezgi + uzuksimon-qalqonsimon mushak",
        "Qaytuvchi nerv: barcha boshqa ichki mushaklar harakati",
        "Qaytuvchi nerv shikasti — ovoz boylami falaji, bo‘g‘iq ovoz",
        "Ikki tomonlama falaj — nafas yo‘li torayishi, shoshilinch yordam",
      ],
    },
    {
      heading: "5. Hiqildoq funksiyalari",
      paragraphs: [
        "Nafas funksiyasi: tinch nafasda ovoz boylamlari ajralib, keng yorug‘ qoladi, havo hiqildoq orqali erkin o‘tadi. Hiqildoq havo oqimi hajmini boshqarish va nafas yo‘lini ochiq saqlashda ishtirok etadi.",
        "Himoya funksiyasi: yutinishda hiqildoq yuqoriga ko‘tarilib, hiqildoq usti suyagi bilan yopiladi, ovoz boylamlari jipslashadi — ovqat va suyuqlik nafas yo‘liga kirmaydi. Biror narsa tushsa, kuchli yo‘tal refleksi (shilliq qavatning sezuvchanligi yuqori) uni chiqarib tashlaydi; ba’zan hiqildoq spazmi (laringospazm) yuz berib, nafas to‘xtab qolishi mumkin.",
        "Ovoz hosil qilish (fonatsiya): miyoelastik-aerodinamik nazariyaga ko‘ra, o‘pkadan chiqayotgan havo oqimi yopiq ovoz boylamlariga bosim berib, ularni tebratadi; boylamlar tebranishi tovush hosil qiladi. Asosiy ton balandligi boylamlar uzunligi, tarangligi va massasiga bog‘liq: erkaklarda taxminan 100–150 Gs, ayollarda 200–250 Gs, bolalarda 300–400 Gs. Hiqildoqda hosil bo‘lgan tovush halqum, og‘iz va burun bo‘shliqlarida (rezonatorlar) boyitilib, shaxsga xos tembr, so‘ngra artikulyatsiya organlari (til, lab, tanglay) yordamida nutq hosil bo‘ladi.",
        "Ovoz mutatsiyasi balog‘at yoshida (13–16 yosh) — hiqildoq o‘sishi tufayli o‘g‘il bolalarda ovoz tovushi bir oktavaga past tushadi (qizlarda taxminan 3 tonga). Mutatsiya davrida ovozni zo‘riqtirish zararli.",
      ],
      bullets: [
        "Funksiyalar: nafas, himoya (yo‘tal, laringospazm), fonatsiya",
        "Asosiy ton: erkak ~100–150 Gs, ayol ~200–250 Gs, bola ~300–400 Gs",
        "Ovoz boylamlari tebranishi + rezonatorlar + artikulyatsiya = nutq",
        "Ovoz mutatsiyasi: 13–16 yosh",
      ],
    },
    {
      heading: "6. Bolalar hiqildog‘ining xususiyatlari",
      paragraphs: [
        "Yangi tug‘ilgan va yosh bolalarda hiqildoq kattalarga nisbatan yuqoriroq (II–III bo‘yin umurtqasi sathida) va voronkasimon shaklga ega. Hiqildoq bo‘shlig‘i tor, tog‘aylar yumshoq, hiqildoq usti bargsimon-qiyshiq. Ovoz boylamlari osti qavati g‘ovak, limfa va qon tomirlari ko‘p — shuning uchun virusli infeksiya, allergiya va jarohatdan so‘ng shish tez rivojlanib, bo‘g‘ilishga (stenoz) olib keladi. 1 mm shish kattalar hiqildog‘ida nafasga ozgina ta’sir ko‘rsatsa, chaqaloqda havo o‘tadigan kesim yuzasini deyarli yarmiga qisqartiradi.",
        "Bolalarda hiqildoq stenozining asosiy sababi — o‘tkir stenozlovchi laringotraxeit (soxta krup), epiglottit, difteriya (haqiqiy krup), yot jism, allergik shish, tug‘ma anomaliyalar. Shuning uchun bolalarda «o‘tkir bo‘g‘iq ovoz, akillagan (hurillovchi) yo‘tal, shovqinli nafas olish» — ogohlantiruvchi belgi hisoblanadi.",
      ],
    },
    {
      heading: "7. Hiqildoqni tekshirish usullari",
      paragraphs: [
        "Anamnez (ovoz o‘zgarishi muddati, yo‘tal, nafas qiyinlashuvi, yutish buzilishi, chekish, kasbiy ovoz yuklamasi, jarohat), tashqi ko‘rik va paypaslash (hiqildoq shakli, siljishi, qalqonsimon bez, bo‘yin limfa tugunlari). Bilvosita (ko‘zgu) laringoskopiya — og‘iz orqali kiritilgan va yumshoq tanglay tomonga 45° burchak bilan yo‘naltirilgan hiqildoq ko‘zgusi yordamida hiqildoqni ko‘rish: bemor tilini sochiq bilan ushlab turadi (gavda oldinga egilgan), «i-i-i» deb ovoz chiqaradi; ko‘rinadi hiqildoq usti, cho‘michsimon tog‘aylar, vestibulyar va ovoz boylamlari, ovoz yorig‘i. Ko‘zgu oldindan iliq suvda isitiladi (bug‘lanmaslik uchun).",
        "To‘g‘ridan-to‘g‘ri (direkt) laringoskopiya maxsus laringoskop yordamida (intubatsiya, mikrojarrohlik, biopsiya uchun). Fibrolaringoskopiya (moslashuvchan endoskop burun orqali) va qattiq endoskop — eng qulay va keng qo‘llanadi, videoyozuv imkonini beradi. Stroboskopiya ovoz boylamlari tebranishini sekinlashtirilgan holda ko‘rsatadi — funksional va organik ovoz buzilishlarini aniqlaydi. Rentgen, KT, MRT hiqildoq o‘smalari, shikast va stenozda; akustik tahlil — ovoz sifatini baholaydi.",
        "Hamshira vazifasi: bemorni muolajaga tayyorlash (ovqatdan 2–3 soat keyin yoki och qoringa, protezlarni olish, mahalliy anesteziyadan keyin 1–2 soat ovqat va suv iste’mol qilmaslik), asboblarni isitish va sterilizatsiya qilish, bemor holatini kuzatish.",
      ],
      bullets: [
        "Ko‘zgu laringoskopiyasi: ko‘zgu isitiladi, bemor «i-i-i» deydi, til sochiq bilan ushlanadi",
        "Fibro- va videolaringoskopiya — zamonaviy standart",
        "Stroboskopiya — ovoz boylamlari tebranishini baholaydi",
        "Mahalliy anesteziyadan keyin 1–2 soat ovqat/suv mumkin emas (aspiratsiya xavfi)",
      ],
    },
    {
      heading: "8. Ovoz gigiyenasi va ovozni asrash",
      paragraphs: [
        "Ovoz gigiyenasi — ovoz boylamlarini kasbiy va maishiy zararlardan asrash. Ayniqsa o‘qituvchilar, hamshiralar, artistlar, sotuvchilar uchun muhim. Qoidalar: shovqinli joyda baland ovozda gapirmaslik; uzoq davom etgan gap-so‘zdan keyin dam berish; sovuq havoda og‘iz bilan nafas olmaslik; yetarli suyuqlik (iliq suv) ichish; chekish va alkogoldan voz kechish; achchiq va juda sovuq ovqatdan saqlanish; shamollaganda ovozni zo‘riqtirmaslik (pichirlab gapirish ham zararli); xonada havo namligini 40–60% da saqlash; reflyuksga qarshi (kechqurun kech ovqatlanmaslik) choralar.",
        "Ovoz buzilishlari — disfoniya (ovoz sifatining buzilishi: bo‘g‘iqlik, xirillash, charchoq), afoniya (tovushsiz ovoz). Funksional (zo‘riqish) va organik (laringit, tugunlar, poliplar, falaj, o‘sma) turlari mavjud. Ovoz 2 haftadan ortiq bo‘g‘iq qolsa, bemor LOR shifokoriga yuboriladi — ayniqsa chekuvchilarda o‘sma ehtimoli bo‘lgani uchun.",
      ],
    },
  ],
  tables: [
    {
      title: "Hiqildoq tog‘aylari",
      head: ["Tog‘ay", "Soni", "Vazifasi / klinik ahamiyati"],
      rows: [
        ["Qalqonsimon", "1 (toq)", "Eng katta; erkaklarda «Odam olmasi»; ovoz boylamlari old uchi"],
        ["Uzuksimon", "1 (toq)", "Yagona to‘liq halqa; konikotomiya joyi; traxeyaga o‘tish"],
        ["Hiqildoq usti (epiglottis)", "1 (toq)", "Yutinishda hiqildoq kirishini yopadi"],
        ["Cho‘michsimon", "2 (juft)", "Ovoz boylamlarining orqa uchi; yorig‘ni ochadi/yopadi"],
        ["Shoxsimon va ponasimon", "2+2 (juft)", "Mayda tog‘aylar, shilliq burmalarda"],
      ],
    },
    {
      title: "Hiqildoq bo‘shlig‘ining 3 qavati",
      head: ["Qavat", "Chegarasi", "Klinik ahamiyati"],
      rows: [
        ["Vestibulyar (dahliz)", "Kirishdan yolg‘on ovoz boylamlarigacha", "Hiqildoq usti va yolg‘on boylam kasalliklari"],
        ["Qorincha (o‘rta)", "Yolg‘on va haqiqiy boylamlar orasida, ovoz yorig‘i", "Ovoz hosil bo‘lishi; Morganyi qorinchalari"],
        ["Boylam osti", "Ovoz boylamlaridan traxeyagacha", "Bolalarda shish — soxta krup, stenoz"],
      ],
    },
    {
      title: "Hiqildoq mushaklari",
      head: ["Guruh", "Mushak", "Vazifa"],
      rows: [
        ["Kengaytiruvchi", "Orqa uzuksimon-cho‘michsimon", "Ovoz yorig‘ini ochadi (yagona)"],
        ["Yopuvchi", "Yon uzuksimon-cho‘michsimon, cho‘michsimon", "Ovoz yorig‘ini yopadi"],
        ["Tarang qiluvchi", "Uzuksimon-qalqonsimon, qalqonsimon-cho‘michsimon", "Boylamlarni tarang/bo‘shashtiradi"],
      ],
    },
    {
      title: "Asosiy ton chastotasi (taxminiy)",
      head: ["Guruh", "Chastota, Gs"],
      rows: [
        ["Erkaklar", "100–150"],
        ["Ayollar", "200–250"],
        ["Bolalar", "300–400"],
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala 1",
      scenario:
        "3 yoshli bola kechasi uyg‘onib, hurillovchi yo‘tal va shovqinli nafas olishdan qo‘rqib yig‘lamoqda; ovozi bo‘g‘iq, kecha burni oqib turgan edi. Harorat 37,8°C. Nafas olganda bo‘yin va qovurg‘alar orasi ichkariga tortiladi.",
      questions: [
        "Qaysi anatomik xususiyat holatni og‘irlashtiradi?",
        "Ehtimoliy tashxis?",
        "Hamshira dastlabki qanday harakat qiladi?",
      ],
      answer:
        "Bolalarda hiqildoq boylam osti qavati g‘ovak va torroq — shish tez stenoz beradi. Ehtimoliy tashxis: stenozlovchi laringotraxeit (soxta krup). Hamshira: bolani tinchlantiradi (yig‘i stenozni kuchaytiradi), tik holatda ushlaydi, toza va nam havo beradi, kislorod, shifokorni va tez yordamni chaqiradi, nafas holatini (stridor, tortilish, sianoz) kuzatadi.",
    },
    {
      title: "Vaziyatli masala 2",
      scenario: "Qalqonsimon bez operatsiyasidan keyin bemorning ovozi bo‘g‘iq bo‘lib qoldi.",
      questions: ["Qaysi nerv shikastlangan bo‘lishi mumkin?", "Ikki tomonlama shikastning xavfi?"],
      answer:
        "Qaytuvchi hiqildoq nervi. Bir tomonlama shikast ovoz boylamining falajiga va bo‘g‘iq ovozga olib keladi; ikki tomonlama shikast nafas yo‘lining keskin torayishiga va asfiksiyaga sabab bo‘lishi mumkin — shoshilinch yordam kerak.",
    },
  ],
  selfStudy: [
    "Ovoz gigiyenasi va ovoz boylamlarini kasbiy zararlardan asrash qoidalari bo‘yicha referat tayyorlang.",
    "Hiqildoq tog‘aylari sxemasini chizib, har birining vazifasini yozing.",
    "Ko‘zgu laringoskopiyasi bosqichlarini sherigingiz bilan ishlab chiqing (mulyajda).",
    "Bolalar va kattalar hiqildog‘i farqlari jadvalini tuzing.",
  ],
  nursingPearls: [
    {
      tag: "BOLALAR ANATOMIYASI",
      title: "Ovoz boylami osti g‘ovak qatlami",
      text: "Yosh bolalarda ovoz boylamlari ostidagi shilliq osti qavati juda yumshoq va shishga moyil — bu o‘tkir stenozlovchi laringotraxeit (soxta krup) xavfini oshiradi.",
      tone: "amber",
    },
    {
      tag: "LARINGOSKOPIYA",
      title: "Ko‘zguni isiting",
      text: "Hiqildoq ko‘zgusini kiritishdan oldin iliq suvda isiting (tana haroratigacha) — nafasdan bug‘lanib xiralashmasin. Haroratni qo‘l orqasiga tekkizib tekshiring.",
      tone: "cyan",
    },
    {
      tag: "XAVFSIZLIK",
      title: "Anesteziyadan keyin 1–2 soat ovqat va suv mumkin emas",
      text: "Hiqildoq va halqum mahalliy anesteziyasidan so‘ng himoya refleksi vaqtincha pasayadi — aspiratsiya xavfi. Bemorni bu haqda ogohlantiring.",
      tone: "rose",
    },
    {
      tag: "OVOZ GIGIYENASI",
      title: "Ovoz 2 haftadan ortiq bo‘g‘iq bo‘lsa — shifokorga",
      text: "Ayniqsa chekuvchilarda uzoq davom etgan bo‘g‘iqlik hiqildoq o‘smasi belgisi bo‘lishi mumkin: LOR shifokorga yo‘llang.",
      tone: "rose",
    },
  ],
  quiz: quiz("n8", [
    [
      "Qaysi tog‘ay yutinish paytida hiqildoq kirishini yopib, ovqatning nafas yo‘liga tushishini oldini oladi?",
      "Hiqildoq usti (epiglottis)",
      ["Uzuksimon tog‘ay", "Cho‘michsimon tog‘ay", "Burun to‘sig‘i"],
      "Hiqildoq usti tog‘ayi (epiglottis) yutinishda qopqoq kabi yopiladi.",
    ],
    [
      "Hiqildoqning eng katta tog‘ayi qaysi?",
      "Qalqonsimon tog‘ay",
      ["Uzuksimon tog‘ay", "Cho‘michsimon tog‘ay", "Shoxsimon tog‘ay"],
      "Qalqonsimon tog‘ay eng katta; erkaklarda «Odam olmasi» hosil qiladi.",
    ],
    [
      "Nafas yo‘lidagi yagona to‘liq halqasimon tog‘ay qaysi?",
      "Uzuksimon tog‘ay",
      ["Qalqonsimon tog‘ay", "Hiqildoq usti tog‘ayi", "Ponasimon tog‘ay"],
      "Uzuksimon tog‘ay yagona to‘liq halqa; torayishi nafas yo‘lini to‘sib qo‘yishi mumkin.",
    ],
    [
      "Ovoz boylamlariga biriktirilgan va ularning harakatini ta’minlovchi tog‘aylar qaysilar?",
      "Cho‘michsimon tog‘aylar",
      ["Ponasimon tog‘aylar", "Hiqildoq usti tog‘ayi", "Traxeya tog‘aylari"],
      "Ovoz boylamlari cho‘michsimon tog‘aylar o‘simtalariga birikadi.",
    ],
    [
      "Ovoz yorig‘ini ochuvchi yagona mushak qaysi?",
      "Orqa uzuksimon-cho‘michsimon mushak",
      ["Yon uzuksimon-cho‘michsimon mushak", "Ko‘ndalang cho‘michsimon mushak", "Uzuksimon-qalqonsimon mushak"],
      "Orqa uzuksimon-cho‘michsimon mushak yagona kengaytiruvchi («xavfsizlik mushagi»).",
    ],
    [
      "Hiqildoq bo‘shlig‘ining qaysi qavatida bolalarda shish tez rivojlanadi?",
      "Ovoz boylamlari osti qavatida",
      ["Vestibulyar qavatida", "Qorincha qavatida", "Hiqildoq usti sohasida"],
      "Boylam osti qavatidagi g‘ovak shilliq osti to‘qima bolalarda tez shishadi.",
    ],
    [
      "Qaytuvchi hiqildoq nervi qaysi nervning tarmog‘i?",
      "Adashgan nerv (X juft)",
      ["Yuz nervi (VII juft)", "Til-halqum nervi (IX juft)", "Uch shoxli nerv (V juft)"],
      "Qaytuvchi hiqildoq nervi adashgan nervdan ajraladi va ko‘pchilik ichki mushaklarni harakatlantiradi.",
    ],
    [
      "Qalqonsimon bez operatsiyasidan keyin bo‘g‘iq ovoz paydo bo‘lsa, qaysi nerv shikastlangan bo‘lishi mumkin?",
      "Qaytuvchi hiqildoq nervi",
      ["Eshitish nervi", "Hid nervi", "Ko‘ruv nervi"],
      "Qaytuvchi nerv qalqonsimon bez yaqinidan o‘tadi; shikasti ovoz boylamining falajiga olib keladi.",
    ],
    [
      "Erkaklarda ovozning asosiy ton chastotasi taxminan qancha?",
      "100–150 Gs",
      ["300–400 Gs", "1000–2000 Gs", "10 000 Gs"],
      "Erkaklarda ~100–150 Gs, ayollarda 200–250 Gs, bolalarda 300–400 Gs.",
    ],
    [
      "Ovoz hosil bo‘lishi nazariyasi (fonatsiya) nima asosida tushuntiriladi?",
      "O‘pkadan chiqayotgan havo oqimida yopiq ovoz boylamlarining tebranishi (miyoelastik-aerodinamik nazariya)",
      ["Faqat til harakati", "Faqat quloq pardasi tebranishi", "Burun to‘sig‘i tebranishi"],
      "Havo oqimi yopiq boylamlarni tebratib, tovush hosil qiladi; rezonatorlar uni boyitadi.",
    ],
    [
      "Bolalarda hiqildoq stenozi tez rivojlanishining sababi qaysi?",
      "Hiqildoq bo‘shlig‘i tor va boylam osti qavati g‘ovak, shishga moyil",
      ["Hiqildoq juda keng", "Ovoz boylamlari yo‘q", "Uzuksimon tog‘ay mavjud emas"],
      "Torligi va g‘ovakligi sababli 1 mm shish ham havo o‘tishini keskin kamaytiradi.",
    ],
    [
      "Ko‘zgu laringoskopiyasida bemor qaysi tovushni chiqaradi?",
      "«i-i-i»",
      ["«m-m-m»", "«sh-sh-sh»", "Hech qanday"],
      "«i-i-i» deyilganda hiqildoq usti ko‘tarilib, ovoz boylamlari yaxshi ko‘rinadi.",
    ],
    [
      "Hiqildoq ko‘zgusini kiritishdan oldin nima qilinadi?",
      "Iliq suvda isitiladi",
      ["Muzda sovutiladi", "Spirtda yoqiladi", "Isitilmaydi"],
      "Isitilgan ko‘zgu nafas bug‘idan xiralashmaydi; qo‘l orqasida haroratini tekshirish tavsiya etiladi.",
    ],
    [
      "Ovoz boylamlarining tebranishini sekinlashtirilgan holda ko‘rsatuvchi tekshiruv qaysi?",
      "Stroboskopiya",
      ["Audiometriya", "Otoskopiya", "Rinomanometriya"],
      "Stroboskopiya boylamlarning tebranishini baholab, funksional va organik buzilishlarni aniqlaydi.",
    ],
    [
      "Ovoz bo‘g‘iqligi necha haftadan ortiq davom etsa, LOR shifokoriga yuborish shart?",
      "2 haftadan ortiq",
      ["1 kundan ortiq", "1 yildan keyin", "Hech qachon kerak emas"],
      "2 haftadan ortiq bo‘g‘iqlik, ayniqsa chekuvchilarda, hiqildoq o‘smasini istisno qilishni talab qiladi.",
    ],
  ]),
};
