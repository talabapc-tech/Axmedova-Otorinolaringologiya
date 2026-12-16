"use client";

import React from "react";
import Link from "next/link";
import { TOPICS } from "@/lib/data";
import { useApp } from "@/components/AppContext";
import { VideoCard } from "@/components/VideoCard";

export default function MediaPage() {
  const { t } = useApp();
  const pilot = TOPICS.find((x) => x.slug === "n2")!;
  const upcoming = TOPICS.filter((x) => !x.hasVideo);

  return (
    <>
      <div>
        <h1 className="page-title">{t("Video va audio darsliklar")}</h1>
        <p className="page-sub">{t("Apple iOS 26 Liquid Glass uslubidagi 1080p animatsion ma’ruzalar")}</p>
      </div>

      <VideoCard topic={pilot} />

      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ fontSize: 20 }}>{t("Navbatdagi 14 ta mavzu videolari (reja)")}</h2>
        <div className="lg-card ios-list">
          {upcoming.map((topic) => (
            <Link key={topic.slug} href={`/mavzu/${topic.slug}/`} className="ios-row">
              <div className={`code-bubble ${topic.kind === "Amaliy" ? "amaliy" : ""}`}>{topic.code}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t(topic.shortTitle)}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  {t(topic.kind)} • {topic.hours}s — {t("1080p animatsion video navbatda")}
                </div>
              </div>
              <span className="badge amber">{t("Tez orada")}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
