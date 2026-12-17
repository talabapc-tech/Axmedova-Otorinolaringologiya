# -*- coding: utf-8 -*-
"""14 ta mavzu (n1, n3–n8, a1–a7) uchun video ssenariylarini ({slug}_script.json) yaratadi.
n2 ssenariysi mavjud (n2_script.json) — u faqat musiqa bilan qayta yig‘iladi."""
import json, pathlib

ENG = pathlib.Path(__file__).resolve().parent
BASE = {
    "module": "Otorinolaringologiya",
    "spec": "50910302 • Hamshiralik ishi",
    "teacher": "Axmedova Roxila",
    "org": "Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi",
    "voice": "uz-UZ-MadinaNeural",
    "rate": "-4%",
}

# ---- jonli effektlar (SVG koordinatalarida) diagramma turi bo‘yicha
FX = {
    "nose_sinus": [{"type": "flow", "pts": [[420, 232], [418, 330], [420, 432]], "n": 4, "color": [103, 232, 249]},
                   {"type": "flow", "pts": [[442, 232], [444, 330], [442, 432]], "n": 4, "color": [103, 232, 249], "speed": 0.3}],
    "nose_septum": [{"type": "pulse", "x": 262, "y": 326, "r": 30, "grow": 46, "color": [251, 113, 133]},
                    {"type": "glow", "x": 600, "y": 300, "r": 30, "color": [251, 191, 36]}],
    "pharynx": [{"type": "flow", "pts": [[200, 255], [330, 250], [470, 236], [545, 300], [535, 400], [528, 515]], "n": 6, "color": [103, 232, 249], "speed": 0.28}],
    "tonsils": [{"type": "glow", "x": 316, "y": 290, "r": 60, "color": [251, 113, 133]}, {"type": "glow", "x": 544, "y": 290, "r": 60, "color": [251, 113, 133]}],
    "larynx": [{"type": "flow", "pts": [[430, 100], [430, 300], [430, 530]], "n": 5, "color": [103, 232, 249], "speed": 0.3},
               {"type": "glow", "x": 700, "y": 250, "r": 90, "color": [165, 243, 252]}],
    "tympanic": [{"type": "glow", "x": 430, "y": 280, "r": 200, "color": [103, 232, 249], "speed": 2.0}],
    "airway": [{"type": "glow", "x": 130 + i * 200, "y": 230, "r": 90, "color": c, "speed": 2.5 + i * 0.5}
               for i, c in enumerate([[94, 234, 212], [253, 230, 138], [253, 186, 116], [251, 113, 133]])],
    "concept_map": [{"type": "pulse", "x": 430, "y": 280, "r": 86, "grow": 60, "color": [103, 232, 249], "speed": 0.5}],
}
HERO_FX = [{"type": "pulse", "x": 320, "y": 310, "r": 118, "grow": 170, "color": [103, 232, 249], "speed": 0.45}]


def hero(code, kind, title, sub, pills, diagram, narr, tags=None):
    s = {"layout": "hero", "badge": f"{code} • {kind.upper()} MASHG‘ULOT • {'2' if kind == 'Nazariy' else '4'} SOAT",
         "title": title, "subtitle": sub, "diagram": diagram, "pills": pills, "narration": narr, "fx": HERO_FX}
    if tags:
        s["tags"] = tags
    return s


def sd(n, title, sub, diagram, cards, narr, **extra):
    s = {"layout": "split_diagram", "badge": f"{n:02d} • {extra.pop('badge')}", "title": title, "subtitle": sub,
         "diagram": diagram, "cards": cards, "narration": narr, "fx": FX.get(diagram, [])}
    s.update(extra)
    return s


def sm(n, title, sub, diagram, metrics, cards, narr, **extra):
    s = {"layout": "split_metrics", "badge": f"{n:02d} • {extra.pop('badge')}", "title": title, "subtitle": sub,
         "diagram": diagram, "metrics": metrics, "cards": cards, "narration": narr, "fx": FX.get(diagram, [])}
    s.update(extra)
    return s


def pipe(n, badge, title, sub, steps, compare, narr):
    return {"layout": "pipeline", "badge": f"{n:02d} • {badge}", "title": title, "subtitle": sub, "diagram": "signal_flow",
            "steps": [{"num": str(i + 1), "label": a, "sub": b} for i, (a, b) in enumerate(steps)],
            "compare": [{"title": a, "accent": ("cyan" if i == 0 else "indigo"), "desc": b} for i, (a, b) in enumerate(compare)],
            "narration": narr}


def clin(n, title, sub, alerts, narr):
    return {"layout": "clinical", "badge": f"{n:02d} • HAMSHIRALIK AMALIYOTI", "title": title, "subtitle": sub, "diagram": "clinical_cards",
            "alerts": [{"icon": ic, "accent": ac, "tag": tg, "heading": h, "text": tx, "foot": ft} for ic, ac, tg, h, tx, ft in alerts],
            "narration": narr}


def outro(n, summary, hw_hours, hw_topic, hw_eval, narr):
    return {"layout": "outro", "badge": f"{n:02d} • XULOSA VA TOPSHIRIQ", "title": "Dars xulosasi va mustaqil ta’lim",
            "subtitle": "Bilimlarni mustahkamlash uchun asosiy tayanch nuqtalar", "diagram": "outro_rings", "summary": summary,
            "homework": {"label": f"MUSTAQIL TA’LIM TOPSHIRIG‘I ({hw_hours} SOAT)", "topic": hw_topic, "eval": hw_eval}, "narration": narr}


def card(num, accent, h, t):
    return {"num": num, "accent": accent, "heading": h, "text": t}


def nodes(*pairs):
    return [{"label": a, "sub": b} for a, b in pairs]


def write(slug, code, kind, hours, title, subtitle, slides):
    for i, s in enumerate(slides, 1):
        s["id"] = i
    d = {**BASE, "slug": slug, "code": code, "type": kind, "hours": f"{hours} soat", "title": title, "subtitle": subtitle, "slides": slides}
    (ENG / f"{slug}_script.json").write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    nar = sum(len(s["narration"]) for s in slides)
    print(f"{slug}: {len(slides)} slayd, matn {nar} belgi (~{nar/14.5/60:.1f} daq)")


