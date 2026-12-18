"use client";

import React, { Fragment, useState } from "react";
import Link from "next/link";
import { TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";
import { VideoCard } from "@/components/VideoCard";
import { QuizWidget } from "@/components/QuizWidget";
import { MaterialsTab } from "@/components/MaterialsTab";

function CaseCard({ cs, t }: { cs: import("@/lib/data").CaseBlock; t: (s: string) => string }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="lg-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
      <span className="badge rose" style={{ alignSelf: "flex-start" }}>{t("VAZIYATLI MASALA")}</span>
      <h3 style={{ fontSize: 18 }}>{t(cs.title)}</h3>
      <p style={{ color: "var(--ink-soft)" }}>{t(cs.scenario)}</p>
      <ol style={{ margin: 0, paddingLeft: 22, color: "var(--ink)", display: "flex", flexDirection: "column", gap: 4 }}>
        {cs.questions.map((q, i) => <li key={i}>{t(q)}</li>)}
      </ol>
      <button type="button" className="pill-btn" style={{ alignSelf: "flex-start" }} onClick={() => setOpen((o) => !o)}>
        {open ? t("Javobni yashirish") : t("Javobni ko‘rish")}
      </button>
      {open && (
        <div style={{ padding: 14, borderRadius: 14, background: "var(--ok-tint)", fontSize: 14.5 }}>
          <strong>{t("Javob:")}</strong> {t(cs.answer)}
        </div>
      )}
    </article>
  );
}

