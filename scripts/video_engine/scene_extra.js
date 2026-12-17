/* Qo‘shimcha LOR diagrammalari (burun, halqum, hiqildoq, nog‘ora parda, audiogramma, konsept-xarita, davr chizig‘i, nafas yo‘li)
   va hero emblemalari. scene.html dan keyin yuklanadi; mavjud quloq diagrammalariga delegatsiya qiladi. */

const C = { cy: "#38d9f5", cy2: "#7ee8fa", bl: "#60a5fa", in: "#818cf8", am: "#fde68a", ro: "#fda4af", tl: "#5eead4", wh: "#e0f2fe" };
const FONT = "font-family=\"Segoe UI, sans-serif\"";

function wrapLines(txt, n) {
  const w = String(txt).split(" "); const out = []; let cur = "";
  for (const x of w) { if ((cur + " " + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + " " + x).trim(); }
  if (cur) out.push(cur); return out;
}
function svgLabel(x, y, text, color = C.wh, size = 17, weight = 700, anchor = "middle") {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}" ${FONT}>${text}</text>`;
}
function pill(x, y, w, text, stroke = C.cy) {
  return `<rect x="${x}" y="${y}" width="${w}" height="36" rx="18" fill="rgba(15,28,52,0.78)" stroke="${stroke}" stroke-opacity="0.7" stroke-width="1.5"/>` +
    svgLabel(x + w / 2, y + 24, text, stroke === C.cy ? C.cy2 : C.wh, 15, 700);
}