# =========================================================== N-1
write("n1", "N-1", "Nazariy", 2, "Otorinolaringologiya fani va rivojlanish tarixi",
      "Fanning predmeti, bo‘limlari va tarixiy taraqqiyoti", [
    hero("N-1", "Nazariy", "Otorinolaringologiya fani", "Quloq, burun, halqum va hiqildoq haqidagi tibbiyot fani va uning tarixi",
         ["Fan predmeti", "Klinik bo‘limlar", "Ibn Sino merosi", "Zamonaviy LOR"], "book_hero",
         "Assalomu alaykum aziz talabalar! Bugungi darsimiz otorinolaringologiya fani va uning rivojlanish tarixiga bag'ishlanadi. Siz fanning predmeti va klinik bo'limlari, qadimgi dunyo va buyuk bobokalonimiz Abu Ali ibn Sino davridagi bilimlar, yangi davr kashfiyotlari hamda O'zbekistonda LOR xizmatining rivojlanishi bilan tanishasiz. Dars so'ngida hamshiraning LOR bo'limidagi o'rni haqida ham gaplashamiz.",
         ["LOR • Hamshiralik ishi", "Fan + tarix"]),
    sd(2, "Fanning predmeti va klinik bo‘limlari", "Eshitish, nafas, hid, yutish va ovoz funksiyalarini saqlash", "concept_map",
       [card("01", "cyan", "Atamaning ma’nosi", "Otos — quloq, rhinos — burun, larynx — hiqildoq, logos — ta’limot."),
        card("02", "blue", "Maqsad", "Eshitish, muvozanat, nafas, hid bilish va ovoz funksiyalarini saqlash va tiklash."),
        card("03", "indigo", "Keng tarqalgan", "Rinit, angina, otit — aholi murojaatlarining katta qismini tashkil etadi.")],
       "Otorinolaringologiya yunoncha otos — quloq, rhinos — burun, larynx — hiqildoq va logos — ta'limot so'zlaridan tashkil topgan. Bu fan quloq, burun, yondosh bo'shliqlar, halqum va hiqildoq kasalliklarini o'rganadi. Uning asosiy bo'limlari: otologiya, rinologiya, faringologiya, laringologiya, surdologiya va foniatriya. Fanning maqsadi eshitish, muvozanat, nafas olish, hid bilish, yutish va ovoz funksiyalarini saqlash va tiklashdir. Bu kasalliklar juda keng tarqalgan.",
       badge="FAN VA BO‘LIMLAR", center="LOR fani",
       nodes=nodes(("Otologiya", "quloq"), ("Rinologiya", "burun, sinuslar"), ("Faringologiya", "halqum"), ("Laringologiya", "hiqildoq"), ("Surdologiya", "eshitish"), ("Foniatriya", "ovoz, nutq"))),
    sd(3, "Qadimgi dunyo tibbiyoti", "Misr papiruslaridan Galengacha", "timeline",
       [card("Misr", "cyan", "Papiruslar", "Edwin Smith va Ebers papiruslarida burun va quloq kasalliklari yozilgan."),
        card("Yunon", "blue", "Gippokrat", "Burun polipi, burundan qon ketishi va quloqdan yiring oqishini tasvirlagan."),
        card("Rim", "indigo", "Tsels va Galen", "Murtak va polipni olib tashlash; qaytuvchi nerv ovoz hosil bo‘lishida muhim.")],
       "Quloq, burun va tomoq kasalliklari haqidagi dastlabki ma'lumotlar qadimgi Misr papiruslarida uchraydi. Edwin Smith papirusida burun suyaklarining sinishi, Ebers papirusida esa quloq og'rig'i va burundan qon ketishini davolash vositalari yozilgan. Gippokrat burun polipini va quloqdan yiring oqishini tasvirlagan. Rim olimi Tsels murtaklar va polipni olib tashlashni, Galen esa hiqildoq mushaklari va qaytuvchi nerv ovoz hosil bo'lishida muhim ekanini ko'rsatgan.",
       badge="QADIMGI DAVR",
       nodes=nodes(("XVII asr m.a.", "Misr papiruslari: burun va quloq"), ("V–IV asr m.a.", "Gippokrat: polip, qon ketish"), ("I asr", "Tsels: murtak va polipni olish"), ("II asr", "Galen: qaytuvchi nerv va ovoz"))),
    sd(4, "Abu Ali ibn Sino va «Tib qonunlari»", "Besh kitobda tizimlashtirilgan tibbiy bilimlar", "concept_map",
       [card("5", "cyan", "Besh kitob", "Umumiy qoidalar, oddiy dorilar, a’zolar kasalliklari, umumiy kasalliklar, murakkab dorilar."),
        card("LOR", "amber", "Quloq, burun, tomoq", "Quloq og‘rig‘i, burundan qon ketishi, polip, angina va bo‘g‘ilish bayon etilgan."),
        card("XI asr", "indigo", "Profilaktika", "Toza havo, ovozni asrash va o‘z vaqtida davolash tamoyillari.")],
       "Buyuk bobokalonimiz Abu Ali ibn Sino besh kitobdan iborat Tib qonunlari asarini yaratgan. Unda quloq tuzilishi va eshitish, quloq og'rig'i, quloqdagi shovqin, eshitishning pasayishi bayon etilgan. Burun kasalliklari bobida burundan qon ketishi va polip, tomoq kasalliklarida esa angina va bo'g'ilish batafsil yoritilgan. Ibn Sino sog'lom turmush, toza havo va ovozni asrashga alohida e'tibor bergan. Asar asrlar davomida Sharq va Yevropa universitetlarida o'qitilgan.",
       badge="IBN SINO MEROSI", center="Tib qonunlari",
       nodes=nodes(("Quloq", "og‘riq, shovqin, eshitish"), ("Burun", "qon ketishi, polip"), ("Tomoq", "angina, bo‘g‘ilish"), ("Ovoz", "gigiyena, asrash"), ("Profilaktika", "toza havo, tartib"))),
    sd(5, "Yangi davr kashfiyotlari", "Laringoskopiyadan koxlear implantgacha", "timeline",
       [card("1854", "cyan", "Laringoskopiya", "Manuel Garsia hiqildoq oynasi yordamida hiqildoqni ko‘rdi."),
        card("1914", "blue", "Nobel mukofotlari", "Barany (1914) vestibulyar apparat, Bekeshi (1961) chig‘anoq mexanikasi uchun."),
        card("XX asr", "indigo", "Mikroxirurgiya", "Timpanoplastika, endoskopik sinus jarrohligi va koxlear implant.")],
       "Yangi davrda otorinolaringologiya mustaqil fan bo'ldi. Ming sakkiz yuz ellik to'rtinchi yilda Manuel Garsia hiqildoq oynasi yordamida o'z hiqildog'ini ko'rdi. Ming sakkiz yuz to'qson yettinchi yilda Killian birinchi bronxoskopiyani bajardi. Ming to'qqiz yuz o'n to'rtinchi yilda Barany vestibulyar apparat fiziologiyasi uchun, ming to'qqiz yuz oltmish birinchi yilda Bekeshi chig'anoq mexanikasi uchun Nobel mukofotini oldi. Yigirmanchi asrda timpanoplastika, endoskopik rinosinusojarrohlik va koxlear implantlar yaratildi.",
       badge="YANGI DAVR",
       nodes=nodes(("1854", "Garsia: laringoskop"), ("1897", "Killian: bronxoskopiya"), ("1914", "Barany: Nobel"), ("1950-yillar", "Vullshteyn: timpanoplastika"), ("1961", "Bekeshi: Nobel"), ("1980-yillar", "FESS, koxlear implant"))),
    pipe(6, "O‘ZBEKISTONDA LOR", "O‘zbekistonda LOR xizmatining rivojlanishi", "Kafedralardan zamonaviy markazlargacha",
         [("Tibbiyot institutlari", "LOR kafedralari"), ("Klinikalar", "Viloyat va tuman LOR xonalari"), ("Ilmiy markazlar", "Ixtisoslashtirilgan markazlar"), ("Skrining", "Chaqaloq eshitishi"), ("Implantatsiya", "Koxlear implant")],
         [("Zamonaviy diagnostika", "Endoskopiya, audiometriya, timpanometriya, otoakustik emissiya, KT va MRT erta va aniq tashxis qo‘yishga imkon beradi."),
          ("Zamonaviy davolash", "Lazer, endoskopik jarrohlik, mikroxirurgiya, eshitish apparatlari va koxlear implantlar bemor hayot sifatini oshiradi.")],
         "O'zbekistonda LOR xizmati tibbiyot oliy o'quv yurtlari qoshidagi kafedralar va klinikalar negizida rivojlangan. Keyinchalik viloyat va tuman shifoxonalarida LOR xonalari va bo'limlari ochildi, ixtisoslashtirilgan ilmiy markazlar tashkil etildi. Hozir yangi tug'ilgan chaqaloqlar eshitishi skrining qilinmoqda, koxlear implantatsiya amalga oshirilmoqda. Diagnostikada endoskopiya, audiometriya, kompyuter tomografiyasi, davolashda esa lazer va mikroxirurgiya qo'llanadi."),
    clin(7, "LOR bo‘limida hamshira va xavfsizlik", "Kasbiy etika va infeksiya nazorati",
         [("heart", "cyan", "YAGONA TIZIM", "Burun, halqum va quloq bog‘liq", "Adenoidlar Yevstaxiy nayini bekitib, bolada otitga olib keladi; burun infeksiyasi halqum va hiqildoqqa tushadi.", "Burun nafasini tiklash — otitni davolash sharti"),
          ("shield", "rose", "XAVFSIZLIK", "Asboblar infeksiya manbai", "Otoskop voronkasi, burun ko‘zgusi va shpatel har bir bemordan keyin dezinfeksiya va sterilizatsiya qilinadi.", "Mumkin bo‘lsa bir martalik asboblar"),
          ("book", "amber", "ETIKA", "Eshitishi zaif bemor bilan muloqot", "Yuziga qarab, sekin va aniq gapiring, shovqinni kamaytiring; muhim ko‘rsatmani yozib bering.", "Hurmat va tibbiy sirni saqlash")],
         "Quloq, burun va tomoq bir butun tizim sifatida ishlaydi. Burun nafasi buzilsa, adenoidlar Yevstaxiy nayini bekitib, bolada o'rta otitga sabab bo'ladi. LOR asboblari bemordan bemorga infeksiya o'tkazishi mumkin, shu sababli har bir muolajadan keyin dezinfeksiya va sterilizatsiya qilinadi. Eshitishi zaif bemor bilan sekin, aniq va yuziga qarab gapiring. Bemorning tibbiy sirini saqlash va hurmat bilan muomala qilish hamshiraning asosiy etik burchidir."),
    outro(8, ["LOR — quloq, burun, halqum va hiqildoqni o‘rganuvchi yaxlit klinik fan", "Ibn Sino «Tib qonunlari»da LOR kasalliklarini tizimli bayon etgan", "Garsia, Killian, Barany, Vullshteyn, Bekeshi — fanning asosiy kashfiyotchilari"],
          1, "O‘zbekistonda otorinolaringologiya fanining rivojlanishiga hissa qo‘shgan olimlar", "Baholash: og‘zaki savol-javob, blits-so‘rov, tayanch iboralar tahlili.",
          "Xulosa qilamiz. Otorinolaringologiya quloq, burun, halqum va hiqildoqni o'rganuvchi yaxlit klinik fandir. Abu Ali ibn Sino Tib qonunlarida LOR kasalliklarini tizimli bayon etgan. Garsia, Killian, Barany, Vullshteyn va Bekeshi fanning asosiy kashfiyotchilari bo'ldi. Mustaqil ta'lim sifatida O'zbekistonda otorinolaringologiya fanining rivojlanishiga hissa qo'shgan olimlar haqida referat tayyorlang. E'tiboringiz uchun rahmat!"),
])

