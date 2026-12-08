import type { Internship, StudentProfile } from "./types";

/** Simple, explainable match: interests, city and term. Shown to students as reasons, not a black box. */
export function matchReasons(job: Internship, s: StudentProfile | null): string[] {
  if (!s) return [];
  const r: string[] = [];
  if (s.interests.includes(job.field)) r.push(`You picked ${job.field}`);
  if (s.city === job.city) r.push(`In ${job.city}, like your school`);
  if (job.cohorts.includes(s.cohortId)) r.push("Runs in the term you chose");
  return r;
}

export const matchScore = (job: Internship, s: StudentProfile | null) => matchReasons(job, s).length;