/* ---------- 1. BURUN VA YONDOSH BO‘SHLIQLAR (old ko‘rinish) ---------- */
function svgNoseSinus(t, slide) {
  const hi = Math.floor(t / 2.6) % 4; // 0 frontal,1 etmoid,2 maxillary,3 sphenoid
  const on = (k) => (hi === k ? 0.55 : 0.16);
  const st = (k) => (hi === k ? "#fde68a" : "#7ee8fa");
  const lab = slide && slide.labels ? slide.labels : ["Peshona", "G‘alvirsimon", "Gaymor", "Ponasimon"];
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="290" rx="330" ry="250" fill="rgba(56,217,245,0.05)"/>
  <!-- bosh konturi -->
  <path d="M430 20 C560 20 640 110 640 230 C640 330 600 420 540 500 C500 545 360 545 320 500 C260 420 220 330 220 230 C220 110 300 20 430 20Z" fill="rgba(255,255,255,0.05)" stroke="rgba(165,243,252,0.55)" stroke-width="3"/>
  <!-- ko‘z kosalari -->
  <ellipse cx="350" cy="205" rx="48" ry="34" fill="rgba(15,28,52,0.7)" stroke="#a5f3fc" stroke-width="3"/>
  <ellipse cx="510" cy="205" rx="48" ry="34" fill="rgba(15,28,52,0.7)" stroke="#a5f3fc" stroke-width="3"/>
  <circle cx="350" cy="205" r="12" fill="#60a5fa"/><circle cx="510" cy="205" r="12" fill="#60a5fa"/>
  <!-- peshona sinuslari -->
  <path d="M296 130 C320 92 372 92 392 132 C372 146 320 150 296 130Z" fill="rgba(253,230,138,${on(0)})" stroke="${st(0)}" stroke-width="3.5"/>
  <path d="M468 132 C488 92 540 92 564 130 C540 150 488 146 468 132Z" fill="rgba(253,230,138,${on(0)})" stroke="${st(0)}" stroke-width="3.5"/>
  <!-- g‘alvirsimon katakchalar -->
  <g fill="rgba(253,230,138,${on(1)})" stroke="${st(1)}" stroke-width="2.5">
    <circle cx="405" cy="196" r="9"/><circle cx="425" cy="186" r="8"/><circle cx="445" cy="196" r="9"/><circle cx="415" cy="214" r="8"/><circle cx="437" cy="214" r="8"/>
  </g>
  <!-- gaymor -->
  <path d="M262 258 C250 340 292 392 366 380 L394 300 C340 292 296 272 262 258Z" fill="rgba(253,230,138,${on(2)})" stroke="${st(2)}" stroke-width="3.5"/>
  <path d="M598 258 C610 340 568 392 494 380 L466 300 C520 292 564 272 598 258Z" fill="rgba(253,230,138,${on(2)})" stroke="${st(2)}" stroke-width="3.5"/>
  <!-- burun bo‘shlig‘i -->
  <path d="M400 238 C396 300 392 360 382 420 C404 448 456 448 478 420 C468 360 464 300 460 238 C446 226 414 226 400 238Z" fill="rgba(56,217,245,0.18)" stroke="#67e8f9" stroke-width="3.5"/>
  <line x1="430" y1="236" x2="430" y2="430" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round"/>
  <path d="M408 300 C396 310 396 330 410 336" stroke="#a5b4fc" stroke-width="6" stroke-linecap="round"/>
  <path d="M452 300 C464 310 464 330 450 336" stroke="#a5b4fc" stroke-width="6" stroke-linecap="round"/>
  <path d="M410 372 C398 380 398 396 412 402" stroke="#818cf8" stroke-width="6" stroke-linecap="round"/>
  <path d="M450 372 C462 380 462 396 448 402" stroke="#818cf8" stroke-width="6" stroke-linecap="round"/>
  <!-- ponasimon (ko‘rsatma) -->
  <ellipse cx="430" cy="256" rx="26" ry="14" fill="rgba(253,230,138,${on(3)})" stroke="${st(3)}" stroke-width="2.5" stroke-dasharray="5 4"/>
  <!-- belgilar -->
  ${svgLabel(150, 118, lab[0], hi === 0 ? C.am : C.cy2, 16)}
  <path d="M206 112 L290 124" stroke="${st(0)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(700, 168, lab[1], hi === 1 ? C.am : C.cy2, 16)}
  <path d="M640 164 L458 192" stroke="${st(1)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(120, 330, lab[2], hi === 2 ? C.am : C.cy2, 16)}
  <path d="M186 326 L262 322" stroke="${st(2)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(700, 262, lab[3], hi === 3 ? C.am : C.cy2, 16)}
  <path d="M644 258 L458 256" stroke="${st(3)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${pill(300, 506, 260, "4 juft yondosh bo‘shliq", C.cy)}
  </svg>`;
}

/* ---------- 2. BURUN TO‘SIG‘I VA KISSELBAX SOHASI (yon kesim) ---------- */
function svgNoseSeptum(t) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="280" rx="360" ry="230" fill="rgba(244,63,94,0.05)"/>
  <!-- burun to‘sig‘i (sagittal) -->
  <path d="M170 360 C180 300 230 250 300 220 C400 180 520 170 640 190 C700 200 730 240 700 300 C690 330 640 360 560 372 C420 392 280 400 170 360Z" fill="rgba(56,217,245,0.12)" stroke="#67e8f9" stroke-width="4"/>
  <path d="M300 220 C320 160 380 120 460 112 C520 108 560 140 570 190" stroke="#a5f3fc" stroke-width="5" stroke-linecap="round" fill="none"/>
  <text x="440" y="100" text-anchor="middle" fill="#a5f3fc" font-size="15" font-weight="700" ${FONT}>Peshona-g‘alvirsimon tomirlar (a. ethmoidalis)</text>
  <!-- Kisselbax -->
  <circle cx="262" cy="326" r="${(32 + pulse * 10).toFixed(1)}" fill="rgba(244,63,94,${(0.20 + pulse * 0.18).toFixed(2)})" stroke="#fb7185" stroke-width="3"/>
  <g stroke="#fb7185" stroke-width="3.5" stroke-linecap="round">
    <path d="M232 332 C246 312 262 340 278 316"/><path d="M240 350 C256 330 270 352 290 334"/><path d="M226 316 C240 304 252 322 268 306"/>
  </g>
  <path d="M262 326 C262 400 262 440 262 470" stroke="#fb7185" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>
  <text x="262" y="498" text-anchor="middle" fill="#fda4af" font-size="17" font-weight="800" ${FONT}>Kisselbax sohasi</text>
  <text x="262" y="520" text-anchor="middle" fill="#cbd5e1" font-size="14" ${FONT}>qon ketishlarning ~90%</text>
  <!-- Vudruf -->
  <circle cx="600" cy="300" r="22" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="3" stroke-dasharray="5 5"/>
  <text x="600" y="352" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="800" ${FONT}>Vudruf chigali</text>
  <text x="600" y="372" text-anchor="middle" fill="#cbd5e1" font-size="14" ${FONT}>orqa qon ketish</text>
  <!-- sphenopalatina -->
  <path d="M700 400 C660 380 640 350 618 320" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
  <text x="720" y="424" text-anchor="middle" fill="#f9a8d4" font-size="14" font-weight="700" ${FONT}>a. sphenopalatina</text>
  <!-- bosh holati -->
  ${pill(40, 40, 280, "Boshni OLDINGA egish!", C.am)}
  <path d="M110 92 C120 140 150 170 200 190" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
  <path d="M192 176 L204 192 L184 196" stroke="#fde68a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

/* ---------- 3. HALQUM (sagittal) ---------- */
function svgPharynx(t, slide) {
  const k = Math.floor(t / 3.2) % 3; // 0 nazo,1 oro,2 laringo
  const zc = ["rgba(56,217,245,", "rgba(129,140,248,", "rgba(244,114,182,"];
  const fill = (i) => zc[i] + (k === i ? "0.34)" : "0.14)");
  const stroke = (i) => (k === i ? "#fde68a" : ["#67e8f9", "#a5b4fc", "#f9a8d4"][i]);
  const tonsilGlow = slide && slide.tonsil ? 0.4 + 0.3 * Math.sin(t * 4) : 0.0;
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="280" rx="360" ry="240" fill="rgba(56,217,245,0.05)"/>
  <!-- bosh konturi -->
  <path d="M250 70 C360 20 520 24 600 90 C660 140 660 220 640 280 C630 310 600 330 590 360 C580 420 570 480 520 520 L360 520 C340 440 330 400 330 360 C300 320 230 300 200 250 C170 200 190 110 250 70Z" fill="rgba(255,255,255,0.04)" stroke="rgba(165,243,252,0.5)" stroke-width="3"/>
  <!-- burun bo‘shlig‘i + tanglay -->
  <path d="M200 250 C250 240 330 230 420 238 C470 242 500 246 520 240" stroke="#67e8f9" stroke-width="5" stroke-linecap="round"/>
  <path d="M190 262 C250 276 330 282 420 282" stroke="#a5f3fc" stroke-width="3" opacity="0.7"/>
  <!-- halqum bo‘limlari -->
  <path d="M470 150 C530 150 560 200 556 250 L556 238 C500 236 470 220 470 150Z" fill="${fill(0)}" stroke="${stroke(0)}" stroke-width="3.5"/>
  <path d="M520 240 C566 240 580 320 570 380 C548 390 520 380 508 360 C500 320 504 270 520 240Z" fill="${fill(1)}" stroke="${stroke(1)}" stroke-width="3.5"/>
  <path d="M508 380 C540 388 570 384 574 420 C570 470 564 500 548 520 L506 520 C498 470 500 420 508 380Z" fill="${fill(2)}" stroke="${stroke(2)}" stroke-width="3.5"/>
  <!-- adenoid -->
  <ellipse cx="540" cy="170" rx="18" ry="30" fill="rgba(253,230,138,0.30)" stroke="#fde68a" stroke-width="2.5"/>
  <!-- til -->
  <path d="M250 330 C340 300 440 312 506 346 C510 380 480 400 430 396 C350 392 280 376 250 330Z" fill="rgba(251,113,133,0.30)" stroke="#fda4af" stroke-width="3"/>
  <!-- tanglay murtagi -->
  <ellipse cx="500" cy="320" rx="16" ry="26" fill="rgba(253,230,138,${(0.25 + tonsilGlow).toFixed(2)})" stroke="#fde68a" stroke-width="3"/>
  <!-- hiqildoq usti -->
  <path d="M480 392 C488 380 500 386 502 400 C498 420 484 420 480 404Z" fill="rgba(165,243,252,0.55)" stroke="#a5f3fc" stroke-width="2"/>
  <!-- hiqildoq va qizilo‘ngach -->
  <path d="M440 410 C440 450 442 490 446 520" stroke="#818cf8" stroke-width="12" stroke-linecap="round"/>
  <path d="M552 400 C570 440 566 480 560 520" stroke="#f9a8d4" stroke-width="10" stroke-linecap="round"/>
  <!-- belgilar -->
  ${svgLabel(715, 150, "Burun-halqum", k === 0 ? C.am : "#67e8f9", 17)}
  <path d="M640 146 L572 168" stroke="${stroke(0)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(722, 300, "Og‘iz-halqum", k === 1 ? C.am : "#a5b4fc", 17)}
  <path d="M640 296 L580 310" stroke="${stroke(1)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(722, 456, "Hiqildoq-halqum", k === 2 ? C.am : "#f9a8d4", 17)}
  <path d="M630 452 L574 446" stroke="${stroke(2)}" stroke-width="2" stroke-dasharray="4 5"/>
  ${svgLabel(138, 340, "Til", "#fda4af", 16)}
  ${svgLabel(150, 168, "Adenoid", "#fde68a", 16)}
  <path d="M198 164 L520 170" stroke="#fde68a" stroke-width="1.8" stroke-dasharray="3 6" opacity="0.7"/>
  ${svgLabel(150, 420, "Tanglay murtagi", "#fde68a", 16)}
  <path d="M236 416 L486 330" stroke="#fde68a" stroke-width="1.8" stroke-dasharray="3 6" opacity="0.7"/>
  ${pill(40, 500, 250, "12–14 sm • C6 gacha", C.cy)}
  </svg>`;
}