# =========================================================== N-3
write("n3", "N-3", "Nazariy", 2, "Quloq kasalliklari va surdologiya", "Quloqni tekshirish usullari, otitlar, ichki quloq kasalliklari va eshitishni protezlash", [
    hero("N-3", "Nazariy", "Quloq kasalliklari", "Tekshirish usullari, otitlar, ichki quloq kasalliklari va surdologiya", ["Otoskopiya", "Kamerton", "Otitlar", "Surdologiya"], "ear_hero",
         "Assalomu alaykum! Bugungi mavzu quloqni tekshirish usullari, tashqi, o'rta va ichki quloq kasalliklari hamda surdologiya asoslariga bag'ishlanadi. Siz otoskopiya, kamerton sinamalari va audiometriyani, o'tkir va surunkali o'rta otitni, ichki quloq kasalliklarini, eshitish darajalarini va eshitishni protezlash usullarini o'rganasiz.",
         ["Tashxis + davo", "Surdologiya"]),
    sd(2, "Quloqni tekshirish: otoskopiya", "Nog‘ora parda — tashxisning asosiy ko‘zgusi", "tympanic",
       [card("01", "cyan", "Anamnez", "Quloq og‘rig‘i, ajralma, eshitish pasayishi, shovqin, bosh aylanishi, ototoksik dorilar."),
        card("02", "blue", "Otoskopiya", "Normal parda sadafsimon-kulrang; yorug‘lik konusi va bolg‘acha dastasi aniq."),
        card("03", "indigo", "Shivir", "Me’yorda shivir 6 metr masofadan eshitiladi.")],
       "Quloqni tekshirish shikoyat va anamnezdan boshlanadi: quloq og'rig'i, quloqdan ajralma, eshitish pasayishi, quloqda shovqin, bosh aylanishi, ototoksik dorilar va shovqinli ish. Keyin quloq suprasi, quloq oldi va orqasi ko'riladi, tragusga bosiladi. Otoskopiyada normal nog'ora parda sadafsimon-kulrang, yorug'lik konusi va bolg'acha dastasi aniq ko'rinadi. Shivirlab so'zlashda sog'lom quloq shivirni olti metr masofadan eshitadi.",
       badge="TEKSHIRISH USULLARI", mode="normal", caption="Normal nog‘ora parda"),
    sd(3, "Kamerton sinamalari va audiometriya", "Konduktiv va neyrosensor pasayishni ajratish", "audiogram",
       [card("Rinne", "cyan", "Havo va suyak", "Me’yorda havo uzoqroq eshitiladi (+); konduktivda suyak uzoqroq (–)."),
        card("Veber", "blue", "Lateralizatsiya", "Konduktivda kasal quloqqa, neyrosensorda sog‘lom quloqqa."),
        card("0–25 dB", "indigo", "Audiometriya", "Eshitish chegarasi me’yorda 25 desibelgacha.")],
       "Rinne sinamasi havo va suyak o'tkazuvchanligini solishtiradi. Me'yorda havo orqali tovush uzoqroq eshitiladi, bu musbat Rinne. Konduktiv eshitish pasayishida suyak orqali uzoqroq eshitiladi, bu manfiy Rinne. Veber sinamasida kamerton bosh tepasiga qo'yiladi: konduktiv pasayishda tovush kasal quloqqa, neyrosensorda esa sog'lom quloqqa yo'naladi. Tonal audiometriyada me'yoriy eshitish chegarasi nol dan yigirma besh desibelgacha.",
       badge="KAMERTON VA AUDIOMETRIYA", mode="conductive"),
    sd(4, "Tashqi quloq kasalliklari", "Oltingugurt tiqini, furunkul, otomikoz", "outer_ear",
       [card("Tiqin", "cyan", "Oltingugurt tiqini", "Quloq bitishi; avval yumshatiladi, parda butun bo‘lsa yuviladi."),
        card("Furunkul", "amber", "Tashqi quloq furunkuli", "Chaynash va tragusga bosishda kuchli og‘riq; siqish taqiqlanadi."),
        card("Zamburug‘", "indigo", "Otomikoz", "Qichish va kulrang-qora pardalar; zamburug‘ga qarshi davo.")],
       "Tashqi quloq kasalliklariga oltingugurt tiqini, tashqi eshituv yo'li furunkuli va otomikoz kiradi. Oltingugurt tiqinida quloq bitadi va eshitish pasayadi. Davosi: avval tiqin yumshatiladi, so'ng nog'ora parda butun bo'lsa, iliq eritma bilan yuviladi. Furunkulda chaynash va tragusga bosishda kuchli og'riq bo'ladi, uni siqish mumkin emas. Otomikoz zamburug'li shikastlanish bo'lib, qichish va kulrang-qora pardalar bilan kechadi.",
       badge="TASHQI QULOQ"),
    sm(5, "O‘tkir o‘rta otit va mastoidit", "Uch bosqich va asoratlar", "tympanic",
       [{"value": "3", "label": "Bosqich: kataral, yiringli, reparativ", "accent": "blue"}, {"value": "2–3 hafta", "label": "Reparativ bosqichgacha davomiylik", "accent": "cyan"}],
       [card("Kataral", "amber", "Kuchli og‘riq, isitma", "Parda giperemik va bo‘rtgan; kechasi og‘riq kuchayadi."),
        card("Teshik", "blue", "Perforatsiya va yiring", "Yiring chiqqach og‘riq va isitma keskin pasayadi.")],
       "O'tkir o'rta otit uch bosqichda kechadi. Birinchi kataral bosqichda kechasi kuchayuvchi pulsatsion og'riq, isitma va eshitish pasayishi kuzatiladi, parda qizargan va bo'rtgan. Ikkinchi bosqichda parda teshilib, quloqdan yiring oqadi, og'riq va isitma kamayadi. Uchinchi reparativ bosqichda teshik bitadi va eshitish tiklanadi. Quloq orqasida og'riq va shish mastoiditni bildiradi va shoshilinch shifokor ko'rigini talab qiladi.",
       badge="O‘RTA QULOQ", mode="otitis", caption="Kataral bosqich: giperemiya"),
    pipe(6, "ESHITISH DARAJALARI", "Eshitish pasayishi darajalari", "Tonal audiometriya natijalari bo‘yicha tasnif",
         [("Me’yor", "0–25 dB"), ("I daraja", "26–40 dB"), ("II daraja", "41–55 dB"), ("III daraja", "56–70 dB"), ("IV daraja", "71–90 dB, karlik > 91")],
         [("Konduktiv pasayish", "Tashqi va o‘rta quloq: tiqin, perforatsiya, otit, otoskleroz. Rinne manfiy, Veber kasal quloqqa."),
          ("Neyrosensor pasayish", "Chig‘anoq va VIII nerv: shovqin, ototoksik dori, Menyer, presbiakuziya. Veber sog‘lom quloqqa; eshitish apparati va koxlear implant.")],
         "Eshitish pasayishi darajasi tonal audiometriyada aniqlanadi. Me'yorda chegara yigirma besh desibelgacha. Birinchi darajada yigirma olti dan qirq desibelgacha, ikkinchi darajada qirq bir dan ellik besh desibelgacha, uchinchi darajada ellik olti dan yetmish desibelgacha, to'rtinchi darajada yetmish bir dan to'qson desibelgacha, to'qson bir desibeldan yuqorisi karlik hisoblanadi. Konduktiv pasayishda tovush o'tkazish buziladi, neyrosensorda tovushni qabul qilish. Og'ir hollarda eshitish apparati yoki koxlear implant qo'llanadi."),
    clin(7, "Hamshira uchun muhim qoidalar", "Quloq kasalliklarida xavfsiz muolaja",
         [("alert", "rose", "OGOHLANTIRISH", "Quloqdan qon yoki likvor", "Bosh jarohatidan keyin quloqdan qon yoki tiniq suyuqlik oqsa, yuvish va tomchi QAT’IYAN taqiqlanadi; steril salfetka va shifokor.", "Bosh suyagi asosi sinishi mumkin"),
          ("shield", "amber", "PERFORATSIYA", "Teshilgan pardada yuvish mumkin emas", "Nog‘ora parda teshigi bo‘lsa, quloqni yuvmang va spirtli tomchi tomizmang.", "Infeksiya o‘rta quloqqa o‘tadi"),
          ("alert", "cyan", "ASORAT", "Otitda bosh og‘rig‘i va qusish", "Kuchli bosh og‘rig‘i, qusish, ensa qattiqligi yoki yuz asimmetriyasi — meningit va yuz nervi parezi belgisi.", "Darhol shifokor")],
         "Hamshira uchun uchta muhim qoida. Birinchi, bosh jarohatidan keyin quloqdan qon yoki tiniq suyuqlik oqsa, quloqni yuvish va tomchi tomizish qat'iyan taqiqlanadi, steril salfetka qo'yib shifokorni chaqiring. Ikkinchi, nog'ora pardada teshik bo'lsa, quloqni yuvmang. Uchinchi, otit fonida kuchli bosh og'rig'i, qusish yoki yuz asimmetriyasi paydo bo'lsa, bu og'ir asorat belgisi, darhol shifokorga murojaat qiling."),
    outro(8, ["Rinne va Veber konduktiv va neyrosensor pasayishni ajratadi", "O‘tkir o‘rta otit 3 bosqichda kechadi; mastoidit shoshilinch holat", "Eshitish darajasi audiometriyada: 25 dB gacha me’yor, 91 dB dan yuqori karlik"],
          1, "Eshitish o‘tkirligini kamertonlar va audiometriya yordamida aniqlash usullari", "Baholash: test savollari, muammoli vaziyatli masalalar yechish.",
          "Xulosa. Rinne va Veber sinamalari konduktiv va neyrosensor eshitish pasayishini ajratadi. O'tkir o'rta otit uch bosqichda kechadi, quloq orqasidagi shish esa mastoidit belgisi bo'lib, shoshilinch yordam talab qiladi. Eshitish chegarasi yigirma besh desibelgacha me'yor, to'qson bir desibeldan yuqori karlik hisoblanadi. Mustaqil ta'lim: eshitish o'tkirligini kamertonlar va audiometriya yordamida aniqlash usullarini o'rganing."),
])

