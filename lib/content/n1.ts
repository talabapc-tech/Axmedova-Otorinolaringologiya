import type { TopicContent } from "../types";
import { quiz } from "./helpers";

export const n1: TopicContent = {
  objectives: [
    "Otorinolaringologiya fanining predmeti, maqsadi, klinik bo‘limlari va tibbiyotdagi o‘rnini tushuntirish",
    "LOR a’zolarining anatomik va funksional o‘zaro bog‘liqligini misollar bilan izohlash",
    "Qadimgi Sharq va Yevropa tibbiyotida, jumladan Abu Ali ibn Sinoning «Tib qonunlari»dagi LOR bilimlarini bayon etish",
    "XIX–XX asrlardagi asosiy kashfiyotlar (laringoskopiya, otoskopiya, mikroxirurgiya, endoskopiya) ahamiyatini baholash",
    "O‘zbekistonda LOR xizmatining tashkil etilishi va zamonaviy yo‘nalishlarini ta’riflash",
    "LOR bo‘limida hamshiraning vazifalari, kasbiy etikasi va infeksion xavfsizlik talablarini bilish",
  ],
  plan: [
    "Otorinolaringologiya tushunchasi, predmeti va klinik bo‘limlari",
    "LOR a’zolarining yaxlit tizim sifatidagi o‘zaro bog‘liqligi",
    "Qadimgi dunyo va o‘rta asrlar tibbiyotida LOR bilimlari. Abu Ali ibn Sino merosi",
    "Yangi davr: laringoskopiya, otoskopiya, mikroxirurgiya va endoskopiya kashfiyotlari",
    "O‘zbekistonda otorinolaringologiya xizmati va ilmiy maktabining shakllanishi",
    "Zamonaviy diagnostika va davolash texnologiyalari",
    "LOR bo‘limida hamshiraning o‘rni va kasbiy etika",
  ],
  sections: [
    {
      heading: "1. Otorinolaringologiya fanining predmeti va maqsadi",
      paragraphs: [
        "Otorinolaringologiya (yunoncha: otos — quloq, rhinos — burun, larynx — hiqildoq, logos — ta’limot) quloq, burun, burun yondosh bo‘shliqlari, halqum, hiqildoq va qisman bo‘yin a’zolarining anatomiyasi, fiziologiyasi, kasalliklari, ularni aniqlash, davolash va oldini olish usullarini o‘rganuvchi klinik tibbiyot fanidir. Xalqaro adabiyotda fan ko‘pincha «quloq-burun-tomoq kasalliklari» (LOR yoki ENT — Ear, Nose, Throat) deb ataladi, hozirgi zamonda esa «bosh va bo‘yin xirurgiyasi» yo‘nalishi bilan birga rivojlanmoqda.",
        "Fanning asosiy maqsadi — eshitish, muvozanat, nafas olish, hid bilish, yutish va nutq (ovoz) funksiyalarini saqlash va tiklash. Bu funksiyalar insonning ijtimoiy hayoti, mehnat qobiliyati va hayot sifatini belgilaydi: eshitishi buzilgan bola nutqi rivojlanmay qolishi, burun nafasi buzilgan odamda esa uyqu va diqqat buzilishlari kuzatilishi mumkin.",
        "LOR a’zolari kasalliklari aholi o‘rtasida eng keng tarqalgan kasalliklar qatoriga kiradi. Birlamchi tibbiy yordamga murojaat qiluvchilarning katta qismini o‘tkir respirator infeksiyalar, rinit, faringit, angina va otit bilan og‘rigan bemorlar tashkil etadi. Shu sababli hamshira LOR a’zolari kasalliklarining dastlabki belgilarini bilishi, shoshilinch holatlarda to‘g‘ri harakat qilishi shart.",
      ],
      bullets: [
        "Predmeti: eshitish, vestibulyar, hid bilish, nafas va ovoz a’zolarining normal va patologik holati",
        "Vazifalari: profilaktika, erta diagnostika, konservativ va jarrohlik davolash, reabilitatsiya",
        "Bog‘liq fanlar: anatomiya, fiziologiya, mikrobiologiya, nevrologiya, pediatriya, oftalmologiya, stomatologiya, onkologiya",
      ],
    },
    {
      heading: "2. Fanning klinik bo‘limlari",
      paragraphs: [
        "Zamonaviy otorinolaringologiya bir necha tor yo‘nalishlarga bo‘linadi. Otologiya — quloq kasalliklari, rinologiya — burun va yondosh bo‘shliqlar kasalliklari, faringologiya — halqum kasalliklari, laringologiya — hiqildoq va traxeya kasalliklari bilan shug‘ullanadi. Surdologiya (audiologiya) eshitish buzilishlarini aniqlash va eshitishni protezlashni o‘rganadi, foniatriya esa ovoz va nutq buzilishlarini davolaydi.",
        "Alohida yo‘nalishlar sifatida bolalar otorinolaringologiyasi (bolalarda adenoid, eksudativ otit, soxta krup), LOR-onkologiya (hiqildoq, halqum, burun bo‘shlig‘i o‘smalari), rinosinusojarrohlik (endoskopik jarrohlik), otoxirurgiya (quloq mikroxirurgiyasi) va kasbiy LOR kasalliklari (shovqin ta’siridagi eshitish pasayishi) rivojlangan.",
      ],
      bullets: [
        "Otologiya — tashqi, o‘rta va ichki quloq kasalliklari",
        "Rinologiya — burun, burun yondosh bo‘shliqlari (sinuslar) va hid bilish",
        "Faringologiya — halqum, murtaklar, adenoid, angina",
        "Laringologiya — hiqildoq, ovoz boylamlari, stenoz, traxeostomiya",
        "Surdologiya — karlik, zaif eshitish, eshitish apparatlari, koxlear implantatsiya",
        "Foniatriya — ovoz va nutq buzilishlari, ovoz gigiyenasi",
      ],
    },
    {
      heading: "3. LOR a’zolarining yaxlit tizim sifatida o‘zaro bog‘liqligi",
      paragraphs: [
        "Quloq, burun, halqum va hiqildoq anatomik jihatdan bir-biriga tutashgan. Burun bo‘shlig‘i choanalar orqali burun-halqumga, burun-halqum esa Yevstaxiy (eshituv) nayi orqali o‘rta quloqqa, pastga esa og‘iz-halqum va hiqildoqqa ochiladi. Shu sababli bir a’zodagi infeksiya osonlikcha qo‘shni a’zoga tarqaladi.",
        "Klinik amaliyotda «yuqoridan pastga» yo‘nalish yaqqol ko‘rinadi: burundan yiringli ajralma halqum orqa devoriga oqib tushib, faringit va laringitni qo‘zg‘atadi; adenoidlar kattalashganda esa Yevstaxiy nayi teshigi bekilib, bolada eksudativ otit rivojlanadi. Shuning uchun burun nafasini tiklash ko‘pincha quloq kasalliklarini ham davolashning asosiy sharti hisoblanadi.",
        "Shuningdek, LOR a’zolari bosh miya, ko‘z kosasi va ko‘krak qafasi a’zolari bilan yaqin joylashgan. Burun yondosh bo‘shliqlari yallig‘lanishi ko‘z kosasi va bosh miya pardalariga o‘tib, og‘ir asoratlar (orbital abssess, meningit) berishi mumkin; o‘rta quloq yallig‘lanishi esa yuz nervi shikastlanishi va miya abssessiga olib kelishi mumkin.",
      ],
      bullets: [
        "Burun → halqum → hiqildoq → traxeya — yagona nafas yo‘li",
        "Burun-halqum → Yevstaxiy nayi → o‘rta quloq — otit rivojlanish yo‘li",
        "Tanglay murtaklari surunkali infeksiya o‘chog‘i sifatida yurak, bo‘g‘im va buyraklarga ta’sir qiladi",
        "Yondosh bo‘shliqlar — ko‘z kosasi va bosh miya bilan yaqin qo‘shni",
      ],
    },
    {
      heading: "4. Qadimgi dunyo va o‘rta asrlar tibbiyotida LOR bilimlari",
      paragraphs: [
        "Quloq, burun va tomoq kasalliklari haqidagi dastlabki ma’lumotlar qadimgi Misr tibbiy papiruslarida uchraydi. Edwin Smith papirusida (miloddan avvalgi XVII asr nusxasi) burun suyaklari sinishi va ularni davolash usullari yozilgan, Ebers papirusida esa quloq og‘rig‘i va burundan qon ketishida qo‘llangan vositalar bayon etilgan.",
        "Qadimgi Yunoniston tabibi Gippokrat (miloddan avvalgi V–IV asr) burun polipi, burundan qon ketishi va quloqdan yiring oqishini tasvirlagan hamda burun to‘sig‘i va quloq kasalliklari orasidagi bog‘liqlikka e’tibor qaratgan. Rim olimi Avl Kornely Tsels (I asr) murtaklarni olib tashlash (tonzillotomiya) va burun polipini olish usullarini yozib qoldirgan. Klavdiy Galen (II asr) esa hiqildoq mushaklari va qaytuvchi nerv ovoz hosil bo‘lishida muhim ekanini tajribada ko‘rsatgan.",
        "O‘rta asrlarda Sharq tibbiyoti Yevropa tibbiyotidan ancha yuqori bo‘lgan. Muhammad ibn Muso al-Xorazmiy, Abu Bakr ar-Roziy, Abu Rayhon Beruniy va ayniqsa Abu Ali ibn Sino tibbiyot fanlariga katta hissa qo‘shdilar.",
      ],
    },
    {
      heading: "5. Abu Ali ibn Sino va «Tib qonunlari»",
      paragraphs: [
        "Buyuk bobokalonimiz Abu Ali ibn Sino (980–1037) o‘zining besh kitobdan iborat «Tib qonunlari» («Al-Qonun fi-t-tibb») asarida a’zolarning anatomiyasi, kasalliklar tasnifi va davolash usullarini tizimli ravishda bayon etgan. Asar bir necha asr davomida Sharq va Yevropa tibbiyot universitetlarining asosiy darsligi bo‘lgan.",
        "Ibn Sino quloq tuzilishi va eshitish mexanizmini tushuntirgan, quloq og‘rig‘i, quloqdagi shovqin, eshitishning pasayishi va quloqqa yot jism tushishi hollarida tavsiyalar bergan. Burun kasalliklari bobida burundan qon ketishi (nazf), burun polipi va hidlash qobiliyatining buzilishini batafsil yozgan; qon ketishda boshni va burunni sovuq bilan ta’sirlantirish hamda qon to‘xtatuvchi vositalarni tavsiya etgan.",
        "Tomoq kasalliklari bo‘limida angina (xunnoq), halqum va hiqildoq yallig‘lanishi, bo‘g‘ilish (xunoq) holatlari tasvirlangan; ovoz buzilishi va uning sabablari ham yoritilgan. Ibn Sino sog‘lom turmush tarzi, nafas olish gigiyenasi va ovozni asrash qoidalariga alohida e’tibor bergan — bu qarashlar bugungi profilaktik tibbiyot tamoyillariga yaqin.",
      ],
      bullets: [
        "«Tib qonunlari» — 5 kitob, kasalliklar tasnifi, dori vositalari va gigiyena qoidalari",
        "Quloq, burun va tomoq kasalliklari alohida boblarda yoritilgan",
        "Asar XII asrdan lotin tiliga tarjima qilinib, Yevropa universitetlarida XVII asrgacha o‘qitilgan",
        "O‘zbek tilidagi nashr: «Tib qonunlari» (Toshkent, «Fan» nashriyoti, 1980–1982-yillar)",
      ],
    },
    {
      heading: "6. Yangi davr: asosiy kashfiyotlar va olimlar",
      paragraphs: [
        "XIX asrda otorinolaringologiya mustaqil fan sifatida shakllandi. 1854-yilda ispan qo‘shiqchisi va vokal pedagogi Manuel Garsia hiqildoq oynasi yordamida o‘z hiqildog‘ini ko‘rdi — bu laringoskopiya tarixining boshlanishi bo‘ldi. Keyinchalik venalik shifokorlar Ludvig Türk va Yohann Czermak laringoskopiyani klinik amaliyotga joriy etdilar. Yoritish vositalari va reflektorlarning takomillashuvi quloq, burun va halqumni chuqur ko‘rishga imkon berdi.",
        "XIX asr oxirida Adam Politser quloq kasalliklarini tekshirish va davolashda Politser ballonini taklif etdi, Gustav Killian 1897-yilda birinchi bronxoskopiyani bajarib, bronxdan yot jismni chiqardi. 1914-yilda Robert Barany vestibulyar apparat fiziologiyasini o‘rganganligi uchun Nobel mukofotini oldi, 1961-yilda Georg fon Bekeshi chig‘anoqdagi tovush to‘lqinlari mexanikasini kashf etgani uchun Nobel mukofotiga sazovor bo‘ldi.",
        "XX asrda otoxirurgiya taraqqiy etdi: 1950-yillarda Xorst Vullshteyn timpanoplastikani (nog‘ora parda va eshitish suyakchalarini tiklash) ishlab chiqdi, operatsion mikroskop quloq jarrohligida qo‘llana boshladi. 1970–80-yillarda Meserklinger va Shtammberger funksional endoskopik rinosinusojarrohlikni (FESS) yaratdilar, XX asr oxirida esa koxlear implantlar karlarga eshitishni qaytara boshladi.",
      ],
      bullets: [
        "1854 — Garsia: hiqildoq oynasi (laringoskopiya)",
        "1897 — Killian: bronxoskopiya",
        "1914 — Barany: vestibulyar apparat fiziologiyasi uchun Nobel mukofoti",
        "1950-yillar — Vullshteyn: timpanoplastika va quloq mikroxirurgiyasi",
        "1961 — Bekeshi: chig‘anoq mexanikasi uchun Nobel mukofoti",
        "1970–80-yillar — endoskopik rinosinusojarrohlik (FESS), keyinchalik koxlear implantatsiya",
      ],
    },
    {
      heading: "7. O‘zbekistonda otorinolaringologiya xizmatining rivojlanishi",
      paragraphs: [
        "O‘zbekistonda LOR xizmati XX asrning birinchi yarmida Toshkent tibbiyot oliy o‘quv yurtlari (Toshkent davlat tibbiyot instituti) qoshida tashkil topgan kafedralar va klinikalar negizida rivojlandi. Keyingi yillarda viloyat shifoxonalari va tuman tibbiyot birlashmalarida LOR xonalari va bo‘limlari ochildi, mutaxassislar tayyorlash yo‘lga qo‘yildi.",
        "Mustaqillik yillarida respublikada ixtisoslashtirilgan ilmiy-amaliy tibbiyot markazlari, zamonaviy endoskopik uskunalar, audiologik skrining xonalari tashkil etildi. Yangi tug‘ilgan chaqaloqlarni eshitishga skrining qilish (otoakustik emissiya), karlikning erta aniqlanishi va koxlear implantatsiya amaliyotga joriy etildi. O‘zbek olimlari o‘tkir va surunkali otitlar, burun yondosh bo‘shliqlari kasalliklari, bolalarda adenoid va murtaklar patologiyasi, kasbiy eshitish buzilishlari bo‘yicha ilmiy tadqiqotlar olib bormoqda.",
        "Hamshira — LOR xizmatining muhim bo‘g‘ini: bemorni qabulga tayyorlash, asboblarni sterilizatsiya qilish, muolajalarni bajarish, kuzatuv va sanitariya-ma’rifiy ishlar uning zimmasidadir.",
      ],
    },
    {
      heading: "8. Zamonaviy diagnostika va davolash texnologiyalari",
      paragraphs: [
        "Bugungi kunda LOR amaliyotida qattiq va moslashuvchan endoskoplar, videoendoskopiya, operatsion mikroskop, kompyuter tomografiyasi (KT), magnit-rezonans tomografiya (MRT), audiometriya, timpanometriya, otoakustik emissiya va eshitish chaqirilgan potensiallari keng qo‘llanadi. Bu usullar kasallikni juda erta va aniq aniqlashga imkon beradi.",
        "Davolashda lazer, radioto‘lqin va koblatsiya texnologiyalari, kam travmatik endoskopik jarrohlik, kompyuter navigatsiyasi, eshitish apparatlari va koxlear implantlar qo‘llanmoqda. Telemeditsina va sun’iy intellekt yordamida otoskopiya tasvirlarini tahlil qilish ham rivojlanmoqda.",
      ],
      bullets: [
        "Endoskopiya: burun, halqum va hiqildoqni kattalashtirib ko‘rish, videoyozuv",
        "Audiologik tekshiruvlar: tonal audiometriya, timpanometriya, otoakustik emissiya",
        "Nurli tashxis: yondosh bo‘shliqlar va chakka suyagi KT, MRT",
        "Jarrohlik: FESS, timpanoplastika, tonzillektomiya, mikrolaringeal jarrohlik",
        "Reabilitatsiya: eshitish apparatlari, koxlear implant, surdopedagogika, ovoz terapiyasi",
      ],
    },
    {
      heading: "9. LOR bo‘limida hamshiraning o‘rni va kasbiy etika",
      paragraphs: [
        "LOR xonasi va statsionarida hamshira bemorni qabulga tayyorlaydi, tekshiruvga yordam beradi, shifokor buyrug‘i bo‘yicha dori tomizish, yuvish, chayish, ingalyatsiya, kompress, tamponada, bog‘lam qo‘yish, traxeostoma parvarishi kabi muolajalarni bajaradi. Shuningdek, operatsiyadan oldingi tayyorgarlik va operatsiyadan keyingi kuzatuvda faol qatnashadi.",
        "LOR asboblari (otoskop voronkalari, burun ko‘zgulari, shpatellar, hiqildoq ko‘zgusi) bemordan bemorga infeksiya o‘tkazishi mumkin, shu sababli dezinfeksiya, sterilizatsiyaoldi tozalash va sterilizatsiya qoidalariga qat’iy rioya qilish shart. Hamshira shaxsiy himoya vositalarini (niqob, qo‘lqop, ko‘zoynak) qo‘llaydi va qo‘llarni gigiyenik yuvadi.",
        "Kasbiy etikada bemorga hurmat, tibbiy sirni saqlash, muolajani tushuntirish va bemor roziligini olish, bolalar va keksalar bilan sabr bilan muomala qilish muhim. Eshitishi zaif bemor bilan sekin va aniq, yuziga qarab so‘zlash lozim.",
      ],
      bullets: [
        "Bemorni tekshiruvga psixologik va jismoniy tayyorlash",
        "Asboblarni dezinfeksiya va sterilizatsiya qilish, ish joyining sanitariya rejimi",
        "Muolajalarni algoritm bo‘yicha bajarish va hujjatlashtirish",
        "Shoshilinch holatlarda (qon ketish, bo‘g‘ilish, yot jism) birinchi yordam ko‘rsatish",
        "Bemor va uning oilasiga ta’lim berish, profilaktika",
      ],
    },
  ],
  tables: [
    {
      title: "Otorinolaringologiya tarixidagi muhim sanalar",
      head: ["Davr", "Olim / voqea", "Ahamiyati"],
      rows: [
        ["Miloddan avvalgi XVII asr", "Edwin Smith va Ebers papiruslari (Misr)", "Burun va quloq kasalliklari haqidagi dastlabki yozma ma’lumotlar"],
        ["V–IV asr (m.a.)", "Gippokrat", "Burun polipi, burundan qon ketishi, quloqdan yiring oqishi tasvirlangan"],
        ["I asr", "A. K. Tsels", "Murtaklar va burun polipini olib tashlash usullari"],
        ["II asr", "K. Galen", "Qaytuvchi nerv va ovoz hosil bo‘lishi bo‘yicha tajribalar"],
        ["XI asr", "Abu Ali ibn Sino", "«Tib qonunlari»da quloq, burun va tomoq kasalliklari bayoni"],
        ["1854", "M. Garsia", "Hiqildoq oynasi — laringoskopiya boshlandi"],
        ["1897", "G. Killian", "Birinchi bronxoskopiya (yot jismni olib tashlash)"],
        ["1914", "R. Barany", "Vestibulyar apparat fiziologiyasi uchun Nobel mukofoti"],
        ["1950-yillar", "X. Vullshteyn", "Timpanoplastika va quloq mikroxirurgiyasi"],
        ["1961", "G. fon Bekeshi", "Chig‘anoq mexanikasi uchun Nobel mukofoti"],
        ["1970–80-yillar", "Meserklinger, Shtammberger", "Funksional endoskopik rinosinusojarrohlik (FESS)"],
      ],
    },
    {
      title: "LOR fanining klinik bo‘limlari",
      head: ["Bo‘lim", "Nimani o‘rganadi", "Tipik kasallik / muolaja"],
      rows: [
        ["Otologiya", "Quloq", "O‘rta otit, otoskleroz, oltingugurt tiqini"],
        ["Rinologiya", "Burun va sinuslar", "Rinit, sinusit, epistaksis, polipoz"],
        ["Faringologiya", "Halqum", "Angina, adenoid, surunkali tonzillit"],
        ["Laringologiya", "Hiqildoq, traxeya", "Laringit, stenoz, traxeostomiya"],
        ["Surdologiya", "Eshitish buzilishlari", "Neyrosensor karlik, eshitish apparati"],
        ["Foniatriya", "Ovoz va nutq", "Disfoniya, ovoz gigiyenasi"],
      ],
    },
  ],
  cases: [
    {
      title: "Vaziyatli masala: bog‘liqlikni tushunish",
      scenario:
        "6 yoshli bola 3 hafta davomida burun bitishi, og‘iz ochiq holda uxlash, xurrak va eshitish pasayishidan shikoyat qilmoqda. Ota-onasi «faqat quloqda muammo bor» deb quloq tomchilari bilan davolagan, natija bermagan.",
      questions: [
        "Nima uchun quloq tomchilari yordam bermadi?",
        "Qaysi a’zolar o‘rtasidagi bog‘liqlik bu holatni tushuntiradi?",
        "Hamshira ota-onaga qanday tavsiya beradi?",
      ],
      answer:
        "Ehtimoliy sabab — adenoidlar: ular burun-halqumda Yevstaxiy nayi teshigini bekitib, o‘rta quloqda bosim pasayishi va suyuqlik to‘planishiga (eksudativ otit) olib keladi, burun nafasi buziladi. Davo burun-halqum holatini (LOR shifokor ko‘rigi, endoskopiya, audiometriya/timpanometriya) aniqlashdan boshlanadi. Hamshira ota-onani LOR-shifokorga yo‘llaydi, o‘z-o‘zidan tomchi qo‘llamaslikni tushuntiradi va bolaning eshitishini kuzatishni tavsiya qiladi.",
    },
  ],
  selfStudy: [
    "«O‘zbekistonda LOR xizmati rivojlanishiga hissa qo‘shgan olimlar» mavzusida 5–7 betlik referat tayyorlang (kamida 3 ta manbadan foydalaning).",
    "Abu Ali ibn Sinoning «Tib qonunlari»dan quloq, burun yoki tomoq kasalliklariga oid bir parchani o‘qib, bugungi tushunchalar bilan solishtiring.",
    "LOR a’zolari o‘rtasidagi bog‘liqlikni ko‘rsatuvchi sxema (burun–halqum–quloq–hiqildoq) chizing.",
    "Hamshira uchun LOR xonasida infeksion xavfsizlik bo‘yicha 10 bandli eslatma tuzing.",
  ],
  nursingPearls: [
    {
      tag: "KLINIK BOG‘LIQLIK",
      title: "LOR a’zolari yaxlit tizimdir",
      text: "Burun-halqumdagi oddiy shamollash o‘z vaqtida parvarishlanmasa, Yevstaxiy nayi orqali o‘rta quloqqa (otit) yoki pastki nafas yo‘llariga (laringit, bronxit) tarqalishi mumkin.",
      tone: "cyan",
    },
    {
      tag: "XAVFSIZLIK",
      title: "Asboblar — infeksiya manbai bo‘lishi mumkin",
      text: "Otoskop voronkalari, burun ko‘zgulari va shpatellar har bir bemordan keyin dezinfeksiya va sterilizatsiya qilinadi. Bir martalik voronkalardan imkon qadar foydalaning.",
      tone: "rose",
    },
    {
      tag: "ETIKA",
      title: "Eshitishi zaif bemor bilan muloqot",
      text: "Bemorning yuziga qarab, sekin va aniq gapiring, ortiqcha shovqinni kamaytiring. Muhim ko‘rsatmalarni yozma ham bering.",
      tone: "amber",
    },
    {
      tag: "TARIX",
      title: "Ibn Sino — profilaktika tarafdori",
      text: "Ibn Sino sog‘lom turmush, toza havo, ovozni asrash va o‘z vaqtida davolashga e’tibor qaratgan; bu qoidalar bugungi LOR profilaktikasi bilan hamohangdir.",
      tone: "cyan",
    },
  ],
  quiz: quiz("n1", [
    [
      "«Otorinolaringologiya» atamasidagi «rhinos» so‘zi qaysi a’zoni anglatadi?",
      "Burun",
      ["Quloq", "Hiqildoq", "Halqum"],
      "Yunoncha otos — quloq, rhinos — burun, larynx — hiqildoq demakdir.",
    ],
    [
      "Otologiya LOR fanining qaysi bo‘limi hisoblanadi?",
      "Quloq kasalliklarini o‘rganuvchi bo‘lim",
      ["Burun kasalliklarini o‘rganuvchi bo‘lim", "Hiqildoq kasalliklarini o‘rganuvchi bo‘lim", "Ovoz buzilishlarini o‘rganuvchi bo‘lim"],
      "Otologiya (otos — quloq) tashqi, o‘rta va ichki quloq kasalliklarini o‘rganadi.",
    ],
    [
      "Eshitish buzilishlarini aniqlash va eshitishni protezlash bilan shug‘ullanuvchi bo‘lim qaysi?",
      "Surdologiya (audiologiya)",
      ["Rinologiya", "Foniatriya", "Laringologiya"],
      "Surdologiya eshitish buzilishlari, karlik va eshitish apparatlari bilan shug‘ullanadi.",
    ],
    [
      "Ovoz va nutq buzilishlarini davolash bilan shug‘ullanuvchi yo‘nalish qaysi?",
      "Foniatriya",
      ["Otologiya", "Rinologiya", "Surdologiya"],
      "Foniatriya ovoz (disfoniya, afoniya) va nutq buzilishlarini o‘rganadi hamda davolaydi.",
    ],
    [
      "Burun yondosh bo‘shliqlari kasalliklarini asosan qaysi bo‘lim o‘rganadi?",
      "Rinologiya",
      ["Otologiya", "Faringologiya", "Foniatriya"],
      "Rinologiya (rhinos — burun) burun va yondosh bo‘shliqlar kasalliklari bilan shug‘ullanadi.",
    ],
    [
      "Abu Ali ibn Sinoning tibbiyotdagi asosiy asari qaysi?",
      "«Tib qonunlari» (Al-Qonun fi-t-tibb)",
      ["«Hayy ibn Yaqzon»", "«Zij»", "«Mineralogiya»"],
      "«Tib qonunlari» besh kitobdan iborat bo‘lib, quloq, burun va tomoq kasalliklari ham yoritilgan.",
    ],
    [
      "«Tib qonunlari» necha kitobdan iborat?",
      "5 ta",
      ["3 ta", "7 ta", "10 ta"],
      "«Tib qonunlari» besh kitobdan iborat: umumiy qoidalar, oddiy dorilar, a’zolar kasalliklari, umumiy kasalliklar va murakkab dorilar.",
    ],
    [
      "Hiqildoq oynasi yordamida birinchi marta hiqildoqni ko‘rgan (1854-yil) shaxs kim?",
      "Manuel Garsia",
      ["Gustav Killian", "Robert Barany", "Adam Politser"],
      "1854-yilda Manuel Garsia hiqildoq oynasi yordamida o‘z hiqildog‘ini ko‘rdi — laringoskopiya boshlanishi.",
    ],
    [
      "1897-yilda birinchi bronxoskopiyani bajargan olim kim?",
      "Gustav Killian",
      ["Manuel Garsia", "Xorst Vullshteyn", "Georg fon Bekeshi"],
      "Killian bronxoskopiya yordamida bronxdan yot jismni chiqarib olgan.",
    ],
    [
      "Vestibulyar apparat fiziologiyasi bo‘yicha 1914-yilda Nobel mukofotini olgan olim kim?",
      "Robert Barany",
      ["Georg fon Bekeshi", "Adam Politser", "Gustav Killian"],
      "R. Barany vestibulyar apparat fiziologiyasi va patologiyasi tadqiqotlari uchun Nobel mukofotini olgan.",
    ],
    [
      "Chig‘anoqdagi tovush to‘lqinlari mexanikasi kashfiyoti uchun Nobel mukofotini olgan olim kim?",
      "Georg fon Bekeshi",
      ["Robert Barany", "Manuel Garsia", "Gustav Killian"],
      "G. fon Bekeshi 1961-yilda chig‘anoqdagi «yuruvchi to‘lqin» mexanizmini kashf etgani uchun mukofotlangan.",
    ],
    [
      "Timpanoplastika (nog‘ora parda va suyakchalarni tiklash) operatsiyasi asoslari qaysi davrda ishlab chiqilgan?",
      "XX asr 1950-yillari",
      ["XIX asr boshlari", "XVIII asr", "XXI asr boshlari"],
      "X. Vullshteyn va boshqalar 1950-yillarda timpanoplastika va quloq mikroxirurgiyasini yaratdilar.",
    ],
    [
      "LOR a’zolarining o‘zaro bog‘liqligiga eng yaxshi misol qaysi?",
      "Adenoidlar Yevstaxiy nayini bekitib, bolada eksudativ otit chaqirishi",
      ["Quloq og‘rig‘i faqat quloqning o‘zida qolishi", "Burun kasalliklari halqumga hech qachon ta’sir qilmasligi", "Hiqildoq kasalliklari quloqqa bog‘liq emasligi"],
      "Burun-halqum va o‘rta quloq Yevstaxiy nayi orqali tutashgan, shu sababli adenoidlar otitga olib kelishi mumkin.",
    ],
    [
      "Hamshira LOR asboblarini (otoskop voronkasi, burun ko‘zgusi) har bir bemordan keyin nima qiladi?",
      "Dezinfeksiya va sterilizatsiya qiladi",
      ["Faqat quruq salfetka bilan artadi", "Keyingi bemorda ham xuddi shunday ishlatadi", "Faqat suv bilan chayadi"],
      "Asboblar infeksiya o‘tkazishi mumkin, shu sababli har bir bemordan keyin dezinfeksiya va sterilizatsiya shart.",
    ],
    [
      "Eshitishi zaif bemor bilan muloqotda hamshira nimaga amal qiladi?",
      "Yuziga qarab, sekin va aniq gapiradi, shovqinni kamaytiradi",
      ["Juda baland ovozda qichqiradi", "Faqat boshqa odam orqali gapiradi", "Bemorga e’tibor bermay tez gapiradi"],
      "Aniq va sekin nutq, yuz ifodasi va yozma tushuntirish bemor bilan muloqotni yaxshilaydi.",
    ],
  ]),
};
