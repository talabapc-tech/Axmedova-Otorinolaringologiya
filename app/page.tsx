"use client";

import React from "react";
import Link from "next/link";
import { MODULE, TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";

export default function HomePage() {
  const { t, done } = useApp();
  const pilot = TOPICS.find((x) => x.slug === "n2")!;

  return (
    <>
      <section className="lg-card hero-card">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <span className="badge">{t(`${MODULE.specCode} • ${MODULE.specName.toUpperCase()} • ${MODULE.semester.toUpperCase()}`)}</span>
          </div>
          <h1 className="page-title">{t(MODULE.fullTitle)}</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 16 }}>
            {t(MODULE.org)} • {t(MODULE.year)}. {t("Fan o‘qituvchisi:")} <strong>{t(MODULE.teacher)}</strong>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
            <Link href="/mavzu/n2/" className="pill-btn primary">
              ▶ {t("N-2 Pilot video-darsni ko‘rish")}
            </Link>
            <Link href="/mavzular/" className="pill-btn">
              {t("Barcha 15 mavzu →")}
            </Link>
          </div>
        </div>

        <Link href="/mavzu/n2/" style={{ display: "block" }}>
          <div className="video-frame" style={{ position: "relative" }}>
            <img
              src="/mavzular/n2/media/poster.jpg"
              alt={t(pilot.title)}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(4,9,20,0.08) 35%, rgba(4,9,20,0.82) 100%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 16,
                gap: 4,
              }}
            >
              <span className="badge ok" style={{ alignSelf: "flex-start" }}>
                ● 1080p VIDEO TAYYOR • {pilot.videoDuration}
              </span>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>
                {pilot.code}: {t(pilot.shortTitle)}
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="stats-grid">
        <div className="lg-soft stat-box">
          <div className="stat-val">{MODULE.hours.total}</div>
          <div className="stat-lbl">{t("Jami soat (V semestr)")}</div>
        </div>
        <div className="lg-soft stat-box">
          <div className="stat-val">15</div>
          <div className="stat-lbl">{t("8 Nazariy + 7 Amaliy mavzu")}</div>
        </div>
        <div className="lg-soft stat-box">
          <div className="stat-val">{MODULE.hours.independent}s</div>
          <div className="stat-lbl">{t("Mustaqil ta’lim yuklamasi")}</div>
        </div>
        <div className="lg-soft stat-box">
          <div className="stat-val">{done.length}/15</div>
          <div className="stat-lbl">{t("O‘zlashtirilgan mavzular")}</div>
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontSize: 22 }}>{t("Taqvimiy-mavzular rejasi")}</h2>
          <Link href="/mavzular/" style={{ color: "var(--accent)", fontWeight: 700, fontSize: 14 }}>
            {t("Barchasi →")}
          </Link>
        </div>

        <div className="lg-card ios-list">
          {TOPICS.slice(0, 6).map((topic) => {
            const isDone = done.includes(topic.slug);
            return (
              <Link key={topic.slug} href={`/mavzu/${topic.slug}/`} className="ios-row">
                <div className={`code-bubble ${topic.kind === "Amaliy" ? "amaliy" : ""}`}>{topic.code}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3 }}>{t(topic.title)}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 3, display: "flex", flexWrap: "wrap", gap: 8 }}>
                    <span>{t(topic.kind)} • {topic.hours} {t("soat")}</span>
                    {topic.hasVideo && <span style={{ color: "var(--accent)", fontWeight: 700 }}>🎬 1080p Video</span>}
                  </div>
                </div>
                <div style={{ fontSize: 18, color: isDone ? "var(--ok)" : "var(--ink-muted)" }}>
                  {isDone ? "✓" : "›"}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