# =========================================================== N-4
write("n4", "N-4", "Nazariy", 2, "Burun va yondosh bo‘shliqlar", "Burunning tuzilishi, yondosh bo‘shliqlar va fiziologik vazifalari", [
    hero("N-4", "Nazariy", "Burun va yondosh bo‘shliqlar", "Anatomiya, qon bilan ta’minlanish va fiziologik funksiyalar", ["Tashqi burun", "Chig‘anoqlar", "4 juft sinus", "Kisselbax"], "nose_hero",
         "Assalomu alaykum! Bugungi darsda burun va uning yondosh bo'shliqlarining tuzilishi va vazifalarini o'rganamiz. Tashqi burun, burun to'sig'i, chig'anoqlar va burun yo'llari, to'rt juft yondosh bo'shliq, qon bilan ta'minlanish, Kisselbax sohasi hamda burunning nafas olish, himoya, hid bilish va rezonator funksiyalari haqida gaplashamiz.",
         ["Burun + sinuslar", "Anatomiya"]),
    sd(2, "Burun yondosh bo‘shliqlari", "To‘rt juft havo bo‘shlig‘i", "nose_sinus",
       [card("01", "cyan", "Gaymor (yuqori jag‘)", "Eng katta; teshigi yuqorida, shuning uchun yiring chiqishi qiyin."),
        card("02", "blue", "Peshona va g‘alvirsimon", "Peshona sinusi ko‘z usti yoyi ortida; g‘alvirsimon katakchalar ko‘z kosasi yonida."),
        card("03", "indigo", "Ponasimon bo‘shliq", "Yonida ko‘rish nervi, uyqu arteriyasi va gipofiz joylashgan.")],
       "Burun yondosh bo'shliqlari to'rt juft: yuqori jag' yoki gaymor, peshona, g'alvirsimon va ponasimon bo'shliqlar. Gaymor bo'shlig'i eng katta, uning teshigi yuqorida joylashgani uchun yiring chiqishi qiyin. Yuqori katta oziq tishlarning ildizlari gaymor tubiga yaqin, shuning uchun tish infeksiyasi sinusitga olib kelishi mumkin. Peshona bo'shlig'i ko'z usti yoyi ortida, g'alvirsimon katakchalar esa ko'z kosasi yonida joylashgan. Ponasimon bo'shliq yonida ko'rish nervi va uyqu arteriyasi bor.",
       badge="YONDOSH BO‘SHLIQLAR"),
    sd(3, "Chig‘anoqlar va burun yo‘llari", "Har bir yo‘lga nima ochiladi", "concept_map",
       [card("Pastki", "cyan", "Pastki burun yo‘li", "Ko‘z yoshi-burun kanali ochiladi."),
        card("O‘rta", "blue", "O‘rta burun yo‘li", "Gaymor, peshona va old g‘alvirsimon katakchalar — osteomeatal kompleks."),
        card("Yuqori", "indigo", "Yuqori burun yo‘li", "Orqa g‘alvirsimon katakchalar ochiladi; hid sohasi shu yerda.")],
       "Burun bo'shlig'ining yon devorida uchta chig'anoq bor: pastki, o'rta va yuqori. Ular ostida burun yo'llari joylashgan. Pastki yo'lga ko'z yoshi burun kanali ochiladi. O'rta yo'lga gaymor, peshona bo'shliqlari va old g'alvirsimon katakchalar ochiladi, bu soha osteomeatal kompleks deyiladi va sinusitlarda juda muhim. Yuqori yo'lga orqa g'alvirsimon katakchalar ochiladi, yuqorida hid bilish sohasi joylashgan.",
       badge="CHIG‘ANOQ VA YO‘LLAR", center="Burun yo‘llari",
       nodes=nodes(("Pastki yo‘l", "ko‘z yoshi kanali"), ("O‘rta yo‘l", "gaymor, peshona"), ("Yuqori yo‘l", "orqa g‘alvirsimon"), ("Umumiy yo‘l", "to‘siq oralig‘i"), ("Hid sohasi", "yuqori chig‘anoq"))),
    sd(4, "Qon bilan ta’minlanish va Kisselbax", "Epistaksisning eng ko‘p manbai", "nose_septum",
       [card("90%", "amber", "Kisselbax sohasi", "To‘siqning old-pastki qismi: qon ketishlarning taxminan 90 foizi shu yerdan."),
        card("Orqa", "blue", "Vudruf chigali", "Orqa qon ketish og‘irroq; tomoqqa oqib tushadi."),
        card("Tomir", "indigo", "Ikki arteriya tizimi", "Tashqi va ichki uyqu arteriyalari tarmoqlari anastomoz hosil qiladi.")],
       "Burun ikki arteriya tizimidan qon oladi: tashqi uyqu arteriyasidan sfenopalatina arteriya orqali, ichki uyqu arteriyasidan esa g'alvirsimon arteriyalar orqali. Burun to'sig'ining old pastki qismida bu tomirlar zich chigal hosil qiladi, uni Kisselbax sohasi deyiladi. Burundan qon ketishlarning taxminan to'qson foizi shu sohadan boshlanadi. Orqa qon ketish Vudruf chigalidan bo'lib, og'irroq kechadi va ko'pincha keksalarda uchraydi.",
       badge="QON BILAN TA’MINLASH"),
    sm(5, "Burunning fiziologik vazifalari", "Nafas, himoya, hid va rezonator", "nose_sinus",
       [{"value": "32–34°", "label": "Havo burunda shu haroratgacha isiydi", "accent": "cyan"}, {"value": "70–80%", "label": "Namlik darajasigacha namlanadi", "accent": "blue"}],
       [card("Himoya", "cyan", "Mukotsiliar klirens", "Kiprikchalar shilliqni choana tomon suradi, chang va mikroblar tozalanadi."),
        card("Hid", "amber", "Hid va rezonans", "Hid retseptorlari yuqori yo‘lda; sinuslar ovoz tembrini hosil qiladi.")],
       "Burunning to'rt asosiy vazifasi bor. Nafas olish vazifasida havo burun orqali o'tadi. Himoya vazifasida havo o'ttiz ikki, o'ttiz to'rt darajagacha isiydi, yetmish, sakson foizgacha namlanadi va chang bilan mikroblardan tozalanadi. Kiprikchali epiteliy shilliqni choana tomon suradi, bu mukotsiliar klirens. Hid bilish retseptorlari yuqori burun yo'lida joylashgan. Rezonator vazifasida burun va sinuslar ovoz tembrini hosil qiladi.",
       badge="FIZIOLOGIYA"),
    pipe(6, "HAVO YO‘LI", "Havo burun orqali qanday o‘tadi", "Nafas olishdan halqumgacha besh bosqich",
         [("Burun dahlizi", "Qillar chang tutadi"), ("Chig‘anoqlar", "Isitish va namlash"), ("Kiprikchali epiteliy", "Shilliq bilan tozalash"), ("Hid sohasi", "Yuqori yo‘lda retseptorlar"), ("Choana", "Halqumga o‘tish")],
         [("Tekshirish usullari", "Old rinoskopiya burun ko‘zgusi bilan; orqa rinoskopiya va endoskopiya choana va burun-halqumni, KT esa sinuslarni aniq ko‘rsatadi."),
          ("Rinomanometriya", "Burun nafasi qarshiligini o‘lchaydi; olfaktometriya hid bilishni baholaydi.")],
         "Havo burunga kirganda avval burun dahlizidagi qillar yirik changni tutadi. Chig'anoqlarda havo isiydi va namlanadi, kiprikchali epiteliy shilliq bilan mikroblar va changni tozalaydi. Yuqori yo'lda hid retseptorlari hidni qabul qiladi, so'ngra havo choana orqali halqumga o'tadi. Burunni tekshirishda old rinoskopiya burun ko'zgusi bilan o'tkaziladi, orqa rinoskopiya va endoskopiya choanalarni, kompyuter tomografiyasi esa sinuslarni aniq ko'rsatadi."),
    clin(7, "Hamshira uchun muhim nuqtalar", "Burun anatomiyasidan klinik xulosalar",
         [("bleed", "rose", "KISSELBAX", "Epistaksisda qanotlarni bosing", "Burun qanotlarini to‘siqqa 10–15 daqiqa bosing, boshni OLDINGA egdiring.", "Boshni orqaga tashlamang"),
          ("alert", "rose", "XAVFLI UCHBURCHAK", "Furunkulni siqmang", "Yuz venalarida klapan yo‘q va ular kavernoz sinus bilan bog‘langan: siqish tromboz va sepsisga olib keladi.", "Isitma + ko‘z shishi — shoshilinch"),
          ("drop", "amber", "BOLALAR", "Burun yo‘llari tor", "Chaqaloqda burun bitishi emishni qiyinlashtiradi; izotonik eritma va yumshoq tozalash.", "Vazokonstriktor faqat shifokor buyrug‘i bilan")],
         "Burun anatomiyasi hamshira uchun amaliy ahamiyatga ega. Burundan qon ketganda burun qanotlari o'n besh daqiqa bosiladi va bosh oldinga egiladi, chunki qon ko'pincha Kisselbax sohasidan keladi. Burun furunkulini hech qachon siqmang, chunki infeksiya venalar orqali kavernoz sinusga o'tishi mumkin. Chaqaloqlarda burun yo'llari tor, burun bitishi emishni qiyinlashtiradi, shuning uchun burunni izotonik eritma bilan yumshatib, ehtiyotkorlik bilan tozalang."),
    outro(8, ["4 juft yondosh bo‘shliq: gaymor, peshona, g‘alvirsimon, ponasimon", "O‘rta burun yo‘li — osteomeatal kompleks; Kisselbax — qon ketishning 90% i", "Burun havoni isitadi, namlaydi, tozalaydi; hid va ovoz rezonansini ta’minlaydi"],
          1, "Burun bo‘shlig‘ining himoya, nafas olish va hid bilish funksiyalarining ahamiyati", "Baholash: og‘zaki so‘rov, klaster va «Bumerang» interfaol usuli.",
          "Xulosa. Burunda to'rt juft yondosh bo'shliq bor. O'rta burun yo'li osteomeatal kompleks hisoblanadi. Kisselbax sohasi burundan qon ketishlarning to'qson foizi manbaidir. Burun havoni isitadi, namlaydi va tozalaydi, hid va ovoz rezonansini ta'minlaydi. Mustaqil ta'lim sifatida burun bo'shlig'ining himoya, nafas olish va hid bilish funksiyalari ahamiyatini yozing."),
])