export function TopicClient({ slug }: { slug: string }) {
  const { t, done, toggleDone } = useApp();
  const idx = TOPICS.findIndex((x) => x.slug === slug);
  const topic = TOPICS[idx] || TOPICS[0];
  const prev = idx > 0 ? TOPICS[idx - 1] : null;
  const next = idx < TOPICS.length - 1 ? TOPICS[idx + 1] : null;
  const isDone = done.includes(topic.slug);

  const [tab, setTab] = useState<"video" | "lecture" | "materials" | "practice" | "quiz">(
    topic.hasVideo ? "video" : "lecture"
  );

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <Link href="/mavzular/" className="pill-btn">
          ← {t("Mavzular")}
        </Link>
        <button
          type="button"
          className={`pill-btn ${isDone ? "primary" : ""}`}
          onClick={() => toggleDone(topic.slug)}
        >
          {isDone ? `✓ ${t("O‘zlashtirildi")}` : t("O‘zlashtirildi deb belgilash")}
        </button>
      </div>

      <section className="lg-card" style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span className={`badge ${topic.kind === "Amaliy" ? "amber" : ""}`}>
            {topic.code} • {t(topic.kind.toUpperCase())} • {topic.hours} {t("SOAT")}
          </span>
          {topic.hasVideo && <span className="badge ok">🎬 1080p VIDEO MAVJUD</span>}
        </div>
        <h1 className="page-title" style={{ fontSize: "clamp(24px, 3.2vw, 34px)" }}>{t(topic.title)}</h1>
      </section>

      <div className="segmented">
        <button type="button" className={`seg-btn ${tab === "video" ? "active" : ""}`} onClick={() => setTab("video")}>
          🎬 {t("Video & Audio")}
        </button>
        <button type="button" className={`seg-btn ${tab === "lecture" ? "active" : ""}`} onClick={() => setTab("lecture")}>
          📖 {t("Ma’ruza")}
        </button>
        <button type="button" className={`seg-btn ${tab === "materials" ? "active" : ""}`} onClick={() => setTab("materials")}>
          🧩 {t("Materiallar")}
        </button>
        <button type="button" className={`seg-btn ${tab === "practice" ? "active" : ""}`} onClick={() => setTab("practice")}>
          🩺 {t("Klinika & Mustaqil ish")}
        </button>
        <button type="button" className={`seg-btn ${tab === "quiz" ? "active" : ""}`} onClick={() => setTab("quiz")}>
          ✅ {t("Test")} ({topic.quiz.length})
        </button>
      </div>

      {tab === "video" && <VideoCard topic={topic} />}

      {tab === "lecture" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="lg-soft" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>{t("O‘qitish maqsadlari")}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "var(--ink-soft)" }}>
              {topic.objectives.map((o, i) => <li key={i}>{t(o)}</li>)}
            </ul>
          </div>

          <div className="lg-soft" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>{t("Mavzu rejasi")}</h3>
            <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "var(--ink-soft)" }}>
              {topic.plan.map((p, i) => <li key={i}>{t(p)}</li>)}
            </ol>
          </div>

          {topic.sections.map((sec, i) => (
            <Fragment key={i}>
            {sec.plan !== undefined && sec.plan !== topic.sections[i - 1]?.plan && (
              <h2 style={{ fontSize: 22, color: "var(--accent)", marginTop: i === 0 ? 0 : 12 }}>
                {sec.plan + 1}-savol. {t(topic.plan[sec.plan])}
              </h2>
            )}
            <article className="lg-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <h2 style={{ fontSize: 21 }}>{t(sec.heading)}</h2>
              {sec.paragraphs.map((p, j) => (
                <p key={j} style={{ color: "var(--ink-soft)", fontSize: 16 }}>{t(p)}</p>
              ))}
              {sec.bullets && (
                <ul style={{ margin: "4px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "var(--ink)" }}>
                  {sec.bullets.map((b, k) => <li key={k}>{t(b)}</li>)}
                </ul>
              )}
            </article>
            </Fragment>
          ))}

          {topic.tables?.map((tb, i) => (
            <article key={`tb${i}`} className="lg-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
              <h3 style={{ fontSize: 18 }}>📊 {t(tb.title)}</h3>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                  <thead>
                    <tr>
                      {tb.head.map((h, k) => (
                        <th key={k} style={{ textAlign: "left", padding: "10px 12px", borderBottom: "2px solid var(--accent)", color: "var(--accent)", whiteSpace: "nowrap" }}>{t(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tb.rows.map((r, k) => (
                      <tr key={k}>
                        {r.map((c, m) => (
                          <td key={m} style={{ padding: "9px 12px", borderBottom: "1px solid var(--glass-line)", color: m === 0 ? "var(--ink)" : "var(--ink-soft)", fontWeight: m === 0 ? 700 : 400, verticalAlign: "top" }}>{t(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === "materials" && <MaterialsTab slug={topic.slug} />}

      {tab === "practice" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="pearl-grid">
            {topic.nursingPearls.map((p, i) => (
              <div key={i} className={`pearl-card ${p.tone}`}>
                <span className={`badge ${p.tone === "amber" ? "amber" : p.tone === "rose" ? "rose" : ""}`}>{t(p.tag)}</span>
                <h3 style={{ fontSize: 18 }}>{t(p.title)}</h3>
                <p style={{ fontSize: 15, color: "var(--ink-soft)" }}>{t(p.text)}</p>
              </div>
            ))}
          </div>

          {topic.algorithms?.map((al, i) => (
            <article key={`al${i}`} className="lg-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="badge" style={{ alignSelf: "flex-start" }}>{t("ALGORITM")}</span>
              <h3 style={{ fontSize: 19 }}>{t(al.title)}</h3>
              <ol style={{ margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 7, color: "var(--ink-soft)" }}>
                {al.steps.map((st, k) => <li key={k}>{t(st)}</li>)}
              </ol>
              {al.note && (
                <div style={{ padding: 12, borderRadius: 14, background: "var(--amber-tint)", fontSize: 14 }}>
                  <strong>{t("Eslatma:")}</strong> {t(al.note)}
                </div>
              )}
            </article>
          ))}

          {topic.cases?.map((cs, i) => (
            <CaseCard key={`cs${i}`} cs={cs} t={t} />
          ))}

          {topic.selfStudy && topic.selfStudy.length > 0 && (
            <div className="lg-soft" style={{ padding: 22 }}>
              <h3 style={{ fontSize: 18, marginBottom: 10 }}>📝 {t("Mustaqil ta’lim uchun yo‘riqnoma")}</h3>
              <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "var(--ink-soft)" }}>
                {topic.selfStudy.map((x, k) => <li key={k}>{t(x)}</li>)}
              </ul>
            </div>
          )}

          <div className="lg-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="badge amber" style={{ alignSelf: "flex-start" }}>
              {t(`MUSTAQIL TA’LIM TOPSHIRIG‘I • ${topic.independentHours} SOAT`)}
            </span>
            <h3 style={{ fontSize: 20 }}>{t(topic.independentTask)}</h3>
            <p style={{ color: "var(--ink-muted)", fontSize: 15 }}>
              <strong>{t("Baholash shakli:")}</strong> {t(topic.assessment)}
            </p>
          </div>
        </div>
      )}

      {tab === "quiz" && <QuizWidget items={topic.quiz} title={`${topic.code} • NAZORAT TESTI`} />}

      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", paddingTop: 6 }}>
        {prev ? (
          <Link href={`/mavzu/${prev.slug}/`} className="pill-btn">
            ← {prev.code}: {t(prev.shortTitle)}
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/mavzu/${next.slug}/`} className="pill-btn primary">
            {next.code}: {t(next.shortTitle)} →
          </Link>
        )}
      </div>
    </>
  );
}
