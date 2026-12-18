export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface VideoChapter {
  time: number;
  label: string;
  tag: string;
}

export interface LectureSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Mavzu rejasidagi punkt tartibi (0 dan). ext orqali to‘ldiriladi */
  plan?: number;
}

/** Rejani jamlash va matnni kengaytirish: asl bo‘limlarni reja punktlariga biriktiradi va qo‘shimcha bo‘limlar qo‘shadi */
export interface TopicExt {
  /** Yangi (jamlangan) reja punktlari */
  plan: string[];
  /** Asl bo‘limlarning (tartib bo‘yicha) reja punktiga mosligi, 0 dan */
  planOf: number[];
  /** Qo‘shimcha bo‘limlar; har birida `plan` ko‘rsatiladi */
  extra: LectureSection[];
}

export interface TableBlock {
  title: string;
  head: string[];
  rows: string[][];
}

export interface AlgorithmBlock {
  title: string;
  steps: string[];
  note?: string;
}

export interface CaseBlock {
  title: string;
  scenario: string;
  questions: string[];
  answer: string;
}

export interface Pearl {
  tag: string;
  title: string;
  text: string;
  tone: "cyan" | "amber" | "rose";
}

export interface Topic {
  slug: string;
  code: string;
  num: number;
  kind: "Nazariy" | "Amaliy";
  hours: number;
  title: string;
  shortTitle: string;
  independentTask: string;
  independentHours: number;
  assessment: string;
  hasVideo?: boolean;
  videoDuration?: string;
  videoChapters?: VideoChapter[];
  objectives: string[];
  plan: string[];
  sections: LectureSection[];
  tables?: TableBlock[];
  algorithms?: AlgorithmBlock[];
  cases?: CaseBlock[];
  selfStudy?: string[];
  nursingPearls: Pearl[];
  quiz: QuizItem[];
}

/** Boyitilgan kontent: bazaviy mavzu maydonlarini almashtiradi/to‘ldiradi */
export type TopicContent = Partial<
  Pick<Topic, "objectives" | "plan" | "tables" | "algorithms" | "cases" | "selfStudy">
> &
  Pick<Topic, "sections" | "nursingPearls" | "quiz">;
