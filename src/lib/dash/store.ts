"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { syncMe, visibleResults, type LevelId, type ModuleId } from "./content";

export const DASH_KEY = "finstackiq:dashboard:v1";

export interface LessonResult {
  level: LevelId;
  choice?: number;
  answers: Record<number, number>;
  score?: number;
  reflection?: string;
  done: boolean;
  at?: number;
}

interface DashState {
  classId: string;
  /** Teacher: minutes of direct teaching per lesson (the rest of 35 is online practice). */
  teachMins: Record<string, number>;
  /** Teacher: dates skipped on the calendar, with a reason. */
  skips: Record<string, string>;
  /** Teacher: lessons opened for students today ("Start lesson"). */
  opened: Record<string, boolean>;
  /** Teacher: materials checked off on the prep page. */
  prepped: Record<string, boolean>;
  /** Student: lesson results. */
  results: Record<string, LessonResult>;
  /** Student: pre/post test scores (percent). */
  tests: Partial<Record<`${ModuleId}:${"pre" | "post"}`, number>>;
  /** Student: Get Hired mock interview self-scores. */
  mock: Record<string, number>;
  setClass: (id: string) => void;
  setTeach: (lessonId: string, mins: number) => void;
  toggleSkip: (date: string, reason?: string) => void;
  openLesson: (lessonId: string, open: boolean) => void;
  togglePrepped: (key: string) => void;
  saveResult: (lessonId: string, r: Partial<LessonResult>) => void;
  saveTest: (key: `${ModuleId}:${"pre" | "post"}`, pct: number) => void;
  setMock: (area: string, score: number) => void;
  reset: () => void;
}

/** Jaylen has finished Banking and most of Budgeting; Lesson 2.5 is in class today. */
const SEED_RESULTS: Record<string, LessonResult> = Object.fromEntries(
  (
    [
      ["b1", 86],
      ["b2", 72],
      ["b3", 90],
      ["g1", 81],
      ["g4", 94],
      ["g2", 78],
      ["g3", 66],
    ] as const
  ).map(([id, score], i) => [id, { level: "mover", answers: {}, score, done: true, at: i }]),
);

const seed = () => ({
  classId: "p2",
  teachMins: {},
  skips: {},
  opened: {},
  prepped: {},
  results: SEED_RESULTS,
  tests: { "banking:pre": 50, "banking:post": 88, "budgeting:pre": 38 } as DashState["tests"],
  mock: {},
});

export const useDash = create<DashState>()(
  persist(
    (set) => ({
      ...seed(),
      setClass: (classId) => set({ classId }),
      setTeach: (id, mins) => set((s) => ({ teachMins: { ...s.teachMins, [id]: mins } })),
      toggleSkip: (date, reason = "Skipped") =>
        set((s) => {
          const skips = { ...s.skips };
          if (skips[date]) delete skips[date];
          else skips[date] = reason;
          return { skips };
        }),
      openLesson: (id, open) => set((s) => ({ opened: { ...s.opened, [id]: open } })),
      togglePrepped: (key) => set((s) => ({ prepped: { ...s.prepped, [key]: !s.prepped[key] } })),
      saveResult: (id, r) =>
        set((s) => {
          const prev = s.results[id] ?? { level: "mover" as LevelId, answers: {}, done: false };
          return { results: { ...s.results, [id]: { ...prev, ...r } } };
        }),
      saveTest: (key, pct) => set((s) => ({ tests: { ...s.tests, [key]: pct } })),
      setMock: (area, score) => set((s) => ({ mock: { ...s.mock, [area]: score } })),
      reset: () => set(seed()),
    }),
    { name: DASH_KEY, storage: createJSONStorage(() => localStorage), version: 2, skipHydration: true, migrate: () => seed() as unknown as DashState },
  ),
);

/** Rehydrates the saved dashboard state on the client and reports when it is ready. */
export function useDashReady() {
  const ready = useSyncExternalStore(
    (cb) => useDash.persist.onFinishHydration(cb),
    () => useDash.persist.hasHydrated(),
    () => false,
  );
  useEffect(() => {
    if (!useDash.persist.hasHydrated()) void useDash.persist.rehydrate();
  }, []);
  return ready;
}

// The demo student's saved work feeds their row in the teacher's roster.
syncMe(useDash.getState().results);
useDash.subscribe((s, prev) => {
  if (s.results !== prev.results) syncMe(s.results);
});

/** The student's saved work, as of today: lessons count once their class day has passed (or if done in this browser). */
export function useResults() {
  const results = useDash((s) => s.results);
  return useMemo(() => visibleResults(results), [results]);
}
