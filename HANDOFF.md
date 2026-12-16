# HANDOFF — Otorinolaringologiya RTR (Axmedova Roxila)

Boshqa kompyuterda loyihani darhol davom ettirish uchun to‘liq holat xaritasi.

## 1. Loyiha pasporti (Taqvimiy-mavzular rejasidan)
- **Muassasa:** Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi
- **O‘IBDO‘:** Raximov M.N. | **Kafedra:** «Tibbiy-klinik fanlar» | **O‘qituvchi:** Axmedova Roxila
- **Kasb:** `50910302` Hamshiralik ishi | **Semestr:** V semestr | **O‘quv yili:** 2026–2027
- **Soatlar:** Jami 60 soat (42 auditoriya: 16 nazariy + 26 amaliy; 18 mustaqil ta’lim)
- **Mavzular:** 8 ta nazariy (`n1`–`n8`, 2s dan) + 7 ta amaliy (`a1`–`a6` 4s dan, `a7` 2s) = **15 ta mavzu** (to‘liq ro‘yxat `lib/data.ts` ichida).

## 2. Hozirgacha bajarilgan ishlar (Done)
- [x] **1-bosqich Pilot Video (`n2`) tayyor:**
  - `public/mavzular/n2/media/video.mp4` — 1080p Full HD, 30 fps, H.264, 3 daq. 35 son., Apple iOS 26 Liquid Glass animatsiyali video-darslik (`uz-UZ-MadinaNeural`, Dynamic Island waveform, karaoke subtitrlar, animatsiyali quloq anatomiyasi).
  - `public/mavzular/n2/media/audio.mp3` — 128 kbps MP3 audio-ma’ruza.
  - `public/mavzular/n2/media/poster.jpg` — 1920×1080 muqova.
- [x] **Apple iOS 26 Video Engine saqlangan:** `scripts/video_engine/` (`build_audio.py`, `scene.html`, `extract_sprites.mjs`, `compose_video.py`, `verify_video.py`, `build_topic_video.ps1`, `n2_script.json`).
- [x] **Next.js 16 (Apple iOS 26 Liquid Glass) RTR ilovasi ishga tushirilgan va Vercel’ga tayyor:**
  - Barcha 15 ta mavzu katalogi (`lib/data.ts`), N-2 to‘liq ma’ruza + interaktiv video/audio pleyer + 5 ta test + klinik eslatmalar + 40+ LOR glossariy atamalari + 15 ta umumiy imtihon testi + flesh-kartalar + kunduzgi/tungi rejim + Yangi/An’anaviy alifbo almashtirgichi.

## 3. Boshqa kompyuterda davom ettirish kerak bo‘lgan bosqichlar (Next Steps)
1. **2-bosqich — Qolgan 14 ta mavzu (`n1`, `n3`–`n8`, `a1`–`a7`) to‘liq kontenti:**
   - Har bir mavzu uchun to‘liq nazariy/amaliy ma’ruza matni, reja savollari, o‘qitish metodlari, klinik keyslar, OSCE chek-listlar, 10+ tadan test (jami 150+ test), 100+ glossariy atamasi, anatomik SVG/PNG didaktik plakatlar.
2. **3-bosqich — Hujjatlar paketi (RTR tanlov talablari — 100/100 mezon):**
   - Har bir mavzu uchun `public/mavzular/{slug}/hujjatlar/` ichida `01_Maruza_matni.docx/.pdf` (Calibri 14, interval 1, 20/20/30/15 mm), `02_Oqitish_metodlari.docx/.pdf`, `03_Nazorat_materiallari.docx/.pdf`, `06_Taqdimot.pptx/.pdf`, `08_Glossariy.docx/.pdf` + yaxlit O‘MT (eski/yangi alifbo DOCX + PDF).
3. **4-bosqich — Qolgan 14 ta mavzu uchun 1080p animatsion video va MP3 audio:**
   - `scripts/video_engine/` motorini qolgan 14 ta mavzuga (`{slug}_script.json` + LOR diagrammalari: burun/sinuslar, Pirogov-Valdeyer halqasi, hiqildoq, otoskopiya, epistaksis tamponada, traxeostoma parvarishi) kengaytirish va `build_topic_video.ps1` orqali render qilish.

## 4. Video motorini ishga tushirish talablari (yangi kompyuterda)
```bash
pip install edge-tts imageio-ffmpeg pillow numpy python-docx python-pptx pymupdf
# Node.js 22+ va Google Chrome o'rnatilgan bo'lishi kerak
powershell -ExecutionPolicy Bypass -File .\scripts\video_engine\build_topic_video.ps1 -Slug n2
```
