"use client";

import { useEffect, useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type TestResult = { pct: number; habits: number[] };

interface K8State {
  /** Pre- and post-test results by lesson id. */
  tests: Record<string, { pre?: TestResult; post?: TestResult }>;
  /** Furthest step reached in each lesson. */
  step: Record<string, number>;
  fin: Record<string, boolean>;
  /** First-try score on the lesson's check questions (percent). */
  check: Record<string, number>;
  text: Record<string, string>;
  jobs: string[];
  /** Introduce yourself: four 1–4 scores for each question. */
  shine: Record<number, number[]>;
  saveTest: (id: string, when: "pre" | "post", r: TestResult) => void;
  setStep: (id: string, n: number) => void;
  finish: (id: string) => void;
  setCheck: (id: string, pct: number) => void;
  setText: (id: string, t: string) => void;
  openJob: (job: string) => void;
  setShine: (ask: number, scores: number[]) => void;
  restart: (id: string) => void;
}

export const useK8 = create<K8State>()(
  persist(
    (set) => ({
      tests: {}, step: {}, fin: {}, check: {}, text: {}, jobs: [], shine: {},
      saveTest: (id, when, r) => set((s) => ({ tests: { ...s.tests, [id]: { ...s.tests[id], [when]: r } } })),
      setStep: (id, n) => set((s) => ({ step: { ...s.step, [id]: n } })),
      finish: (id) => set((s) => ({ fin: { ...s.fin, [id]: true } })),
      setCheck: (id, pct) => set((s) => ({ check: { ...s.check, [id]: pct } })),
      setText: (id, t) => set((s) => ({ text: { ...s.text, [id]: t } })),
      openJob: (job) => set((s) => (s.jobs.includes(job) ? s : { jobs: [...s.jobs, job] })),
      setShine: (ask, scores) => set((s) => ({ shine: { ...s.shine, [ask]: scores } })),
      restart: (id) => set((s) => ({ step: { ...s.step, [id]: 0 } })),
    }),
    { name: "finstackiq:k8:v1", storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
);

/** Loads the saved K–8 work in the browser and reports when it is ready. */
export function useK8Ready() {
  const ready = useSyncExternalStore(
    (cb) => useK8.persist.onFinishHydration(cb),
    () => useK8.persist.hasHydrated(),
    () => false,
  );
  useEffect(() => {
    if (!useK8.persist.hasHydrated()) void useK8.persist.rehydrate();
  }, []);
  return ready;
}
