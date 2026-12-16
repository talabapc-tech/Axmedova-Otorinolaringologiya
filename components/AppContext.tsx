"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AlphabetMode, fmtText } from "@/lib/alphabet";

interface AppCtx {
  theme: "light" | "dark";
  toggleTheme: () => void;
  alphabet: AlphabetMode;
  toggleAlphabet: () => void;
  t: (s: string) => string;
  done: string[];
  toggleDone: (slug: string) => void;
}

const Ctx = createContext<AppCtx>({
  theme: "dark",
  toggleTheme: () => {},
  alphabet: "anana",
  toggleAlphabet: () => {},
  t: (s) => s,
  done: [],
  toggleDone: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [alphabet, setAlphabet] = useState<AlphabetMode>("anana");
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("lor_theme") as "light" | "dark" | null;
      const savedAlpha = localStorage.getItem("lor_alpha") as AlphabetMode | null;
      const savedDone = localStorage.getItem("lor_done");
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
      if (savedAlpha === "anana" || savedAlpha === "yangi") setAlphabet(savedAlpha);
      if (savedDone) setDone(JSON.parse(savedDone));
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("lor_theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem("lor_alpha", alphabet); } catch {}
  }, [alphabet]);

  const toggleTheme = () => setTheme((p) => (p === "dark" ? "light" : "dark"));
  const toggleAlphabet = () => setAlphabet((p) => (p === "anana" ? "yangi" : "anana"));
  const toggleDone = (slug: string) => {
    setDone((prev) => {
      const next = prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug];
      try { localStorage.setItem("lor_done", JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const t = (s: string) => fmtText(s, alphabet);

  return (
    <Ctx.Provider value={{ theme, toggleTheme, alphabet, toggleAlphabet, t, done, toggleDone }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  return useContext(Ctx);
}