/* ---------- 4. TANGLAY MURTAKLARI (og‘iz-halqum, old ko‘rinish) ---------- */
function svgTonsils(t, slide) {
  const sw = 0.5 + 0.5 * Math.sin(t * 3);
  const mode = slide && slide.mode ? slide.mode : "normal"; // normal | angina | chronic | abscess
  const col = mode === "normal" ? "rgba(251,146,160,0.35)" : "rgba(244,63,94,0.55)";
  const tdx = mode === "abscess" ? 20 : 0;
  const rep = (cx, cy, ro) => {
    let g = `<ellipse cx="${cx}" cy="${cy}" rx="52" ry="${ro}" fill="${col}" stroke="#fb7185" stroke-width="3.5"/>`;
    if (mode === "angina") {
      for (let i = 0; i < 6; i++) g += `<circle cx="${cx - 24 + (i % 3) * 24}" cy="${cy - 30 + Math.floor(i / 3) * 30 + 10}" r="5" fill="#fde68a" opacity="${(0.65 + 0.35 * sw).toFixed(2)}"/>`;
    } else if (mode === "chronic") {
      g += `<circle cx="${cx - 12}" cy="${cy - 10}" r="7" fill="#fde68a"/><circle cx="${cx + 14}" cy="${cy + 12}" r="6" fill="#fde68a"/>`;
    }
    return g;
  };
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="280" rx="360" ry="240" fill="rgba(244,63,94,0.05)"/>
  <!-- og‘iz bo‘shlig‘i -->
  <path d="M170 280 C170 130 270 60 430 60 C590 60 690 130 690 280 C690 420 590 500 430 500 C270 500 170 420 170 280Z" fill="rgba(15,28,52,0.55)" stroke="#a5f3fc" stroke-width="4"/>
  <!-- yumshoq tanglay -->
  <path d="M230 200 C260 120 340 90 430 90 C520 90 600 120 630 200 C560 160 500 150 430 150 C360 150 300 160 230 200Z" fill="rgba(129,140,248,0.22)" stroke="#a5b4fc" stroke-width="3"/>
  <!-- yoylar -->
  <path d="M270 190 C262 280 276 350 300 400" stroke="#c7d2fe" stroke-width="9" stroke-linecap="round"/>
  <path d="M590 190 C598 280 584 350 560 400" stroke="#c7d2fe" stroke-width="9" stroke-linecap="round"/>
  <!-- uvula -->
  <path d="M430 150 C412 182 412 214 430 238 C448 214 448 182 430 150Z" fill="rgba(251,113,133,0.4)" stroke="#fda4af" stroke-width="3" transform="translate(${tdx > 0 ? -18 : 0},0)"/>
  <!-- murtaklar -->
  ${rep(316, 290, 78)}
  ${rep(544 + tdx, 290, mode === "abscess" ? 96 : 78)}
  <!-- til ildizi -->
  <path d="M250 430 C330 400 530 400 610 430 C560 480 300 480 250 430Z" fill="rgba(251,113,133,0.25)" stroke="#fda4af" stroke-width="3"/>
  <text x="316" y="396" text-anchor="middle" fill="#fda4af" font-size="15" font-weight="800" ${FONT}>Tanglay murtagi</text>
  <text x="430" y="274" text-anchor="middle" fill="#e0e7ff" font-size="14" ${FONT}>uvula</text>
  <text x="430" y="52" text-anchor="middle" fill="#a5b4fc" font-size="15" font-weight="700" ${FONT}>yumshoq tanglay</text>
  ${pill(300, 508, 260, slide && slide.caption ? slide.caption : "Faringoskopiya manzarasi", C.cy)}
  </svg>`;
}

/* ---------- 5. HIQILDOQ (old ko‘rinish + ovoz boylamlari) ---------- */
function svgLarynx(t, slide) {
  const open = 0.5 + 0.5 * Math.sin(t * 2.4);
  const gap = 8 + open * 34;
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="280" rx="360" ry="240" fill="rgba(129,140,248,0.06)"/>
  <!-- til osti suyagi -->
  <path d="M330 70 C380 52 480 52 530 70" stroke="#fde68a" stroke-width="9" stroke-linecap="round"/>
  <text x="430" y="40" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="700" ${FONT}>til osti suyagi</text>
  <!-- hiqildoq usti -->
  <path d="M430 96 C380 100 360 140 376 184 L484 184 C500 140 480 100 430 96Z" fill="rgba(165,243,252,0.28)" stroke="#a5f3fc" stroke-width="3.5"/>
  <!-- qalqonsimon tog‘ay -->
  <path d="M356 200 L430 188 L504 200 L496 306 L430 330 L364 306Z" fill="rgba(129,140,248,0.26)" stroke="#a5b4fc" stroke-width="4"/>
  <path d="M430 188 L430 330" stroke="#c7d2fe" stroke-width="3" opacity="0.7"/>
  <!-- uzuksimon tog‘ay -->
  <path d="M368 330 C368 316 492 316 492 330 L488 366 C470 380 390 380 372 366Z" fill="rgba(244,114,182,0.28)" stroke="#f9a8d4" stroke-width="4"/>
  <!-- traxeya halqalari -->
  ${[0, 1, 2, 3].map((i) => `<path d="M${384 + i * 1} ${392 + i * 36} C${410} ${404 + i * 36} ${450} ${404 + i * 36} ${476 - i * 1} ${392 + i * 36}" stroke="#7ee8fa" stroke-width="9" stroke-linecap="round"/>`).join("")}
  <path d="M388 380 L388 520 M472 380 L472 520" stroke="rgba(126,232,250,0.45)" stroke-width="3"/>
  <!-- laringoskopik ko‘rinish (inset) -->
  <circle cx="700" cy="250" r="110" fill="rgba(15,28,52,0.75)" stroke="#a5f3fc" stroke-width="3"/>
  <path d="M700 168 C660 190 656 240 676 274 L700 330 L724 274 C744 240 740 190 700 168Z" fill="rgba(251,113,133,0.12)" stroke="rgba(253,164,175,0.5)" stroke-width="2"/>
  <path d="M692 212 L${(692 - gap).toFixed(1)} 300 L692 302Z" fill="rgba(255,255,255,0.78)"/>
  <path d="M708 212 L${(708 + gap).toFixed(1)} 300 L708 302Z" fill="rgba(255,255,255,0.78)"/>
  <text x="700" y="372" text-anchor="middle" fill="#e0f2fe" font-size="15" font-weight="700" ${FONT}>Ovoz yorig‘i (laringoskopiya)</text>
  <!-- belgilar -->
  <text x="150" y="150" fill="#a5f3fc" font-size="16" font-weight="700" ${FONT}>Hiqildoq usti</text>
  <path d="M250 146 L372 150" stroke="#a5f3fc" stroke-width="1.8" stroke-dasharray="3 5"/>
  <text x="124" y="260" fill="#c7d2fe" font-size="16" font-weight="700" ${FONT}>Qalqonsimon tog‘ay</text>
  <path d="M286 256 L376 254" stroke="#c7d2fe" stroke-width="1.8" stroke-dasharray="3 5"/>
  <text x="140" y="350" fill="#f9a8d4" font-size="16" font-weight="700" ${FONT}>Uzuksimon tog‘ay</text>
  <path d="M276 346 L372 346" stroke="#f9a8d4" stroke-width="1.8" stroke-dasharray="3 5"/>
  <text x="150" y="440" fill="#7ee8fa" font-size="16" font-weight="700" ${FONT}>Traxeya</text>
  <path d="M220 436 L380 440" stroke="#7ee8fa" stroke-width="1.8" stroke-dasharray="3 5"/>
  ${pill(560, 440, 260, "IV–VI bo‘yin umurtqalari", C.in)}
  </svg>`;
}

