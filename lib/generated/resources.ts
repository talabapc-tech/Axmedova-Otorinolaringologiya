// AVTOMATIK: _generatsiya_skriptlari/docs_engine/make_resources.py. Qo‘lda tahrirlamang.
export interface MethodStage { name: string; stage: string; minutes: number; goal: string; steps: string[]; task: string }
export interface TopicResources { slides: number; methods: MethodStage[]; terms: { term: string; def: string }[] }
export const RESOURCES: Record<string, TopicResources> = {
 "n1": {
  "slides": 30,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Otorinolaringologiya fani va uning rivojlanish tarixi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Fan va uning rivojlanish tarixi» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Otorinolaringologiya fanining predmeti, maqsadi, klinik bo‘limlari va tibbiyotdagi o‘rnini tushuntiring."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Otorinolaringologiya fanining predmeti, klinik bo‘limlari va LOR a’zolarining o‘zaro…",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Otorinolaringologiya fanining predmeti, klinik bo‘limlari va LOR…». Tarmoqlar: Otorinolaringologiya fanining predmeti va maqsadi; Fanning klinik bo‘limlari; LOR a’zolarining yaxlit tizim sifatida o‘zaro bog‘liqligi; Eng ko‘p uchraydigan LOR shikoyatlari va hamshira e’tibor beradigan alomatlar."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Qadimgi dunyo va o‘rta asrlar tibbiyotida LOR bilimlari. Abu Ali ibn Sino merosi",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Qadimgi dunyo va o‘rta asrlar tibbiyotida LOR bilimlari» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Yangi davr kashfiyotlari va O‘zbekistonda otorinolaringologiya xizmatining rivojlanishi",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Mustaqillik yillarida LOR xizmatining tashkil etilishi va uning bo‘g‘inlari» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Zamonaviy diagnostika va davolash texnologiyalari",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala: bog‘liqlikni tushunish»: 6 yoshli bola 3 hafta davomida burun bitishi, og‘iz ochiq holda uxlash, xurrak va eshitish pasayishidan shikoyat qilmoqda. Ota-onasi «faqat quloqda muammo bor» deb quloq tomchilari bilan davolagan, natija bermagan. Savollar: 1) Nima uchun quloq tomchilari yordam bermadi? 2) Qaysi a’zolar o‘rtasidagi bog‘liqlik bu holatni tushuntiradi? 3) Hamshira ota-onaga qanday tavsiya beradi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-1» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "O‘zbekistonda otorinolaringologiya fanining rivojlanishiga hissa qo‘shgan olimlar"
   }
  ],
  "terms": [
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Koxlear implant",
    "def": "Og‘ir karlikda chig‘anoqqa kiritiladigan elektrod orqali eshitish nervini rag‘batlantiruvchi elektron qurilma."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Angina (O‘tkir tonzillit)",
    "def": "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi."
   },
   {
    "term": "Faringit",
    "def": "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "FESS",
    "def": "Funksional endoskopik rinosinusojarrohlik — sinuslar drenajini tiklaydigan kam travmatik operatsiya."
   },
   {
    "term": "Laringoskopiya",
    "def": "Hiqildoq oynasi yoki endoskop yordamida hiqildoq va ovoz boylamlarini tekshirish usuli."
   },
   {
    "term": "Otoakustik emissiya",
    "def": "Chig‘anoq tukli hujayralari chiqaradigan akustik javob; chaqaloqlar eshitish skrining usuli."
   },
   {
    "term": "Timpanoplastika",
    "def": "Nog‘ora parda va eshitish suyakchalari zanjirini tiklovchi jarrohlik."
   },
   {
    "term": "Audiometriya",
    "def": "Eshitish o‘tkirligini maxsus asbob (audiometr) yordamida aniq o‘lchash usuli."
   },
   {
    "term": "Foniatriya",
    "def": "Ovoz va nutq buzilishlarini davolovchi LOR yo‘nalishi."
   }
  ]
 },
 "n2": {
  "slides": 31,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Quloqning tuzilishi va vazifalari. Tashqi, o‘rta va ichki quloqning tuzilishi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Quloqning tuzilishi va vazifalari» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Tashqi, o‘rta va ichki quloqning anatomik tuzilishini aniq farqlash va tuzilmalarni sanash."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Quloqning umumiy tuzilishi va vazifalari",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Quloqning umumiy tuzilishi va vazifalari». Tarmoqlar: Quloqning umumiy tuzilishi va vazifalari; Tashqi quloq: quloq suprasi va tashqi eshituv yo‘li; Nog‘ora parda (membrana tympani); Tashqi quloqning qon bilan ta’minlanishi, innervatsiyasi va klinik ahamiyati."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: O‘rta quloq: nog‘ora bo‘shlig‘i, eshitish suyakchalari, Yevstaxiy nayi va so‘rg‘ichsimon…",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «O‘rta quloq: nog‘ora bo‘shlig‘i va eshitish suyakchalari» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Ichki quloq (labirint): chig‘anoq, Kortiy a’zosi va vestibulyar apparat",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Vestibulyar reflekslar va muvozanat analizatorining yo‘llari» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Eshitish yo‘li, tovushni o‘tkazish mexanizmi, yoshga xos xususiyatlar va quloqni…",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: Samolyotdan tushayotgan 28 yoshli yo‘lovchi quloq bitishi, og‘riq va eshitish pasayishidan shikoyat qilmoqda. Yo‘lda shamollagan, burni bitgan edi. Savollar: 1) Qaysi anatomik tuzilma funksiyasi buzilgan? 2) Shikoyatlar sababini tushuntiring. 3) Hamshira qanday maslahat beradi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-2» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Eshitish va muvozanat analizatorlarining yoshga xos anatomik-fiziologik xususiyatlari"
   }
  ],
  "terms": [
   {
    "term": "Nog‘ora parda",
    "def": "Tashqi eshituv yo‘lini o‘rta quloqdan ajratib turuvchi sadafsimon-kulrang parda."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Labirintit",
    "def": "Ichki quloq tuzilmalarining yallig‘lanishi (bosh aylanishi va eshitish pasayishi bilan kechadi)."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Perilimfa",
    "def": "Suyak va parda labirint oralig‘ini to‘ldirib turuvchi suyuqlik."
   },
   {
    "term": "Bolg‘acha (Malleus)",
    "def": "O‘rta quloqdagi nog‘ora pardaga birikkan birinchi eshitish suyakchasi."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Yevstaxiy nayi",
    "def": "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi."
   },
   {
    "term": "Endolimfa",
    "def": "Ichki quloq parda labirinti ichini to‘ldirib turuvchi maxsus suyuqlik."
   },
   {
    "term": "Kortiy a’zosi",
    "def": "Chig‘anoq ichidagi mexanik tebranishni nerv impulsiga aylantiruvchi eshitish retseptori."
   },
   {
    "term": "Uzangi (Stapes)",
    "def": "Inson tanasidagi eng kichik suyakcha; tebranishni oval darchaga uzatadi."
   },
   {
    "term": "Antrum",
    "def": "So‘rg‘ichsimon o‘simtaning o‘rta quloq bilan tutashuvchi eng katta katakchasi."
   },
   {
    "term": "Vestibulyar apparat",
    "def": "Ichki quloqdagi dahliz va 3 ta yarim doira kanallardan iborat muvozanat organi."
   },
   {
    "term": "Mastoidit",
    "def": "Chakka suyagining so‘rg‘ichsimon o‘simtasi katakchalarining yiringli yallig‘lanishi."
   }
  ]
 },
 "n3": {
  "slides": 31,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Quloqni tekshirish usullari. Tashqi, o‘rta va ichki quloq kasalliklari. Surdologiya va eshitishni protezlash»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Quloq kasalliklari va surdologiya» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Quloqni tekshirish usullarini (so‘rash, ko‘rish, otoskopiya, shivir, kamerton, audiometriya, timpanometriya) izohlang."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Quloqni tekshirish usullari: anamnez, otoskopiya, kamerton sinamalari, audiometriya…",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Quloqni tekshirish usullari: anamnez, otoskopiya, kamerton…». Tarmoqlar: Quloqni tekshirish usullari; Kamerton sinamalari va natijalarni talqin qilish; Timpanometriya va audiogrammani o‘qish asoslari."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Tashqi quloq kasalliklari va ularda hamshiralik parvarishi",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Tashqi quloq kasalliklari» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: O‘rta quloq kasalliklari: o‘tkir va surunkali o‘rta otit, eksudativ otit, mastoidit va…",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Mastoidit va otogen asoratlar» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Ichki quloq kasalliklari, vestibulyar buzilishlar, surdologiya va eshitishni protezlash",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 4 yoshli bola ikki kundan beri isitma (38,7°C) va tunda kuchayuvchi chap quloq og‘rig‘idan yig‘laydi. Burni bitgan. Otoskopiyada chap nog‘ora parda giperemiyalangan va bo‘rtgan, belgilari yo‘q. Savollar: 1) Taxminiy tashxis va kasallik bosqichi? 2) Hamshira nimalarni kuzatadi va qanday maslahat beradi? 3) Perforatsiya yuz bergani qaysi belgilar bilan bilinadi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-3» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Eshitish o‘tkirligini kamertonlar va audiometriya yordamida aniqlash usullari"
   }
  ],
  "terms": [
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Nog‘ora parda",
    "def": "Tashqi eshituv yo‘lini o‘rta quloqdan ajratib turuvchi sadafsimon-kulrang parda."
   },
   {
    "term": "Tinnitus",
    "def": "Quloqda tashqi manbasiz shovqin yoki jiringlash sezgisi."
   },
   {
    "term": "Audiometriya",
    "def": "Eshitish o‘tkirligini maxsus asbob (audiometr) yordamida aniq o‘lchash usuli."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Kamerton",
    "def": "Havo va suyak o‘tkazuvchanligini tekshirish uchun qo‘llaniladigan tovush beruvchi asbob."
   },
   {
    "term": "Otoskleroz",
    "def": "Ichki quloq suyak kapsulasi va uzangi asosi fiksatsiyasi bilan kechuvchi irsiy kasallik; konduktiv eshitish pasayishi."
   },
   {
    "term": "Timpanometriya",
    "def": "O‘rta quloq bosimi va nog‘ora parda harakatchanligini o‘lchovchi usul."
   },
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   },
   {
    "term": "Yevstaxiy nayi",
    "def": "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi."
   },
   {
    "term": "Furunkul",
    "def": "Soch follikulasi va yog‘ bezining o‘tkir yiringli-nekrotik yallig‘lanishi (burunda va tashqi eshituv yo‘lida)."
   },
   {
    "term": "Otoskopiya",
    "def": "Otoskop yoki quloq voronkasi orqali tashqi eshituv yo‘li va nog‘ora pardani ko‘rish usuli."
   },
   {
    "term": "Xolesteatoma",
    "def": "O‘rta quloqda suyakni yemiruvchi teri epiteliysi to‘plami; xavfli epitimpanitning asosiy omili."
   },
   {
    "term": "Epitimpanit",
    "def": "Surunkali yiringli o‘rta otitning xavfli shakli: attik teshik, xolesteatoma, suyak yemirilishi."
   }
  ]
 },
 "n4": {
  "slides": 31,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun va uning yondosh bo‘shliqlari tuzilishi va vazifalari»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Burun va yondosh bo‘shliqlar anatomiyasi» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Tashqi burun, burun to‘sig‘i va burun bo‘shlig‘i devorlarining anatomik tuzilishini biling."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Tashqi burun, burun bo‘shlig‘i devorlari, burun chig‘anoqlari va burun yo‘llari",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Tashqi burun, burun bo‘shlig‘i devorlari, burun chig‘anoqlari va…». Tarmoqlar: Tashqi burun; Burun bo‘shlig‘i va uning devorlari; Burun chig‘anoqlari va burun yo‘llari; Burun to‘sig‘i va chig‘anoqlarning anatomik variantlari."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Burun yondosh bo‘shliqlari (sinuslar) anatomiyasi va ularning qo‘shni a’zolar bilan…",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Burun yondosh bo‘shliqlari (sinuslar)» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Burunning qon bilan ta’minlanishi, innervatsiyasi (Kisselbax sohasi) va fiziologik…",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Hid bilish analizatori va uning buzilishlari» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Burunni tekshirish usullari va hamshiraning tayyorgarlik vazifalari",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 9 yoshli bola 10 kundan beri burun bitishi, yiringli ajralma, peshonada va yonoqda og‘irlik hissidan shikoyat qiladi. Ota-onasi «kichkina bolada peshona sinusiti bo‘lmaydi» deb o‘ylayapti. Savollar: 1) Qaysi sinuslar bu yoshda shakllangan? 2) Qaysi sinusitni ko‘proq kutish mumkin? 3) Nima uchun burun ajralmasini yaxshilash muhim?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-4» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Burun bo‘shlig‘ining himoya, nafas olish va hid bilish funksiyalarining ahamiyati"
   }
  ],
  "terms": [
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Gaymorit",
    "def": "Yuqori jag‘ (gaymor) yondosh bo‘shlig‘ining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Dahliz (Vestibulum)",
    "def": "Ichki quloq labirintining markaziy bo‘shlig‘i, muvozanat tizimining bir qismi."
   },
   {
    "term": "Rinoskopiya",
    "def": "Burun ko‘zgusi yordamida burun bo‘shlig‘ini ko‘zdan kechirish usuli."
   },
   {
    "term": "Anosmiya",
    "def": "Hid bilish qobiliyatining to‘liq yo‘qolishi."
   },
   {
    "term": "Furunkul",
    "def": "Soch follikulasi va yog‘ bezining o‘tkir yiringli-nekrotik yallig‘lanishi (burunda va tashqi eshituv yo‘lida)."
   },
   {
    "term": "Osteomeatal kompleks",
    "def": "O‘rta burun yo‘lidagi gaymor, peshona va g‘alvirsimon bo‘shliqlarning umumiy drenaj sohasi."
   },
   {
    "term": "Gipoosmiya",
    "def": "Hid bilishning pasayishi."
   },
   {
    "term": "Kiprikchali epiteliy",
    "def": "Burun va traxeya shilliq qavatini qoplovchi, kiprikchalari bilan shilliqni chiqarib turuvchi epiteliy."
   },
   {
    "term": "Kisselbax sohasi",
    "def": "Burun to‘sig‘ining oldingi-pastki qismidagi mayda qon tomirlar chigali."
   },
   {
    "term": "Rinit",
    "def": "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov)."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   }
  ]
 },
 "n5": {
  "slides": 30,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun bo‘shlig‘i kasalliklari. O‘tkir va surunkali rinitlar, sabablari, klinik belgilari, tekshirish usullari»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«O‘tkir va surunkali rinitlar» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Rinit tushunchasi, tasnifi va rivojlanish sabablarini (virusli, bakterial, allergik, neyrovegetativ) biling."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Rinit tushunchasi va tasnifi",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Rinit tushunchasi va tasnifi». Tarmoqlar: Rinit tushunchasi va tasnifi; O‘tkir rinit; O‘tkir rinitning asoratlari va qiyosiy tashxis."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Surunkali rinitlar: kataral, gipertrofik va atrofik rinit (ozena)",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Surunkali kataral va gipertrofik rinit» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Allergik va vazomotor rinitlar",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Allergik va vazomotor rinitni farqlash hamda bemorga maslahat» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Medikamentoz rinit, burun to‘sig‘i qiyshayishi, burun polipozi, tekshirish, davolash va…",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 35 yoshli bemor 3 oydan beri har kuni vazokonstriktor tomchi (ksilometazolin) tomizadi: tomchisiz burun bitadi, tomizsa 3–4 soat yengillashadi. Burun shilliq qavati to‘q qizil, shishgan. Savollar: 1) Taxminiy tashxis? 2) Davolash taktikasi? 3) Hamshira bemorga qanday ma’lumot beradi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-5» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Vazomotor va allergik rinitlarning zamonaviy profilaktikasi va parvarishi"
   }
  ],
  "terms": [
   {
    "term": "Rinit",
    "def": "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov)."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Ozena",
    "def": "Atrofik rinitning og‘ir turi: kengaygan burun bo‘shlig‘i, qalin qobiqlar, yoqimsiz hid."
   },
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Medikamentoz rinit",
    "def": "Vazokonstriktor tomchilarni uzoq qo‘llash natijasida rivojlanadigan burun shilliq qavatining shishi va qaramlik."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Tamponada",
    "def": "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish."
   },
   {
    "term": "Rinoskopiya",
    "def": "Burun ko‘zgusi yordamida burun bo‘shlig‘ini ko‘zdan kechirish usuli."
   },
   {
    "term": "Septoplastika",
    "def": "Burun to‘sig‘i qiyshayishini to‘g‘rilovchi jarrohlik amaliyoti."
   },
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   }
  ]
 },
 "n6": {
  "slides": 30,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Halqumning anatomik vazifalari, fiziologiyasi, tekshirish usullari, zamonaviy asbob-uskunalari bilan tanishtirish»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Halqum anatomiyasi va LOR asboblari» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Halqumning 3 bo‘limi (burun-halqum, og‘iz-halqum, hiqildoq-halqum), devor qatlamlari va chegaralarini biling."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Halqumning umumiy tuzilishi, bo‘limlari va devor qatlamlari",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Halqumning umumiy tuzilishi, bo‘limlari va devor qatlamlari». Tarmoqlar: Halqumning umumiy tuzilishi; Halqumning uch bo‘limi; Burun-halqumning xususiyatlari va yoshga qarab o‘zgarishi; Yumshoq tanglay, tanglay yoylari va ularning vazifalari."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Limfadenoid halqa va tanglay murtagi",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Pirogov–Valdeyer limfadenoid halqasi» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Halqum atrofi bo‘shliqlari, qon bilan ta’minlanishi, innervatsiyasi va fiziologik…",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Halqum shilliq qavatining himoya mexanizmlari» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Halqumni tekshirish usullari. Zamonaviy LOR asbob-uskunalari va sterilizatsiya",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala»: Hamshira bemorda faringoskopiya o‘tkazmoqda: shpatelni til ildiziga bosganda bemorda qayt qilish refleksi paydo bo‘ldi va ko‘rik imkonsiz bo‘lib qoldi. Savollar: 1) Xato nimada? 2) To‘g‘ri texnika qanday? 3) Murtaklar o‘lchami qanday baholanadi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-6» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Halqumning limfadenoid halqasi (Pirogov–Valdeyer halqasi) va uning immunologik ahamiyati"
   }
  ],
  "terms": [
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Faringit",
    "def": "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Faringoskopiya",
    "def": "Shpatel va yorug‘lik manbai yordamida og‘iz-halqum va murtaklarni ko‘zdan kechirish usuli."
   },
   {
    "term": "Yevstaxiy nayi",
    "def": "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi."
   },
   {
    "term": "Angina (O‘tkir tonzillit)",
    "def": "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi."
   },
   {
    "term": "Disfagiya",
    "def": "Yutishning qiyinlashishi yoki buzilishi."
   },
   {
    "term": "Aspiratsiya",
    "def": "Yot modda (ovqat, qon, suyuqlik) ning nafas yo‘llariga tushishi; shuningdek, sekretni vakuum bilan so‘rib olish muolajasi."
   },
   {
    "term": "Paratonzillyar abssess",
    "def": "Tanglay murtagi atrofidagi kletchatkada yiring to‘planishi (angina asorati)."
   },
   {
    "term": "Rinoskopiya",
    "def": "Burun ko‘zgusi yordamida burun bo‘shlig‘ini ko‘zdan kechirish usuli."
   },
   {
    "term": "Epifaringoskopiya",
    "def": "Burun-halqumni halqum ko‘zgusi yoki endoskop bilan ko‘rish (orqa rinoskopiya)."
   },
   {
    "term": "Kiprikchali epiteliy",
    "def": "Burun va traxeya shilliq qavatini qoplovchi, kiprikchalari bilan shilliqni chiqarib turuvchi epiteliy."
   },
   {
    "term": "Lakuna (kripta)",
    "def": "Tanglay murtagi yuzasidagi chuqur chuqurchalar; unda oziq qoldiqlari va mikroblar to‘planadi."
   }
  ]
 },
 "n7": {
  "slides": 33,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun-halqum kasalliklari. Tanglay murtaklarining yallig‘lanishi – angina, surunkali tonzillitlar»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Angina va surunkali tonzillitlar» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Adenoid vegetatsiyalar darajalari, klinik belgilari va asoratlarini biling."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Burun-halqum kasalliklari: adenoid vegetatsiyalar, o‘tkir va surunkali faringit",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Burun-halqum kasalliklari: adenoid vegetatsiyalar, o‘tkir va…». Tarmoqlar: Adenoid vegetatsiyalar (adenoidlar); Faringit; Adenoidlarning bola salomatligiga ta’siri; Adenotomiya va o‘tkir faringitda hamshiralik parvarishi."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Angina tushunchasi, etiologiyasi, klinik turlari (kataral, follikulyar, lakunar…",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Angina: tushuncha, etiologiya, patogenez» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Anginaning asoratlari va davolash tamoyillari",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Anginada antibiotik terapiyasi tamoyillari va dori qabul qilish nazorati» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Surunkali tonzillit: tasnifi, klinikasi, asoratlari, davolash, profilaktika va…",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 17 yoshli bemorda 2 kun oldin harorat 39,2°C gacha ko‘tarilgan, tomoqda kuchli og‘riq, bo‘yinda limfa tugunlari og‘riqli. Murtaklar qizil, katta, kriptalarda sariq-oq karash, karash shpatel bilan oson olinadi. Yo‘tal yo‘q. Savollar: 1) Tashxis? 2) Qaysi tekshiruvlar zarur? 3) Hamshira nimalarni tushuntiradi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-7» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Surunkali tonzillit asoratlari (revmatizm, miokardit, nefrit) va ularning oldini olish"
   }
  ],
  "terms": [
   {
    "term": "Angina (O‘tkir tonzillit)",
    "def": "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Faringit",
    "def": "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Tonzillektomiya",
    "def": "Tanglay murtaklarini jarrohlik yo‘li bilan olib tashlash."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Paratonzillyar abssess",
    "def": "Tanglay murtagi atrofidagi kletchatkada yiring to‘planishi (angina asorati)."
   },
   {
    "term": "BL surtma",
    "def": "Tomoq va burundan difteriya (Leffler tayoqchasi) va boshqa mikroblarni aniqlash uchun olinadigan bakteriologik surtma."
   },
   {
    "term": "Lakuna (kripta)",
    "def": "Tanglay murtagi yuzasidagi chuqur chuqurchalar; unda oziq qoldiqlari va mikroblar to‘planadi."
   },
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Yevstaxiy nayi",
    "def": "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi."
   },
   {
    "term": "Eksudativ otit",
    "def": "O‘rta quloq bo‘shlig‘ida yiringsiz suyuqlik to‘planishi; eshitish pasayishi bilan, ko‘pincha bolalarda."
   },
   {
    "term": "Rinolaliya",
    "def": "Burun rezonansining buzilishi bilan kechuvchi nutq («yopiq» yoki «ochiq» burunli nutq)."
   }
  ]
 },
 "n8": {
  "slides": 32,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Hiqildoqning tuzilishi va vazifalari, fiziologiyasi, tekshirish usullari»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Dastlabki bilimlarni faollashtirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Hiqildoq anatomiyasi va tekshirish» mavzusiga oid tayanch tushunchalar bo‘yicha 5–6 ta savol. Namuna savol: Hiqildoqning toq (qalqonsimon, uzuksimon, hiqildoq usti) va juft (cho‘michsimon, shoxsimon, ponasimon) tog‘aylarini va ularning vazifasini biling."
   },
   {
    "name": "Klaster (tarmoqlash)",
    "stage": "1-savol: Hiqildoqning joylashuvi, tog‘aylari, bo‘g‘imlari va boylamlari",
    "minutes": 13,
    "goal": "Tushunchalar orasidagi bog‘liqlikni grafik ko‘rinishda ifodalash.",
    "steps": [
     "Doska markaziga asosiy tushuncha yoziladi.",
     "O‘quvchilar undan tarmoqlar chiqarib, bog‘liq tushunchalarni yozadi.",
     "Har bir tarmoq oxiriga izoh yoki misol qo‘shiladi.",
     "Tayyor klaster ma’ruza bilan solishtiriladi."
    ],
    "task": "Markaziy tushuncha: «Hiqildoqning joylashuvi, tog‘aylari, bo‘g‘imlari va boylamlari». Tarmoqlar: Hiqildoqning joylashuvi va umumiy tuzilishi; Hiqildoq tog‘aylari; Hiqildoqning topografiyasi va qo‘shni a’zolar bilan munosabati; Hiqildoq bo‘g‘imlari, boylamlari va ularning vazifalari."
   },
   {
    "name": "Insert (belgilar bilan o‘qish)",
    "stage": "2-savol: Hiqildoq mushaklari, bo‘shlig‘i (3 qavat), qon bilan ta’minlanish va innervatsiya",
    "minutes": 13,
    "goal": "Matnni diqqat bilan, tanqidiy o‘qish ko‘nikmasini rivojlantirish.",
    "steps": [
     "O‘quvchi matnni o‘qib, belgi qo‘yadi: V – bilardim; + – yangi; – boshqacha o‘ylardim; ? – tushunarsiz.",
     "Belgilar bo‘yicha jadval to‘ldiriladi.",
     "“?” belgili savollar birga muhokama qilinadi."
    ],
    "task": "Ma’ruzaning «Hiqildoq mushaklari va bo‘shlig‘i» bo‘limini o‘qib, V / + / – / ? belgilari bilan jadval to‘ldiring; «?» belgili savollarni birga muhokama qiling."
   },
   {
    "name": "Bahs-munozara",
    "stage": "3-savol: Hiqildoq funksiyalari: nafas, himoya, ovoz hosil qilish",
    "minutes": 13,
    "goal": "Fikrni asoslash, turli qarashlarni taqqoslash va xulosa chiqarish.",
    "steps": [
     "O‘qituvchi muammoli savolni e’lon qiladi.",
     "Guruhlar 3–5 daqiqa tayyorlanib, o‘z fikrini asoslaydi.",
     "Boshqa guruh savol beradi yoki e’tiroz bildiradi.",
     "O‘qituvchi xulosa qiladi va to‘g‘ri yondashuvni izohlaydi."
    ],
    "task": "Munozara savoli: «Ovozning yosh va jinsga xos o‘zgarishlari» masalasida hamshira uchun eng xavfli xato nima va uni qanday oldini olish mumkin? Guruhlar o‘z fikrini dalil bilan asoslaydi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Hiqildoqni tekshirish usullari, ovoz gigiyenasi va ovozni asrash",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 3 yoshli bola kechasi uyg‘onib, hurillovchi yo‘tal va shovqinli nafas olishdan qo‘rqib yig‘lamoqda; ovozi bo‘g‘iq, kecha burni oqib turgan edi. Harorat 37,8°C. Nafas olganda bo‘yin va qovurg‘alar orasi ichkariga tortiladi. Savollar: 1) Qaysi anatomik xususiyat holatni og‘irlashtiradi? 2) Ehtimoliy tashxis? 3) Hamshira dastlabki qanday harakat qiladi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «N-8» testini (15 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Ovoz gigiyenasi va ovoz boylamlarini kasbiy zararlardan asrash qoidalari"
   }
  ],
  "terms": [
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Laringoskopiya",
    "def": "Hiqildoq oynasi yoki endoskop yordamida hiqildoq va ovoz boylamlarini tekshirish usuli."
   },
   {
    "term": "Konikotomiya",
    "def": "Uzuksimon-qalqonsimon boylam orqali nafas yo‘lini shoshilinch ochish."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Dahliz (Vestibulum)",
    "def": "Ichki quloq labirintining markaziy bo‘shlig‘i, muvozanat tizimining bir qismi."
   },
   {
    "term": "Epiglottit",
    "def": "Hiqildoq usti tog‘ayi (epiglottis)ning o‘tkir yallig‘lanishi; shoshilinch holat."
   },
   {
    "term": "Fonatsiya",
    "def": "Ovoz boylamlari tebranishi orqali ovoz hosil bo‘lish jarayoni."
   },
   {
    "term": "Soxta krup",
    "def": "Bolalarda o‘tkir stenozlovchi laringotraxeit: akillagan yo‘tal, bo‘g‘iq ovoz, inspirator stridor."
   },
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   },
   {
    "term": "Disfoniya",
    "def": "Ovozning bo‘g‘ilishi, xirillashi yoki sifatining buzilishi."
   },
   {
    "term": "Foniatriya",
    "def": "Ovoz va nutq buzilishlarini davolovchi LOR yo‘nalishi."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Traxeostoma",
    "def": "Hiqildoq stenozi va bo‘g‘ilishda nafasni tiklash uchun traxeyaga jarrohlik yo‘li bilan qo‘yilgan teshik va naycha."
   }
  ]
 },
 "a1": {
  "slides": 33,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Quloqning tuzilishi va vazifalari, tashqi, o‘rta va ichki quloqning tuzilishi, eshitish va muvozanat analizatorlarining fiziologiyasi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Otoskopiya va quloq anatomiyasi» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Mulyaj, jadval va rasmlarda tashqi, o‘rta va ichki quloq elementlarini ko‘rsatish va nomlang."
   },
   {
    "name": "“Galereya bo‘ylab sayohat”",
    "stage": "1-savol: Mashg‘ulotga tayyorgarlik: quloq anatomiyasini mulyajda takrorlash, ish joyi, asboblar va…",
    "minutes": 33,
    "goal": "Kichik guruhlarda ishlab, bir-birining javoblarini baholash va to‘ldirish.",
    "steps": [
     "Guruh 3 ta kichik guruhga bo‘linadi.",
     "Har bir guruh varaqqa o‘z savoliga javob yozadi (5 daqiqa).",
     "Varaqlar soat mili bo‘yicha almashtiriladi, javoblar boshqa rangda to‘ldiriladi.",
     "Guruh sardori yakuniy javobni taqdim etadi, o‘qituvchi xulosa qiladi."
    ],
    "task": "3 ta kichik guruh «Mashg‘ulotga tayyorgarlik: quloq anatomiyasini mulyajda takrorlash, ish joyi…» bo‘yicha asosiy xavfli belgilar, hamshira harakati va bemorga tavsiyalarni varaqqa yozadi; varaqlar almashtirilib to‘ldiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "2-savol: Otoskopiya o‘tkazish texnikasi va nog‘ora pardaning normal hamda patologik ko‘rinishi",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Otoskopiya o‘tkazish algoritmi (OSCE chek-list)». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 12 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "3-savol: Eshitish funksiyasini tekshirish: shivirlab so‘zlash, kamerton sinamalari, audiometriya…",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Kamerton sinamalari (Rinne va Veber) algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Bolalar va maxsus holatlarda tekshirish, natijalarni hujjatlashtirish va OSCE amaliy…",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: Poliklinikaga 25 yoshli bemor chap quloqda bitish va eshitish pasayishi bilan kelgan. Otoskopiyada o‘ng quloq normal; chap quloqda eshituv yo‘li to‘liq jigarrang massa bilan to‘lgan, pardani ko‘rib bo‘lmaydi. Rinne chapda (–), Veber chapga lateralizatsiya qiladi. Savollar: 1) Eshitish pasayishi turi? 2) Nima uchun pardani baholash imkonsiz? 3) Hamshira keyingi qadam sifatida nimani tavsiya etadi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-1» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (2 soat)."
    ],
    "task": "Otoskopiya o‘tkazish texnikasi va quloq pardasining normal ko‘rinishini o‘rganish"
   }
  ],
  "terms": [
   {
    "term": "Otoskopiya",
    "def": "Otoskop yoki quloq voronkasi orqali tashqi eshituv yo‘li va nog‘ora pardani ko‘rish usuli."
   },
   {
    "term": "Kamerton",
    "def": "Havo va suyak o‘tkazuvchanligini tekshirish uchun qo‘llaniladigan tovush beruvchi asbob."
   },
   {
    "term": "Nog‘ora parda",
    "def": "Tashqi eshituv yo‘lini o‘rta quloqdan ajratib turuvchi sadafsimon-kulrang parda."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Bolg‘acha (Malleus)",
    "def": "O‘rta quloqdagi nog‘ora pardaga birikkan birinchi eshitish suyakchasi."
   },
   {
    "term": "Audiometriya",
    "def": "Eshitish o‘tkirligini maxsus asbob (audiometr) yordamida aniq o‘lchash usuli."
   },
   {
    "term": "Timpanometriya",
    "def": "O‘rta quloq bosimi va nog‘ora parda harakatchanligini o‘lchovchi usul."
   },
   {
    "term": "Yevstaxiy nayi",
    "def": "O‘rta quloq bo‘shlig‘ini burun-halqum bilan bog‘lab, bosimni tenglashtiruvchi eshituv nayi."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Eksudativ otit",
    "def": "O‘rta quloq bo‘shlig‘ida yiringsiz suyuqlik to‘planishi; eshitish pasayishi bilan, ko‘pincha bolalarda."
   },
   {
    "term": "Otoakustik emissiya",
    "def": "Chig‘anoq tukli hujayralari chiqaradigan akustik javob; chaqaloqlar eshitish skrining usuli."
   },
   {
    "term": "Rinne sinamasi",
    "def": "Kamerton yordamida havo va suyak o‘tkazuvchanligini solishtirish tekshiruvi."
   },
   {
    "term": "Dahliz (Vestibulum)",
    "def": "Ichki quloq labirintining markaziy bo‘shlig‘i, muvozanat tizimining bir qismi."
   }
  ]
 },
 "a2": {
  "slides": 34,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Quloq kasalliklari. Quloq kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Quloq muolajalari va parvarish» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Quloq kasalliklari bilan og‘rigan bemorda hamshiralik jarayonini (baholash, tashxis, reja, bajarish, baho) amalga oshiring."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "1-savol: Quloq kasalliklarida hamshiralik jarayoni. Quloqqa dori tomizish",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Quloqqa dori tomizish algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 10 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "2-savol: Turunda qo‘yish, quloqning quruq tualeti va isituvchi (yarim spirtli) kompress",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Quloqqa yarim spirtli isituvchi kompress qo‘yish algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "3-savol: Tashqi eshituv yo‘lini yuvish (oltingugurt tiqini)",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Tashqi eshituv yo‘lini yuvish algoritmi (shifokor ko‘rsatmasi va pardaning butunligi tasdiqlangandan keyin)». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: O‘tkir o‘rta otit, mastoidit va operatsiyadan keyingi parvarish",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 40 yoshli bemor 2 kundan beri o‘ng quloqda kuchli og‘riq, chaynaganda og‘riq kuchayadi. Tragusga bosish og‘riqli, eshituv yo‘lida qizil bo‘rtma. Harorat 37,6°C. Nog‘ora parda ko‘rinmaydi. Savollar: 1) Taxminiy tashxis? 2) Hamshira qanday muolajalar o‘tkazadi? 3) Nima taqiqlanadi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-2» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (2 soat)."
    ],
    "task": "Quloqqa dori tomizish, isituvchi kompress qo‘yish va tashqi eshituv yo‘lini yuvish algoritmi"
   }
  ],
  "terms": [
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   },
   {
    "term": "Otit",
    "def": "Quloqning (tashqi, o‘rta yoki ichki) yallig‘lanish kasalligi."
   },
   {
    "term": "Nog‘ora parda",
    "def": "Tashqi eshituv yo‘lini o‘rta quloqdan ajratib turuvchi sadafsimon-kulrang parda."
   },
   {
    "term": "Mastoidit",
    "def": "Chakka suyagining so‘rg‘ichsimon o‘simtasi katakchalarining yiringli yallig‘lanishi."
   },
   {
    "term": "Otoskopiya",
    "def": "Otoskop yoki quloq voronkasi orqali tashqi eshituv yo‘li va nog‘ora pardani ko‘rish usuli."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Tamponada",
    "def": "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish."
   },
   {
    "term": "Timpanoplastika",
    "def": "Nog‘ora parda va eshitish suyakchalari zanjirini tiklovchi jarrohlik."
   },
   {
    "term": "Vestibulyar apparat",
    "def": "Ichki quloqdagi dahliz va 3 ta yarim doira kanallardan iborat muvozanat organi."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Furunkul",
    "def": "Soch follikulasi va yog‘ bezining o‘tkir yiringli-nekrotik yallig‘lanishi (burunda va tashqi eshituv yo‘lida)."
   },
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   }
  ]
 },
 "a3": {
  "slides": 32,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun va uning yondosh bo‘shliqlarining kasalliklari. Tashqi burun erizipeli, bo‘g‘oz ekzemasi, furunkuli, davolash va hamshiralik parvarishi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Burun furunkuli va epistaksis» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Burun va yondosh bo‘shliqlari kasalliklari bilan og‘rigan bemorni tekshirish (old rinoskopiya) va hamshiralik tashxislarini qo‘ying."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "1-savol: Old rinoskopiya texnikasi",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Burun ko‘zgusi bilan old rinoskopiya algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 7 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "2-savol: Epistaksis: sabablari, tasnifi va shoshilinch birinchi yordam algoritmi",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Epistaksisda shoshilinch birinchi yordam algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "3-savol: Oldingi burun tamponadasi: tayyorgarlik, texnika, tamponni olish va keyingi parvarish",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Oldingi burun tamponadasiga tayyorgarlik va yordam algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Burun jarohati, burun to‘sig‘i gematomasi va burundagi yot jismlar",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 28 yoshli yigit soat 14:00 da burnidan qon ketishni boshladi; boshini orqaga tashlab yotib olgan, tomoqqa qon oqib tushmoqda, qusish xuruji bor. Nabz 96, bosim 130/85. Savollar: 1) Xato nima? 2) Hamshira qanday yordam beradi? 3) Qachon shifokor chaqiriladi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-3» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (2 soat)."
    ],
    "task": "Burundan qon ketganda (epistaksis) shoshilinch birinchi tibbiy yordam ko‘rsatish va oldingi tamponada"
   }
  ],
  "terms": [
   {
    "term": "Tamponada",
    "def": "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Furunkul",
    "def": "Soch follikulasi va yog‘ bezining o‘tkir yiringli-nekrotik yallig‘lanishi (burunda va tashqi eshituv yo‘lida)."
   },
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Epistaksis",
    "def": "Burundan qon ketishi (ko‘pincha Kisselbax chigalidan)."
   },
   {
    "term": "Dahliz (Vestibulum)",
    "def": "Ichki quloq labirintining markaziy bo‘shlig‘i, muvozanat tizimining bir qismi."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   },
   {
    "term": "Aspiratsiya",
    "def": "Yot modda (ovqat, qon, suyuqlik) ning nafas yo‘llariga tushishi; shuningdek, sekretni vakuum bilan so‘rib olish muolajasi."
   },
   {
    "term": "Gemorragik shok",
    "def": "Ko‘p qon yo‘qotish tufayli qon bosimi pasayishi, nabz tezlashishi va a’zolar qon ta’minoti buzilishi."
   },
   {
    "term": "Kisselbax sohasi",
    "def": "Burun to‘sig‘ining oldingi-pastki qismidagi mayda qon tomirlar chigali."
   },
   {
    "term": "Rinit",
    "def": "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov)."
   },
   {
    "term": "Rinoskopiya",
    "def": "Burun ko‘zgusi yordamida burun bo‘shlig‘ini ko‘zdan kechirish usuli."
   }
  ]
 },
 "a4": {
  "slides": 32,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun va uning yondosh bo‘shliqlarining kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Sinusitlarda hamshiralik parvarishi» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Gaymorit, frontit, etmoidit va sfenoiditning klinik belgilarini (og‘riq joylashuvi, ajralma, harorat) ajrating."
   },
   {
    "name": "“Galereya bo‘ylab sayohat”",
    "stage": "1-savol: Sinusitlar: tushunchasi, tasnifi, klinik belgilari va tashxis usullari",
    "minutes": 33,
    "goal": "Kichik guruhlarda ishlab, bir-birining javoblarini baholash va to‘ldirish.",
    "steps": [
     "Guruh 3 ta kichik guruhga bo‘linadi.",
     "Har bir guruh varaqqa o‘z savoliga javob yozadi (5 daqiqa).",
     "Varaqlar soat mili bo‘yicha almashtiriladi, javoblar boshqa rangda to‘ldiriladi.",
     "Guruh sardori yakuniy javobni taqdim etadi, o‘qituvchi xulosa qiladi."
    ],
    "task": "3 ta kichik guruh «Sinusitlar: tushunchasi, tasnifi, klinik belgilari va tashxis usullari» bo‘yicha asosiy xavfli belgilar, hamshira harakati va bemorga tavsiyalarni varaqqa yozadi; varaqlar almashtirilib to‘ldiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "2-savol: Sinusitli bemorda hamshiralik jarayoni",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Burunga tomchi tomizish algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "3-savol: Gaymor bo‘shlig‘i punksiyasi va yuvish: tayyorgarlik, yordam va kuzatuv",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Gaymor bo‘shlig‘i punksiyasiga tayyorlash va kuzatuv algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Fizioterapiya va ingalyatsiya. Sinusit asoratlari va bemorga ta’lim berish",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 32 yoshli bemor 8 kun avval shamollagan; hozir o‘ng yonoqda og‘riq, egilganda kuchayadi, yiringli ajralma, harorat 38,3°C, burun bitgan. Yuqori o‘ng katta oziq tishida plomba bor. Savollar: 1) Taxminiy tashxis? 2) Qanday tekshiruv kerak? 3) Hamshira parvarishi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-4» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Gaymorit va frontitlarda fizioterapevtik muolajalarni o‘tkazishda hamshiraning roli"
   }
  ],
  "terms": [
   {
    "term": "Sinusit",
    "def": "Burun yondosh bo‘shliqlarining yallig‘lanishi."
   },
   {
    "term": "Gaymorit",
    "def": "Yuqori jag‘ (gaymor) yondosh bo‘shlig‘ining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Turunda",
    "def": "Quloq yoki burunga kiritiladigan yengil burab tayyorlangan paxta tampon."
   },
   {
    "term": "Frontit",
    "def": "Peshona yondosh bo‘shlig‘ining yallig‘lanishi."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "FESS",
    "def": "Funksional endoskopik rinosinusojarrohlik — sinuslar drenajini tiklaydigan kam travmatik operatsiya."
   },
   {
    "term": "Rinit",
    "def": "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov)."
   },
   {
    "term": "Tamponada",
    "def": "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish."
   },
   {
    "term": "Chig‘anoq (Cochlea)",
    "def": "Ichki quloqning 2,5 marta o‘ralgan, eshitish retseptori (Kortiy a’zosi) joylashgan qismi."
   },
   {
    "term": "Aspiratsiya",
    "def": "Yot modda (ovqat, qon, suyuqlik) ning nafas yo‘llariga tushishi; shuningdek, sekretni vakuum bilan so‘rib olish muolajasi."
   },
   {
    "term": "Kamerton",
    "def": "Havo va suyak o‘tkazuvchanligini tekshirish uchun qo‘llaniladigan tovush beruvchi asbob."
   },
   {
    "term": "Kavernoz sinus trombozi",
    "def": "Burun va yuz furunkulining xavfli asorati: ko‘z kosasi va miya venalarining tromboz bilan zararlanishi."
   }
  ]
 },
 "a5": {
  "slides": 32,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Burun-halqum kasalliklari. Tanglay murtaklarining yallig‘lanishi – angina, surunkali tonzillitlar»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Anginada muolaja algoritmlari» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Anginali bemorda hamshiralik jarayonini (baholash, tashxis, reja, bajarish, baho) amalga oshiring."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "1-savol: Anginali bemorda hamshiralik jarayoni va parvarish. Faringoskopiya algoritmi",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Faringoskopiya o‘tkazish algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "2-savol: Tomoq va burundan bakteriologik surtma (BL) olish",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Tomoqdan bakteriologik (BL) surtma olish algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "3-savol: Tomoqni chayish, ingalyatsiya va murtaklarga dori surtish",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Tomoqni chayish algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 6 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Surunkali tonzillitda muolajalar va profilaktika",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1»: 20 yoshli bemor tomoqda kuchli og‘riq va harorat 39°C bilan murojaat qildi. Murtaklar katta, qizil; chap murtakda sariq-oq karash, shpatel bilan oson ko‘chadi. Savollar: 1) Birinchi navbatda qanday tekshiruv zarur? 2) Hamshira qanday maslahat beradi?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-5» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 2» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Anginada tomoqni chayish, ingalyatsiya qilish va murtaklarga dori surtish texnikasi"
   }
  ],
  "terms": [
   {
    "term": "Tamponada",
    "def": "Burundan kuchli qon ketishini to‘xtatish uchun burun bo‘shlig‘ini steril doka tampon bilan zich to‘ldirish."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Faringit",
    "def": "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Faringoskopiya",
    "def": "Shpatel va yorug‘lik manbai yordamida og‘iz-halqum va murtaklarni ko‘zdan kechirish usuli."
   },
   {
    "term": "Angina (O‘tkir tonzillit)",
    "def": "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi."
   },
   {
    "term": "BL surtma",
    "def": "Tomoq va burundan difteriya (Leffler tayoqchasi) va boshqa mikroblarni aniqlash uchun olinadigan bakteriologik surtma."
   },
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Kamerton",
    "def": "Havo va suyak o‘tkazuvchanligini tekshirish uchun qo‘llaniladigan tovush beruvchi asbob."
   },
   {
    "term": "Lakuna (kripta)",
    "def": "Tanglay murtagi yuzasidagi chuqur chuqurchalar; unda oziq qoldiqlari va mikroblar to‘planadi."
   },
   {
    "term": "Tonzillektomiya",
    "def": "Tanglay murtaklarini jarrohlik yo‘li bilan olib tashlash."
   },
   {
    "term": "Trizm",
    "def": "Chaynov mushaklari spazmi tufayli og‘izning ochilmasligi (paratonzillyar abssessda)."
   }
  ]
 },
 "a6": {
  "slides": 30,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Halqum kasalliklari bilan og‘rigan bemorlarda hamshiralik ishi»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Paratonzillyar abssess va parvarish» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Halqum kasalliklari (faringit, paratonzillit, paratonzillyar va halqum orti abssesslari) bilan og‘rigan bemorni baholash va hamshiralik tashxislarini qo‘ying."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "1-savol: Halqum kasalliklarida hamshiralik jarayoni",
    "minutes": 33,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Tonzillektomiyadan keyingi bemor parvarishi algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "2-savol: Paratonzillit, paratonzillyar, halqum orti va parafaringeal abssesslar: klinikasi va…",
    "minutes": 33,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Halqum yot jismida birinchi yordam algoritmi» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "“Galereya bo‘ylab sayohat”",
    "stage": "3-savol: Adenotomiya va tonzillektomiyaga tayyorgarlik",
    "minutes": 33,
    "goal": "Kichik guruhlarda ishlab, bir-birining javoblarini baholash va to‘ldirish.",
    "steps": [
     "Guruh 3 ta kichik guruhga bo‘linadi.",
     "Har bir guruh varaqqa o‘z savoliga javob yozadi (5 daqiqa).",
     "Varaqlar soat mili bo‘yicha almashtiriladi, javoblar boshqa rangda to‘ldiriladi.",
     "Guruh sardori yakuniy javobni taqdim etadi, o‘qituvchi xulosa qiladi."
    ],
    "task": "3 ta kichik guruh «Adenotomiya va tonzillektomiyaga tayyorgarlik» bo‘yicha asosiy xavfli belgilar, hamshira harakati va bemorga tavsiyalarni varaqqa yozadi; varaqlar almashtirilib to‘ldiriladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Halqum yot jismi, kuyishi va jarohatida shoshilinch yordam. Klinik keys tahlili",
    "minutes": 33,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Klinik keys 1: paratonzillyar abssess»: 26 yoshli bemor 5 kun avval angina bilan kasallangan, 2 kun yaxshi bo‘lgan, bugun yana harorat 39°C, o‘ng tomonda kuchli tomoq og‘rig‘i quloqqa beradi, og‘zini 2 barmoq ochadi, so‘lak yutolmaydi, ovozi «yopiq». Faringoskopiya: o‘ng tanglay yoyi bo‘rtgan, uvula chapga siljigan. Savollar: 1) Taxminiy tashxis? 2) Hamshiraning birinchi harakatlari? 3) Qanday asoratlar xavfi bor va ularning belgilari?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-6» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Klinik keys 2: tonzillektomiyadan keyingi qon ketish» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Paratonzillyar abssessda bemorni parvarishlash va operatsiyadan keyingi kuzatuv"
   }
  ],
  "terms": [
   {
    "term": "Faringit",
    "def": "Halqum shilliq qavatining o‘tkir yoki surunkali yallig‘lanishi."
   },
   {
    "term": "Angina (O‘tkir tonzillit)",
    "def": "Tanglay murtaklarining o‘tkir yuqumli-yallig‘lanish kasalligi."
   },
   {
    "term": "Tonzillektomiya",
    "def": "Tanglay murtaklarini jarrohlik yo‘li bilan olib tashlash."
   },
   {
    "term": "Aspiratsiya",
    "def": "Yot modda (ovqat, qon, suyuqlik) ning nafas yo‘llariga tushishi; shuningdek, sekretni vakuum bilan so‘rib olish muolajasi."
   },
   {
    "term": "Trizm",
    "def": "Chaynov mushaklari spazmi tufayli og‘izning ochilmasligi (paratonzillyar abssessda)."
   },
   {
    "term": "Geymlix usuli",
    "def": "Nafas yo‘llariga yot jism tushganda qorin ustiga keskin bosish orqali uni chiqarib yuborish shoshilinch usuli."
   },
   {
    "term": "Paratonzillyar abssess",
    "def": "Tanglay murtagi atrofidagi kletchatkada yiring to‘planishi (angina asorati)."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Adenoidlar",
    "def": "Halqum murtagining patologik kattalashishi (ko‘proq bolalarda burun nafasini qiyinlashtiradi)."
   },
   {
    "term": "Epiglottit",
    "def": "Hiqildoq usti tog‘ayi (epiglottis)ning o‘tkir yallig‘lanishi; shoshilinch holat."
   },
   {
    "term": "Faringoskopiya",
    "def": "Shpatel va yorug‘lik manbai yordamida og‘iz-halqum va murtaklarni ko‘zdan kechirish usuli."
   },
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Rinit",
    "def": "Burun bo‘shlig‘i shilliq qavatining yallig‘lanishi (tumov)."
   }
  ]
 },
 "a7": {
  "slides": 31,
  "methods": [
   {
    "name": "Tashkiliy qism",
    "stage": "Tashkiliy qism",
    "minutes": 5,
    "goal": "Davomatni aniqlash, mavzu, maqsad va baholash mezonlarini e’lon qilish.",
    "steps": [
     "Davomat belgilanadi, o‘quvchilarning tayyorgarligi tekshiriladi.",
     "Mavzu, reja va o‘qitish natijalari e’lon qilinadi.",
     "Baholash mezonlari va ishlash tartibi tushuntiriladi."
    ],
    "task": "Mavzu: «Hiqildoqni tekshirish usullari. Hiqildoq shikastlari va yot jismlar tushganda hamshira tomonidan ko‘rsatiladigan shoshilinch tibbiy yordam»."
   },
   {
    "name": "Tezkor savol-javob (blits-so‘rov)",
    "stage": "Qiziqtirish va nazariy bilimni tekshirish",
    "minutes": 8,
    "goal": "Oldingi bilimlarni yodga tushirish va yangi mavzuga ko‘prik yaratish.",
    "steps": [
     "O‘qituvchi qisqa javob talab qiladigan savollarni ketma-ket beradi.",
     "O‘quvchilar navbat bilan 10–15 soniyada javob beradi.",
     "Noto‘g‘ri javob boshqa o‘quvchi tomonidan darhol to‘g‘rilanadi."
    ],
    "task": "«Hiqildoq stenozi va traxeostoma» mavzusining nazariy asoslariga oid 5–6 ta qisqa savol (o‘quvchilar navbat bilan javob beradi). Namuna savol: Hiqildoqni tekshirish usullari (ko‘zgu laringoskopiyasi, fibrolaringoskopiya, stroboskopiya)da hamshiraning vazifalarini bajaring."
   },
   {
    "name": "“Galereya bo‘ylab sayohat”",
    "stage": "1-savol: Hiqildoqni tekshirish usullari va hamshiraning vazifalari",
    "minutes": 13,
    "goal": "Kichik guruhlarda ishlab, bir-birining javoblarini baholash va to‘ldirish.",
    "steps": [
     "Guruh 3 ta kichik guruhga bo‘linadi.",
     "Har bir guruh varaqqa o‘z savoliga javob yozadi (5 daqiqa).",
     "Varaqlar soat mili bo‘yicha almashtiriladi, javoblar boshqa rangda to‘ldiriladi.",
     "Guruh sardori yakuniy javobni taqdim etadi, o‘qituvchi xulosa qiladi."
    ],
    "task": "3 ta kichik guruh «Hiqildoqni tekshirish usullari va hamshiraning vazifalari» bo‘yicha asosiy xavfli belgilar, hamshira harakati va bemorga tavsiyalarni varaqqa yozadi; varaqlar almashtirilib to‘ldiriladi."
   },
   {
    "name": "Namoyish va yo‘riqli texnologik xarita",
    "stage": "2-savol: O‘tkir hiqildoq stenozi, soxta krup va epiglottit: bosqichlari va shoshilinch yordam…",
    "minutes": 13,
    "goal": "Muolajani to‘g‘ri bajarish algoritmini shakllantirish.",
    "steps": [
     "O‘qituvchi muolajani sharhlab ko‘rsatadi.",
     "O‘quvchilar yo‘riqli texnologik xarita bilan tanishadi.",
     "Muolaja mulyajda yoki juftlikda bosqichma-bosqich mashq qilinadi.",
     "O‘qituvchi xatolarni kuzatib, to‘g‘rilaydi."
    ],
    "task": "Muolaja: «Traxeostomali bemorda aspiratsiya (sanatsiya) algoritmi». O‘qituvchi bosqichma-bosqich ko‘rsatadi, so‘ng o‘quvchilar mulyajda 8 bosqichli algoritmni juftlikda mashq qiladi."
   },
   {
    "name": "Rolli o‘yin (“hamshira – bemor”)",
    "stage": "3-savol: Nafas yo‘llariga yot jism tushganda birinchi yordam (Geymlix usuli)",
    "minutes": 13,
    "goal": "Muloqot, deontologiya va amaliy ko‘nikmani birgalikda rivojlantirish.",
    "steps": [
     "Juftliklar “hamshira” va “bemor” rollarini oladi.",
     "“Hamshira” vaziyat bo‘yicha muloqot va muolajani bajaradi.",
     "Rollar almashtiriladi.",
     "Kuzatuvchi nazorat varag‘i bo‘yicha baholaydi."
    ],
    "task": "«Geymlix usuli (kattalar va 1 yoshdan katta bolalar)» vaziyatini rollarda ijro eting. “Hamshira” bemorni tinchlantiradi, muolajani tushuntiradi va algoritm bo‘yicha bajaradi; “bemor” savol beradi; kuzatuvchi chek-list bo‘yicha baholaydi. So‘ng rollar almashtiriladi."
   },
   {
    "name": "Vaziyatli masala (keys)",
    "stage": "4-savol: Traxeostomiya, konikotomiya va traxeostomali bemorni parvarishlash",
    "minutes": 13,
    "goal": "Nazariy bilimni real vaziyatda qo‘llash, qaror qabul qilish.",
    "steps": [
     "Kichik guruhlarga vaziyat beriladi.",
     "Guruh muammoni aniqlaydi va harakat rejasini tuzadi.",
     "Yechim taqdim etiladi va muhokama qilinadi."
    ],
    "task": "«Vaziyatli masala 1: soxta krup»: 3 yoshli bola kechasi akillagan yo‘tal va shovqinli nafas bilan uyg‘ongan; ovozi bo‘g‘iq, harorat 37,6°C. Nafas olganda bo‘yin chuqurchasi tortiladi, tinch holatda ham stridor eshitiladi. Bola qo‘rqib yig‘lamoqda. Savollar: 1) Stenoz darajasi? 2) Birinchi yordam? 3) Nima qilmaslik kerak?"
   },
   {
    "name": "Test va interaktiv mashqlar",
    "stage": "Mustahkamlash va nazorat",
    "minutes": 10,
    "goal": "Mavzu o‘zlashtirilishini xolis baholash.",
    "steps": [
     "O‘quvchilar RTRdagi testni kompyuter yoki telefonda yechadi.",
     "Natija avtomatik hisoblanadi, xatolar tahlil qilinadi.",
     "Moslashtirish mashqi bajariladi."
    ],
    "task": "RTR dasturidagi «A-7» testini (20 savol) yechish; xatolarni izohlar bilan tahlil qilish. Qo‘shimcha: «Vaziyatli masala 3: traxeostoma» vaziyatini og‘zaki yechish."
   },
   {
    "name": "Yakun va baholash",
    "stage": "Yakun, baholash, uy vazifasi",
    "minutes": 5,
    "goal": "Natijalarni umumlashtirish, o‘quvchilarni baholash, mustaqil ta’lim topshirig‘ini berish.",
    "steps": [
     "Mavzu bo‘yicha xulosa chiqariladi, maqsadga erishish darajasi baholanadi.",
     "Faol o‘quvchilar rag‘batlantiriladi, xatolar izohlanadi.",
     "Mustaqil ta’lim topshirig‘i beriladi (1 soat)."
    ],
    "task": "Hiqildoq stenozida (bo‘g‘ilishda) shoshilinch yordam ko‘rsatish va traxeostomani parvarishlash"
   }
  ],
  "terms": [
   {
    "term": "Hiqildoq (Larynx)",
    "def": "Nafas olish, himoya va ovoz hosil qilish vazifasini bajaruvchi tog‘ayli a’zo."
   },
   {
    "term": "Laringit",
    "def": "Hiqildoq shilliq qavatining yallig‘lanishi."
   },
   {
    "term": "Traxeostoma",
    "def": "Hiqildoq stenozi va bo‘g‘ilishda nafasni tiklash uchun traxeyaga jarrohlik yo‘li bilan qo‘yilgan teshik va naycha."
   },
   {
    "term": "Stridor",
    "def": "Hiqildoq yoki traxeya torayishida nafas olishda eshitiladigan hushtaksimon shovqin."
   },
   {
    "term": "Ichki kanula",
    "def": "Traxeostomik naychaning olinadigan ichki qismi; sekretdan tozalash uchun muntazam chiqariladi."
   },
   {
    "term": "Aspiratsiya",
    "def": "Yot modda (ovqat, qon, suyuqlik) ning nafas yo‘llariga tushishi; shuningdek, sekretni vakuum bilan so‘rib olish muolajasi."
   },
   {
    "term": "Laringoskopiya",
    "def": "Hiqildoq oynasi yoki endoskop yordamida hiqildoq va ovoz boylamlarini tekshirish usuli."
   },
   {
    "term": "Epiglottit",
    "def": "Hiqildoq usti tog‘ayi (epiglottis)ning o‘tkir yallig‘lanishi; shoshilinch holat."
   },
   {
    "term": "Geymlix usuli",
    "def": "Nafas yo‘llariga yot jism tushganda qorin ustiga keskin bosish orqali uni chiqarib yuborish shoshilinch usuli."
   },
   {
    "term": "Konikotomiya",
    "def": "Uzuksimon-qalqonsimon boylam orqali nafas yo‘lini shoshilinch ochish."
   },
   {
    "term": "Asfiksiya",
    "def": "Nafas yo‘llari obstruksiyasi tufayli kislorod yetishmovchiligi va bo‘g‘ilish; stenozning IV bosqichi."
   },
   {
    "term": "Otomikoz",
    "def": "Tashqi eshituv yo‘lining zamburug‘li zararlanishi."
   },
   {
    "term": "Soxta krup",
    "def": "Bolalarda o‘tkir stenozlovchi laringotraxeit: akillagan yo‘tal, bo‘g‘iq ovoz, inspirator stridor."
   },
   {
    "term": "Subkompensatsiya",
    "def": "Hiqildoq stenozining II bosqichi: tinch holatda ham stridor va yordamchi mushaklar ishtiroki."
   }
  ]
 }
};
