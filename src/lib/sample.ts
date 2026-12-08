import { LESSONS, TOPICS } from "./course";
import type { ClassRoom, DecisionLabel, SampleStudent, TopicId } from "./types";

// Sample data for the preview. Every name and number here is made up to show the layout.
// The six students match the sample dashboard on finstackiq.com.

export const SAMPLE_CLASS: ClassRoom = {
  code: "FSIQ11",
  name: "Period 3 · Personal Finance",
  school: "Sample High School",
  grade: "Grade 11",
  createdAt: 0,
  seeded: true,
};

export const BETA_WEEK = 4;

// Deterministic PRNG so the sample class looks the same on every load.
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mastery(seed: number, center: number, pin?: Partial<Record<TopicId, number>>): Record<TopicId, number> {
  const rand = mulberry32(seed);
  // Pinned topics are the ones the dashboard should call out, so everything else stays above them.
  const floor = pin ? Math.max(...Object.values(pin)) + 2 : 12;
  const out = {} as Record<TopicId, number>;
  for (const t of TOPICS) {
    const spread = Math.round((rand() - 0.5) * 36);
    out[t.id] = Math.max(floor, Math.min(99, center + spread));
  }
  return { ...out, ...(pin ?? {}) };
}

const labelOf = (s: number): DecisionLabel => (s >= 80 ? "Strong" : s >= 50 ? "Solid" : "Risky");

const l = (id: string, daysAgo: number, score: number) => ({ lessonId: id, daysAgo, label: labelOf(score) });

export const SAMPLE_STUDENTS: SampleStudent[] = [
  {
    id: "tyler",
    name: "Tyler N.",
    score: 41,
    weekDone: 0,
    weekAssigned: 5,
    lastActiveDays: 5,
    mastery: mastery(11, 44, { other: 28, giving: 30, insurance: 31 }),
    recent: [l("fee-you-didnt-see", 5, 30), l("minimum-payment", 6, 15)],
    next: "Tyler has not played in 5 days. A quick check-in may be all it takes. The coach flagged both of his last two decisions as risky.",
  },
  {
    id: "marcus",
    name: "Marcus B.",
    score: 49,
    weekDone: 1,
    weekAssigned: 5,
    lastActiveDays: 3,
    mastery: mastery(12, 50, { credit: 22, loans: 34 }),
    recent: [l("minimum-payment", 3, 45), l("paycheck-that-shrank", 4, 40)],
    next: "Marcus finished one scenario this week and chose the minimum payment twice. Pair the Credit lesson's discussion with a two-minute check-in.",
  },
  {
    id: "amara",
    name: "Amara O.",
    score: 66,
    weekDone: 2,
    weekAssigned: 5,
    lastActiveDays: 2,
    mastery: mastery(13, 66, { "consumer-protection": 38 }),
    recent: [l("thirty-five-an-hour-dm", 2, 85), l("w4-day", 3, 50)],
    next: "Amara is two days quiet with three scenarios left this week. A reminder before Friday keeps her on pace.",
  },
  {
    id: "sofia",
    name: "Sofia L.",
    score: 71,
    weekDone: 3,
    weekAssigned: 4,
    lastActiveDays: 1,
    mastery: mastery(14, 71, { investing: 48 }),
    recent: [l("fifty-a-month", 1, 60), l("payday-feeling", 2, 90)],
    next: "Sofia is nearly on pace. Her weakest topic is Investing: the $50-a-month lesson's coach question is a good conversation starter.",
  },
  {
    id: "andre",
    name: "Andre W.",
    score: 78,
    weekDone: 5,
    weekAssigned: 5,
    lastActiveDays: 1,
    mastery: mastery(15, 78),
    recent: [l("fender-bender", 1, 90), l("first-apartment-math", 1, 75)],
    next: "Andre completed the week. Consider the Loans lesson early; he asked the coach two follow-up questions about college costs.",
  },
  {
    id: "maya",
    name: "Maya R.",
    score: 92,
    weekDone: 5,
    weekAssigned: 5,
    lastActiveDays: 0,
    mastery: mastery(16, 90),
    recent: [l("four-paths", 0, 95), l("team-fundraiser", 0, 95)],
    next: "Maya is ahead. The Charitable giving and Money psychology discussions give her room to lead a small-group conversation.",
  },
];

