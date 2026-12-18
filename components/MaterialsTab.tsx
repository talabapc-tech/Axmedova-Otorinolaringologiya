"use client";

import React, { useEffect, useState } from "react";
import { RESOURCES } from "@/lib/generated/resources";
import { useApp } from "@/components/AppContext";

const FILES: { file: string; label: string; icon: string }[] = [
  { file: "01_Maruza_matni", label: "Ma’ruza matni", icon: "📖" },
  { file: "02_Oqitish_metodlari", label: "O‘qitish metodlari", icon: "🧩" },
  { file: "03_Nazorat_materiallari", label: "Nazorat materiallari", icon: "✅" },
  { file: "04_Didaktik_material", label: "Didaktik material", icon: "🗂️" },
  { file: "06_Taqdimot", label: "Taqdimot", icon: "🖥️" },
];

function Slides({ slug, count }: { slug: string; count: number }) {
  const { t } = useApp();
  const [i, setI] = useState(1);
  const pad = (n: number) => String(n).padStart(2, "0");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((x) => Math.min(count, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(1, x - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  return (
    <div className="lg-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
      <span className="badge" style={{ alignSelf: "flex-start" }}>🖥️ {t("TAQDIMOT")} • {count} {t("SLAYD")}</span>
      <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", background: "#0e4d64" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/mavzular/${slug}/slaydlar/${pad(i)}.jpg`}
          alt={`${t("Slayd")} ${i}`}
          style={{ width: "100%", display: "block", aspectRatio: "16 / 9", objectFit: "contain" }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <button type="button" className="pill-btn" disabled={i <= 1} onClick={() => setI(i - 1)}>← {t("Oldingi")}</button>
        <input
          type="range"
          min={1}
          max={count}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label={t("Slayd raqami")}
          style={{ flex: 1, minWidth: 120 }}
        />
        <span style={{ fontWeight: 700, minWidth: 64, textAlign: "center" }}>{i} / {count}</span>
        <button type="button" className="pill-btn primary" disabled={i >= count} onClick={() => setI(i + 1)}>{t("Keyingi")} →</button>
      </div>
    </div>
  );
}

function Flashcards({ terms }: { terms: { term: string; def: string }[] }) {
  const { t } = useApp();
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
      {terms.map((g, k) => (
        <button
          key={k}
          type="button"
          onClick={() => setOpen((o) => ({ ...o, [k]: !o[k] }))}
          className="lg-soft"
          style={{ padding: 16, textAlign: "left", cursor: "pointer", border: "none", minHeight: 96, font: "inherit" }}
        >
          <strong style={{ color: "var(--accent)", fontSize: 16 }}>{t(g.term)}</strong>
          <p style={{ marginTop: 8, fontSize: 14, color: "var(--ink-soft)" }}>
            {open[k] ? t(g.def) : t("Izohni ko‘rish uchun bosing")}
          </p>
        </button>
      ))}
    </div>
  );
}

export function MaterialsTab({ slug }: { slug: string }) {
  const { t } = useApp();
  const res = RESOURCES[slug];
  if (!res) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Slides slug={slug} count={res.slides} />

      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ fontSize: 22, color: "var(--accent)" }}>🧩 {t("O‘qitish metodlari va texnologik xarita")}</h2>
        {res.methods.map((m, i) => (
          <article key={i} className="lg-card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <span className="badge">{i + 1}-{t("BOSQICH")}</span>
              <span className="badge amber">{m.minutes} {t("daq.")}</span>
            </div>
            <h3 style={{ fontSize: 18 }}>{t(m.stage)}</h3>
            {m.name !== m.stage && <p style={{ fontWeight: 700 }}>{t(m.name)}</p>}
            <p style={{ color: "var(--ink-soft)", fontSize: 15 }}><strong>{t("Maqsad:")}</strong> {t(m.goal)}</p>
            <ol style={{ margin: 0, paddingLeft: 22, color: "var(--ink-soft)", fontSize: 15, display: "flex", flexDirection: "column", gap: 3 }}>
              {m.steps.map((s, k) => <li key={k}>{t(s)}</li>)}
            </ol>
            <div style={{ padding: 12, borderRadius: 14, background: "var(--amber-tint)", fontSize: 14.5 }}>
              <strong>{t("Mavzu bo‘yicha topshiriq:")}</strong> {t(m.task)}
            </div>
          </article>
        ))}
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ fontSize: 22, color: "var(--accent)" }}>🗂️ {t("Didaktik material: atamalar kartochkalari")}</h2>
        <Flashcards terms={res.terms} />
      </section>

      <section className="lg-soft" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
        <h3 style={{ fontSize: 18 }}>⬇️ {t("Hujjatlar paketi (Word, PDF, PowerPoint)")}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {FILES.map((f) => (
            <div key={f.file} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ minWidth: 200, fontWeight: 600 }}>{f.icon} {t(f.label)}</span>
              {f.file !== "06_Taqdimot" ? (
                <a className="pill-btn" href={`/mavzular/${slug}/hujjatlar/${f.file}.docx`} download>DOCX</a>
              ) : (
                <a className="pill-btn" href={`/mavzular/${slug}/hujjatlar/${f.file}.pptx`} download>PPTX</a>
              )}
              <a className="pill-btn" href={`/mavzular/${slug}/hujjatlar/${f.file}.pdf`} target="_blank" rel="noreferrer">PDF</a>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ minWidth: 200, fontWeight: 600 }}>📚 {t("Glossariy (umumiy)")}</span>
            <a className="pill-btn" href="/mavzular/_umumiy/08_Glossariy.docx" download>DOCX</a>
            <a className="pill-btn" href="/mavzular/_umumiy/08_Glossariy.pdf" target="_blank" rel="noreferrer">PDF</a>
          </div>
        </div>
      </section>
    </div>
  );
}
