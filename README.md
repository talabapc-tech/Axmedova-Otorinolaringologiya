# Axmedova-Otorinolaringologiya

**Otorinolaringologiya** fani bo‘yicha **Raqamli Ta’lim Resursi (RTR)** — **Next.js 16** va **Apple iOS 26 (Liquid Glass)** dizayn tizimida ishlab chiqilgan zamonaviy o‘quv platformasi.

- **Muallif / Fan o‘qituvchisi:** Axmedova Roxila
- **Muassasa:** Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi
- **Kafedra:** «Tibbiy-klinik fanlar» kafedrasi (O‘IBDO‘: Raximov M.N.)
- **Mutaxassislik:** `50910302` — Hamshiralik ishi (V semestr, 2026–2027-o‘quv yili)
- **Umumiy yuklama:** 60 soat (16 soat nazariy + 26 soat amaliy + 18 soat mustaqil ta’lim) — 15 ta mavzu

## Texnologiyalar va imkoniyatlar
- **Next.js 16 (App Router, TypeScript)** + `output: "export"` (Vercel va oflayn/fleshka uchun to‘liq mos)
- **Apple iOS 26 (Liquid Glass)** dizayni: shisha navigatsiya, suzuvchi pastki Tab Bar, Kunduzgi/Tungi rejim, Yangi (`ö, ğ, ş, ç`) ⇄ An’anaviy (`o‘, g‘, sh, ch`) alifbo almashtirgichi
- **Apple iOS 26 Motion Video Engine** (`scripts/video_engine/`): 1080p 30fps animatsion video-darsliklar (Dynamic Island audio to‘lqini, karaoke subtitrlar, animatsiyali LOR diagrammalari, `uz-UZ-MadinaNeural` o‘zbekcha neyral ovoz)

## Ishga tushirish
```bash
npm install
npm run dev       # mahalliy server: http://localhost:3000
npm run build     # statik eksport (out/) — Vercel avtomatik deploy qiladi
```