# =========================================================== N-5
write("n5", "N-5", "Nazariy", 2, "Rinitlar: o‘tkir va surunkali", "Sabablari, klinik belgilari, tekshirish va davolash", [
    hero("N-5", "Nazariy", "O‘tkir va surunkali rinitlar", "Burun shilliq qavati yallig‘lanishining sabablari, belgilari va davosi", ["O‘tkir rinit", "Surunkali", "Allergik", "Profilaktika"], "nose_hero",
         "Assalomu alaykum! Bugun burun kasalliklarining eng ko'p uchraydigani, rinitlar haqida gaplashamiz. O'tkir rinitning uch bosqichi, surunkali kataral, gipertrofik va atrofik rinitlar, allergik va vazomotor rinitlar, medikamentoz rinit hamda tekshirish va davolash usullari bilan tanishamiz.",
         ["Tumov va uning turlari", "Davolash"]),
    sd(2, "Rinit tasnifi", "Sabablariga va kechishiga ko‘ra", "concept_map",
       [card("01", "cyan", "O‘tkir rinit", "Ko‘pincha virusli infeksiya belgisi; 7–10 kun davom etadi."),
        card("02", "blue", "Surunkali turlar", "Kataral, gipertrofik, atrofik; chekish, chang, adenoid sabab bo‘ladi."),
        card("03", "indigo", "Allergik va vazomotor", "Allergen yoki vegetativ buzilish tufayli; ajralma suvsimon.")],
       "Rinit burun shilliq qavatining yallig'lanishi, ya'ni tumovdir. Kechishiga ko'ra o'tkir va surunkali rinitlar farqlanadi. Sababiga ko'ra infeksion, allergik, vazomotor, medikamentoz va kasbiy rinitlar bo'ladi. Surunkali rinitning kataral, gipertrofik va atrofik turlari bor. O'tkir rinit ko'pincha virusli infeksiya belgisi bo'lib, burun nafasini buzadi, hid bilishni pasaytiradi, bosh og'rig'i va uyqu buzilishiga olib keladi.",
       badge="TASNIF", center="Rinit",
       nodes=nodes(("O‘tkir", "virusli, 7–10 kun"), ("Kataral", "surunkali"), ("Gipertrofik", "chig‘anoq kattalashgan"), ("Atrofik", "ozena"), ("Allergik", "IgE, aksirish"), ("Vazomotor", "neyrovegetativ"))),
    sd(3, "O‘tkir rinitning uch bosqichi", "Quruq, seroz va shilliq-yiringli", "timeline",
       [card("1", "amber", "Quruq bosqich", "Qichish, quruqlik, aksirish, bosh og‘irligi — 1–2 kun."),
        card("2", "blue", "Seroz ajralma", "Ko‘p suvsimon ajralma, burun bitishi, hid yo‘qoladi — 2–3 kun."),
        card("3", "cyan", "Shilliq-yiringli", "Quyuq sarg‘ish ajralma, nafas tiklanadi — 4–10 kun.")],
       "O'tkir rinit uch bosqichda kechadi. Birinchi bosqich quruq: burunda qichish, quruqlik, aksirish va bosh og'irligi, bir ikki kun davom etadi. Ikkinchi bosqichda ko'p suvsimon ajralma, burun bitishi va hid bilishning yo'qolishi kuzatiladi. Uchinchi bosqichda ajralma quyuqlashadi, sarg'ish yashil tusga kiradi, burun nafasi tiklanadi. Kasallik umumiy hisobda yetti o'n kun davom etadi. Chaqaloqlarda rinit og'ir kechadi, chunki ular burun orqali nafas oladi va emishi qiyinlashadi.",
       badge="O‘TKIR RINIT",
       nodes=nodes(("1-bosqich", "Quruq, qichish, aksirish"), ("2-bosqich", "Ko‘p seroz ajralma"), ("3-bosqich", "Shilliq-yiringli"), ("Sog‘ayish", "7–10 kun"))),
    sd(4, "Surunkali kataral, gipertrofik va atrofik rinit", "Doimiy burun bitishidan quruqlikkacha", "nose_sinus",
       [card("Kataral", "cyan", "Surunkali kataral", "O‘zgarib turuvchi burun bitishi va shilliq ajralma."),
        card("Gipertrofik", "amber", "Chig‘anoq kattalashgan", "Doimiy bitish; samarasiz bo‘lsa vazotomiya yoki lazer."),
        card("Atrofik", "rose", "Atrofik va ozena", "Quruqlik, qobiqlar, hidning yo‘qolishi; vazokonstriktor mumkin emas.")],
       "Surunkali kataral rinitda burun nafasi o'zgarib turadi, shilliq ajralma bo'ladi. Gipertrofik rinitda pastki chig'anoq kattalashib, burun nafasi doimiy qiyin bo'ladi; konservativ davo samarasiz bo'lsa vazotomiya, lazer yoki radiochastotali koagulyatsiya qo'llanadi. Atrofik rinitda shilliq qavat yupqalashadi, burun quruq, qobiqlar hosil bo'ladi va hid yo'qoladi. Ozena atrofik rinitning og'ir turi, uni yoqimsiz hid va kengaygan burun bo'shlig'i bilan farqlaymiz. Atrofik rinitda vazokonstriktor tomchilar qo'llanmaydi.",
       badge="SURUNKALI RINITLAR"),
    sd(5, "Allergik va vazomotor rinit", "Aksirish, qichish va suvsimon ajralma", "concept_map",
       [card("IgE", "cyan", "Allergik rinit", "Allergen ta’sirida; ajralmada eozinofillar topiladi."),
        card("ARIA", "blue", "Tasnif", "Intermittirlovchi yoki persistlovchi; yengil yoki o‘rtacha-og‘ir."),
        card("Davo", "amber", "Birinchi qator", "Allergenni bartaraf etish va intranazal kortikosteroid.")],
       "Allergik rinit allergen ta'sirida rivojlanadi: chang, gul changi, uy kanalari, hayvon junlari. Bemorda aksirish xurujlari, burun va ko'zlar qichishi, ko'p suvsimon ajralma va burun bitishi kuzatiladi, ajralmada eozinofillar ko'payadi. Tasnif ARIA bo'yicha: intermittirlovchi va persistlovchi, yengil va o'rtacha og'ir. Davolashning birinchi qatori allergenni bartaraf etish va intranazal kortikosteroidlar. Vazomotor rinitda allergik sinamalar manfiy, sababi vegetativ boshqaruv buzilishi.",
       badge="ALLERGIK RINIT", center="Allergik rinit",
       nodes=nodes(("Aksirish", "xurujlar"), ("Qichish", "burun va ko‘z"), ("Suvsimon ajralma", "ko‘p"), ("Burun bitishi", "doimiy yoki navbat"), ("Eozinofillar", "ajralmada"), ("ASIT", "immunoterapiya"))),
    pipe(6, "DAVOLASH", "Rinitni davolash bosqichlari", "Sababni bartaraf etishdan immunoterapiyagacha",
         [("Sababni bartaraf", "Allergen, chang, tutun"), ("Burunni yuvish", "Izotonik eritma"), ("Steroid purkagich", "Intranazal"), ("Antigistamin", "Allergik rinitda"), ("Immunoterapiya", "ASIT")],
         [("Vazokonstriktor — 5–7 kun", "Uzoq qo‘llash medikamentoz rinitga, qaramlik va «qaytish» shishiga olib keladi; chaqaloqda faqat shifokor buyrug‘i bilan."),
          ("Medikamentoz rinit", "Vazokonstriktorni asta-sekin to‘xtatish, intranazal steroid va burunni yuvish bilan davolanadi.")],
         "Rinitni davolash sababni bartaraf etishdan boshlanadi. Burunni izotonik eritma bilan yuvish shilliq qavatni tozalaydi. Intranazal kortikosteroidlar allergik va vazomotor rinitning asosiy davosi, antigistaminlar allergik belgilarni kamaytiradi, allergenga xos immunoterapiya esa uzoq muddatli samara beradi. Tomir toraytiruvchi tomchilar besh yetti kundan ortiq qo'llanmaydi, aks holda medikamentoz rinit rivojlanadi va bemor tomchisiz nafas ololmay qoladi."),
    clin(7, "Hamshira uchun muhim qoidalar", "Rinitli bemorni parvarishlash",
         [("drop", "amber", "FARMAKOPARVARISH", "Tomchi muddati 5–7 kun", "Ksilometazolin va oksimetazolinni 7 kundan ortiq uzluksiz qo‘llash medikamentoz rinitga olib keladi.", "Qaramlik xavfi"),
          ("hand", "cyan", "TEXNIKA", "Tomchi tomizish", "Burunni tozalang, boshni tomizilayotgan tomonga egib tomizing va 1–2 daqiqa shu holatda qoldiring.", "Pipetka shilliq qavatga tegmasin"),
          ("alert", "rose", "CHAQALOQLAR", "Burun bitishi — xavfli", "Chaqaloq burun orqali nafas oladi: emizishdan oldin burunni izotonik eritma bilan yumshatib tozalang.", "Shifokor buyrug‘isiz vazokonstriktor yo‘q")],
         "Rinitli bemorni parvarishlashda uchta qoida. Birinchi, tomir toraytiruvchi tomchilarni besh yetti kundan ortiq uzluksiz qo'llash medikamentoz rinitga olib keladi. Ikkinchi, tomchi tomizishdan oldin burunni tozalang, boshni tomizilayotgan tomonga biroz egib tomizing va bir ikki daqiqa shu holatda qoldiring. Uchinchi, chaqaloqlarda burun bitishi xavfli: emizishdan oldin burunni izotonik eritma bilan yumshatib tozalang va vazokonstriktorni faqat shifokor buyrug'i bilan bering."),
    outro(8, ["O‘tkir rinit 3 bosqichda kechadi va 7–10 kun davom etadi", "Allergik rinit: aksirish, qichish, suvsimon ajralma; birinchi qator — allergenni bartaraf etish va intranazal steroid", "Vazokonstriktor 5–7 kundan oshmasin — medikamentoz rinit xavfi"],
          1, "Vazomotor va allergik rinitlarning zamonaviy profilaktikasi va parvarishi", "Baholash: klinik masalalar tahlili, qisqa yozma nazorat.",
          "Xulosa. O'tkir rinit uch bosqichda kechadi va yetti o'n kun davom etadi. Allergik rinitda aksirish, qichish va suvsimon ajralma bo'ladi, davoning birinchi qatori allergenni bartaraf etish va intranazal steroiddir. Vazokonstriktorlar besh yetti kundan oshmasligi kerak, aks holda medikamentoz rinit rivojlanadi. Mustaqil ta'lim: vazomotor va allergik rinitlarning zamonaviy profilaktikasi va parvarishi haqida tayyorlaning."),
])

