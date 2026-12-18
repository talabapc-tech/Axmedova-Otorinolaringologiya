import type { TopicExt } from "../../types";

/** n2: reja 4 punktga jamlandi, har bir punkt kengaytirildi (≈1,5–2 bet, Calibri 14) */
export const n2x: TopicExt = {
  plan: [
    "Quloqning umumiy tuzilishi va vazifalari. Tashqi quloq: quloq suprasi, tashqi eshituv yo‘li va nog‘ora parda",
    "O‘rta quloq: nog‘ora bo‘shlig‘i, eshitish suyakchalari, Yevstaxiy nayi va so‘rg‘ichsimon o‘simta",
    "Ichki quloq (labirint): chig‘anoq, Kortiy a’zosi va vestibulyar apparat",
    "Eshitish yo‘li, tovushni o‘tkazish mexanizmi, yoshga xos xususiyatlar va quloqni parvarish qilish",
  ],
  planOf: [0, 0, 0, 1, 1, 1, 2, 2, 3, 3],
  extra: [
    {
      plan: 0,
      heading: "Tashqi quloqning qon bilan ta’minlanishi, innervatsiyasi va klinik ahamiyati",
      paragraphs: [
        "Quloq suprasi qonni asosan yuza chakka arteriyasi va quloq orqa arteriyasi tarmoqlaridan oladi. Qon tomirlari terining yupqaligi tufayli sirtga yaqin joylashgan, shu sababli sovuq urishi (sovuqdan zararlanish) quloq suprasida tez rivojlanadi. Limfa oqimi quloq oldi, quloq orqasi va bo‘yin limfa tugunlariga yo‘naladi, shuning uchun tashqi quloq yallig‘langanda bu tugunlar kattalashib, og‘riydi.",
        "Tashqi quloqning sezuvchi innervatsiyasi bir necha nervdan iborat: katta quloq nervi, quloq-chakka nervi (uchlik nervning shoxi), yuz va adashgan nervning tolalari. Adashgan nerv tarmog‘i (Arnold nervi) tashqi eshituv yo‘lining orqa-pastki devorini innervatsiya qiladi, shu sababli quloqni tozalashda yoki yot jism olishda ba’zi bemorlarda yo‘tal, ko‘ngil aynishi yoki bosh aylanishi (yo‘tal refleksi) paydo bo‘lishi mumkin. Quloq suprasining jarohati va lat yeyishida teri va tog‘ay orasida qon to‘planishi (gematoma) kuzatilib, o‘z vaqtida bartaraf etilmasa, tog‘ay yallig‘lanishi (perixondrit) va suprasining deformatsiyasi (gulkaramsimon, «boksyor» qulog‘i) rivojlanadi.",
      ],
    },
    {
      plan: 1,
      heading: "Nog‘ora bo‘shlig‘i devorlarining klinik ahamiyati",
      paragraphs: [
        "Nog‘ora bo‘shlig‘i devorlarining har biri qo‘shni a’zolar bilan bog‘liq bo‘lib, yallig‘lanish jarayonining qayerga tarqalishini belgilaydi. Ichki (labirint) devorda yuz nervi kanali o‘tadi, shuning uchun og‘ir o‘rta otitda yuz nervi falaji (yuzning bir tomonlama harakatsizligi) rivojlanishi mumkin. Shu devorning o‘rtasida chig‘anoqning birinchi o‘rami hosil qilgan bo‘rtma — promontorium joylashgan.",
        "Pastki (bo‘yinturuq) devor bo‘yinturuq venasi piyozchasiga, old devor esa uyqu arteriyasi kanaliga va Yevstaxiy nayi og‘ziga yaqin turadi. Orqa devorda so‘rg‘ichsimon o‘simta katakchalariga olib boruvchi teshik (aditus ad antrum) bor. Yuqori devor (tegmen) orqali yallig‘lanish bosh miya pardalariga o‘tib, meningit va miya abssessiga sabab bo‘lishi mumkin; orqa-pastdan esa sigmasimon venoz sinus yaqin o‘tgani uchun sinus tromboziga xavf bor. Bu bilimlar hamshiraga o‘rta otitli bemorda nevrologik belgilarni (kuchli bosh og‘rig‘i, yuz asimmetriyasi, qusish, tutqanoq) o‘z vaqtida payqash imkonini beradi.",
      ],
      bullets: [
        "Ichki devor — yuz nervi kanali va promontorium",
        "Yuqori devor — bosh miya o‘rta chuqurchasi bilan chegara",
        "Orqa devor — so‘rg‘ichsimon o‘simta katakchalariga ochiluvchi teshik",
        "Pastki devor — bo‘yinturuq venasi piyozchasi",
      ],
    },
    {
      plan: 2,
      heading: "Chig‘anoqning hujayra darajasidagi tuzilishi va ishlash mexanizmi",
      paragraphs: [
        "Chig‘anoq uzunligi taxminan 3,5 sm bo‘lgan o‘ralgan kanal bo‘lib, uning ichida Kortiy a’zosi joylashgan. Kortiy a’zosida bir qator ichki va uch qator tashqi tukli hujayralar bor: ichki tukli hujayralar taxminan 3500 ta, tashqi tukli hujayralar esa 12 000 ga yaqin. Hujayralarning yuqori qismidagi mayda tukchalar (stereotsiliyalar) qoplovchi membranaga tegib turadi.",
        "Tovush to‘lqini perilimfa va endolimfa tebranishini keltirib chiqarganda bazilyar membrana egiladi, tukchalar og‘adi va ion kanallari ochiladi. Endolimfadan kaliy ionlarining hujayraga kirishi elektr signalini hosil qiladi, signal esa eshitish nervi tolalariga uzatiladi. Ichki tukli hujayralar asosiy sezuvchi hujayralar hisoblanadi, tashqi tukli hujayralar esa tebranishni kuchaytirib, eshitishning nozikligi va chastotaviy tanlovchanligini ta’minlaydi.",
        "Inson chig‘anog‘idagi tukli hujayralar qayta tiklanmaydi. Shu sababli kuchli shovqin, ba’zi ototoksik dorilar (aminoglikozid antibiotiklar, ayrim siydik haydovchi va sitostatik vositalar), yosh va jarohatlar natijasida ular nobud bo‘lsa, eshitish pasayishi doimiy bo‘lib qoladi. Hamshira ototoksik dori qabul qilayotgan bemorlarda quloqdagi shovqin va eshitishning pasayishi haqida shifokorga o‘z vaqtida xabar berishi kerak.",
      ],
    },
    {
      plan: 2,
      heading: "Vestibulyar reflekslar va muvozanat analizatorining yo‘llari",
      paragraphs: [
        "Muvozanat analizatori vestibulyar apparat, miya ustuni yadrolari, miyacha va ko‘z harakat tizimidan iborat. Bosh harakatlanganda yarim doira kanallardagi endolimfa oqimi va otolit membranasining siljishi tukli hujayralarni qo‘zg‘atadi, signal VIII nerv orqali vestibulyar yadrolarga boradi. U yerdan impulslar ko‘z mushaklariga, bo‘yin va tana mushaklariga, shuningdek miyachaga uzatiladi.",
        "Vestibulo-okulyar refleks bosh harakatiga qaramay nigohni mustahkam ushlab turadi: bosh o‘ngga burilsa, ko‘zlar chapga siljiydi. Reflekslarning buzilishi bosh aylanishi (vertigo), nistagm (ko‘z soqqasining beixtiyor ritmik harakati), yurishda tebranish va ko‘ngil aynishi bilan namoyon bo‘ladi. Bunday bemorni ko‘rikka tayyorlashda hamshira uni yiqilishdan saqlashi, to‘satdan bosh burishdan ogohlantirishi va uni o‘tirgan yoki yotgan holatda kuzatishi lozim.",
      ],
    },
    {
      plan: 3,
      heading: "Eshitishning markaziy qismi va tovush lokalizatsiyasi",
      paragraphs: [
        "Eshitish impulslari miya ustuni yadrolari va miya yarim sharlarining pastki tepachalari orqali chakka bo‘lagining yuqori yuzasidagi eshitish po‘stlog‘iga (Geshl pushtasi atrofida) yetib boradi. Yo‘llar qisman kesishgani sababli har bir quloqdan keluvchi axborot ikkala yarim sharda ham ifodalanadi. Shu sababli bir tomonlama miya zararlanishi odatda to‘liq karlikka olib kelmaydi.",
        "Ikki quloq bilan eshitish (binaural eshitish) tovush manbasi qaysi tomonda ekanini aniqlash imkonini beradi: tovush yaqin quloqqa avvalroq va kuchliroq yetib keladi, miya bu kichik vaqt va intensivlik farqini hisoblab, yo‘nalishni topadi. Bundan tashqari, shovqin ichida nutqni ajratish ham ikkala quloqning birgalikdagi ishiga bog‘liq. Shuning uchun bir tomonlama eshitish pasayishi bo‘lgan bemor shovqinli joyda suhbatdoshni tushunishda qiynaladi, hamshira esa bunday bemor bilan suhbatda uning yaxshi eshitadigan tomonidan turishi kerak.",
      ],
    },
    {
      plan: 3,
      heading: "Quloq salomatligini saqlash va eshitish buzilishining profilaktikasi",
      paragraphs: [
        "Eshitishni saqlashning asosiy qoidalari quyidagilardan iborat: quloq teshigiga paxtali cho‘p, shpilka yoki o‘tkir buyumlarni solmaslik, chunki bunda oltingugurt tashqi eshituv yo‘lining ichkarisiga itarilib, tiqin hosil bo‘ladi va nog‘ora pardani jarohatlash xavfi tug‘iladi; quloqqa suv tushganda uni ehtiyotkorlik bilan quritish; shamollash va burun bitishini o‘z vaqtida davolash.",
        "Shovqinning ta’siri kunlik doza bilan bog‘liq: Jahon sog‘liqni saqlash tashkiloti tavsiyalariga ko‘ra, 85 dB darajadagi shovqinda 8 soatdan ortiq qolish xavfli hisoblanadi, tovush balandroq bo‘lsa, xavfsiz vaqt keskin qisqaradi. Quloqchinlarda musiqani maksimal ovozda uzoq tinglash eshitishning doimiy pasayishiga olib kelishi mumkin. Ishlab chiqarishda shovqinga duch keladigan xodimlar himoya vositalaridan (quloq tiqinlari, quloqchinlar) foydalanishi va muntazam audiometriyadan o‘tishi lozim.",
      ],
      bullets: [
        "Quloq ichiga o‘tkir va yot buyumlarni solmaslik",
        "Quloqchinda tovushni o‘rtacha darajada, uzluksiz 1 soatdan ortiq tinglamaslik",
        "Ototoksik dorilarni faqat shifokor nazoratida qabul qilish",
        "Chaqaloqlar va bolalarda eshitishni erta tekshirish",
      ],
    },
  ],
};