/* ---------- 6. NOG‘ORA PARDA (otoskopik manzara) ---------- */
function svgTympanic(t, slide) {
  const mode = slide && slide.mode ? slide.mode : "normal"; // normal | otitis | perf | retract
  const bg = mode === "otitis" ? "rgba(244,63,94,0.45)" : "rgba(226,232,240,0.30)";
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <ellipse cx="430" cy="280" rx="360" ry="240" fill="rgba(56,217,245,0.05)"/>
  <circle cx="430" cy="280" r="232" fill="rgba(8,14,28,0.75)" stroke="#a5f3fc" stroke-width="4"/>
  <ellipse cx="430" cy="280" rx="190" ry="206" fill="${bg}" stroke="#e2e8f0" stroke-width="3"/>
  <!-- kvadrantlar -->
  <line x1="430" y1="74" x2="430" y2="486" stroke="rgba(165,243,252,0.35)" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="240" y1="280" x2="620" y2="280" stroke="rgba(165,243,252,0.35)" stroke-width="2" stroke-dasharray="6 6"/>
  <!-- bolg‘acha dastasi -->
  <path d="M430 150 L${mode === "retract" ? 408 : 418} 312" stroke="#f8fafc" stroke-width="12" stroke-linecap="round"/>
  <circle cx="432" cy="144" r="10" fill="#ffffff" stroke="#93c5fd" stroke-width="3"/>
  <!-- yorug‘lik konusi -->
  ${mode === "otitis" || mode === "perf" ? "" : `<path d="M418 316 L486 420 L380 396Z" fill="rgba(255,255,255,${(0.55 + glow * 0.25).toFixed(2)})"/>`}
  ${mode === "perf" ? `<ellipse cx="500" cy="360" rx="${(26 + glow * 4).toFixed(1)}" ry="20" fill="rgba(2,6,23,0.95)" stroke="#fde68a" stroke-width="3"/>` : ""}
  ${mode === "otitis" ? `<path d="M470 300 C520 330 520 392 470 420" stroke="#fde68a" stroke-width="4" stroke-dasharray="6 6"/>` : ""}
  <!-- shrapnell -->
  <path d="M390 108 C410 90 450 90 472 108" stroke="#a5b4fc" stroke-width="5" stroke-linecap="round"/>
  <text x="330" y="120" fill="#c7d2fe" font-size="14" font-weight="700" text-anchor="end" ${FONT}>pars flaccida</text>
  <!-- kvadrant yorliqlari -->
  <g fill="#cbd5e1" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>
    <text x="340" y="200">old-yuqori</text><text x="520" y="200">orqa-yuqori</text>
    <text x="340" y="380">old-pastki</text><text x="530" y="450">orqa-pastki</text>
  </g>
  <text x="130" y="320" fill="#fde68a" font-size="16" font-weight="800" text-anchor="middle" ${FONT}>Yorug‘lik</text>
  <text x="130" y="342" fill="#fde68a" font-size="16" font-weight="800" text-anchor="middle" ${FONT}>konusi</text>
  <path d="M184 330 L386 392" stroke="#fde68a" stroke-width="2" stroke-dasharray="4 5"/>
  <text x="720" y="160" fill="#f8fafc" font-size="16" font-weight="800" text-anchor="middle" ${FONT}>Bolg‘acha</text>
  <text x="720" y="182" fill="#f8fafc" font-size="16" font-weight="800" text-anchor="middle" ${FONT}>dastasi</text>
  <path d="M660 170 L446 200" stroke="#f8fafc" stroke-width="2" stroke-dasharray="4 5"/>
  ${pill(250, 510, 360, slide && slide.caption ? slide.caption : "O‘ng quloq: konus soat 5 da", C.cy)}
  </svg>`;
}

/* ---------- 7. AUDIOGRAMMA ---------- */
function svgAudiogram(t, slide) {
  const mode = slide && slide.mode ? slide.mode : "sensorineural";
  const fx = [125, 250, 500, 1000, 2000, 4000, 8000];
  const X0 = 150, X1 = 780, Y0 = 70, Y1 = 470;
  const xs = (i) => X0 + (i * (X1 - X0)) / 6;
  const ys = (db) => Y0 + ((db + 10) / 130) * (Y1 - Y0);
  const air = mode === "conductive" ? [45, 45, 50, 50, 45, 40, 45] : mode === "normal" ? [10, 10, 5, 10, 5, 10, 15] : [15, 20, 30, 45, 60, 70, 75];
  const bone = mode === "conductive" ? [10, 10, 10, 10, 10, 15, 15] : air.map((v) => v - 5);
  const pathOf = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${xs(i)} ${ys(v)}`).join(" ");
  const prog = Math.min(1, t / 3);
  let grid = "";
  for (let db = 0; db <= 110; db += 10) grid += `<line x1="${X0}" y1="${ys(db)}" x2="${X1}" y2="${ys(db)}" stroke="rgba(255,255,255,0.12)"/><text x="${X0 - 12}" y="${ys(db) + 5}" text-anchor="end" fill="#94a3b8" font-size="13" ${FONT}>${db}</text>`;
  fx.forEach((f, i) => { grid += `<line x1="${xs(i)}" y1="${Y0}" x2="${xs(i)}" y2="${Y1}" stroke="rgba(255,255,255,0.10)"/><text x="${xs(i)}" y="${Y0 - 14}" text-anchor="middle" fill="#94a3b8" font-size="13" ${FONT}>${f}</text>`; });
  const dots = air.map((v, i) => i / 6 <= prog ? `<circle cx="${xs(i)}" cy="${ys(v)}" r="9" fill="none" stroke="#fb7185" stroke-width="3.5"/>` : "").join("");
  const xm = bone.map((v, i) => i / 6 <= prog ? `<path d="M${xs(i) - 7} ${ys(v) - 7} l14 14 M${xs(i) + 7} ${ys(v) - 7} l-14 14" stroke="#60a5fa" stroke-width="3.5"/>` : "").join("");
  return `<svg width="860" height="560" viewBox="0 0 860 560" fill="none">
  <rect x="${X0}" y="${ys(-10)}" width="${X1 - X0}" height="${ys(25) - ys(-10)}" fill="rgba(94,234,212,0.14)"/>
  ${grid}
  <text x="${(X0 + X1) / 2}" y="30" text-anchor="middle" fill="#e0f2fe" font-size="16" font-weight="700" ${FONT}>Chastota, Gs</text>
  <text x="48" y="${(Y0 + Y1) / 2}" fill="#e0f2fe" font-size="16" font-weight="700" transform="rotate(-90 48 ${(Y0 + Y1) / 2})" text-anchor="middle" ${FONT}>Eshitish chegarasi, dB</text>
  <path d="${pathOf(air)}" stroke="#fb7185" stroke-width="3.5" stroke-linejoin="round" opacity="${prog > 0.2 ? 1 : 0}"/>
  <path d="${pathOf(bone)}" stroke="#60a5fa" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round" opacity="${prog > 0.2 ? 1 : 0}"/>
  ${dots}${xm}
  <text x="${X0 + 14}" y="${ys(8)}" fill="#5eead4" font-size="14" font-weight="700" ${FONT}>Me’yor 0–25 dB</text>
  <circle cx="190" cy="518" r="8" fill="none" stroke="#fb7185" stroke-width="3"/><text x="206" y="523" fill="#fda4af" font-size="14" ${FONT}>havo o‘tkazuvchanligi</text>
  <path d="M434 511 l12 12 M446 511 l-12 12" stroke="#60a5fa" stroke-width="3"/><text x="456" y="523" fill="#93c5fd" font-size="14" ${FONT}>suyak o‘tkazuvchanligi</text>
  </svg>`;
}

