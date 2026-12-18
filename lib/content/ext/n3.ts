import type { TopicExt } from "../../types";

/** n3: reja 4 punktga jamlandi, har bir punkt kengaytirildi (≈1,5–2 bet, Calibri 14) */
export const n3x: TopicExt = {
  plan: [
    "Quloqni tekshirish usullari: anamnez, otoskopiya, kamerton sinamalari, audiometriya, timpanometriya",
    "Tashqi quloq kasalliklari va ularda hamshiralik parvarishi",
    "O‘rta quloq kasalliklari: o‘tkir va surunkali o‘rta otit, eksudativ otit, mastoidit va asoratlar",
    "Ichki quloq kasalliklari, vestibulyar buzilishlar, surdologiya va eshitishni protezlash",
  ],
  planOf: [0, 0, 1, 2, 2, 2, 2, 3, 3],
  extra: [
    {
      plan: 0,
      heading: "Timpanometriya va audiogrammani o‘qish asoslari",
      paragraphs: [
        "Timpanometriya yordamida nog‘ora parda va eshitish suyakchalari zanjirining harakatchanligi, o‘rta quloqdagi bosim aniqlanadi. Natija timpanogramma shaklida chiziladi. A turi (cho‘qqi nol bosim atrofida) me’yorni bildiradi; As turi suyakchalar zanjirining qotishi (masalan, otoskleroz), Ad turi esa zanjirning haddan tashqari harakatchanligi yoki uzilishini ko‘rsatadi. B turi (yassi chiziq) o‘rta quloqda suyuqlik borligini yoki nog‘ora pardada teshik mavjudligini bildiradi. C turi (cho‘qqining manfiy bosimga siljishi) Yevstaxiy nayi o‘tkazuvchanligi buzilganini anglatadi.",
        "Tonal audiogrammada gorizontal o‘q chastotani (125–8000 Gs), vertikal o‘q eshitish bo‘sag‘asini (dB) ko‘rsatadi. Havo o‘tkazuvchanligi va suyak o‘tkazuvchanligi chiziqlari taqqoslanadi: ular orasida 10–15 dB dan ortiq farq (havo-suyak intervali) bo‘lsa, pasayish konduktiv; ikkala chiziq ham birdek pasaygan bo‘lsa, neyrosensor; farq ham, pasayish ham bo‘lsa, aralash tur hisoblanadi. Hamshira audiometriyadan oldin bemorni tinch xonaga kiritadi, quloqchinlarni to‘g‘ri kiydirishni ko‘rsatadi, signal eshitilganda qaysi tugmani bosishni tushuntiradi va tekshiruv davomida bemorni ogohlantirmaslikka harakat qiladi.",
      ],
    },
    {
      plan: 1,
      heading: "Tashqi quloq kasalliklarida davolash va hamshiralik parvarishi",
      paragraphs: [
        "Oltingugurt tiqinida shifokor ko‘rsatmasiga binoan avval tiqinni yumshatuvchi tomchilar qo‘llanadi, so‘ngra iliq (37°C) eritma bilan Jane shpritsi yordamida quloq yuviladi. Yuvish nog‘ora pardada teshik bo‘lgan yoki unga shubha qilingan, shuningdek o‘tkir tashqi otitli bemorda taqiqlanadi. Eritma oqimi tashqi eshituv yo‘lining orqa-yuqori devoriga yo‘naltiriladi, bosim kuchli bo‘lmasligi kerak, aks holda nog‘ora parda jarohatlanadi.",
        "Tashqi eshituv yo‘li furunkulida mahalliy quruq issiqlik, antiseptik turundalar va shifokor tayinlagan antibiotiklar qo‘llanadi, yiringli o‘choq shakllansa, uni jarrohlik yo‘li bilan ochish mumkin. Otomikozda zamburug‘ga qarshi tomchi yoki malhamlar ishlatiladi, quloq quruq tutiladi. Diffuz tashqi otitli bemorga quloqni suvdan saqlash, o‘z-o‘zini davolamaslik va quloqni qashimaslik tushuntiriladi. Hamshira ajralmaning rangi va hidini, og‘riq kuchini, tana haroratini kuzatadi va o‘zgarish bo‘lsa shifokorga xabar beradi. Quloqqa qo‘yiladigan turunda va tomchilar faqat shifokor buyrug‘i bilan ishlatiladi: turunda har safar yangisi tayyorlanadi, uni tashqi eshituv yo‘liga juda chuqur kiritish nog‘ora pardani jarohatlashi mumkin. Bemorga sochni quritgich bilan quloqni quritish, suzish vaqtida quloq tiqinidan foydalanish tavsiya etiladi.",
      ],
    },
    {
      plan: 1,
      heading: "Tashqi eshituv yo‘lidagi yot jismlar va tug‘ma nuqsonlar",
      paragraphs: [
        "Tashqi quloqqa yot jism ko‘pincha bolalarda tushadi: munchoq, loviya, no‘xat, mayda o‘yinchoq qismlari, kattalarda esa paxta bo‘lagi yoki hasharot. Tirik hasharot tushganda bemor kuchli bezovtalik, shovqin va og‘riq sezadi; shifokor kelguncha quloqqa iliq o‘simlik moyi yoki dezinfeksiyalovchi suyuqlik tomizish hasharotni qimirlamas qilishi mumkin, so‘ngra uni yuvish orqali chiqariladi. Bo‘rtuvchi jismlar (loviya, no‘xat) suv bilan yuvilmaydi, chunki namlikdan shishib, yo‘lni to‘liq to‘sib qo‘yadi; bunday hollarda jism maxsus asbob bilan olinadi.",
        "Tug‘ma nuqsonlar orasida quloq suprasi rivojlanmasligi (mikrotiya) va tashqi eshituv yo‘lining bitishi (atreziya) uchraydi, ular ko‘pincha o‘rta quloq nuqsonlari bilan birga keladi va konduktiv karlikka olib keladi. Bunday bolalarni erta audiologik tekshirish, eshitishni protezlash va jarrohlik rejasi uchun mutaxassisga yo‘naltirish zarur.",
      ],
    },
    {
      plan: 3,
      heading: "Quloqdagi shovqin (tinnitus) va bemorni kuzatish",
      paragraphs: [
        "Tinnitus — tashqi tovush manbai bo‘lmaganda quloqda yoki boshda shovqin, shuvillash, ushlash yoki qo‘ng‘iroq tovushini sezish. U ko‘pincha eshitish buzilishi, oltingugurt tiqini, o‘rta otit, Menyer kasalligi, shovqin ta’siri, ototoksik dorilar, bosimning o‘zgarishi va bo‘yin umurtqasi kasalliklari bilan bog‘liq. Bir tomonlama tinnitus, ayniqsa eshitish pasayishi yoki bosh aylanishi bilan birga kelganda, shifokor tekshiruvini talab qiladi. Pulsatsion tinnitus (yurak urishiga mos shovqin) tomir kasalliklarini ko‘rsatishi mumkin.",
        "Davolash sababga qarab belgilanadi. Hamshira bemorga stress, kofein, tuz va tinchlikni buzuvchi omillarning tinnitusni kuchaytirishi mumkinligini, tinch muhitda «fon tovushi» (zaif musiqa, shamol yoki yomg‘ir tovushi) foydali ekanini tushuntiradi, ruhiy yordam ko‘rsatadi.",
      ],
    },
    {
      plan: 3,
      heading: "Eshitish apparatlarini parvarishlash va bemorga ta’lim berish",
      paragraphs: [
        "Eshitish apparati foydalanuvchi uchun murakkab qurilma bo‘lib, uni to‘g‘ri parvarish qilish eshitish samarasini belgilaydi. Apparat quruq saqlanadi, vannaga, suzishga yoki yomg‘irli joyga kiyib bormaydi; kechasi batareya qopqog‘i ochib qo‘yiladi va qurilma quritish idishida saqlanadi. Qulog‘iga o‘rnatiladigan qismi (quloq qolipi) har kuni yumshoq mato bilan artiladi, kerak bo‘lsa iliq sovunli suvda yuviladi va to‘liq quritiladi; tozalash uchun o‘tkir buyum ishlatilmaydi.",
        "Hamshira bemorga apparatni birinchi kunlarda qisqa vaqt kiyib, asta-sekin muddatni uzaytirish kerakligini, shovqinli muhitda tovush keskin eshitilishi odatiy ekanini, batareyani o‘z vaqtida almashtirish va nosozlik bo‘lsa mutaxassisga murojaat qilish lozimligini tushuntiradi. Bolalarda apparat ota-ona nazoratida, yo‘qolib qolmasligi va yutib yuborilmasligi uchun xavfsiz tarzda kiydiriladi; batareyalar bolaning qo‘li yetmaydigan joyda saqlanadi, chunki tugmasimon batareyani yutib yuborish xavfli.",
      ],
    },
  ],
};
