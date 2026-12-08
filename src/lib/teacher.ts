"use client";

import { useEffect, useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface TeacherClass {
  code: string;
  name: string;
  createdAt: number;
}

interface TeacherState {
  classes: TeacherClass[];
  addClass: (name: string) => TeacherClass;
}

const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const useTeacher = create<TeacherState>()(
  persist(
    (set, get) => ({
      classes: [],
      addClass: (name) => {
        const code = Array.from({ length: 6 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
        const c = { code, name, createdAt: Date.now() };
        set({ classes: [...get().classes, c] });
        return c;
      },
    }),
    { name: "finstackiq:teacher", storage: createJSONStorage(() => localStorage), skipHydration: true, partialize: (s) => ({ classes: s.classes }) },
  ),
);

export function useTeacherReady() {
  const ready = useSyncExternalStore(
    (cb) => useTeacher.persist.onFinishHydration(cb),
    () => useTeacher.persist.hasHydrated(),
    () => false,
  );
  useEffect(() => {
    if (!useTeacher.persist.hasHydrated()) void useTeacher.persist.rehydrate();
  }, []);
  return ready;
}
