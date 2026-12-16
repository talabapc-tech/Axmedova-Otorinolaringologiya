"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppContext";
import { TOPICS } from "@/lib/data";

function Icon({ name }: { name: string }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "home": return <svg {...props}><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>;
    case "book": return <svg {...props}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 7h8M8 11h6"/></svg>;
    case "play": return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg>;
    case "test": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.8-5.5"/></svg>;
    case "abc": return <svg {...props}><path d="M4 18L9 6l5 12M6 14h6"/><path d="M16 12h5M16 17h5M16 7h5"/></svg>;
    case "info": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 10v6"/><circle cx="12" cy="7.2" r="0.8" fill="currentColor"/></svg>;
    default: return null;
  }
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  const { theme, toggleTheme, alphabet, toggleAlphabet, t, done } = useApp();

  const nav = [
    { href: "/", label: "Bosh sahifa", icon: "home" },
    { href: "/mavzular/", label: "Mavzular", icon: "book" },
    { href: "/media/", label: "Video dars", icon: "play" },
    { href: "/test/", label: "Testlar", icon: "test" },
    { href: "/glossariy/", label: "Glossariy", icon: "abc" },
    { href: "/malumot/", label: "Ma’lumot", icon: "info" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return path === "/" || path === "";
    return path.startsWith(href.replace(/\/$/, ""));
  };

  const pct = Math.round((done.length / TOPICS.length) * 100);

  return (
    <>
      <div className="ios-backdrop" aria-hidden="true" />
      <div className="app-shell">
        {/* Desktop Apple iOS 26 / iPadOS Liquid Glass Sidebar */}
        <aside className="sidebar lg-card">
          <Link href="/" className="brand">
            <div className="brand-ic">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 10a6 6 0 1 1 12 0c0 4-3 5-3 8a3 3 0 0 1-5.5 1.6" />
                <path d="M10 10a2.5 2.5 0 0 1 5 0c0 2-2 2.5-2 4.5" />
              </svg>
            </div>
            <div>
              <div className="brand-name">{t("Otorinolaringologiya")}</div>
              <div className="brand-sub">{t("Axmedova Roxila")}</div>
            </div>
          </Link>

          <nav className="nav-list" aria-label="Asosiy navigatsiya">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-item ${isActive(item.href) ? "active" : ""}`}>
                <Icon name={item.icon} />
                <span>{t(item.label)}</span>
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ padding: "14px", borderRadius: 18, background: "var(--accent-tint)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
                <span>{t("O‘zlashtirish")}</span>
                <span style={{ color: "var(--accent)" }}>{done.length}/{TOPICS.length} ({pct}%)</span>
              </div>
              <div style={{ height: 6, borderRadius: 999, background: "var(--glass-line)", marginTop: 8, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #0ea5e9, #2dd4bf)", transition: "width 0.3s ease" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="pill-btn" onClick={toggleAlphabet} title="Alifboni almashtirish">
                {alphabet === "anana" ? "O‘ / G‘" : "Ö / Ğ"}
              </button>
              <button type="button" className="pill-btn" onClick={toggleTheme} title="Kunduzgi / Tungi rejim">
                {theme === "dark" ? "☀️ Yorug‘" : "🌙 Tungi"}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="main-wrap">
          {/* Mobile Liquid Glass Floating Top Bar */}
          <header className="mobile-bar">
            <Link href="/" className="brand" style={{ gap: 10 }}>
              <div className="brand-ic" style={{ width: 34, height: 34, borderRadius: 12 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round">
                  <path d="M6 10a6 6 0 1 1 12 0c0 4-3 5-3 8a3 3 0 0 1-5.5 1.6" />
                </svg>
              </div>
              <div>
                <div className="brand-name" style={{ fontSize: 14 }}>{t("Otorinolaringologiya")}</div>
                <div className="brand-sub" style={{ fontSize: 11 }}>{t("Axmedova Roxila")}</div>
              </div>
            </Link>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" className="pill-btn" style={{ padding: "6px 10px", fontSize: 12 }} onClick={toggleAlphabet}>
                {alphabet === "anana" ? "O‘" : "Ö"}
              </button>
              <button type="button" className="pill-btn" style={{ padding: "6px 10px", fontSize: 12 }} onClick={toggleTheme}>
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            </div>
          </header>

          <main className="container">{children}</main>
        </div>

        {/* Floating Apple iOS 26 Bottom Tab Bar (Mobile) */}
        <nav className="floating-tabbar" aria-label="Pastki menyu">
          {nav.slice(0, 5).map((item) => (
            <Link key={item.href} href={item.href} className={`ftab ${isActive(item.href) ? "active" : ""}`}>
              <Icon name={item.icon} />
              <span>{t(item.label.split(" ")[0])}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
