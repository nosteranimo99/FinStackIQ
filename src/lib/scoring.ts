import { labelFor, LESSONS, TOPICS } from "./course";
import type { DecisionLabel, Result, TopicId } from "./types";

export type Status = "attention" | "nudge" | "on-track";

export const STATUS_LABEL: Record<Status, string> = {
  attention: "Needs attention",
  nudge: "Needs a nudge",
  "on-track": "On track",
};

/** The dashboard's three states, from the decision score and days since the student last played. */
export function statusFor(score: number | null, lastActiveDays: number): Status {
  if (score === null) return lastActiveDays >= 3 ? "attention" : "nudge";
  if (score < 50 || lastActiveDays >= 3) return "attention";
  if (score < 75 || lastActiveDays >= 2) return "nudge";
  return "on-track";
}

/** Average decision quality across everything the student has decided. */
export function decisionScore(results: Record<string, Result>): number | null {
  const scores = Object.values(results).map((r) => r.score);
  if (scores.length === 0) return null;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

/** Best score per topic, from the student's own results. */
export function masteryFromResults(results: Record<string, Result>): Partial<Record<TopicId, number>> {
  const out: Partial<Record<TopicId, number>> = {};
  for (const lesson of LESSONS) {
    const r = results[lesson.id];
    if (!r) continue;
    out[lesson.topic] = Math.max(out[lesson.topic] ?? 0, r.score);
  }
  return out;
}

export function weakestTopics(mastery: Partial<Record<TopicId, number>>, n = 3): { topic: TopicId; score: number }[] {
  return TOPICS.map((t) => ({ topic: t.id, score: mastery[t.id] ?? 0 }))
    .filter((x) => x.score > 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, n);
}

export const decisionLabel = (score: number): DecisionLabel => labelFor(score);

export function ago(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

export const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

/** Whole days since a timestamp. Lives here so components stay pure. */
export function daysSince(t: number): number {
  return Math.max(0, Math.floor((Date.now() - t) / 86_400_000));
}