/* ---------- 8. KONSEPT-XARITA (markaz + tugunlar) ---------- */
function svgConceptMap(t, slide) {
  const nodes = (slide && slide.nodes) || [];
  const center = (slide && slide.center) || "";
  const n = nodes.length;
  const cx = 430, cy = 280, rx = 300, ry = 190;
  const cols = [C.cy, C.bl, C.in, C.tl, C.am, C.ro];
  let s = `<svg width="860" height="560" viewBox="0 0 860 560" fill="none"><ellipse cx="430" cy="280" rx="370" ry="245" fill="rgba(56,217,245,0.05)"/>`;
  const act = Math.floor(t / 2.4) % Math.max(1, n);
  nodes.forEach((nd, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    const col = cols[i % cols.length];
    const is = i === act;
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-opacity="${is ? 0.95 : 0.45}" stroke-width="${is ? 4 : 2.5}" stroke-dasharray="${is ? "0" : "6 7"}"/>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${(84 + 4 * Math.sin(t * 2)).toFixed(1)}" fill="rgba(12,24,46,0.97)"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${(84 + 4 * Math.sin(t * 2)).toFixed(1)}" fill="rgba(56,217,245,0.16)" stroke="#67e8f9" stroke-width="4"/>`;
  wrapLines(center, 13).slice(0, 3).forEach((ln, k, arr) => { s += svgLabel(cx, cy + 6 + (k - (arr.length - 1) / 2) * 24, ln, "#ffffff", 19, 800); });
  nodes.forEach((nd, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    const col = cols[i % cols.length];
    const is = i === act;
    const w = 214, h = 64;
    s += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="22" fill="${is ? "rgba(56,217,245,0.24)" : "rgba(15,28,52,0.82)"}" stroke="${col}" stroke-width="${is ? 3.5 : 2}"/>`;
    s += svgLabel(x.toFixed(1), (y - (nd.sub ? 6 : -6)).toFixed(1), nd.label, "#ffffff", 17, 800);
    if (nd.sub) s += svgLabel(x.toFixed(1), (y + 17).toFixed(1), nd.sub, "#b6c8e2", 13, 500);
  });
  return s + `</svg>`;
}

