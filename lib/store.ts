"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Store } from "./types";

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      hydrated: false,
      defs: [],
      blanks: {},
      exercises: [],
      bookmarks: [],
      memDiff: "easy",
      mock: null,
      toggleDef: (i) =>
        set((s) => ({
          defs: s.defs.includes(i) ? s.defs.filter((x) => x !== i) : [...s.defs, i],
        })),
      markBlank: (id, correct) =>
        set((s) => ({ blanks: { ...s.blanks, [id]: correct } })),
      toggleExercise: (id) =>
        set((s) => ({
          exercises: s.exercises.includes(id)
            ? s.exercises.filter((x) => x !== id)
            : [...s.exercises, id],
        })),
      toggleBookmark: (id) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(id)
            ? s.bookmarks.filter((x) => x !== id)
            : [...s.bookmarks, id],
        })),
      setMemDiff: (d) => set({ memDiff: d }),
      setMock: (m) => set({ mock: m }),
      reset: () =>
        set({
          defs: [],
          blanks: {},
          exercises: [],
          bookmarks: [],
          memDiff: "easy",
          mock: null,
        }),
      hydrate: () => set({ hydrated: true }),
    }),
    {
      name: "cet102-store",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.hydrate();
      },
    },
  ),
);
