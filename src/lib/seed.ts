import { DEMO_CLASS_CODE } from "./data";
import { MODULE_IDS } from "./ready";
import { makeCode, type AppData } from "./store";
import type { AppStage, Credential, ModuleId, PermitStatus } from "./types";

// Mock people and numbers for the employer, teacher and district views. All fictional.

export interface Candidate {
  id: string;
  name: string;
  school: string;
  grade: 11 | 12;
  internshipId: string;
  readiness: number; // modules done, of 6
  stage: AppStage;
  highlight: string;
}

export const CANDIDATES: Candidate[] = [
  { id: "c1", name: "Jaylen M.", school: "Fremont High School", grade: 12, internshipId: "member-services-intern", readiness: 6, stage: "interview", highlight: "Runs the student store; fluent in Spanish" },
  { id: "c2", name: "Aaliyah R.", school: "Oakland High School", grade: 11, internshipId: "member-services-intern", readiness: 6, stage: "applied", highlight: "Treasurer of the Black Student Union" },
  { id: "c3", name: "Minh T.", school: "Oakland Technical High School", grade: 12, internshipId: "member-services-intern", readiness: 5, stage: "applied", highlight: "Tutors 9th graders in math; speaks Vietnamese" },
  { id: "c4", name: "Sofia G.", school: "Life Academy", grade: 11, internshipId: "member-services-intern", readiness: 6, stage: "offer", highlight: "Volunteers at a Fruitvale food pantry" },
  { id: "c5", name: "DeShawn K.", school: "Castlemont High School", grade: 12, internshipId: "member-services-intern", readiness: 4, stage: "applied", highlight: "Part-time at a family restaurant for two years" },
];

export const EMPLOYER_DEMO_ID = "harbor-main";

export interface ClassStudent {
  id: string;
  name: string;
  modules: number;
  permit: PermitStatus;
  stage: AppStage | "not_applied" | "placed";
  hours: number;
  live?: boolean;
}

export const DEMO_CLASS = {
  code: DEMO_CLASS_CODE,
  teacher: "Mr. Alvarez",
  name: "Economics & Personal Finance, Period 2",
  school: "Oakland High School",
};

const NAMES = [
  "Amara", "Bryan", "Celeste", "Dante", "Elena", "Femi", "Gloria", "Hector", "Imani", "Jonah", "Keanu", "Leilani",
  "Marcus", "Nadia", "Oscar", "Paola", "Quentin", "Rashida", "Sergio", "Tiana", "Uma", "Victor", "Wendy", "Xavier",
];

