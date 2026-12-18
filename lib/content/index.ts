import type { TopicContent, TopicExt, LectureSection } from "../types";
import { EXT } from "./ext";
import { n1 } from "./n1";
import { n2 } from "./n2";
import { n3 } from "./n3";
import { n4 } from "./n4";
import { n5 } from "./n5";
import { n6 } from "./n6";
import { n7 } from "./n7";
import { n8 } from "./n8";
import { a1 } from "./a1";
import { a2 } from "./a2";
import { a3 } from "./a3";
import { a4 } from "./a4";
import { a5 } from "./a5";
import { a6 } from "./a6";
import { a7 } from "./a7";

const RAW: Record<string, TopicContent> = { n1, n2, n3, n4, n5, n6, n7, n8, a1, a2, a3, a4, a5, a6, a7 };

/** Reja jamlanadi, bo‘limlar punktlar bo‘yicha guruhlanadi va qayta raqamlanadi (1.1, 1.2, 2.1 …) */
function apply(c: TopicContent, e?: TopicExt): TopicContent {
  if (!e) return c;
  const all: LectureSection[] = [
    ...c.sections.map((s, i) => ({ ...s, plan: e.planOf[i] })),
    ...e.extra,
  ];
  const ordered = all
    .map((s, i) => ({ s, i }))
    .sort((a, b) => (a.s.plan! - b.s.plan!) || (a.i - b.i))
    .map((x) => x.s);
  const counters: number[] = e.plan.map(() => 0);
  const sections = ordered.map((s) => {
    const k = ++counters[s.plan!];
    return { ...s, heading: `${s.plan! + 1}.${k}. ${s.heading.replace(/^\d+\.\s*/, "")}` };
  });
  return { ...c, plan: e.plan, sections };
}

export const CONTENT: Record<string, TopicContent> = Object.fromEntries(
  Object.entries(RAW).map(([k, v]) => [k, apply(v, EXT[k])]),
);
