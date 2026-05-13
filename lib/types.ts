export type Definition = { term: string; def: string };

export type QuizQuestion = {
  id: string;
  title: string;
  parts: string[]; // even indices = static text, odd = blank answer
};

export type Exercise = {
  id: string;
  title: string;
  prompt: string;
  starter: string;
  solution: string;
  lang: "markup" | "javascript";
};

export type Section = {
  id: string;
  label: string;
  icon: string;
  group: "core" | "cheatsheet" | "extra";
  href: string;
};

export type Store = {
  hydrated: boolean;
  defs: number[];
  blanks: Record<string, boolean>;
  exercises: string[];
  bookmarks: string[];
  memDiff: "easy" | "hard";
  mock: {
    active: boolean;
    qIds: number[];
    exIdx: number;
    endTime: number;
    lastScore?: number;
    lastTotal?: number;
  } | null;
  toggleDef: (i: number) => void;
  markBlank: (id: string, correct: boolean) => void;
  toggleExercise: (id: string) => void;
  toggleBookmark: (id: string) => void;
  setMemDiff: (d: "easy" | "hard") => void;
  setMock: (m: Store["mock"]) => void;
  reset: () => void;
  hydrate: () => void;
};