/** Lessons the sample teacher has assigned to Period 3 so far (weeks 1–4 of the beta). */
export const SAMPLE_ASSIGNED = LESSONS.slice(0, 9).map((lesson) => lesson.id);

// ---------- District (customer) ----------

export const PRICE_PER_STUDENT = 25;

export interface SampleSchool {
  name: string;
  freeTeachers: number;
  activeClasses: number;
  studentsOnPlatform: number;
  /** Juniors and seniors who will need the course. */
  needsCourse: number;
  licensed: boolean;
}

export const DISTRICT = {
  name: "Riverbend Unified School District",
  note: "Sample district. Names and numbers are made up to show the layout.",
  schools: [
    { name: "Riverbend High", freeTeachers: 6, activeClasses: 9, studentsOnPlatform: 268, needsCourse: 640, licensed: true },
    { name: "Eastlake High", freeTeachers: 5, activeClasses: 7, studentsOnPlatform: 214, needsCourse: 500, licensed: true },
    { name: "North Valley High", freeTeachers: 4, activeClasses: 4, studentsOnPlatform: 118, needsCourse: 460, licensed: false },
    { name: "Harbor Point High", freeTeachers: 3, activeClasses: 3, studentsOnPlatform: 86, needsCourse: 520, licensed: false },
    { name: "Summit Academy", freeTeachers: 3, activeClasses: 3, studentsOnPlatform: 74, needsCourse: 320, licensed: false },
    { name: "Westfield High", freeTeachers: 2, activeClasses: 1, studentsOnPlatform: 31, needsCourse: 420, licensed: false },
  ] as SampleSchool[],
  outcomes: { week1Score: 52, week4Score: 66, scenariosPerStudent: 11 },
};

export const districtTotals = () => {
  const s = DISTRICT.schools;
  const sum = (k: keyof SampleSchool) => s.reduce((a, x) => a + (x[k] as number), 0);
  const licensedSeats = s.filter((x) => x.licensed).reduce((a, x) => a + x.needsCourse, 0);
  return {
    schools: s.length,
    licensedSchools: s.filter((x) => x.licensed).length,
    freeTeachers: sum("freeTeachers"),
    activeClasses: sum("activeClasses"),
    studentsOnPlatform: sum("studentsOnPlatform"),
    needsCourse: sum("needsCourse"),
    licensedSeats,
    licenseValue: licensedSeats * PRICE_PER_STUDENT,
  };
};

// ---------- Market and proof (as stated by the founder and on finstackiq.com) ----------

export const FACTS = {
  statesRequiring: 30,
  statesSource: "NGPF, April 2026",
  californiaOffered: "2027–28",
  californiaClass: "Class of 2031",
  studentsPerYear: "Nearly 3 million",
  fl4kidsStudents: "1,500+",
  fl4kidsYears: 5,
  stockMarketGameWins: 8,
  genZScore: "38%",
};

export const ROADMAP = [
  { when: "Now", what: "High-level preview on introductory calls with teachers.", done: true },
  { when: "Early January 2027", what: "Free FinStack IQ beta opens for teacher testing with students. Feedback collection begins once teachers are testing.", done: false },
  { when: "Spring 2027", what: "District licenses: $25 per student per year unlocks the full platform across a district.", done: false },
  { when: "Before the 2027–28 school year", what: "Money Muvz, the interactive game, is developed and introduced in California.", done: false },
  { when: "2027–28", what: "California high schools begin offering the AB 2927 personal finance course.", done: false },
  { when: "Summer 2027 and beyond", what: "FinStack IQ Plus: a paid internship program for 11th and 12th graders in San Francisco and Oakland. Summer pilot of 100 students, then fall and spring internships for 200.", done: false },
];
