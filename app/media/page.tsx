"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";
import { VideoCard } from "@/components/VideoCard";

export default function MediaPage() {
  const { t } = useApp();
  const withVideo = TOPICS.filter((x) => x.hasVideo);
  const without = TOPICS.filter((x) => !x.hasVideo);
  const [sel, setSel] = useState<string>(withVideo[0]?.slug ?? "n2");
  const cur = TOPICS.find((x) => x.slug === sel) ?? TOPICS[0];

  return (
    <>
      <div>
        <h1 className="page-title">{t("Video va audio darsliklar")}</h1>
        <p className="page-sub">
          {t(`${withVideo.length} ta mavzu: 1080p animatsion video, o‘zbekcha ovoz va orqa fon musiqasi`)}
        </p>
      </div>

      <div className="lg-soft" style={{ padding: 14, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <label htmlFor="vsel" style={{ fontWeight: 700, fontSize: 14 }}>{t("Mavzuni tanlang:")}</label>
        <select
          id="vsel"
          value={sel}
          onChange={(e) => setSel(e.target.value)}
          style={{ flex: 1, minWidth: 240, padding: "10px 12px", borderRadius: 12, border: "1px solid var(--glass-line)", background: "var(--glass-fill, transparent)", color: "var(--ink)", font: "inherit" }}
        >
          {withVideo.map((x) => (
            <option key={x.slug} value={x.slug}>
              {x.code} • {t(x.shortTitle)} ({x.videoDuration})
            </option>
          ))}
        </select>
      </div>

      <VideoCard key={cur.slug} topic={cur} />

      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ fontSize: 20 }}>{t("Barcha video darsliklar")}</h2>
        <div className="lg-card ios-list">
          {withVideo.map((topic) => (
            <button key={topic.slug} type="button" className="ios-row" style={{ textAlign: "left", width: "100%" }} onClick={() => { setSel(topic.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <div className={`code-bubble ${topic.kind === "Amaliy" ? "amaliy" : ""}`}>{topic.code}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t(topic.shortTitle)}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  {t(topic.kind)} • {topic.hours}s • 🎬 {topic.videoDuration}
                </div>
              </div>
              <span className="badge ok">{sel === topic.slug ? t("Ko‘rilmoqda") : t("Ko‘rish")}</span>
            </button>
          ))}
          {without.map((topic) => (
            <Link key={topic.slug} href={`/mavzu/${topic.slug}/`} className="ios-row">
              <div className={`code-bubble ${topic.kind === "Amaliy" ? "amaliy" : ""}`}>{topic.code}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t(topic.shortTitle)}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{t(topic.kind)} • {topic.hours}s</div>
              </div>
              <span className="badge amber">{t("Tez orada")}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