function rng(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function classRoster(): ClassStudent[] {
  const r = rng(11);
  return NAMES.map((name, i) => {
    const modules = i < 15 ? 6 : Math.floor(r() * 6);
    const stages: ClassStudent["stage"][] = ["placed", "placed", "offer", "interview", "applied", "applied", "not_applied"];
    const stage = modules < 3 ? "not_applied" : stages[Math.floor(r() * stages.length)];
    const permit: PermitStatus = stage === "placed" ? "approved" : stage === "offer" ? "employer_signed" : stage === "interview" ? "form_requested" : "not_started";
    return { id: `s${i}`, name: `${name} ${String.fromCharCode(65 + Math.floor(r() * 26))}.`, modules, permit, stage, hours: stage === "placed" ? 20 + Math.floor(r() * 90) : 0 };
  });
}

export interface SchoolRow {
  school: string;
  city: "San Francisco" | "Oakland";
  teachers: number;
  students: number;
  workReady: number;
  applied: number;
  placed: number;
  tier: "Free teacher" | "School partner" | "District partner";
}

export const DISTRICT_SCHOOLS: SchoolRow[] = [
  { school: "Oakland High School", city: "Oakland", teachers: 4, students: 212, workReady: 141, applied: 88, placed: 27, tier: "School partner" },
  { school: "Oakland Technical High School", city: "Oakland", teachers: 3, students: 176, workReady: 109, applied: 71, placed: 22, tier: "School partner" },
  { school: "Fremont High School", city: "Oakland", teachers: 2, students: 118, workReady: 66, applied: 39, placed: 9, tier: "Free teacher" },
  { school: "Life Academy", city: "Oakland", teachers: 2, students: 94, workReady: 71, applied: 44, placed: 11, tier: "Free teacher" },
  { school: "Castlemont High School", city: "Oakland", teachers: 1, students: 63, workReady: 28, applied: 17, placed: 4, tier: "Free teacher" },
  { school: "Skyline High School", city: "Oakland", teachers: 1, students: 57, workReady: 30, applied: 21, placed: 5, tier: "Free teacher" },
];

export const SEEDED_CREDENTIALS: Credential[] = [
  {
    code: "FSIQ-7KQ2-M9XA",
    title: "Verified Internship: Member Services Intern",
    holder: "Sofia G.",
    issuer: "Harbor & Main Credit Union · FinStack IQ",
    issuedAt: Date.UTC(2027, 7, 13),
    detail: "184 supervisor-approved hours at Harbor & Main Credit Union (Summer 2027 Pilot). Final evaluation by Dana Okafor.",
    hours: 184,
  },
  {
    code: "FSIQ-W4RD-2B8N",
    title: "Work-Ready Certificate",
    holder: "Jaylen M.",
    issuer: "FinStack IQ",
    issuedAt: Date.UTC(2027, 4, 2),
    detail: "Completed all six Work-Ready Stack modules: work permits and rights, paychecks, banking, scam awareness, workplace skills, and budgeting.",
  },
];

const DAY = 86_400_000;

/** A student mid-way through the Summer 2027 pilot, for the investor tour. */
export function buildDemoState(): AppData {
  const now = Date.now();
  const modules: AppData["modules"] = {};
  MODULE_IDS.forEach((id: ModuleId, i) => (modules[id] = { completedAt: now - (40 - i * 3) * DAY, bestChoices: 2 + (i % 2) }));
  const weeks = [
    "Week 1 · Jun 21 – 25",
    "Week 2 · Jun 28 – Jul 2",
    "Week 3 · Jul 5 – 9",
    "Week 4 · Jul 12 – 16",
  ];
  return {
    student: {
      name: "Nia Thompson",
      age: 17,
      grade: 12,
      city: "Oakland",
      school: "Oakland High School",
      interests: ["Finance & Banking", "Business & Retail"],
      cohortId: "summer-2027",
      classCode: DEMO_CLASS_CODE,
      createdAt: now - 60 * DAY,
    },
    permit: "approved",
    modules,
    applications: [
      { internshipId: "member-services-intern", stage: "accepted", appliedAt: now - 35 * DAY },
      { internshipId: "bakery-ops", stage: "withdrawn", appliedAt: now - 34 * DAY, note: "Withdrawn after accepting another offer" },
      { internshipId: "clinic-front-desk", stage: "not_selected", appliedAt: now - 33 * DAY },
    ],
    placement: {
      internshipId: "member-services-intern",
      cohortId: "summer-2027",
      startedAt: now - 28 * DAY,
      timesheets: [
        { id: "ts-1", week: weeks[0], hours: 24, submittedAt: now - 24 * DAY, status: "approved", approvedBy: "Dana Okafor" },
        { id: "ts-2", week: weeks[1], hours: 22, submittedAt: now - 17 * DAY, status: "approved", approvedBy: "Dana Okafor" },
        { id: "ts-3", week: weeks[2], hours: 24, submittedAt: now - 10 * DAY, status: "approved", approvedBy: "Dana Okafor" },
        { id: "ts-4", week: weeks[3], hours: 24, submittedAt: now - 3 * DAY, status: "submitted" },
      ],
      midpoint: {
        by: "Dana Okafor",
        at: now - 6 * DAY,
        ratings: { Reliability: 4, Communication: 3, Initiative: 4, "Learning & feedback": 3 },
        comment: "Nia is on time every shift and members ask for her by name. Next step: lead part of the youth savings workshop.",
      },
    },
    credentials: [
      {
        code: makeCode(20270502),
        title: "Work-Ready Certificate",
        holder: "Nia Thompson",
        issuer: "FinStack IQ",
        issuedAt: now - 22 * DAY - 18 * DAY,
        detail: "Completed all six Work-Ready Stack modules: work permits and rights, paychecks, banking, scam awareness, workplace skills, and budgeting.",
      },
    ],
    savingsGoal: { label: "Laptop for senior year", amount: 900 },
    employerStages: {},
  };
}