/* ---------- 9. DAVR CHIZIG‘I ---------- */
function svgTimeline(t, slide) {
  const nodes = (slide && slide.nodes) || [];
  const n = nodes.length;
  const X0 = 90, X1 = 770, Y = 280;
  const prog = 1;
  let s = `<svg width="860" height="560" viewBox="0 0 860 560" fill="none"><ellipse cx="430" cy="280" rx="370" ry="240" fill="rgba(253,230,138,0.04)"/>`;
  s += `<line x1="${X0}" y1="${Y}" x2="${X1}" y2="${Y}" stroke="rgba(255,255,255,0.2)" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="${X0}" y1="${Y}" x2="${(X0 + (X1 - X0) * prog).toFixed(1)}" y2="${Y}" stroke="#38d9f5" stroke-width="6" stroke-linecap="round"/>`;
  nodes.forEach((nd, i) => {
    const x = X0 + ((X1 - X0) * i) / Math.max(1, n - 1);
    const up = i % 2 === 0;
    const reached = i / Math.max(1, n - 1) <= prog + 0.02;
    const col = reached ? "#fde68a" : "#64748b";
    s += `<circle cx="${x}" cy="${Y}" r="${reached ? 14 : 10}" fill="${reached ? "#fde68a" : "#0f172a"}" stroke="${col}" stroke-width="4"/>`;
    s += `<line x1="${x}" y1="${Y + (up ? -16 : 16)}" x2="${x}" y2="${Y + (up ? -60 : 60)}" stroke="${col}" stroke-width="2.5"/>`;
    const by = up ? Y - 170 : Y + 66;
    s += `<rect x="${x - 78}" y="${by}" width="156" height="108" rx="18" fill="rgba(15,28,52,0.84)" stroke="${col}" stroke-width="2" opacity="${reached ? 1 : 0.45}"/>`;
    s += svgLabel(x, by + 28, nd.label, reached ? "#fde68a" : "#94a3b8", 17, 800);
    wrapLines(nd.sub || "", 17).slice(0, 4).forEach((ln, k) => { s += svgLabel(x, by + 52 + k * 18, ln, "#dbe7f5", 13, 500); });
  });
  return s + `</svg>`;
}

