"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";

export default function TopicsPage() {
  const { t, done } = useApp();
  const [filter, setFilter] = useState<"all" | "Nazariy" | "Amaliy">("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return TOPICS.filter((item) => {
      if (filter !== "all" && item.kind !== filter) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.independentTask.toLowerCase().includes(query)
      );
    });
  }, [filter, q]);

  return (
    <>
      <div>
        <h1 className="page-title">{t("Mavzular ro‘yxati")}</h1>
        <p className="page-sub">{t("V semestr: 8 ta nazariy (16 soat) va 7 ta amaliy (26 soat) mashg‘ulot")}</p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        <div className="segmented">
          <button type="button" className={`seg-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            {t("Barchasi")} (15)
          </button>
          <button type="button" className={`seg-btn ${filter === "Nazariy" ? "active" : ""}`} onClick={() => setFilter("Nazariy")}>
            {t("Nazariy")} (8)
          </button>
          <button type="button" className={`seg-btn ${filter === "Amaliy" ? "active" : ""}`} onClick={() => setFilter("Amaliy")}>
            {t("Amaliy")} (7)
          </button>
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 360 }}>
          <input
            className="ios-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("Mavzu yoki atama bo‘yicha qidirish...")}
          />
        </div>
      </div>

      <div className="lg-card ios-list">
        {list.length === 0 ? (
          <div style={{ padding: 28, textAlign: "center", color: "var(--ink-muted)" }}>{t("Hech qanday mavzu topilmadi.")}</div>
        ) : (
          list.map((topic) => {
            const isDone = done.includes(topic.slug);
            return (
              <Link key={topic.slug} href={`/mavzu/${topic.slug}/`} className="ios-row">
                <div className={`code-bubble ${topic.kind === "Amaliy" ? "amaliy" : ""}`}>{topic.code}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.32 }}>{t(topic.title)}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 4, display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <span>{t(topic.kind)} • {topic.hours} {t("soat")}</span>
                    <span>{t("Mustaqil:")} {topic.independentHours}s</span>
                    {topic.hasVideo && <span style={{ color: "var(--accent)", fontWeight: 700 }}>🎬 1080p Video ({topic.videoDuration})</span>}
                  </div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: isDone ? "var(--ok)" : "var(--ink-muted)" }}>
                  {isDone ? "✓" : "›"}
                </div>
              </Link>
            );
          })
        )}
      </div>
    </>
  );
}
