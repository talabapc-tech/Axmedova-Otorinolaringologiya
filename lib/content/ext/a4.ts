import type { TopicExt } from "../../types";

/** a4: reja 4 punktga jamlandi, har bir punkt kengaytirildi (≈1,5–2 bet, Calibri 14) */
export const a4x: TopicExt = {
  plan: [
    "Sinusitlar: tushunchasi, tasnifi, klinik belgilari va tashxis usullari",
    "Sinusitli bemorda hamshiralik jarayoni. Burunga dori tomizish, purkagich va burunni yuvish texnikasi",
    "Gaymor bo‘shlig‘i punksiyasi va yuvish: tayyorgarlik, yordam va kuzatuv",
    "Fizioterapiya va ingalyatsiya. Sinusit asoratlari va bemorga ta’lim berish",
  ],
  planOf: [0, 0, 1, 1, 2, 3, 3],
  extra: [
    {
      plan: 0,
      heading: "Sinusit turlari bo‘yicha klinik farqlar",
      paragraphs: [
        "Har bir sinusning o‘ziga xos belgilari bor. Gaymoritda og‘riq yonoq va yuqori jag‘ sohasida sezilib, egilganda kuchayadi, tishlarga uzatilishi mumkin; bir tomonlama burun bitishi va ajralma, yonoq perkussiyasida og‘riq xarakterli. Frontitda og‘riq peshona va ko‘z usti sohasida bo‘lib, ko‘pincha ertalab kuchayadi, peshona suyagining perkussiyasi og‘riqli; yorug‘likka sezuvchanlik bo‘lishi mumkin. Etmoiditda ko‘z burchagi, burun ildizi sohasida og‘riq va bosim hissi, hid bilishning pasayishi, bolalarda ko‘z qovog‘ining shishishi kuzatiladi.",
        "Sfenoiditda og‘riq ensa, bosh tepasi yoki ko‘z orqasida sezilib, burun belgilari kam namoyon bo‘ladi, shuning uchun tashxis qo‘yish qiyin. Barcha sinuslar zararlansa — pansinusit. Surunkali sinusitda belgilar yengil: burun bitishi, hid pasayishi, tomoq orqa devoriga oqib tushuvchi ajralma, yo‘tal, bosh og‘rig‘i va tez charchash, zo‘rayish davrlari kuzatiladi.",
      ],
    },
    {
      plan: 0,
      heading: "Sinusit va uning xususiyatlari: bolalarda va maxsus holatlarda",
      paragraphs: [
        "Bolalarda sinusit ko‘pincha o‘tkir respirator infeksiyadan keyin 10 kundan ortiq davom etuvchi burun bitishi, shilliq-yiringli ajralma, yo‘tal (ayniqsa tunda), subfebril harorat va irritabellik bilan namoyon bo‘ladi. Kichik bolalar yuz og‘rig‘ini ayta olmaydi; shuning uchun ota-onaning kuzatuvi muhim. Bolalarda sinusitning orbital asoratlari tez rivojlanishi mumkin, shu sababli ko‘z atrofi shishi bo‘lgan bola shoshilinch ko‘rikka muhtoj.",
        "Allergik rinit, adenoid, burun to‘sig‘i qiyshayishi, immun tanqisligi, kistoz fibroz va tish kasalliklari sinusitning qaytalanuvchi shakllariga olib keladi. Shifokor sabab izlaydi va davolaydi, hamshira esa bemorni dispanser kuzatuvi va profilaktika qoidalariga o‘rgatadi.",
      ],
    },
    {
      plan: 1,
      heading: "Sinusitli bemor uchun hamshiralik parvarishi rejasi (namuna)",
      paragraphs: [
        "Hamshiralik tashxisi: «Burun bitishi va yuz og‘rig‘i tufayli nafas olishning va uyquning buzilishi». Maqsad: 3 kun ichida burun nafasining yaxshilanishi va og‘riq darajasining pasayishi. Aralashuvlar: burunni izotonik eritma bilan yuvish (kuniga 2–4 marta); shifokor buyrug‘i bilan tomchi va purkagichlarni qo‘llash; ko‘p iliq ichimlik; xonada namlik va tez-tez shamollatish; boshni baland qilib yotish; harorat va og‘riqni kuzatish; antibiotikni aniq vaqtida berish.",
        "Natijani baholashda harorat, og‘riq, burun nafasi, ajralma xarakteri va umumiy ahvol solishtiriladi. 3–5 kunda yaxshilanish bo‘lmasa, harorat yuqori bo‘lib tursa, ko‘z atrofi shishsa yoki bosh og‘rig‘i kuchaysa, shifokorga murojaat qilinadi. Hamshira bemorning ruhiy holatiga ham e’tibor beradi: uzoq davom etgan kasallik ish qobiliyati va uyquni buzadi.",
      ],
    },
    {
      plan: 1,
      heading: "Burun tomchilari va purkagichlarning turlari hamda ularni qo‘llash qoidalari",
      paragraphs: [
        "Burunga qo‘llanadigan vositalar bir necha guruhga bo‘linadi: vazokonstriktorlar (tomir toraytiruvchi, burun bitishini tez kamaytiradi, ammo 5–7 kundan ortiq qo‘llanmaydi); intranazal kortikosteroidlar (yallig‘lanish va shishni kamaytiradi, uzoq kursda qo‘llanadi, ta’siri bir necha kunda to‘liq namoyon bo‘ladi); izotonik va gipertonik tuzli eritmalar (shilliq qavatni tozalaydi va namlaydi); antigistamin purkagichlar (allergik rinitda); antibakterial va antiseptik tomchilar (shifokor ko‘rsatmasi bilan).",
        "Har bir vositani qo‘llash tartibi bor: avval burun tozalanadi, keyin tuzli eritma, undan so‘ng vazokonstriktor, 10–15 daqiqadan keyin kortikosteroid purkagich. Tomchi va purkagich uchini burun shilliq qavatiga tekkizmaslik, flakonni boshqa odam bilan almashmaslik va muddati o‘tgan dorini ishlatmaslik shart.",
      ],
    },
    {
      plan: 2,
      heading: "Punksiya uchun asboblar, bemor holati va steril ish joyi",
      paragraphs: [
        "Gaymor bo‘shlig‘i punksiyasi uchun steril stolga quyidagilar qo‘yiladi: Kulikovskiy ignasi (punksiya ignasi), 10–20 ml shprits, ikkinchi shprits dori yuborish uchun, burun ko‘zgusi, bayonet pinset, mahalliy anestetik (burun shilliq qavatini ishlov berish uchun), vazokonstriktor, steril paxta turundalari, furatsillin yoki fiziologik eritma (37°C), vannacha yoki buyrak shaklidagi idish, aspirator, steril qo‘lqop, niqob, kleyonka va sochiq. Eritmalar tayyorlanadi, muddati tekshiriladi.",
        "Bemor o‘tirgan holatda, boshi suyanchiqda mustahkam, shifokor qarshisida bo‘ladi. Burun shilliq qavatiga mahalliy anesteziya (pastki burun yo‘li sohasiga) qo‘llanadi va 5–10 daqiqa kutiladi. Hamshira bemor bilan tinch muloqot qiladi, nafasni tutib turmaslik, yutinishni va boshni burmaslikni, noqulaylik bo‘lsa qo‘l ko‘tarib belgi berishni tushuntiradi. Rozilik varaqasi imzolangan va allergik anamnez aniqlangan bo‘lishi shart.",
      ],
    },
    {
      plan: 2,
      heading: "Punksiyadan keyingi parvarish va asoratlarni ogohlantirish",
      paragraphs: [
        "Punksiyadan keyin bemor 15–30 daqiqa kuzatiladi: nabz, bosim, nafas, rang, qon ketishi, yonoq va ko‘z qovog‘ining shishi qayd etiladi. Muolaja paytida bemor to‘satdan rangi oqarib, hushdan ketishi (reflektor ta’sir), qattiq og‘riq yoki ko‘rish buzilishini sezsa, eritma yuborish to‘xtatiladi. Eritma gaymor bo‘shlig‘iga juda sekin yuboriladi; kuch bilan yuborish ko‘z kosasi yoki yonoq yumshoq to‘qimalariga o‘tib, selyulit va emfizema keltirib chiqarishi mumkin.",
        "Havo emboliyasi — kamdan-kam, ammo og‘ir asorat: shu sababli shprits ichidagi havo oldindan chiqarib tashlanadi, ignaning joylashuvi tekshiriladi. Bemorga punksiyadan keyin burunni 1–2 soat qoqmaslik, og‘ir mehnatdan saqlanish, ahvol yomonlashsa (kuchli og‘riq, harorat, qon ketishi, yonoq shishi) zudlik bilan murojaat qilish tushuntiriladi. Chiqarilgan yiring laboratoriyaga ekma uchun yuboriladi, yo‘llanmada bemorning ismi, yoshi va namuna olingan vaqt ko‘rsatiladi.",
      ],
    },
    {
      plan: 3,
      heading: "Fizioterapiya usullari: ko‘rsatmalar, qarshi ko‘rsatmalar va ingalyator parvarishi",
      paragraphs: [
        "Fizioterapiya sinusitni davolashda yallig‘lanish pasayib, harorat normallashganidan keyin qo‘shimcha usul sifatida qo‘llanadi. Qo‘llaniladigan usullar: UBN (ultrabinafsha nurlari), yuqori chastotali toklar (UVCh), lazer terapiyasi, elektroforez, ingalyatsiyalar. Qarshi ko‘rsatmalar: yiringli yallig‘lanishning o‘tkir bosqichi, yuqori harorat, qon ketishiga moyillik, o‘smalar, yurak-qon tomir kasalliklarining og‘ir shakllari va homiladorlik (ayrim usullar). Muolajalarni faqat shifokor belgilaydi, hamshira esa ularni bajaradi va kuzatadi.",
        "Ingalyatsiya o‘tkazishda bemor o‘tirgan holda, nebulayzer niqobini yoki og‘izlikni to‘g‘ri kiyadi, sekin va chuqur nafas oladi. Muolajadan keyin 30–60 daqiqa davomida chiqmaslik, sovuq ichimliklardan saqlanish tavsiya etiladi. Nebulayzer har foydalanishdan keyin yuviladi, kameralar va niqob dezinfeksiya qilinadi, quruq saqlanadi. Eritma faqat shifokor buyurgani bo‘lishi lozim; shilliq qavat quruq bo‘lsa, fiziologik eritma yoki mineral suv qo‘llanadi.",
      ],
    },
    {
      plan: 3,
      heading: "Sinusit asoratlari va bemorga ta’lim: alomat belgilar ro‘yxati",
      paragraphs: [
        "Bemor va uning oila a’zolari quyidagi belgilarda shoshilinch tibbiy yordamga murojaat qilishlari kerak: ko‘z atrofi yoki peshona shishi va qizarishi; ko‘z harakatining cheklanishi, ikki ko‘rish yoki ko‘rishning pasayishi; kuchli doimiy bosh og‘rig‘i, qusish, bo‘yin qotishi; yuqori harorat va qaltirash; ongning buzilishi, tutqanoq; burundan tiniq suyuqlik oqishi. Bu belgilar orbital va intrakranial asoratlarga (meningit, abssess) xosdir.",
        "Profilaktika qoidalari: shamollashni o‘z vaqtida davolash, burun nafasini tiklash, burunni muntazam tuzli eritma bilan yuvish, allergenlardan va tutundan saqlanish, tishlarni davolash, namlik rejimini saqlash, chiniqish. Bemorga vazokonstriktorlarni uzoq muddat qo‘llamaslik, antibiotikni muddatidan oldin to‘xtatmaslik va nazorat ko‘rigiga kelish zarurligi alohida tushuntiriladi. Surunkali sinusitda bemor otolaringolog nazoratida ro‘yxatda turadi.",
      ],
    },
    {
      plan: 2,
      heading: "Punksiyaga muqobil usullar: ko‘chirish usuli va endoskopik davolash",
      paragraphs: [
        "Ba’zi hollarda gaymor bo‘shlig‘ini teshmasdan davolash mumkin. Ko‘chirish (Proets, «ku-ku») usulida bemor orqasiga yotadi, hamshira bir burun teshigiga dori eritmasini quyadi, ikkinchi teshikka aspirator ulanadi va bemor «ku-ku» deb takrorlaydi: yumshoq tanglay burun-halqumni yopadi, aspirator esa manfiy bosim hosil qiladi, bu bosim farqi sinuslardan yiringni so‘rib chiqarib, eritmani sinuslarga kiritadi. Usul og‘riqsiz, bolalarda ham qo‘llanadi.",
        "Surunkali va qaytalanuvchi sinusitda endoskopik rinosinusojarrohlik (FESS) sinus teshiklarini kengaytirib, tabiiy drenajni tiklaydi. Bu usullarda hamshira bemorni tayyorlash, kuzatish va operatsiyadan keyingi parvarishda qatnashadi: burunni tuzli eritma bilan yuvish, tamponlarni kuzatish, qon ketishi va og‘riqni baholash, bemorga tavsiyalar berish.",
      ],
    },
    {
      plan: 3,
      heading: "Sinusitda ovqatlanish, ichimlik va hayot tarzi tavsiyalari",
      paragraphs: [
        "Sinusit bilan og‘rigan bemorga kuniga kamida 1,5–2 litr iliq suyuqlik ichish tavsiya etiladi: bu shilliq ajralmani suyultirib, drenajni yaxshilaydi. Qizg‘in va achchiq ovqatlar shilliq qavatni ta’sirlashi mumkin, shuning uchun parhez yumshoq va vitaminlarga boy bo‘lishi lozim. Chekish, spirtli ichimliklar va tutunli muhitdan voz kechish shart, chunki ular kiprikchali epiteliyning ishini buzadi.",
        "Uyda havo namligi 40–60% atrofida saqlanadi, yotoq xonasi har kuni shamollatiladi, bosh yostiq ustida baland holatda uxlash burun nafasini yengillashtiradi. Samolyotda uchish va suvga sho‘ng‘ish davrida sinus bosimi o‘zgargani uchun og‘riq paydo bo‘lishi mumkin, burun bitgan bemorga bunday holatlardan saqlanish tavsiya etiladi.",
      ],
    },
  ],
};
