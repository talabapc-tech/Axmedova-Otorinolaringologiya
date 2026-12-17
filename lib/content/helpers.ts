import type { QuizItem } from "../types";

/** Xom savol: [savol, TO‘G‘RI javob, [3 ta noto‘g‘ri javob], izoh] */
export type RawQ = [string, string, [string, string, string], string];

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Savollarni QuizItem ga aylantiradi. To‘g‘ri javob o‘rni (A/B/C/D) deterministik,
 * lekin tekis taqsimlanadi: har 4 ta savolda har bir variant 1 martadan to‘g‘ri bo‘ladi.
 */
export function quiz(slug: string, raws: RawQ[]): QuizItem[] {
  return raws.map(([q, correct, wrongs, explain], i) => {
    const block = Math.floor(i / 4);
    const perm = [0, 1, 2, 3];
    // blok ichidagi tartibni slug+blok bo‘yicha aralashtirish (Fisher–Yates, deterministik)
    let seed = hash(slug + ":" + block);
    for (let k = 3; k > 0; k--) {
      seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0;
      const j = seed % (k + 1);
      [perm[k], perm[j]] = [perm[j], perm[k]];
    }
    const pos = perm[i % 4];
    const options = [...wrongs];
    options.splice(pos, 0, correct);
    return { q, options, answer: pos, explain };
  });
}
