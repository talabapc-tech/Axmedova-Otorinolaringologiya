"use client";

import React, { useMemo, useState } from "react";
import { GLOSSARY } from "@/lib/data";
import { useApp } from "@/components/AppContext";

export default function GlossaryPage() {
  const { t } = useApp();
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("ALL");

  const letters = useMemo(() => ["ALL", ...Array.from(new Set(GLOSSARY.map((g) => g.group))).sort()], []);

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return GLOSSARY.filter((g) => {
      if (letter !== "ALL" && g.group !== letter) return false;
      if (!query) return true;
      return g.term.toLowerCase().includes(query) || g.def.toLowerCase().includes(query);
    });
  }, [q, letter]);

  return (
    <>
      <div>
        <h1 className="page-title">{t("Glossariy (Atamalar lug‘ati)")}</h1>
        <p className="page-sub">{t(`${GLOSSARY.length} ta asosiy otorinolaringologik atamalar izohi`)}</p>
      </div>

      <input
        className="ios-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("Atama yoki ta’rif bo‘yicha qidirish...")}
      />

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {letters.map((l) => (
          <button
            key={l}
            type="button"
            className={`pill-btn ${letter === l ? "primary" : ""}`}
            style={{ padding: "6px 12px", fontSize: 12 }}
            onClick={() => setLetter(l)}
          >
            {l === "ALL" ? t("Barchasi") : l}
          </button>
        ))}
      </div>

      <div className="lg-card ios-list">
        {items.map((g) => (
          <div key={g.term} className="ios-row" style={{ gridTemplateColumns: "auto 1fr", cursor: "default" }}>
            <div className="code-bubble">{g.group}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{t(g.term)}</div>
              <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 3 }}>{t(g.def)}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