# =========================================================== N-6
write("n6", "N-6", "Nazariy", 2, "Halqum anatomiyasi va LOR asboblari", "Halqum bo‘limlari, limfadenoid halqa, faringoskopiya va uskunalar", [
    hero("N-6", "Nazariy", "Halqumning tuzilishi va vazifalari", "Uch bo‘lim, limfadenoid halqa, tekshirish usullari va LOR asboblari", ["Halqum bo‘limlari", "6 murtak", "Faringoskopiya", "LOR asboblari"], "throat_hero",
         "Assalomu alaykum! Bugungi dars halqumga bag'ishlanadi. Halqumning uchta bo'limi, devor qatlamlari, Pirogov Valdeyer limfadenoid halqasi va tanglay murtaklari, halqum atrofi bo'shliqlari, fiziologik vazifalari, faringoskopiya texnikasi hamda zamonaviy LOR asbob uskunalari va ularni sterilizatsiya qilish haqida gaplashamiz.",
         ["Halqum", "Asboblar"]),
    sd(2, "Halqumning uch bo‘limi", "Burun-halqum, og‘iz-halqum, hiqildoq-halqum", "pharynx",
       [card("01", "cyan", "Burun-halqum", "Choanadan yumshoq tanglaygacha; adenoid va Yevstaxiy nayi teshiklari."),
        card("02", "indigo", "Og‘iz-halqum", "Yumshoq tanglaydan hiqildoq usti suyagigacha; tanglay murtaklari."),
        card("03", "amber", "Hiqildoq-halqum", "Qizilo‘ngachgacha; noksimon cho‘ntaklarda yot jismlar qoladi.")],
       "Halqum o'n ikki o'n to'rt santimetr uzunlikdagi mushak fibroz naycha bo'lib, bosh suyagi asosidan oltinchi bo'yin umurtqasigacha davom etadi va qizilo'ngachga o'tadi. U uch bo'limga bo'linadi. Burun halqum choanadan yumshoq tanglaygacha, unda adenoid va Yevstaxiy nayi teshiklari joylashgan. Og'iz halqum yumshoq tanglaydan hiqildoq usti suyagigacha, unda tanglay murtaklari bor. Hiqildoq halqum qizilo'ngachgacha, uning noksimon cho'ntaklarida yot jismlar qolib ketadi.",
       badge="HALQUM BO‘LIMLARI"),
    sd(3, "Pirogov–Valdeyer limfadenoid halqasi", "Olti murtak — immun himoya darvozasi", "concept_map",
       [card("6", "cyan", "Olti murtak", "2 tanglay, 2 nay, 1 halqum (adenoid) va 1 til murtagi."),
        card("IgA", "blue", "Immun himoya", "Limfotsitlar va antitanalar ishlab chiqariladi, ayniqsa bolalikda."),
        card("Xavf", "amber", "Surunkali o‘choq", "Surunkali yallig‘lanishda murtaklar infeksiya o‘chog‘iga aylanadi.")],
       "Halqumning kirish qismida limfoid to'qimadan iborat Pirogov Valdeyer limfadenoid halqasi joylashgan. U olti murtakdan iborat: ikkita tanglay murtagi, ikkita nay murtagi, bitta halqum yoki adenoid murtagi va bitta til murtagi. Halqa kirib kelayotgan infeksiya va allergenlar bilan birinchi uchrashadi, immunitetning shakllanishida, ayniqsa bolalarda, muhim rol o'ynaydi. Surunkali yallig'lanishda esa murtaklar infeksiya o'chog'iga aylanishi mumkin.",
       badge="LIMFADENOID HALQA", center="Pirogov–Valdeyer halqasi",
       nodes=nodes(("Tanglay", "2 ta"), ("Nay", "2 ta"), ("Halqum", "1 ta, adenoid"), ("Til", "1 ta"), ("Immun himoya", "IgA, limfotsit"), ("Surunkali o‘choq", "tonzillit"))),
    sd(4, "Tanglay murtagi tuzilishi", "Kriptalar, kapsula va qon ta’minoti", "tonsils",
       [card("10–20", "cyan", "Kripta (lakuna)", "Chuqur tarmoqlangan; oziq qoldiqlari va mikroblar to‘planadi."),
        card("I–III", "blue", "Murtak kattaligi", "Yoylar va o‘rta chiziq oralig‘iga nisbatan uch darajada baholanadi."),
        card("IX", "indigo", "Innervatsiya", "Til-halqum nervi; og‘riq quloqqa tarqalishi mumkin.")],
       "Tanglay murtagi tanglay yoylari orasidagi chuqurchada joylashgan bodom shaklidagi limfoid a'zo. Uning yuzasida o'n yigirmata kripta bor, ular chuqur tarmoqlangan, shuning uchun oziq qoldiqlari va mikroblar to'planadi. Murtak kapsula bilan o'ralgan, qon bilan yuz arteriyasi tarmoqlaridan ta'minlanadi, shilliq qavati til halqum nervi bilan innervatsiya qilinadi. Murtaklar kattaligi uch darajada baholanadi.",
       badge="TANGLAY MURTAGI", mode="normal", caption="Normal murtaklar"),
    sm(5, "Halqumning fiziologik funksiyalari", "Yutish, nafas, himoya, nutq va eshitish", "pharynx",
       [{"value": "5", "label": "Asosiy funksiya", "accent": "cyan"}, {"value": "3", "label": "Yutish fazasi: og‘iz, halqum, qizilo‘ngach", "accent": "blue"}],
       [card("Yutish", "cyan", "Aspiratsiyadan himoya", "Yumshoq tanglay burun-halqumni, hiqildoq usti hiqildoqni yopadi."),
        card("Immun", "amber", "Murtaklar", "Himoya, rezonans va Yevstaxiy nayi orqali quloq ventilyatsiyasi.")],
       "Halqumning beshta vazifasi bor: yutish, nafas olish, himoya, nutq rezonatori va eshitish. Yutish uch fazada o'tadi: og'iz, halqum va qizilo'ngach fazalari. Halqum fazasida yumshoq tanglay burun halqumni, hiqildoq usti esa hiqildoqni yopadi, shuning uchun ovqat nafas yo'liga tushmaydi. Murtaklar immun himoyani ta'minlaydi, Yevstaxiy nayi orqali esa o'rta quloq havo bilan ta'minlanadi.",
       badge="FIZIOLOGIYA"),
    pipe(6, "FARINGOSKOPIYA", "Faringoskopiya bosqichlari", "Og‘iz-halqumni to‘g‘ri ko‘rish algoritmi",
         [("Tayyorgarlik", "Qo‘l yuvish, yoritish"), ("Tushuntirish", "Bemor og‘zini ochadi"), ("Shpatel", "Tilning oldingi 2/3"), ("«A-a-a»", "Tanglay ko‘tariladi"), ("Baholash", "Murtak, yoy, orqa devor")],
         [("Asosiy xato", "Shpatelni til ildiziga tegizish qayt qilish refleksini qo‘zg‘atadi va ko‘rishni imkonsiz qiladi."),
          ("Asboblar", "Peshona reflektori, shpatel, halqum ko‘zgusi, endoskop; har bemordan keyin dezinfeksiya, yuvish va sterilizatsiya.")],
         "Faringoskopiya bosqichma bosqich o'tkaziladi. Avval qo'llar yuviladi va yoritish sozlanadi, bemorga muolaja tushuntiriladi, u og'zini keng ochadi. Shpatel tilning oldingi uchdan ikki qismiga yumshoq bosiladi, til ildiziga tegmaslik kerak, aks holda qayt qilish refleksi paydo bo'ladi. Bemor a deb tovush chiqaradi, yumshoq tanglay ko'tariladi va murtaklar, yoylar va halqum orqa devori baholanadi. Asboblar har bir bemordan keyin dezinfeksiya, yuvish va sterilizatsiyadan o'tkaziladi."),
    clin(7, "Hamshira uchun muhim qoidalar", "Halqumni tekshirishda xavfsizlik",
         [("check", "cyan", "FARINGOSKOPIYA", "Shpatelni to‘g‘ri qo‘yish", "Tilning oldingi 2/3 qismiga yumshoq bosing; bemor burun orqali xotirjam nafas olsin.", "Til ildiziga tegmang"),
          ("shield", "rose", "INFEKSIYA NAZORATI", "Bir martalik shpatel", "Har bir bemor uchun alohida shpatel; qayta ishlatiladigan asboblar dezinfeksiya va sterilizatsiya qilinadi.", "Qo‘lqop va niqob kiying"),
          ("alert", "amber", "DIFTERIYA XUSHYORLIGI", "Karash — bakteriologik surtma", "Murtaklarda karash bo‘lsa, antibiotikdan oldin burun va tomoqdan surtma oling.", "Shifokorga xabar bering")],
         "Halqumni tekshirishda uchta muhim qoida. Birinchisi, shpatelni tilning oldingi qismiga yumshoq qo'ying, til ildiziga tegmang. Ikkinchisi, har bir bemor uchun alohida shpatel ishlating, asboblarni dezinfeksiya va sterilizatsiya qiling, qo'lqop va niqob kiying. Uchinchisi, murtaklarda karash aniqlansa, difteriyani istisno qilish uchun antibiotik boshlashdan oldin burun va tomoqdan bakteriologik surtma oling va shifokorga xabar bering."),
    outro(8, ["Halqum 3 bo‘lim: burun-, og‘iz- va hiqildoq-halqum; uzunligi 12–14 sm", "Limfadenoid halqa 6 murtakdan iborat: 2 tanglay, 2 nay, 1 halqum, 1 til", "Faringoskopiyada shpatel tilning oldingi 2/3 qismiga qo‘yiladi"],
          1, "Halqumning limfadenoid halqasi (Pirogov–Valdeyer halqasi) va uning immunologik ahamiyati", "Baholash: savol-javob, LOR asboblarini nomlash va vazifasini izohlash.",
          "Xulosa. Halqum uch bo'limdan iborat va uzunligi o'n ikki o'n to'rt santimetr. Limfadenoid halqa oltita murtakdan tashkil topgan: ikkita tanglay, ikkita nay, bitta halqum va bitta til murtagi. Faringoskopiyada shpatel tilning oldingi uchdan ikki qismiga qo'yiladi. Mustaqil ta'lim: Pirogov Valdeyer halqasi va uning immunologik ahamiyati haqida axborot tayyorlang."),
])

