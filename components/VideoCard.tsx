"use client";

import React, { useRef, useState } from "react";
import { Topic } from "@/lib/data";
import { useApp } from "./AppContext";

function fmtSec(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function VideoCard({ topic }: { topic: Topic }) {
  const { t } = useApp();
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const [mode, setMode] = useState<"video" | "audio">("video");

  if (!topic.hasVideo) {
    return (
      <div className="lg-soft" style={{ padding: 24, textAlign: "center" }}>
        <span className="badge amber">{t("REJADA • KEYINGI BOSQICH")}</span>
        <h3 style={{ marginTop: 12, fontSize: 20 }}>{t("Ushbu mavzu video-darsligi tayyorlanmoqda")}</h3>
        <p style={{ marginTop: 6, color: "var(--ink-muted)", fontSize: 15 }}>
          {t("Apple iOS 26 Liquid Glass video-motori sozlangan — N-2 pilot video namunasini ko‘rishingiz mumkin.")}
        </p>
      </div>
    );
  }

  const jumpTo = (sec: number) => {
    setMode("video");
    setTimeout(() => {
      if (vidRef.current) {
        vidRef.current.currentTime = sec;
        vidRef.current.play().catch(() => {});
      }
    }, 30);
  };

  return (
    <div className="lg-card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div>
          <span className="badge ok">● 1080p FULL HD • OVOZ + FON MUSIQASI</span>
          <h3 style={{ marginTop: 8, fontSize: 21 }}>{t(topic.shortTitle)}</h3>
        </div>
        <div className="segmented">
          <button type="button" className={`seg-btn ${mode === "video" ? "active" : ""}`} onClick={() => setMode("video")}>
            🎬 {t("Video dars")} ({topic.videoDuration})
          </button>
          <button type="button" className={`seg-btn ${mode === "audio" ? "active" : ""}`} onClick={() => setMode("audio")}>
            🎧 {t("Audio ma’ruza")}
          </button>
        </div>
      </div>

      {mode === "video" ? (
        <div className="video-frame">
          <video
            ref={vidRef}
            controls
            playsInline
            preload="metadata"
            poster={`/mavzular/${topic.slug}/media/poster.jpg`}
          >
            <source src={`/mavzular/${topic.slug}/media/video.mp4`} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div className="lg-soft" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{t("O‘zbekcha neyral audio-ma’ruza, fon musiqasi bilan (MP3)")}</div>
          <audio controls style={{ width: "100%" }} preload="metadata">
            <source src={`/mavzular/${topic.slug}/media/audio.mp3`} type="audio/mpeg" />
          </audio>
        </div>
      )}

      {topic.videoChapters && topic.videoChapters.length > 0 && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-muted)", marginBottom: 10 }}>
            {t("BO‘LIMLAR BO‘YICHA TEZKOR O‘TISH")}
          </div>
          <div className="chapters-grid">
            {topic.videoChapters.map((ch) => (
              <button key={ch.tag} type="button" className="chap-btn" onClick={() => jumpTo(ch.time)}>
                <span className="chap-time">{fmtSec(ch.time)}</span>
                <span>{t(ch.label)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
