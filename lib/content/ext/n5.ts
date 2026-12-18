import type { TopicExt } from "../../types";

/** n5: reja 4 punktga jamlandi, har bir punkt kengaytirildi (≈1,5–2 bet, Calibri 14) */
export const n5x: TopicExt = {
  plan: [
    "Rinit tushunchasi va tasnifi. O‘tkir rinit: etiologiyasi, 3 klinik bosqichi, bolalardagi xususiyatlari, davolash",
    "Surunkali rinitlar: kataral, gipertrofik va atrofik rinit (ozena)",
    "Allergik va vazomotor rinitlar",
    "Medikamentoz rinit, burun to‘sig‘i qiyshayishi, burun polipozi, tekshirish, davolash va hamshiralik parvarishi",
  ],
  planOf: [0, 0, 1, 1, 2, 2, 3, 3],
  extra: [
    {
      plan: 0,
      heading: "O‘tkir rinitning asoratlari va qiyosiy tashxis",
      bullets: [
        "Asorat belgilari: harorat 3 kundan ortiq, quloq yoki yuz og‘rig‘i, ko‘z atrofi shishi, yo‘tal va nafas qisilishi",
        "Chaqaloqlarda burun bitishi emishni qiyinlashtiradi: ovqatlantirishdan oldin burunni fiziologik eritma bilan tozalash kerak",
        "Antibiotik virusli rinitda foydasiz; uni faqat bakterial asorat bo‘lganda shifokor tayinlaydi"
],
      paragraphs: [
        "O‘tkir rinit to‘g‘ri davolanmasa yoki bemorning immuniteti zaif bo‘lsa, yondosh a’zolarga tarqalib asoratlar beradi. Eng ko‘p uchraydigan asoratlar: o‘tkir sinusit (burun yondosh bo‘shliqlari yallig‘lanishi), Yevstaxiy nayi orqali o‘rta quloqqa o‘tib o‘tkir o‘rta otit, pastga tushib faringit, laringit, traxeit va bronxit hamda bolalarda pnevmoniya. Bolalarda burun bitishi tufayli og‘iz orqali nafas olish natijasida tomoq quriydi, uyqu buziladi, ovqatlanish qiyinlashadi.",
        "Qiyosiy tashxis o‘tkir rinitni boshqa kasalliklardan farqlash uchun zarur. Gripp va boshqa o‘tkir respirator infeksiyalarda yuqori harorat, mushak og‘rig‘i va kuchli holsizlik ustun bo‘ladi; allergik rinitda harorat bo‘lmaydi, ajralma suvsimon va aksirish xurujlari takrorlanadi. Bolalarda burunning bir tomonlama yiringli, hidli ajralmasi yot jism belgisi bo‘lishi mumkin. Bolalarda burun bitishi bilan birga shilliq-yiringli ajralma 10–14 kundan ortiq davom etsa, sinusit yoki adenoid bo‘lishi ehtimoli bor, shuning uchun bunday hollarda LOR shifokoriga ko‘rinish zarur.",
      ],
    },
    {
      plan: 1,
      heading: "Surunkali rinitlarni davolash: konservativ va jarrohlik usullari",
      bullets: [
        "Sabablarni bartaraf etish: adenoid, sinusit, to‘siq qiyshayishi, chekish",
        "Burunni tuzli eritmalar bilan kuniga 2–3 marta yuvish",
        "Chig‘anoq jarrohligi: radioto‘lqin, lazer, krioterapiya, qisman konxotomiya",
        "Vazokonstriktorlarni uzoq muddat qo‘llash taqiqlanadi"
],
      paragraphs: [
        "Surunkali kataral rinitda davolash sababni bartaraf etishdan boshlanadi: adenoid, to‘siq qiyshayishi, sinusit va boshqa infeksiya o‘choqlarini davolash, chang va kimyoviy qo‘zg‘atuvchilar ta’sirini kamaytirish, tamaki chekishni to‘xtatish. Burunni tuzli eritmalar bilan muntazam yuvish, mahalliy qo‘llaniladigan yallig‘lanishga qarshi vositalar va fizioterapiya (UBN, elektroforez, ingalyatsiya) buyuriladi.",
        "Gipertrofik rinitda konservativ davolash natija bermasa, pastki chig‘anoqning kattalashgan qismiga ta’sir qiluvchi jarrohlik usullari qo‘llanadi: radioto‘lqin yoki lazer bilan koagulyatsiya, krioterapiya, ultratovush dezintegratsiyasi, qisman konxotomiya. Bunday muolajalardan keyin hamshira bemor burnida qobiq hosil bo‘lishi, vaqtincha burun bitishi va ajralma ko‘payishi normal bo‘lishi mumkinligini, qobiqlarni o‘zi yulib olmaslik va burunni yumshatuvchi vositalar bilan namlab turish kerakligini tushuntiradi.",
      ],
    },
    {
      plan: 1,
      heading: "Atrofik rinit va ozenada hamshiralik parvarishi",
      paragraphs: [
        "Atrofik rinitda asosiy maqsad shilliq qavatni namlash, qobiqlarni yumshatish va infeksiyani kamaytirishdir. Bemorga burunni kuniga bir necha marta fiziologik eritma yoki dengiz suvi asosidagi purkagichlar bilan yuvish, shifokor buyurgan yumshatuvchi malham yoki moyli tomchilarni qo‘llash, xonada havo namligini 40–60% atrofida saqlash tavsiya etiladi. Qobiqlarni yumshatgach, ehtiyotkorlik bilan namlangan tampon bilan olib tashlanadi; qattiq tortib olish shilliq qavatni jarohatlab, qon ketishiga sabab bo‘ladi.",
        "Ozena bilan og‘rigan bemor yoqimsiz hid tufayli odamlardan uzoqlashishi, ruhiy tushkunlikka tushishi mumkin, shuning uchun hamshira nozik va hurmatli muomala qiladi, kasallikning yuqumli emasligini tushuntiradi, davolash uzoq davom etishini va muntazam parvarish zarurligini aytadi. Vazokonstriktorlar atrofik rinitda mutlaqo foydasiz va shilliq qavatni yanada quritadi.",
      ],
    },
    {
      plan: 2,
      heading: "Allergik rinit, bronxial astma va allergenga xos immunoterapiya",
      bullets: [
        "Allergik rinitli bemorlarda bronxial astma rivojlanish xavfi yuqori",
        "Intranazal kortikosteroid — nazorat qiluvchi asosiy dori, to‘liq ta’siri 3–7 kunda namoyon bo‘ladi",
        "Immunoterapiya: 3–5 yil, allergolog nazoratida, har bir qabuldan keyin 30 daqiqa kuzatuv"
],
      paragraphs: [
        "Allergik rinit ko‘pincha bronxial astma, atopik dermatit va allergik konyunktivit bilan birga kechadi va yagona allergik yallig‘lanish jarayoni sifatida qaraladi (yagona nafas yo‘llari tushunchasi). Shu sababli allergik rinitni samarali nazorat qilish astma xurujlari sonini kamaytiradi. Allergik rinitli bemorda shuningdek yonoq va peshona sinusitlari, o‘rta otit, adenoid va uyquning buzilishi uchrab turadi.",
        "Davolashning dastlabki bosqichida allergenni bartaraf etish hamda intranazal kortikosteroidlar va ikkinchi avlod antigistamin vositalar qo‘llanadi. Simptomatik davo samara bermaganda yoki bemor uzoq muddatli ta’sir istasa, allergenga xos immunoterapiya (ASIT) tavsiya qilinadi: bunda allergenning kichik dozalari tilosti tabletkalar yoki inyeksiyalar shaklida uzoq vaqt (3–5 yil) davomida berilib, organizmning allergenga sezgirligi pasaytiriladi. Hamshira bemorga bu usul faqat allergolog nazoratida o‘tkazilishini, muolajadan keyin 30 daqiqa kuzatuv zarurligini tushuntiradi.",
      ],
    },
    {
      plan: 2,
      heading: "Allergik va vazomotor rinitni farqlash hamda bemorga maslahat",
      paragraphs: [
        "Allergik rinit odatda ma’lum allergen yoki fasl bilan bog‘liq bo‘ladi, ko‘z qichishi va yoshlanishi hamda oila anamnezida atopiya bilan birga keladi. Vazomotor rinitda esa allergik belgilar bo‘lmaydi, burun bitishi harorat, hid, tutun, ovqat yoki hissiy zo‘riqish ta’sirida kuchayadi, bitish ko‘pincha yotgan vaqtda burun yarmilarining navbatma-navbat bekilishi ko‘rinishida namoyon bo‘ladi. Tashxis anamnez, rinoskopiya, allergologik sinamalar va umumiy IgE aniqlash asosida qo‘yiladi.",
        "Hamshira bemorga qo‘zg‘atuvchi omillarni yozib borishni (kundalik daftar) tavsiya qiladi, yotoq xonasini muntazam namli tozalashni, gilam va yumshoq o‘yinchoqlarni kamaytirishni, gullash davrida derazalarni yopiq tutishni, kirib kelgach yuz va burunni yuvishni o‘rgatadi. Vazokonstriktorlarni uzoq qo‘llash bu kasalliklarda ahvolni yomonlashtirishi ta’kidlanadi.",
      ],
    },
    {
      plan: 3,
      heading: "Burun tomchilari va purkagichlarni to‘g‘ri qo‘llash, burunni yuvish texnikasi",
      bullets: [
        "Vazokonstriktor tomchilar uzluksiz 5–7 kundan ortiq qo‘llanmaydi",
        "Tuzli eritma — kuniga 2–4 marta, har bir burun teshigiga",
        "Har bir bemorning purkagichi shaxsiy bo‘lishi shart"
],
      paragraphs: [
        "Tomchi tomizishdan oldin burun tozalanadi. Bemor boshini biroz orqaga tashlab, tomizilayotgan burun yarmi tomonga bir oz egadi; pipetka burun teshigiga tegmasdan tomchi tomiziladi, bemor 1–2 daqiqa shu holatda qoladi. Purkagich qo‘llanganda uchlik shifokor tavsiyasiga ko‘ra burun to‘sig‘idan chetga, ya’ni burun qanotiga qaratiladi, shu orqali to‘siqning shilliq qavati qurishi va jarohatlanishi oldi olinadi. Har bir bemorning o‘z purkagichi bo‘ladi, infeksiya yuqmasligi uchun boshqa kishiga bermaslik zarur.",
        "Burunni yuvish uchun izotonik tuzli eritma maxsus idish, shpritsi yoki purkagich bilan qo‘llanadi: bemor boshini lavabo ustida yon tomonga egib, og‘zini ochib nafas oladi, eritma bir burun teshigiga kiritilganda ikkinchisidan oqib chiqadi. Burunni qattiq qoqmaslik, eritma tayyorlashda qaynatilgan va sovitilgan suv ishlatish, muolajadan keyin idishni yuvib quritish lozim. Bolalarda yuvish ota-ona yordamida, bolani yotqizib yoki yon tomonga burib o‘tkaziladi.",
      ],
    },
    {
      plan: 3,
      heading: "Burun jarrohligidan keyingi parvarish",
      paragraphs: [
        "Septoplastika, polipotomiya va endoskopik jarrohlikdan keyin burunga tamponlar yoki silikon plastinkalar qo‘yilishi mumkin. Hamshira operatsiyadan keyin bemorni yarim o‘tirgan holatda joylashtiradi (bosh ko‘tarilgan), burun sohasiga sovuq qo‘yadi, qon ketishini, bemorning nafas olishini, harorati va og‘riq kuchini kuzatadi. Tamponlar burun bitishiga sabab bo‘lgani uchun bemor og‘iz orqali nafas oladi, bu og‘iz shilliq qavatining qurishiga olib keladi, shu bois ko‘proq ichimlik berish va labni namlash zarur.",
        "Tamponlar odatda 1–2 kundan so‘ng shifokor tomonidan olinadi, keyin burunni tuzli eritma bilan yuvish va shifokor tayinlagan malham va tomchilar qo‘llanadi. Operatsiyadan keyingi dastlabki haftalarda burunni qattiq qoqish, og‘ir jismoniy mehnat, issiq vanna va sauna, spirtli ichimliklar tavsiya etilmaydi. Takroriy qon ketishi, harorat ko‘tarilishi, ko‘z atrofi shishishi yoki burundan yiringli ajralma kelishi haqida bemor darhol shifokorga xabar beradi.",
      ],
    },
  ],
};
