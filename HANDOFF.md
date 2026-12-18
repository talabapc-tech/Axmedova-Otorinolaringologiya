# HANDOFF — Otorinolaringologiya RTR (Axmedova Roxila)

Loyihaning joriy holati va davom ettirish yo‘riqnomasi.

## 1. Loyiha pasporti
- **Muassasa:** Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi
- **O‘IBDO‘:** Raximov M.N. | **Kafedra:** «Tibbiy-klinik fanlar» | **O‘qituvchi:** Axmedova Roxila
- **Kasb:** `50910302` Hamshiralik ishi | **Semestr:** V | **O‘quv yili:** 2026–2027
- **Soatlar:** 60 (16 nazariy + 26 amaliy + 18 mustaqil ta’lim)
- **Mavzular:** 8 nazariy (`n1`–`n8`) + 7 amaliy (`a1`–`a7`) = 15 ta

## 2. Bajarilgan ishlar
- [x] **Kontent boyitildi** (`lib/content/*.ts`): har bir mavzu uchun 6–10 bo‘limli ma’ruza, jadvallar, algoritmlar (amaliy), vaziyatli masalalar, mustaqil ta’lim yo‘riqnomasi, klinik eslatmalar.
- [x] **Testlar:** nazariy mavzularga 15 tadan (jami 120), amaliy mavzularga 20 tadan (jami 140) — jami **260**. To‘g‘ri javob o‘rni `lib/content/helpers.ts` dagi `quiz()` orqali tekis taqsimlanadi (har 4 savolda A/B/C/D 1 martadan).
- [x] **Adabiyotlar:** 15 ta (`lib/content/extras.ts`). Ikki manba (Nasretdinova va boshq.; Xodjayeva va Vorobyova) qidiruv orqali tasdiqlangan; to‘liq bibliografik ma’lumotni o‘qituvchi tekshirishi kerak.
- [x] **Glossariy:** 103 ta atama.
- [x] **Reja 4 punktga jamlandi** (`lib/content/ext/*.ts`, `lib/content/index.ts` dagi `apply()`): har bir punkt Word'da ≥1,5 bet (Calibri 14, 20/20/30/15 mm). Yangi matn AI yozgan — o‘qituvchi tekshirishi shart.
- [x] **Hujjatlar paketi** (`public/mavzular/{slug}/hujjatlar/`): 01 ma’ruza, 02 o‘qitish metodlari, 03 nazorat, 04 didaktik material, 06 taqdimot (.docx/.pptx + .pdf); `slaydlar/NN.jpg`; umumiy glossariy `public/mavzular/_umumiy/`. Ilovada «Materiallar» yorlig‘i (`components/MaterialsTab.tsx`, ma’lumot `lib/generated/resources.ts` — avtomatik).
- [x] **Videolar** (1080p, 30 fps, o‘zbekcha neyral ovoz + original fon musiqasi): har bir mavzu uchun `public/mavzular/{slug}/media/{video.mp4,audio.mp3,poster.jpg,info.json}`.

## 3. Struktura
```
lib/types.ts            — tiplar
lib/data.ts             — bazaviy mavzular + CONTENT + MEDIA birlashtiruvchi
lib/content/{slug}.ts   — boyitilgan kontent (ma’ruza, testlar)
lib/content/extras.ts   — qo‘shimcha glossariy, adabiyotlar (15)
lib/media.ts            — AVTOMATIK (sync_media.py): video davomiyligi va bo‘limlari
app/mavzu/[slug]/       — mavzu sahifasi (video, ma’ruza, klinika, test)
app/test/               — testlar (umumiy yoki mavzu bo‘yicha) va flesh-kartalar
app/media/              — barcha videolar
```

## 4. Video quvuri (`../_generatsiya_skriptlari/video_engine/`)
```bash
pip install edge-tts imageio-ffmpeg pillow numpy
# Node.js 22+ va Google Chrome kerak
python make_scripts.py && python make_scripts_a.py     # ssenariylar ({slug}_script.json)
python build_topic.py n4                               # bitta mavzu: ovoz -> musiqa -> sprite -> MP4
python run_all.py 4 n1 n3 n5 ...                       # parallel (4 ishchi)
python sync_media.py                                   # lib/media.ts ni yangilash
```
- `mix_music.py` — original ambient musiqa sintezi + sidechain ducking: musiqa nutq vaqtida ovozdan ~15 dB past, pauzada ~ -29 dB.
- `scene_extra.js` — LOR diagrammalari (burun, halqum, hiqildoq, nog‘ora parda, audiogramma, konsept-xarita, davr chizig‘i, nafas yo‘li).
- Ovoz sintezi uchun internet kerak (edge-tts, `uz-UZ-MadinaNeural`).

## 5. Keyingi qadamlar
1. O‘qituvchi tomonidan matn va test savollarining ilmiy tekshiruvi (ayniqsa dozalar, muddatlar).
2. Hujjatlar paketi tayyor (avtomatik). Qayta yaratish: `_generatsiya_skriptlari/docs_engine/` — `export_content.sh` → `make_lecture_docs.py` + `make_resources.py` → `docx_to_pdf.ps1` + `pptx_export.ps1` (MS Word/PowerPoint kerak).
3. Vercel’ga deploy: `npm run build` → `out/`.
