import { ROSTER, lessonsIn, type ModuleId, type RosterStudent } from "./content";

export const STATUS: Record<RosterStudent["status"], { label: string; pill: "pass" | "reteach" | "info" | "not-started" }> = {
  ok: { label: "On track", pill: "pass" },
  support: { label: "Needs support", pill: "reteach" },
  ahead: { label: "Ahead", pill: "info" },
  new: { label: "Not started", pill: "not-started" },
};

export const PASS_MARK = 70;

export function moduleStats(pw: ModuleId) {
  const ids = lessonsIn(pw).map((l) => l.id);
  const n = ROSTER.length;
  const done = ROSTER.reduce((a, s) => a + ids.filter((id) => s.done.includes(id)).length, 0);
  const scores = ROSTER.flatMap((s) => ids.map((id) => s.scores[id]).filter((v): v is number => v != null));
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const finished = ROSTER.filter((s) => ids.every((id) => s.done.includes(id))).length;
  return { completion: Math.round((done / (n * ids.length)) * 100), avg, finished, n };
}

export function lessonStats(id: string) {
  const v = ROSTER.map((s) => s.scores[id]).filter((x): x is number => x != null);
  const avg = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  return { avg, done: v.length, below: v.filter((x) => x < PASS_MARK).length };
}

/** Pre/post test averages per module (fictional, deterministic). */
export function testAverages(pw: ModuleId) {
  const base = { banking: [48, 84], budgeting: [41, 0], internships: [36, 0] }[pw];
  return { pre: base[0], post: base[1] || null };
}

export function studentModuleDone(s: RosterStudent, pw: ModuleId) {
  const ids = lessonsIn(pw).map((l) => l.id);
  return { done: ids.filter((id) => s.done.includes(id)).length, total: ids.length };
}

export function studentModulePct(s: RosterStudent, pw: ModuleId) {
  const ids = lessonsIn(pw).map((l) => l.id);
  return Math.round((ids.filter((id) => s.done.includes(id)).length / ids.length) * 100);
}

export function needsYou() {
  return ROSTER.filter((s) => s.status === "support" || s.status === "new");
}

export function lowLessons(s: RosterStudent) {
  return Object.entries(s.scores)
    .filter(([, v]) => v < PASS_MARK)
    .map(([k]) => k);
}
