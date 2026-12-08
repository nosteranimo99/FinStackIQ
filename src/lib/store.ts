"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { cohort, employer, internship } from "./data";
import { MODULE_IDS } from "./ready";
import type {
  AppStage,
  Application,
  Credential,
  Evaluation,
  ModuleId,
  PermitStatus,
  Placement,
  StudentProfile,
  Timesheet,
} from "./types";

// Demo persistence: everything lives in this browser's localStorage. For a pilot, swap the
// `persist` storage for an API-backed store; the state shape is already plain JSON.

export const STORAGE_KEY = "finstackiq:v2";

export interface AppData {
  student: StudentProfile | null;
  permit: PermitStatus;
  modules: Partial<Record<ModuleId, { completedAt: number; bestChoices: number }>>;
  applications: Application[];
  placement: Placement | null;
  credentials: Credential[];
  savingsGoal: { label: string; amount: number } | null;
  /** Hiring-manager stages for the seeded candidates in the employer demo. */
  employerStages: Record<string, AppStage>;
}

interface Actions {
  createProfile: (p: Omit<StudentProfile, "createdAt">) => void;
  setPermit: (s: PermitStatus) => void;
  completeModule: (id: ModuleId, bestChoices: number) => void;
  apply: (internshipId: string) => { ok: boolean; reason?: string };
  withdraw: (internshipId: string) => void;
  setStage: (internshipId: string, stage: AppStage, note?: string) => void;
  acceptOffer: (internshipId: string) => void;
  submitTimesheet: (week: string, hours: number) => void;
  reviewTimesheet: (id: string, status: "approved" | "flagged", by: string) => void;
  submitEvaluation: (kind: "midpoint" | "final", ev: Omit<Evaluation, "at">) => void;
  setSavingsGoal: (g: AppData["savingsGoal"]) => void;
  setEmployerStage: (candidateId: string, stage: AppStage) => void;
  load: (d: AppData) => void;
  reset: () => void;
}