# =========================================================== N-7
write("n7", "N-7", "Nazariy", 2, "Angina va surunkali tonzillit", "Adenoidlar, angina turlari, difteriyadan farqi, asoratlar va davolash", [
    hero("N-7", "Nazariy", "Angina va surunkali tonzillitlar", "Burun-halqum kasalliklari, tanglay murtaklari yallig‘lanishi", ["Adenoid", "Angina turlari", "Difteriya", "Tonzillit"], "throat_hero",
         "Assalomu alaykum! Bugungi dars burun halqum kasalliklari va tanglay murtaklarining yallig'lanishiga bag'ishlanadi. Adenoidlar, angina turlari, anginani difteriyadan farqlash, anginaning asoratlari, davolash tamoyillari va surunkali tonzillit haqida tanishamiz.",
         ["Angina", "Tonzillit"]),
    sd(2, "Adenoid vegetatsiyalar", "Bolalarda burun nafasi va eshitish buzilishi", "pharynx",
       [card("I", "cyan", "I daraja", "Xoanalar 1/3 gacha yopiladi; tungi burun bitishi."),
        card("II", "amber", "II daraja", "2/3 gacha; kunduzi og‘iz orqali nafas, xurrak, eshitish pasayishi."),
        card("III", "rose", "III daraja", "Deyarli to‘liq; adenoid yuz, otit, apnoe; adenotomiya.")],
       "Adenoidlar burun halqum murtagining kattalashishi bo'lib, uch o'n yoshli bolalarda ko'p uchraydi. Ular burun nafasini qiyinlashtiradi, bola og'zini ochib uxlaydi, xurrak otadi, burun orqali gapiradi. Kattalashgan adenoid Yevstaxiy nayi teshigini bekitib, eshitishni pasaytiradi va takroriy otitga olib keladi. Darajalar xoanalarning yopilishiga ko'ra uchta. Ikkinchi, uchinchi darajada yoki asoratlarda adenotomiya o'tkaziladi.",
       badge="ADENOIDLAR", tonsil=True),
    sd(3, "Angina: kataral, follikulyar, lakunar", "A guruh beta-gemolitik streptokokk", "tonsils",
       [card("Kataral", "cyan", "Yengil shakl", "Murtaklar qizargan, karashsiz; harorat subfebril."),
        card("Follikulyar", "amber", "Sariq-oq follikulalar", "1–3 mm nuqtalar «yulduzli osmon»; harorat 38–40 daraja."),
        card("Lakunar", "rose", "Kriptalarda karash", "Murtak chegarasidan chiqmaydi va oson ko‘chadi.")],
       "Angina tanglay murtaklarining o'tkir yuqumli yallig'lanishi bo'lib, ko'pincha A guruh beta gemolitik streptokokk sabab bo'ladi. Kataral anginada murtaklar qizargan, karash yo'q. Follikulyar anginada murtak yuzasida bir uch millimetrli sariq oq follikulalar ko'rinadi, harorat o'ttiz sakkizdan qirq darajagacha ko'tariladi. Lakunar anginada kriptalardan sariq oq karash chiqadi, u murtak chegarasidan tashqariga chiqmaydi va shpatel bilan oson ko'chadi.",
       badge="ANGINA TURLARI", mode="angina", caption="Follikulyar angina"),
    sd(4, "Qiyosiy tashxis: difteriya va boshqalar", "Karashni to‘g‘ri baholash hayot saqlaydi", "concept_map",
       [card("Angina", "cyan", "Karash yumshoq", "Murtak chegarasida, oson ko‘chadi, qon yo‘q."),
        card("Difteriya", "rose", "Zich kulrang parda", "Murtakdan tashqariga tarqaladi, qiyin ko‘chadi va qonaydi."),
        card("Surtma", "amber", "Bakteriologik surtma", "Har qanday shubhali karashda antibiotikdan oldin olinadi.")],
       "Anginani difteriyadan farqlash juda muhim. Anginada karash yumshoq, murtak chegarasida, oson ko'chadi va qon ketmaydi, harorat yuqori, yutishda kuchli og'riq bor. Difteriyada karash zich, kulrang, murtakdan tanglay va uvulaga tarqaladi, qiyin ko'chadi va ko'chirilganda qonaydi, harorat o'rtacha, bo'yin shishishi mumkin. Shubha bo'lsa, antibiotikdan oldin tomoq va burundan bakteriologik surtma olinadi, bemor izolyatsiya qilinadi va epidemiologga xabar beriladi.",
       badge="QIYOSIY TASHXIS", center="Karash",
       nodes=nodes(("Angina", "yumshoq, oson ko‘chadi"), ("Difteriya", "zich, kulrang, qonaydi"), ("Mononukleoz", "polilimfadenit"), ("Skarlatina", "toshma, «malina tili»"), ("Qon kasalliklari", "nekroz, leykopeniya"))),
    sd(5, "Surunkali tonzillit", "Infeksiya o‘chog‘i va tizimli asoratlar", "tonsils",
       [card("Gize", "cyan", "Mahalliy belgilar", "Yoylar qizargan va shishgan; kriptalarda yiringli tiqin."),
        card("1–2", "amber", "Toksik-allergik shakl", "Takroriy angina, subfebrilitet; 2-darajada yurak, bo‘g‘im, buyrak buziladi."),
        card("Asorat", "rose", "Revmatizm, glomerulonefrit", "Streptokokk toksinlari yurak va buyraklarni zararlaydi.")],
       "Surunkali tonzillitda murtaklar uzoq davom etuvchi yallig'lanish va infeksiya o'chog'iga aylanadi. Mahalliy belgilar: tanglay yoylarining qizarishi va shishishi, kriptalarda yiringli tiqinlar, bo'yin limfa tugunlarining kattalashishi. Toksik allergik shaklida takroriy anginalar, uzoq subfebril harorat va tez charchash kuzatiladi, ikkinchi darajasida yurak, bo'g'im va buyrak buzilishi qo'shiladi. Eng xavfli asoratlar revmatizm, miokardit va glomerulonefritdir. Konservativ davo samarasiz bo'lsa tonzillektomiya bajariladi.",
       badge="SURUNKALI TONZILLIT", mode="chronic", caption="Kriptalarda yiringli tiqinlar"),
    pipe(6, "DAVOLASH", "Anginani davolash tamoyillari", "Rejim, antibiotik va profilaktika",
         [("Izolyatsiya", "Alohida idish, niqob"), ("Yotoq rejimi", "3–5 kun"), ("Antibiotik", "Penitsillin 10 kun"), ("Chayish, ichimlik", "Iliq, ko‘p suyuqlik"), ("Nazorat", "Qon va siydik tahlili")],
         [("Nima uchun 10 kun?", "Antibiotik kursi to‘liq tugatilmasa revmatizm, glomerulonefrit va yurak shikastlanishi xavfi oshadi."),
          ("Tonzillektomiya ko‘rsatmasi", "Takroriy angina va paratonzillyar abssess, toksik-allergik shakl 2-daraja, metatonzillyar asoratlar.")],
         "Anginani davolashda bemor izolyatsiya qilinadi, uch besh kun yotoq rejimi tavsiya etiladi. Streptokokkli anginada penitsillin guruhi antibiotiklari o'n kun qabul qilinadi, kurs to'liq tugatilmasa revmatizm va glomerulonefrit xavfi oshadi. Tomoq iliq antiseptik eritmalar bilan chayiladi, ko'p iliq ichimlik va yumshoq ovqat beriladi. Kasallikdan keyin qon va siydik tahlili, EKG o'tkaziladi. Surunkali tonzillitda takroriy anginalar va asoratlar bo'lsa, tonzillektomiya ko'rsatiladi."),
    clin(7, "Hamshira uchun muhim qoidalar", "Anginali bemor parvarishi",
         [("alert", "rose", "EPIDEMIOLOGIK XUSHYORLIK", "Karash bo‘lsa — BL surtma", "Antibiotik boshlashdan oldin tomoq va burundan bakteriologik surtma oling.", "Difteriyani istisno qiling"),
          ("check", "amber", "ASORATLARNI OLDINI OLISH", "Antibiotikni 10 kun ichish", "Bemorni kursni to‘liq tugatishga ishontiring: revmatizm va glomerulonefrit xavfi.", "Bo‘g‘im og‘rig‘i, siydik o‘zgarishi — shifokorga"),
          ("hand", "cyan", "PARVARISH", "Chayish va izolyatsiya", "Eritma 36–38 daraja; chayishdan keyin 30 daqiqa ovqat va suv yo‘q; alohida idish-tovoq.", "Xonani shamollating")],
         "Anginali bemorni parvarishlashda uchta qoidaga e'tibor bering. Birinchi, murtaklarda karash bo'lsa antibiotikdan oldin bakteriologik surtma oling va difteriyani istisno qiling. Ikkinchi, antibiotik kursini o'n kun davomida to'liq tugatishga ishontiring, chunki asoratlar xavfi katta. Uchinchi, eritma harorati o'ttiz olti o'ttiz sakkiz daraja bo'lishi kerak, chayishdan keyin o'ttiz daqiqa ovqat va suv iste'mol qilinmaydi, bemor alohida idish tovoq ishlatadi."),
    outro(8, ["Adenoid: burun nafasi, eshitish va otit; II–III darajada adenotomiya", "Angina: kataral, follikulyar, lakunar; difteriya — zich parda, BL surtma shart", "Surunkali tonzillit asoratlari: revmatizm, miokardit, glomerulonefrit"],
          1, "Surunkali tonzillit asoratlari (revmatizm, miokardit, nefrit) va ularning oldini olish", "Baholash: test nazorati, «Insert» jadvali va differensial tashxis.",
          "Xulosa. Adenoidlar burun nafasi va eshitishni buzadi, ikkinchi uchinchi darajada adenotomiya qilinadi. Angina kataral, follikulyar va lakunar turlarga bo'linadi, difteriyadan zich parda va qonash bilan farqlanadi, shubhada bakteriologik surtma olinadi. Surunkali tonzillit revmatizm, miokardit va glomerulonefrit asoratlarini beradi. Mustaqil ta'lim: surunkali tonzillit asoratlari va ularning oldini olish haqida yozing."),
])

