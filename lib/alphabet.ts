export type AlphabetMode = "anana" | "yangi";

export function toYangi(s: string): string {
  return s
    .replace(/o[‘ʻ']/g, "ö")
    .replace(/O[‘ʻ']/g, "Ö")
    .replace(/g[‘ʻ']/g, "ğ")
    .replace(/G[‘ʻ']/g, "Ğ")
    .replace(/SH/g, "Ş")
    .replace(/Sh/g, "Ş")
    .replace(/sh/g, "ş")
    .replace(/CH/g, "Ç")
    .replace(/Ch/g, "Ç")
    .replace(/ch/g, "ç")
    .replace(/’/g, "ʼ")
    .replace(/Işoq/g, "Ishoq");
}

export function fmtText(s: string, mode: AlphabetMode): string {
  return mode === "yangi" ? toYangi(s) : s;
}
