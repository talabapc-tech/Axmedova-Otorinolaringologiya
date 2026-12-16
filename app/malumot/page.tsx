"use client";

import React from "react";
import { LITERATURE, MODULE } from "@/lib/data";
import { useApp } from "@/components/AppContext";

export default function InfoPage() {
  const { t, theme, toggleTheme, alphabet, toggleAlphabet } = useApp();

  return (
    <>
      <div>
        <h1 className="page-title">{t("Modul pasporti va sozlamalar")}</h1>
        <p className="page-sub">{t("Rasmiy taqvimiy-mavzular rejasi ma’lumotlari")}</p>
      </div>

      <section className="lg-card" style={{ padding: 24, display: "grid", gap: 12 }}>
        <h2 style={{ fontSize: 20 }}>{t("Asosiy ma’lumotlar")}</h2>
        <div style={{ display: "grid", gap: 8, fontSize: 15 }}>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("Ta’lim muassasasi:")}</span> <strong>{t(MODULE.org)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("Fan / Modul:")}</span> <strong>{t(MODULE.fullTitle)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("Mutaxassislik:")}</span> <strong>{MODULE.specCode} — {t(MODULE.specName)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("Fan o‘qituvchisi:")}</span> <strong>{t(MODULE.teacher)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("Kafedra:")}</span> <strong>{t(MODULE.department)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("O‘IBDO‘:")}</span> <strong>{t(MODULE.deputy)}</strong></div>
          <div><span style={{ color: "var(--ink-muted)" }}>{t("O‘quv yili / Semestr:")}</span> <strong>{t(MODULE.year)} • {t(MODULE.semester)}</strong></div>
          <div>
            <span style={{ color: "var(--ink-muted)" }}>{t("Soatlar taqsimoti:")}</span>{" "}
            <strong>
              {t(`Jami ${MODULE.hours.total} soat (${MODULE.hours.theory}s nazariy + ${MODULE.hours.practice}s amaliy + ${MODULE.hours.independent}s mustaqil ta’lim)`)}
            </strong>
          </div>
        </div>
      </section>

      <section className="lg-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
        <h2 style={{ fontSize: 20 }}>{t("Interfeys sozlamalari")}</h2>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 700 }}>{t("Mavzu ko‘rinishi (Apple iOS 26)")}</div>
            <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{t("Kunduzgi yoki tungi Liquid Glass rejimi")}</div>
          </div>
          <button type="button" className="pill-btn primary" onClick={toggleTheme}>
            {theme === "dark" ? `☀️ ${t("Kunduzgi rejimga o‘tish")}` : `🌙 ${t("Tungi rejimga o‘tish")}`}
          </button>
        </div>

        <div style={{ height: 1, background: "var(--glass-line)" }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 700 }}>{t("O‘zbek lotin alifbosi")}</div>
            <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{t("An’anaviy (o‘, g‘, sh, ch) ⇄ Yangi (ö, ğ, ş, ç)")}</div>
          </div>
          <button type="button" className="pill-btn primary" onClick={toggleAlphabet}>
            {alphabet === "anana" ? "Yangi alifbo (Ö, Ğ, Ş, Ç)" : "An’anaviy (O‘, G‘, Sh, Ch)"}
          </button>
        </div>
      </section>

      <section className="lg-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
        <h2 style={{ fontSize: 20 }}>{t("Tavsiya etilgan adabiyotlar")}</h2>
        <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "var(--ink-soft)", fontSize: 15 }}>
          {LITERATURE.map((l, i) => <li key={i}>{t(l)}</li>)}
        </ol>
      </section>
    </>
  );
}
