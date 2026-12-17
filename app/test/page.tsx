"use client";

import React, { useState } from "react";
import { EXAM_BANK, GLOSSARY, TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";
import { QuizWidget } from "@/components/QuizWidget";

export default function TestPage() {
  const { t } = useApp();
  const [tab, setTab] = useState<"exam" | "cards">("exam");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sel, setSel] = useState<string>("all");
  const selTopic = TOPICS.find((x) => x.slug === sel);
  const items = selTopic ? selTopic.quiz : EXAM_BANK;

  const curCard = GLOSSARY[cardIdx];

  return (
    <>
      <div>
        <h1 className="page-title">{t("Bilim nazorati va trenajyor")}</h1>
        <p className="page-sub">{t("Otorinolaringologiya bo‘yicha interaktiv testlar va flesh-kartalar")}</p>
      </div>

      <div className="segmented">
        <button type="button" className={`seg-btn ${tab === "exam" ? "active" : ""}`} onClick={() => setTab("exam")}>
          ✅ {t("Testlar")} ({EXAM_BANK.length})
        </button>
        <button type="button" className={`seg-btn ${tab === "cards" ? "active" : ""}`} onClick={() => setTab("cards")}>
          🃏 {t("Flesh-kartalar")} ({GLOSSARY.length})
        </button>
      </div>

      {tab === "exam" ? (
        <>
          <div className="lg-soft" style={{ padding: 14, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <label htmlFor="topicSel" style={{ fontWeight: 700, fontSize: 14 }}>{t("Mavzu bo‘yicha test:")}</label>
            <select
              id="topicSel"
              value={sel}
              onChange={(e) => setSel(e.target.value)}
              style={{ flex: 1, minWidth: 220, padding: "10px 12px", borderRadius: 12, border: "1px solid var(--glass-line)", background: "var(--glass-fill, transparent)", color: "var(--ink)", font: "inherit" }}
            >
              <option value="all">{t(`Barcha mavzular — umumiy (${EXAM_BANK.length} ta)`)}</option>
              {TOPICS.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.code} • {t(x.shortTitle)} ({x.quiz.length} ta)
                </option>
              ))}
            </select>
          </div>
          <QuizWidget key={sel} items={items} title={selTopic ? `${selTopic.code} • NAZORAT TESTI` : "UMUMIY IMTIHON TRENAJYORI"} />
        </>
      ) : (
        <div className="lg-card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 18, alignItems: "center", textAlign: "center" }}>
          <span className="badge">{cardIdx + 1} / {GLOSSARY.length} • {t("FLESH-KARTA")}</span>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="lg-soft"
            style={{
              width: "100%",
              minHeight: 220,
              padding: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              border: "1px solid var(--accent)",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.08em" }}>
              {flipped ? t("IZOH (ORQA TOMON)") : t("ATAMA (OLD TOMON — BOSING)")}
            </div>
            <div style={{ fontSize: flipped ? 19 : 30, fontWeight: flipped ? 500 : 800, fontFamily: "var(--font-display)", lineHeight: 1.3 }}>
              {flipped ? t(curCard.def) : t(curCard.term)}
            </div>
          </button>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className="pill-btn"
              onClick={() => { setFlipped(false); setCardIdx((i) => (i - 1 + GLOSSARY.length) % GLOSSARY.length); }}
            >
              ← {t("Oldingi")}
            </button>
            <button type="button" className="pill-btn primary" onClick={() => setFlipped((f) => !f)}>
              ↻ {t("Aylantirish")}
            </button>
            <button
              type="button"
              className="pill-btn"
              onClick={() => { setFlipped(false); setCardIdx((i) => (i + 1) % GLOSSARY.length); }}
            >
              {t("Keyingi")} →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