/* ---------- 10. NAFAS YO‘LI VA STENOZ BOSQICHLARI ---------- */
function svgAirway(t, slide) {
  const st = ["I Kompensatsiya", "II Subkompensatsiya", "III Dekompensatsiya", "IV Asfiksiya"];
  const cols = ["#5eead4", "#fde68a", "#fdba74", "#fb7185"];
  const lum = [76, 56, 34, 14];
  const act = Math.min(3, Math.floor(t / 3.2) % 4);
  let s = `<svg width="860" height="560" viewBox="0 0 860 560" fill="none"><ellipse cx="430" cy="280" rx="370" ry="240" fill="rgba(244,63,94,0.05)"/>`;
  st.forEach((nm, i) => {
    const cx = 130 + i * 200;
    const on = i === act;
    s += `<g opacity="${on ? 1 : 0.62}">`;
    s += `<circle cx="${cx}" cy="230" r="86" fill="rgba(15,28,52,0.8)" stroke="${cols[i]}" stroke-width="${on ? 5 : 3}"/>`;
    s += `<circle cx="${cx}" cy="230" r="${lum[i] + (on ? 2 * Math.sin(t * 5) : 0)}" fill="rgba(2,6,23,0.95)" stroke="rgba(224,242,254,0.5)" stroke-width="2"/>`;
    s += svgLabel(cx, 352, nm.split(" ")[0], cols[i], 30, 800);
    s += svgLabel(cx, 380, nm.split(" ")[1], "#e0f2fe", 15, 700);
    s += `</g>`;
  });
  const info = [["Zo‘riqishda stridor", "tinch holatda hansirash yo‘q"], ["Tinch holatda stridor", "yordamchi mushaklar ishtirok etadi"], ["Sianoz, bezovtalik", "nabz tez, ter bosadi"], ["Nafas to‘xtab-to‘xtab", "ong yo‘qoladi — shoshilinch!"]];
  info.forEach((it, i) => {
    const cx = 130 + i * 200;
    s += svgLabel(cx, 420, it[0], "#cbd5e1", 13, 600) + svgLabel(cx, 440, it[1], "#94a3b8", 12, 500);
  });
  s += `<path d="M60 490 L800 490" stroke="rgba(255,255,255,0.18)" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M60 490 L${(60 + 740 * ((act + 1) / 4)).toFixed(1)} 490" stroke="${cols[act]}" stroke-width="5" stroke-linecap="round"/>`;
  s += svgLabel(430, 526, "Havo o‘tish yo‘lining torayishi →", "#e0f2fe", 15, 700);
  return s + `</svg>`;
}