# =========================================================== N-8
write("n8", "N-8", "Nazariy", 2, "Hiqildoq anatomiyasi va tekshirish", "Tog‘aylar, mushaklar, nervlar, ovoz hosil bo‘lishi va laringoskopiya", [
    hero("N-8", "Nazariy", "Hiqildoqning tuzilishi va vazifalari", "Tog‘aylar, mushaklar, fiziologiya va tekshirish usullari", ["Tog‘aylar", "Ovoz boylamlari", "Fonatsiya", "Laringoskopiya"], "larynx_hero",
         "Assalomu alaykum! Bugungi dars hiqildoqqa bag'ishlanadi. Hiqildoqning joylashuvi, tog'aylari, mushaklari va uch qavati, qon bilan ta'minlanishi va innervatsiyasi, nafas olish, himoya va ovoz hosil qilish funksiyalari, bolalar hiqildog'ining xususiyatlari, laringoskopiya va ovoz gigiyenasi haqida gaplashamiz.",
         ["Hiqildoq", "Ovoz"]),
    sd(2, "Hiqildoq tog‘aylari", "Uchta toq va uchta juft tog‘ay", "larynx",
       [card("3+3", "cyan", "Toq va juft", "Qalqonsimon, uzuksimon, hiqildoq usti; cho‘michsimon, shoxsimon, ponasimon."),
        card("Odam olmasi", "blue", "Qalqonsimon tog‘ay", "Eng katta; erkaklarda burchak o‘tkirroq va oldinga chiqadi."),
        card("Halqa", "amber", "Uzuksimon tog‘ay", "Nafas yo‘lidagi yagona to‘liq halqa; konikotomiya joyi.")],
       "Hiqildoq bo'yinning old tomonida to'rtinchi oltinchi bo'yin umurtqalari ro'parasida joylashgan. Uning skeleti uchta toq va uchta juft tog'aydan iborat. Toq tog'aylar qalqonsimon, uzuksimon va hiqildoq usti tog'ayi. Qalqonsimon tog'ay eng katta, erkaklarda Odam olmasini hosil qiladi. Uzuksimon tog'ay nafas yo'lidagi yagona to'liq halqa. Hiqildoq usti yutinishda hiqildoq kirishini yopadi. Juft tog'aylar cho'michsimon, shoxsimon va ponasimon, cho'michsimon tog'aylarga ovoz boylamlari birikadi.",
       badge="TOG‘AYLAR"),
    sd(3, "Tog‘aylar tizimi", "Har bir tog‘ayning vazifasi", "concept_map",
       [card("Himoya", "cyan", "Hiqildoq usti", "Yutinishda qopqoq kabi yopiladi."),
        card("Ovoz", "indigo", "Cho‘michsimon tog‘ay", "Boylamlarning orqa uchi; yorig‘ni ochadi va yopadi."),
        card("Shoshilinch", "rose", "Uzuksimon-qalqonsimon boylam", "Konikotomiya orqali nafas yo‘li shoshilinch ochiladi.")],
       "Har bir tog'ayning o'z vazifasi bor. Hiqildoq usti qopqoq kabi yopilib, ovqatni nafas yo'liga o'tkazmaydi. Qalqonsimon tog'ay hiqildoqni oldindan himoya qiladi va ovoz boylamlarining old uchi unga birikadi. Cho'michsimon tog'aylar harakatlanib, ovoz yorig'ini ochadi va yopadi. Uzuksimon tog'ay hiqildoq asosi bo'lib, uning ostida traxeya boshlanadi. Hayotiy xavf holatida nafas yo'li uzuksimon qalqonsimon boylam orqali ochiladi, bu konikotomiya.",
       badge="TOG‘AY VAZIFALARI", center="Hiqildoq tog‘aylari",
       nodes=nodes(("Qalqonsimon", "eng katta"), ("Uzuksimon", "yagona halqa"), ("Hiqildoq usti", "yutinishda yopadi"), ("Cho‘michsimon", "boylam birikadi"), ("Shoxsimon", "mayda tog‘ay"), ("Ponasimon", "mayda tog‘ay"))),
    sm(4, "Hiqildoq bo‘shlig‘i va mushaklar", "Uch qavat va ovoz yorig‘i", "larynx",
       [{"value": "3", "label": "Qavat: dahliz, qorincha, boylam osti", "accent": "cyan"}, {"value": "1", "label": "Yagona kengaytiruvchi mushak", "accent": "blue"}],
       [card("Yorik", "indigo", "Ovoz yorig‘i", "Hiqildoqning eng tor joyi; nafasda ochiq, fonatsiyada yopiq."),
        card("Bolalar", "amber", "Boylam osti qavat", "Bolalarda g‘ovak — shish tez stenoz beradi.")],
       "Hiqildoq bo'shlig'i uch qavatga bo'linadi: yuqorida dahliz qavati, o'rtada qorincha qavati, unda ovoz yorig'i joylashgan, pastda esa boylam osti qavati. Ovoz yorig'i hiqildoqning eng tor joyi. Ichki mushaklar yorig'ni ochadi, yopadi va boylamlarni tarang qiladi. Yagona kengaytiruvchi mushak orqa uzuksimon cho'michsimon mushak, uni xavfsizlik mushagi deb ataymiz. Bolalarda boylam osti qavat g'ovak bo'lgani uchun shish tez rivojlanib, stenozga olib keladi.",
       badge="BO‘SHLIQ VA MUSHAKLAR"),
    sd(5, "Qon bilan ta’minlanish va innervatsiya", "Adashgan nerv tarmoqlari", "concept_map",
       [card("Yuqori", "cyan", "Yuqori hiqildoq nervi", "Sezuvchi tolalar va uzuksimon-qalqonsimon mushak harakati."),
        card("Qaytuvchi", "rose", "Qaytuvchi nerv", "Barcha boshqa ichki mushaklar harakati; shikasti — bo‘g‘iq ovoz."),
        card("X juft", "indigo", "Adashgan nerv", "Ikkala nerv ham adashgan nervdan ajraladi.")],
       "Hiqildoq adashgan nerv tarmoqlari bilan innervatsiya qilinadi. Yuqori hiqildoq nervi sezuvchi tolalarni va uzuksimon qalqonsimon mushak harakatini ta'minlaydi. Qaytuvchi hiqildoq nervi qolgan barcha ichki mushaklarni harakatlantiradi. Qaytuvchi nerv qalqonsimon bez yaqinidan o'tgani uchun, bez operatsiyasida shikastlansa, ovoz boylami falaji va bo'g'iq ovoz paydo bo'ladi. Ikki tomonlama shikastda nafas yo'li torayib, shoshilinch yordam kerak bo'ladi.",
       badge="INNERVATSIYA", center="Adashgan nerv (X)",
       nodes=nodes(("Yuqori hiqildoq nervi", "sezgi + 1 mushak"), ("Qaytuvchi nerv", "ichki mushaklar"), ("Qon: a. laryngea", "yuqori va pastki"), ("Falaj", "bo‘g‘iq ovoz"), ("Ikki tomonlama", "nafas torayishi"))),
    pipe(6, "OVOZ HOSIL BO‘LISHI", "Fonatsiya mexanizmi", "Havo oqimidan nutqqacha",
         [("O‘pka havosi", "Nafas chiqarish"), ("Boylamlar yopiladi", "Cho‘michsimon tog‘aylar"), ("Tebranish", "Ovoz boylamlari"), ("Rezonatorlar", "Halqum, og‘iz, burun"), ("Artikulyatsiya", "Til, lab, tanglay")],
         [("Asosiy ton chastotasi", "Erkaklar 100–150 Gs, ayollar 200–250 Gs, bolalar 300–400 Gs; balog‘at yoshida ovoz mutatsiyasi."),
          ("Tekshirish usullari", "Ko‘zgu laringoskopiyasi, fibrolaringoskopiya, stroboskopiya, KT va MRT.")],
         "Ovoz hosil bo'lishi, ya'ni fonatsiya, bir necha bosqichdan iborat. O'pkadan chiqayotgan havo oqimi yopilgan ovoz boylamlariga bosim beradi va ularni tebratadi. Tebranish tovush hosil qiladi, halqum, og'iz va burun rezonatorlarida u boyitiladi, til, lab va tanglay yordamida nutqqa aylanadi. Erkaklarda asosiy ton yuz ellik gertsgacha, ayollarda ikki yuz ellik gertsgacha, bolalarda to'rt yuz gertsgacha. Hiqildoq ko'zgu laringoskopiyasi, fibrolaringoskopiya va stroboskopiya bilan tekshiriladi."),
    clin(7, "Hamshira uchun muhim qoidalar", "Laringoskopiya va ovoz gigiyenasi",
         [("hand", "cyan", "LARINGOSKOPIYA", "Ko‘zguni isiting", "Ko‘zguni iliq suvda isiting, bemor «i-i-i» desin, tilni sochiq bilan ushlang.", "Qo‘l orqasida haroratni tekshiring"),
          ("shield", "rose", "XAVFSIZLIK", "Anesteziyadan keyin 1–2 soat ovqat yo‘q", "Himoya refleksi vaqtincha pasayadi — aspiratsiya xavfi.", "Bemorni ogohlantiring"),
          ("heart", "amber", "OVOZ GIGIYENASI", "2 haftadan ortiq bo‘g‘iqlik", "Ayniqsa chekuvchilarda hiqildoq o‘smasini istisno qilish uchun LOR shifokoriga yo‘llang.", "Chekish va alkogoldan voz keching")],
         "Hiqildoqni tekshirishda hamshira uchta qoidaga amal qiladi. Birinchi, laringoskopiyadan oldin ko'zguni iliq suvda isiting va bemor i deb tovush chiqarib turishini so'rang. Ikkinchi, halqum va hiqildoq mahalliy anesteziyasidan keyin bir ikki soat ovqat va suv berilmaydi, chunki aspiratsiya xavfi bor. Uchinchi, ovoz ikki haftadan ortiq bo'g'iq qolsa, ayniqsa chekuvchilarda, bemorni LOR shifokoriga yuboring."),
    outro(8, ["Hiqildoq: 3 toq va 3 juft tog‘ay; uzuksimon tog‘ay — yagona halqa", "Hiqildoqning uch qavati; bolalarda boylam osti qavat g‘ovak va shishga moyil", "Fonatsiya: boylamlar tebranishi + rezonatorlar + artikulyatsiya"],
          1, "Ovoz gigiyenasi va ovoz boylamlarini kasbiy zararlardan asrash qoidalari", "Baholash: og‘zaki savol-javob, mustaqil ish taqdimoti (referat).",
          "Xulosa. Hiqildoq uchta toq va uchta juft tog'aydan tashkil topgan, uzuksimon tog'ay yagona to'liq halqa. Hiqildoq uch qavatga bo'linadi, bolalarda boylam osti qavat g'ovak va tez shishadi. Ovoz boylamlarining tebranishi, rezonatorlar va artikulyatsiya birgalikda nutqni hosil qiladi. Mustaqil ta'lim: ovoz gigiyenasi va ovoz boylamlarini kasbiy zararlardan asrash qoidalari bo'yicha referat tayyorlang."),
])
