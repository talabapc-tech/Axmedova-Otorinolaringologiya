"use client";

import React, { useState } from "react";
import { QuizItem } from "@/lib/data";
import { useApp } from "./AppContext";

export function QuizWidget({ items, title }: { items: QuizItem[]; title?: string }) {
  const { t } = useApp();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!items.length) return null;

  const cur = items[idx];

  const choose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === cur.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / items.length) * 100);
    return (
      <div className="lg-card" style={{ padding: 28, textAlign: "center", display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        <span className={`badge ${pct >= 70 ? "ok" : "amber"}`}>{t("TEST NATIJASI")}</span>
        <div style={{ fontSize: 52, fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--accent)" }}>{pct}%</div>
        <div style={{ fontSize: 17, fontWeight: 600 }}>
          {score} / {items.length} {t("ta to‘g‘ri javob")}
        </div>
        <button type="button" className="pill-btn primary" onClick={restart}>
          ↻ {t("Qaytadan yechish")}
        </button>
      </div>
    );
  }

  return (
    <div className="lg-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <span className="badge">{title ? t(title) : t("NAZORAT TESTI")}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-muted)" }}>
          {idx + 1} / {items.length}
        </span>
      </div>

      <h3 style={{ fontSize: 20, lineHeight: 1.35 }}>{t(cur.q)}</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {cur.options.map((opt, i) => {
          let cls = "q-opt";
          if (picked !== null) {
            if (i === cur.answer) cls += " ok";
            else if (i === picked) cls += " bad";
          }
          return (
            <button key={i} type="button" className={cls} disabled={picked !== null} onClick={() => choose(i)}>
              {String.fromCharCode(65 + i)}) {t(opt)}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div style={{ padding: 14, borderRadius: 16, background: picked === cur.answer ? "var(--ok-tint)" : "var(--amber-tint)", fontSize: 14 }}>
          <strong>{picked === cur.answer ? t("To‘g‘ri!") : t("Izoh:")}</strong> {t(cur.explain)}
        </div>
      )}

      {picked !== null && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="button" className="pill-btn primary" onClick={next}>
            {idx + 1 >= items.length ? t("Natijani ko‘rish") : t("Keyingi savol →")}
          </button>
        </div>
      )}
    </div>
  );
}
