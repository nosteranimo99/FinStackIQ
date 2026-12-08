"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { lessonById } from "./course";
import { SAMPLE_ASSIGNED, SAMPLE_CLASS } from "./sample";
import type { ClassRoom, LicenseRequest, Note, Result, StudentSelf } from "./types";

export const STORAGE_KEY = "finstackiq:v1";

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export interface AppData {
  v: 1;
  /** Preview data loaded from the investor tour. */
  demo: boolean;
  /** The student using this browser. */
  student: StudentSelf | null;
  results: Record<string, Result>;
  /** Classes the teacher on this browser created. The sample class lives in sample.ts. */
  classes: ClassRoom[];
  /** Lesson ids assigned per class code. */
  assigned: Record<string, string[]>;
  /** Teacher notes ("Note a nudge") per student id. */
  notes: Record<string, Note[]>;
  licenseRequests: LicenseRequest[];
}

interface Actions {
  joinClass: (name: string, code: string) => void;
  leaveClass: () => void;
  decide: (lessonId: string, choiceId: string) => void;
  reply: (lessonId: string, reply: number) => void;
  reflect: (lessonId: string, text: string) => void;
  resetResults: () => void;
  redo: (lessonId: string) => void;
  createClass: (name: string, school: string, grade: string) => ClassRoom;
  toggleAssigned: (code: string, lessonId: string) => void;
  addNote: (studentId: string, text: string) => void;
  requestLicense: (req: Omit<LicenseRequest, "t">) => void;
  loadPreview: () => void;
  resetAll: () => void;
}

export type AppStore = AppData & Actions;

export function freshData(): AppData {
  return {
    v: 1,
    demo: false,
    student: null,
    results: {},
    classes: [],
    assigned: { [SAMPLE_CLASS.code]: SAMPLE_ASSIGNED },
    notes: {},
    licenseRequests: [],
  };
}

/** The investor tour loads a student mid-course so no view opens empty. */
export function previewData(): AppData {
  const base = freshData();
  const now = Date.now();
  const day = 86_400_000;
  const r = (lessonId: string, choiceId: string, daysAgo: number, reply = 0, reflection?: string): [string, Result] => {
    const lesson = lessonById(lessonId)!;
    const choice = lesson.choices.find((c) => c.id === choiceId)!;
    return [lessonId, { choiceId, score: choice.score, reply, reflection, t: now - daysAgo * day }];
  };
  return {
    ...base,
    demo: true,
    student: { name: "Jordan P.", classCode: SAMPLE_CLASS.code, joinedAt: now - 26 * day },
    results: Object.fromEntries([
      r("fee-you-didnt-see", "big-bank", 24, 0, "Ask what it costs per month, not what the bonus is."),
      r("first-apartment-math", "share", 21, 1),
      r("paycheck-that-shrank", "read-stub", 17, 1, "Look at the stub before I text anyone."),
      r("minimum-payment", "150", 12, 0),
      r("forty-thousand-question", "transfer", 8, 0, "Dream school is a number."),
      r("fender-bender", "liability", 4, 2),
      r("w4-day", "single", 1, 0),
    ]),
    notes: { tyler: [{ t: now - 2 * day, text: "Checked in after class. Will try the Banking lesson again Thursday." }] },
  };
}

export const useApp = create<AppStore>()(
  persist(
    (set, get) => ({
      ...freshData(),

      joinClass: (name, code) => set({ student: { name: name.trim(), classCode: code.toUpperCase(), joinedAt: Date.now() } }),
      leaveClass: () => set({ student: null }),
      decide: (lessonId, choiceId) => {
        const lesson = lessonById(lessonId);
        const choice = lesson?.choices.find((c) => c.id === choiceId);
        if (!lesson || !choice) return;
        set((s) => ({ results: { ...s.results, [lessonId]: { choiceId, score: choice.score, t: Date.now() } } }));
      },
      reply: (lessonId, reply) => {
        const cur = get().results[lessonId];
        if (!cur) return;
        set((s) => ({ results: { ...s.results, [lessonId]: { ...cur, reply } } }));
      },
      reflect: (lessonId, text) => {
        const cur = get().results[lessonId];
        if (!cur) return;
        set((s) => ({ results: { ...s.results, [lessonId]: { ...cur, reflection: text.trim() } } }));
      },
      resetResults: () => set({ results: {} }),
      redo: (lessonId) =>
        set((s) => {
          const results = { ...s.results };
          delete results[lessonId];
          return { results };
        }),
      createClass: (name, school, grade) => {
        const room: ClassRoom = { code: makeCode(), name: name.trim(), school: school.trim(), grade, createdAt: Date.now() };
        set((s) => ({ classes: [...s.classes, room], assigned: { ...s.assigned, [room.code]: [] } }));
        return room;
      },
      toggleAssigned: (code, lessonId) =>
        set((s) => {
          const cur = s.assigned[code] ?? [];
          const next = cur.includes(lessonId) ? cur.filter((x) => x !== lessonId) : [...cur, lessonId];
          return { assigned: { ...s.assigned, [code]: next } };
        }),
      addNote: (studentId, text) =>
        set((s) => ({ notes: { ...s.notes, [studentId]: [...(s.notes[studentId] ?? []), { t: Date.now(), text: text.trim() }] } })),
      requestLicense: (req) => set((s) => ({ licenseRequests: [...s.licenseRequests, { ...req, t: Date.now() }] })),
      loadPreview: () => set({ ...previewData() }),
      resetAll: () => set({ ...freshData() }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      version: 1,
      partialize: (s): AppData => ({
        v: s.v,
        demo: s.demo,
        student: s.student,
        results: s.results,
        classes: s.classes,
        assigned: s.assigned,
        notes: s.notes,
        licenseRequests: s.licenseRequests,
      }),
    },
  ),
);

export const allClasses = (classes: ClassRoom[]) => [SAMPLE_CLASS, ...classes];
export const findClass = (code: string, classes: ClassRoom[]) => allClasses(classes).find((c) => c.code === code.trim().toUpperCase());