export const EMPTY: AppData = {
  student: null,
  permit: "not_started",
  modules: {},
  applications: [],
  placement: null,
  credentials: [],
  savingsGoal: null,
  employerStages: {},
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeCode(seed?: number) {
  let r = seed ?? Math.floor(Math.random() * 2 ** 31);
  const next = () => {
    r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff;
    return ALPHABET[(r >>> 16) % ALPHABET.length];
  };
  const part = () => Array.from({ length: 4 }, next).join("");
  return `FSIQ-${part()}-${part()}`;
}

export const verifiedHours = (p: Placement | null) =>
  p ? p.timesheets.filter((t) => t.status === "approved").reduce((s, t) => s + t.hours, 0) : 0;

export const allModulesDone = (m: AppData["modules"]) => MODULE_IDS.every((id) => m[id]);

export function missingModules(m: AppData["modules"], internshipId: string): ModuleId[] {
  const job = internship(internshipId);
  return job ? job.requires.filter((id) => !m[id]) : [];
}

export const useApp = create<AppData & Actions>()(
  persist(
    (set, get) => {
      const issue = (c: Omit<Credential, "code" | "issuedAt" | "holder">) => {
        const s = get();
        if (!s.student || s.credentials.some((x) => x.title === c.title)) return;
        set({ credentials: [...s.credentials, { ...c, code: makeCode(), issuedAt: Date.now(), holder: s.student.name }] });
      };

      const issueWorkReady = () =>
        issue({
          title: "Work-Ready Certificate",
          issuer: "FinStack IQ",
          detail: "Completed all six Work-Ready Stack modules: work permits and rights, paychecks, banking, scam awareness, workplace skills, and budgeting.",
        });

      return {
        ...EMPTY,

        createProfile: (p) => {
          set({ student: { ...p, createdAt: Date.now() } });
          if (allModulesDone(get().modules)) issueWorkReady();
        },

        setPermit: (permit) => set({ permit }),

        completeModule: (id, bestChoices) => {
          set((s) => ({ modules: { ...s.modules, [id]: { completedAt: Date.now(), bestChoices } } }));
          if (allModulesDone(get().modules)) issueWorkReady();
        },

        apply: (internshipId) => {
          const s = get();
          if (!s.student) return { ok: false, reason: "Create your profile first." };
          if (s.applications.some((a) => a.internshipId === internshipId && a.stage !== "withdrawn"))
            return { ok: false, reason: "You already applied." };
          const missing = missingModules(s.modules, internshipId);
          if (missing.length) return { ok: false, reason: "Finish the required Work-Ready modules first." };
          const rest = s.applications.filter((a) => a.internshipId !== internshipId);
          set({ applications: [...rest, { internshipId, stage: "applied", appliedAt: Date.now() }] });
          return { ok: true };
        },

        withdraw: (internshipId) =>
          set((s) => ({
            applications: s.applications.map((a) => (a.internshipId === internshipId ? { ...a, stage: "withdrawn" } : a)),
          })),

        setStage: (internshipId, stage, note) =>
          set((s) => ({
            applications: s.applications.map((a) => (a.internshipId === internshipId ? { ...a, stage, note } : a)),
          })),

        acceptOffer: (internshipId) => {
          const s = get();
          const job = internship(internshipId);
          if (!job || !s.student) return;
          const cohortId = job.cohorts.includes(s.student.cohortId) ? s.student.cohortId : job.cohorts[0];
          set({
            applications: s.applications.map((a) =>
              a.internshipId === internshipId
                ? { ...a, stage: "accepted" }
                : a.stage === "withdrawn" || a.stage === "not_selected"
                  ? a
                  : { ...a, stage: "withdrawn", note: "Withdrawn after accepting another offer" },
            ),
            placement: { internshipId, cohortId, startedAt: Date.now(), timesheets: [] },
            permit: s.permit === "approved" ? "approved" : s.permit === "not_started" ? "form_requested" : s.permit,
          });
        },

        submitTimesheet: (week, hours) => {
          const p = get().placement;
          if (!p) return;
          const cap = cohort(p.cohortId).weeklyCap;
          const t: Timesheet = {
            id: `ts-${Date.now()}`,
            week,
            hours: Math.max(0, Math.min(hours, cap)),
            submittedAt: Date.now(),
            status: "submitted",
          };
          set({ placement: { ...p, timesheets: [...p.timesheets, t] } });
        },

        reviewTimesheet: (id, status, by) => {
          const p = get().placement;
          if (!p) return;
          set({
            placement: {
              ...p,
              timesheets: p.timesheets.map((t) => (t.id === id ? { ...t, status, approvedBy: status === "approved" ? by : undefined } : t)),
            },
          });
        },

        submitEvaluation: (kind, ev) => {
          const p = get().placement;
          if (!p) return;
          set({ placement: { ...p, [kind]: { ...ev, at: Date.now() } } });
          if (kind === "final") {
            const job = internship(p.internshipId)!;
            const emp = employer(job.employerId);
            const hours = verifiedHours(get().placement);
            issue({
              title: `Verified Internship: ${job.title}`,
              issuer: `${emp.name} · FinStack IQ`,
              detail: `${hours} supervisor-approved hours at ${emp.name} (${cohort(p.cohortId).name}). Final evaluation by ${ev.by}.`,
              hours,
            });
          }
        },

        setSavingsGoal: (savingsGoal) => set({ savingsGoal }),

        setEmployerStage: (candidateId, stage) =>
          set((s) => ({ employerStages: { ...s.employerStages, [candidateId]: stage } })),

        load: (d) => set({ ...EMPTY, ...d }),

        reset: () => set({ ...EMPTY }),
      };
    },
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      version: 2,
      partialize: (s) => {
        const data: Partial<AppData> = {};
        for (const [k, v] of Object.entries(s)) if (typeof v !== "function") (data as Record<string, unknown>)[k] = v;
        return data as AppData;
      },
    },
  ),
);
