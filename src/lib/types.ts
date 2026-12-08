export type City = "San Francisco" | "Oakland";
export type Grade = 11 | 12;

export type Field =
  | "Finance & Banking"
  | "Tech & Data"
  | "Healthcare"
  | "Building & Trades"
  | "Creative & Media"
  | "Public Service"
  | "Business & Retail";

export type CohortId = "summer-2027" | "fall-2027" | "spring-2028";

export interface Cohort {
  id: CohortId;
  name: string;
  /** Short label used on cards. */
  short: string;
  dates: string;
  /** First Monday of the term, ISO date. */
  start: string;
  weeks: number;
  hoursPerWeek: string;
  seats: number;
  note: string;
  /** Hour cap for a 16 or 17 year old in this term (California rules, simplified). */
  weeklyCap: number;
  applicationsClose: string;
}

export interface Internship {
  id: string;
  title: string;
  employerId: string;
  neighborhood: string;
  city: City;
  field: Field;
  pay: number; // dollars per hour
  hoursPerWeek: number;
  cohorts: CohortId[];
  mode: "On-site" | "Hybrid";
  seats: number;
  summary: string;
  duties: string[];
  skills: string[];
  /** Work-Ready modules a student needs before an employer sees the application. */
  requires: ModuleId[];
  transit: string;
}

export interface Employer {
  id: string;
  name: string;
  kind: string;
  city: City;
  supervisor: string;
  blurb: string;
}

export type ModuleId = "permit" | "paycheck" | "banking" | "scams" | "workplace" | "budget";

export type PermitStatus = "not_started" | "form_requested" | "employer_signed" | "approved";

export type AppStage = "applied" | "interview" | "offer" | "accepted" | "not_selected" | "withdrawn";

export interface Application {
  internshipId: string;
  stage: AppStage;
  appliedAt: number;
  note?: string;
}

export interface Timesheet {
  id: string;
  week: string; // e.g. "Week 3 · Jun 29 – Jul 3"
  hours: number;
  submittedAt: number;
  status: "submitted" | "approved" | "flagged";
  approvedBy?: string;
}

export interface Placement {
  internshipId: string;
  cohortId: CohortId;
  startedAt: number;
  timesheets: Timesheet[];
  midpoint?: Evaluation;
  final?: Evaluation;
}

export interface Evaluation {
  by: string;
  at: number;
  ratings: Record<string, 1 | 2 | 3 | 4>;
  comment: string;
}

export interface Credential {
  code: string;
  title: string;
  holder: string;
  issuer: string;
  issuedAt: number;
  detail: string;
  hours?: number;
}

export interface StudentProfile {
  name: string;
  age: number;
  grade: Grade;
  city: City;
  school: string;
  interests: Field[];
  cohortId: CohortId;
  classCode?: string;
  createdAt: number;
}