/* ---------- HERO EMBLEMALARI (640x620) ---------- */
function heroShell(t, inner, tags) {
  const p = [(t * 0.5) % 1, (t * 0.5 + 0.33) % 1, (t * 0.5 + 0.66) % 1];
  const fy = Math.sin(t * 1.4) * 8;
  const rings = p.map((q) => `<circle cx="320" cy="310" r="${(110 + q * 175).toFixed(1)}" stroke="#67e8f9" stroke-width="2.2" stroke-opacity="${((1 - q) * 0.5).toFixed(3)}"/>`).join("");
  return `<svg width="640" height="620" viewBox="0 0 640 620" fill="none">
    <defs><radialGradient id="hgx" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#38d9f5" stop-opacity="0.34"/><stop offset="65%" stop-color="#3b82f6" stop-opacity="0.10"/><stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/></radialGradient></defs>
    <circle cx="320" cy="310" r="275" fill="url(#hgx)"/>${rings}
    <g transform="translate(0, ${fy.toFixed(2)})">
      <circle cx="320" cy="310" r="168" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <circle cx="320" cy="310" r="144" fill="rgba(14,165,233,0.09)" stroke="rgba(125,211,252,0.26)" stroke-width="1.5" stroke-dasharray="6 8" transform="rotate(${(t * 14) % 360} 320 310)"/>
      ${inner}
    </g>
    <g transform="translate(52, 86)"><rect width="190" height="46" rx="23" fill="rgba(15,28,52,0.72)" stroke="rgba(56,217,245,0.45)" stroke-width="1.5"/><text x="95" y="29" text-anchor="middle" fill="#a5f3fc" font-size="16" font-weight="700" ${FONT}>${tags[0]}</text></g>
    <g transform="translate(402, 488)"><rect width="196" height="46" rx="23" fill="rgba(15,28,52,0.72)" stroke="rgba(129,140,248,0.5)" stroke-width="1.5"/><text x="98" y="29" text-anchor="middle" fill="#c7d2fe" font-size="16" font-weight="700" ${FONT}>${tags[1]}</text></g>
  </svg>`;
}
const GR = `<defs><linearGradient id="emg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a5f3fc"/><stop offset="50%" stop-color="#38d9f5"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>`;
const EMBLEMS = {
  nose_hero: `${GR}<path d="M320 190 C326 250 332 300 344 340 C360 346 372 358 360 374 C346 388 322 380 320 380 C318 380 294 388 280 374 C268 358 280 346 296 340 C308 300 314 250 320 190Z" stroke="url(#emg)" stroke-width="12" stroke-linejoin="round" fill="rgba(56,217,245,0.12)"/><path d="M262 214 C282 188 300 196 312 214 M328 214 C340 196 358 188 378 214" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/><circle cx="298" cy="372" r="6" fill="#fde68a"/><circle cx="342" cy="372" r="6" fill="#fde68a"/>`,
  throat_hero: `${GR}<path d="M250 196 C250 150 390 150 390 196 L384 300 C384 340 360 380 332 400 L332 440 L308 440 L308 400 C280 380 256 340 256 300Z" stroke="url(#emg)" stroke-width="12" stroke-linejoin="round" fill="rgba(56,217,245,0.12)"/><ellipse cx="284" cy="268" rx="14" ry="26" fill="rgba(253,230,138,0.5)" stroke="#fde68a" stroke-width="5"/><ellipse cx="356" cy="268" rx="14" ry="26" fill="rgba(253,230,138,0.5)" stroke="#fde68a" stroke-width="5"/>`,
  larynx_hero: `${GR}<path d="M270 210 L320 196 L370 210 L364 300 L320 320 L276 300Z" stroke="url(#emg)" stroke-width="12" stroke-linejoin="round" fill="rgba(129,140,248,0.2)"/><path d="M280 326 C280 316 360 316 360 326 L358 352 C346 362 294 362 282 352Z" stroke="#f9a8d4" stroke-width="9" fill="rgba(244,114,182,0.2)"/><path d="M300 270 L320 240 L340 270" stroke="#fde68a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2].map((i) => `<path d="M290 ${372 + i * 22} C310 ${382 + i * 22} 330 ${382 + i * 22} 350 ${372 + i * 22}" stroke="#7ee8fa" stroke-width="7" stroke-linecap="round"/>`).join("")}`,
  book_hero: `${GR}<path d="M320 230 C280 206 240 206 212 218 L212 388 C240 376 280 376 320 400 C360 376 400 376 428 388 L428 218 C400 206 360 206 320 230Z" stroke="url(#emg)" stroke-width="11" stroke-linejoin="round" fill="rgba(56,217,245,0.12)"/><path d="M320 230 L320 400" stroke="#e0f2fe" stroke-width="6"/><path d="M240 252 L296 262 M240 282 L296 292 M240 312 L296 322 M344 262 L400 252 M344 292 L400 282 M344 322 L400 312" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>`,
  care_hero: `${GR}<rect x="236" y="226" width="168" height="168" rx="40" stroke="url(#emg)" stroke-width="12" fill="rgba(56,217,245,0.12)"/><path d="M320 262 L320 358 M272 310 L368 310" stroke="#fde68a" stroke-width="16" stroke-linecap="round"/><path d="M264 190 C290 170 350 170 376 190" stroke="#a5f3fc" stroke-width="7" stroke-linecap="round"/>`,
  tooth_hero: `${GR}<circle cx="320" cy="310" r="96" stroke="url(#emg)" stroke-width="11" fill="rgba(56,217,245,0.1)"/><path d="M320 244 L320 316 L360 316" stroke="#fde68a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
};
function heroSvg(kind, t, slide) {
  if (kind === "ear_hero" || !EMBLEMS[kind]) return svgEarHero(t);
  const tags = (slide && slide.tags) || ["LOR • Hamshiralik ishi", "Nazariya + amaliyot"];
  return heroShell(t, EMBLEMS[kind], tags);
}

/* ---------- DISPETCHER ---------- */
function diagramSvg(kind, t, slide) {
  switch (kind) {
    case "ear_overview": return svgEarOverview(t, slide.duration);
    case "outer_ear": return svgOuterEar(t);
    case "middle_ear": return svgMiddleEar(t);
    case "inner_ear": return svgInnerEar(t);
    case "nose_sinus": return svgNoseSinus(t, slide);
    case "nose_septum": return svgNoseSeptum(t);
    case "pharynx": return svgPharynx(t, slide);
    case "tonsils": return svgTonsils(t, slide);
    case "larynx": return svgLarynx(t, slide);
    case "tympanic": return svgTympanic(t, slide);
    case "audiogram": return svgAudiogram(t, slide);
    case "concept_map": return svgConceptMap(t, slide);
    case "timeline": return svgTimeline(t, slide);
    case "airway": return svgAirway(t, slide);
    default: return svgConceptMap(t, slide);
  }
}

/* ---------- Klinik ikonkalar (qo‘shimcha) ---------- */
window.extraIcon = function (kind, t) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const base = (stroke, inner) => `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  switch (kind) {
    case "drop": return base("#7ee8fa", `<path d="M12 3 C7 10 5 13 5 16 a7 7 0 0 0 14 0 c0-3-2-6-7-13z"/>`);
    case "bleed": return base("#fda4af", `<path d="M12 2 C8 8 6 11 6 14 a6 6 0 0 0 12 0 c0-3-2-6-6-12z"/><path d="M9.5 15 a2.5 2.5 0 0 0 2.5 2.5" stroke="#fff" opacity="${(0.5 + pulse * 0.5).toFixed(2)}"/>`);
    case "airway": return base("#fda4af", `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2" stroke="#fff" opacity="${(0.5 + pulse * 0.5).toFixed(2)}"/>`);
    case "alert": return base("#fda4af", `<path d="M12 3 L22 20 H2Z"/><path d="M12 10 v5 M12 17.6 v.4"/>`);
    case "check": return base("#7ee8fa", `<circle cx="12" cy="12" r="9"/><path d="M8 12.4 l2.8 2.8 L16 9.6"/>`);
    case "book": return base("#fde68a", `<path d="M12 6 C9 4 6 4 3 5 V19 c3-1 6-1 9 1 3-2 6-2 9-1 V5 c-3-1-6-1-9 1z"/><path d="M12 6 V20"/>`);
    case "heart": return base("#fda4af", `<path d="M12 20 C4 14 3 10 5 7 a4 4 0 0 1 7 1 a4 4 0 0 1 7-1 c2 3 1 7-7 13z"/>`);
    case "thermo": return base("#fde68a", `<path d="M10 4 a2 2 0 0 1 4 0 v9 a4 4 0 1 1-4 0z"/>`);
    case "hand": return base("#7ee8fa", `<path d="M8 12 V5 a1.5 1.5 0 0 1 3 0 V11 V4 a1.5 1.5 0 0 1 3 0 V11 V6 a1.5 1.5 0 0 1 3 0 V14 c0 4-2 7-6 7 s-6-3-6-6 l-1-3 a1.5 1.5 0 0 1 3-1z"/>`);
    default: return null;
  }
};
window.heroSvg = heroSvg;
window.diagramSvg = diagramSvg;
