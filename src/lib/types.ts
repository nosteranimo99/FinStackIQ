// Shared types for the FinStack IQ preview.

/** The 13 subjects of California's stand-alone personal finance course (Ed Code 51284.5). */
export type TopicId =
  | "banking"
  | "budgeting"
  | "employment"
  | "credit"
  | "loans"
  | "insurance"
  | "taxes"
  | "investing"
  | "consumer-protection"
  | "college"
  | "psychology"
  | "giving"
  | "other";

export interface Topic {
  id: TopicId;
  n: number;
  name: string;
  blurb: string;
}

export interface Choice {
  id: string;
  text: string;
  /** What happens next. The consequence is the lesson. */
  outcome: string;
  /** One line from the coach reacting to this move. */
  coachNote: string;
  /** Decision quality, 0–100. */
  score: number;
}

export interface Reply {
  text: string;
  back: string;
}

export interface Lesson {
  id: string;
  topic: TopicId;
  title: string;
  /** The decision in one line, as it appears on dashboards. */
  question: string;
  minutes: number;
  objective: string;
  /** The idea behind the lesson, in plain words, for a teacher with no finance training. */
  keyIdea: string;
  warmUp: string;
  situation: string;
  choices: Choice[];
  /** The coach asks the next question instead of giving the answer. */
  coachAsk: string;
  replies: Reply[];
  discussion: string[];
  reflection: string;
  exitTicket: string;
}

export type DecisionLabel = "Risky" | "Solid" | "Strong";

export interface Result {
  choiceId: string;
  score: number;
  reply?: number;
  reflection?: string;
  t: number;
}

export interface ClassRoom {
  code: string;
  name: string;
  school: string;
  grade: string;
  createdAt: number;
  seeded?: boolean;
}

export interface Note {
  t: number;
  text: string;
}

export interface SampleStudent {
  id: string;
  name: string;
  score: number;
  weekDone: number;
  weekAssigned: number;
  lastActiveDays: number;
  mastery: Record<TopicId, number>;
  recent: { lessonId: string; daysAgo: number; label: DecisionLabel }[];
  next: string;
}

export interface StudentSelf {
  name: string;
  classCode: string;
  joinedAt: number;
}

export interface LicenseRequest {
  t: number;
  district: string;
  seats: number;
  contact: string;
}
