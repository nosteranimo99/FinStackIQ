/**
 * Content for the unified FinStack IQ dashboard.
 *
 * slice.json is generated from the FinStack IQ slice export (lessons, videos,
 * prep videos, materials, tests, demo roster). Only the Banking, Budgeting and
 * Get Hired content is kept. Media files live in /public/media.
 */
import raw from "./slice.json";

export type LevelId = "starter" | "mover" | "master";
export type ModuleId = "banking" | "budgeting" | "internships";

export interface Choice {
  t: string;
  best: boolean;
  r: string;
}
export interface Check {
  q: string;
  o: string[];
  a: number;
  why: string;
}
export interface Level {
  support: string;
  decision: { setup: string; opts: Choice[] };
  check: Check[];
}
export interface Lesson {
  id: string;
  pw: ModuleId;
  n: number;
  title: string;
  mins: number;
  video: { title: string; dur: string; desc: string; transcript: string[] };
  objectives: string[];
  explain: string[];
  sim: string;
  levels: Record<LevelId, Level>;
  team: {
    title: string;
    scenario: string;
    problem: string;
    time: string;
    steps: string[];
    deliverable?: string;
    reflect?: string[];
    criteria?: string[];
    solo?: boolean;
  };
  reflection: string;
}
export interface Media {
  src: string;
  poster: string;
  /** Captions file; left out when the recording has none. */
  vtt?: string;
  dur: string;
}
export interface PrepMedia extends Media {
  transcript: string[];
}
export interface Source {
  t: string;
  u: string;
  who: string;
  d: string;
}
export interface RosterStudent {
  id: string;
  name: string;
  level: LevelId;
  done: string[];
  scores: Record<string, number>;
  lvl: Record<string, LevelId>;
  avg: number | null;
  last: number;
  mins: number;
  status: "ok" | "support" | "new";
  team: boolean;
}

interface Raw {
  lessons: Lesson[];
  bonus: { title: string; lead: string; lead2: string; skills: string[]; obj: string[]; grades: string; ages: string };
  mock: { rubric: [string, string][]; scale: [number, string][]; prep: string[]; questions?: string[] } & Record<string, unknown>;
  tests: Record<ModuleId, Check[]>;
  badges: [string, string, string, string][];
  levels: [LevelId, string, string][];
  videos: Record<string, Media>;
  prep: Record<string, PrepMedia>;
  sources: Record<string, Source[]>;
  freeRes: { g: string; items: { t: string; how?: string; d?: string; u: string; who: string }[] }[];
  standards: [string, string, string][];
  lessonStandards: Record<string, { ca: string[]; ns: string[] }>;
  prompts: { pw: string; type: string; text: string; lesson?: string }[];
  roster: RosterStudent[];
  pathways: { id: string; n: number; title: string; desc: string; days: number }[];
}

const data = raw as unknown as Raw;

export const LESSONS = data.lessons;
export const BONUS = data.bonus;
export const MOCK = data.mock;
export const TESTS = data.tests;
export const BADGES = data.badges;
export const LEVELS = data.levels.map(([id, , desc], i) => [id, `Q${i + 1}`, desc] as [LevelId, string, string]);
export const VIDEOS = data.videos;
export const PREP = data.prep;
export const SOURCES = data.sources;
export const FREE_RES = data.freeRes;
export const STANDARDS = data.standards;
export const LESSON_STANDARDS = data.lessonStandards;
export const PROMPTS = data.prompts;
/** Demo class of 20 students, as recorded in the full demo data (every lesson). */
const ROSTER_ALL: RosterStudent[] = data.roster
  .slice(0, 20)
  .map((s) => ({ ...s, status: (s.status as string) === "ahead" ? "ok" : s.status }) as RosterStudent);
/** The roster entry for the student whose view this demo shows (Jaylen Carter). */
export const ME_ID = ROSTER_ALL.find((s) => s.name === "Jaylen Carter")?.id ?? ROSTER_ALL[0].id;
/**
 * The class as of today: only lessons whose class day has passed count, so progress grows with the real date.
 * Filled in below, once the calendar exists; the student's own entry follows their saved work (see syncMe).
 */
export const ROSTER: RosterStudent[] = [];
/** The 13 graduation modules. Only Banking and Budgeting are open in this demo. */
export const PATHWAYS = data.pathways;

export const MODULES: { id: ModuleId; n: string; title: string; short: string; color: string; tint: string; blurb: string }[] = [
  {
    id: "banking",
    n: "1",
    title: "Banking & Everyday Money",
    short: "Banking",
    color: "var(--brand-green)",
    tint: "var(--tint-green)",
    blurb: "Checking vs. savings, avoiding fees, FDIC insurance and what interest really pays.",
  },
  {
    id: "budgeting",
    n: "2",
    title: "Budgeting & Independent Living",
    short: "Budgeting",
    color: "var(--brand-blue)",
    tint: "var(--tint-blue)",
    blurb: "Take-home pay, needs and wants, Stack First (50/25/25) and a real My Money Plan.",
  },
  {
    id: "internships",
    n: "B",
    title: "Get Hired: The Teen Job Playbook",
    short: "Get Hired",
    color: "var(--brand-purple)",
    tint: "var(--tint-purple)",
    blurb: "Résumé, job search, work permits, interviews, paychecks and a mock interview. Ages 16+.",
  },
];

/** Modules on the course calendar. Get Hired is a separate bonus feature. */
export const CORE_MODULES = MODULES.filter((m) => m.id !== "internships");

export const moduleById = (id: ModuleId) => MODULES.find((m) => m.id === id)!;
export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonsIn = (pw: ModuleId) => LESSONS.filter((l) => l.pw === pw);
export const lessonCode = (l: Lesson) => `${moduleById(l.pw).n}.${l.n}`;
/** "Lesson 2.5" for a calendar day that teaches a lesson, otherwise null. */
export const dayLessonLabel = (d: { lesson?: string; code?: string }) => {
  const l = d.lesson ? LESSONS.find((x) => x.id === d.lesson) : undefined;
  return l ? `Lesson ${lessonCode(l)}` : (d.code ?? null);
};
export const levelName = (id: LevelId) => LEVELS.find((l) => l[0] === id)?.[1] ?? id;
export const CORE_IDS = LESSONS.filter((l) => l.pw !== "internships").map((l) => l.id);
export const ALL_IDS = LESSONS.map((l) => l.id);

export const SIM_NAME: Record<string, string> = {
  split: "Paycheck split simulator",
  fees: "Fee finder",
  apy: "APY growth calculator",
  budget: "Budget builder",
  sort: "Needs vs. wants sort",
  plan: "My Money Plan builder",
  pay: "Pay stub reader",
  move: "Living-costs calculator",
};

/** The five parts of every 60-minute lesson (Dr. Dapper segment bar). */
export const SEGMENTS = [
  { id: "warmup", label: "Warm-up", color: "var(--seg-warmup)" },
  { id: "teach", label: "Teach", color: "var(--seg-teach)" },
  { id: "discuss", label: "Discuss and team task", color: "var(--seg-discuss)" },
  { id: "practice", label: "Online practice", color: "var(--seg-practice)" },
  { id: "exit", label: "Exit ticket", color: "var(--seg-exit)" },
] as const;

export function segmentMinutes(teach: number) {
  // Teach + practice always add to 35; the rest is fixed.
  return { warmup: 5, teach, discuss: 15, practice: 35 - teach, exit: 5 };
}

/* ---------------- Teacher and class (fictional demo data) ---------------- */

export const TEACHER = { name: "Ms. Elena Rivera", short: "Ms. Rivera", initials: "ER", school: "Lakeview High School" };
export const STUDENT_ME = { name: "Jaylen Carter", first: "Jaylen", initials: "JC", grade: "11th grade" };
export const CLASSES = [
  { id: "p2", name: "Period 2 · Personal Finance", time: "10:05–11:05", code: "BAY27A" },
  { id: "p4", name: "Period 4 · Personal Finance", time: "12:40–1:40", code: "BAY27B" },
];

/* ---------------- Course calendar ---------------- */

export type DayKind = "lesson" | "test" | "lab" | "review" | "noschool";
export interface CalDay {
  date: string; // YYYY-MM-DD
  kind: DayKind;
  day?: number; // school day number
  title: string;
  lesson?: string;
  module?: ModuleId;
  /** Locked modules 3–13: placeholder label such as "Lesson 3.1" and the module number. */
  code?: string;
  mod?: number;
}

/** Today's date on the viewer's own clock (YYYY-MM-DD), so the calendar and progress follow the real date. */
export const TODAY = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
})();
/** Module 1 runs the week before winter break; Module 2 starts Monday, January 4, 2027. */
export const COURSE_START = "2026-12-14";

type Plan = { kind: Exclude<DayKind, "noschool">; title: string; lesson?: string; module?: ModuleId; code?: string; mod?: number };

const PLAN: Plan[] = [
  { kind: "test", title: "Course launch and Banking pre-test", module: "banking" },
  { kind: "lesson", lesson: "b1", title: "", module: "banking" },
  { kind: "lesson", lesson: "b2", title: "", module: "banking" },
  { kind: "lesson", lesson: "b3", title: "", module: "banking" },
  { kind: "review", title: "Banking review and post-test", module: "banking" },
  { kind: "lesson", lesson: "g1", title: "", module: "budgeting" },
  { kind: "lesson", lesson: "g4", title: "", module: "budgeting" },
  { kind: "lesson", lesson: "g2", title: "", module: "budgeting" },
  { kind: "lesson", lesson: "g3", title: "", module: "budgeting" },
  { kind: "lab", title: "Budget lab: team challenge", module: "budgeting" },
  { kind: "lesson", lesson: "g5", title: "", module: "budgeting" },
  { kind: "lab", title: "My Money Plan presentations", module: "budgeting" },
  { kind: "review", title: "Budgeting review and post-test", module: "budgeting" },
  // Modules 3–13 are locked: one placeholder per lesson day, then a review day.
  ...data.pathways
    .filter((p) => p.n > 2)
    .flatMap((p): Plan[] => [
      ...Array.from({ length: p.days - 1 }, (_, k): Plan => ({ kind: "lesson", title: p.title, code: `Lesson ${p.n}.${k + 1}`, mod: p.n })),
      { kind: "review", title: `${p.title} review`, mod: p.n },
    ]),
  // Wrap-up week so the course fills 16 school weeks (80 class days).
  { kind: "review", title: "Course review", mod: 14 },
  { kind: "review", title: "Course review", mod: 14 },
  { kind: "lab", title: "Capstone: My Money Plan", mod: 14 },
  { kind: "lab", title: "Capstone presentations", mod: 14 },
  { kind: "test", title: "Final exam", mod: 14 },
  { kind: "lab", title: "Course celebration", mod: 14 },
];

const NO_SCHOOL: Record<string, string> = {
  "2026-11-11": "Veterans Day",
  "2026-11-23": "Thanksgiving break",
  "2026-11-24": "Thanksgiving break",
  "2026-11-25": "Thanksgiving break",
  "2026-11-26": "Thanksgiving break",
  "2026-11-27": "Thanksgiving break",
  "2026-12-21": "Winter break",
  "2026-12-22": "Winter break",
  "2026-12-23": "Winter break",
  "2026-12-24": "Winter break",
  "2026-12-25": "Winter break",
  "2026-12-28": "Winter break",
  "2026-12-29": "Winter break",
  "2026-12-30": "Winter break",
  "2026-12-31": "Winter break",
  "2027-01-01": "Winter break",
  "2027-01-18": "MLK Jr. Day",
  "2027-02-15": "Presidents' Day",
  "2027-03-29": "Spring break",
  "2027-03-30": "Spring break",
  "2027-03-31": "Spring break",
  "2027-04-01": "Spring break",
  "2027-04-02": "Spring break",
};

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parseISO = (s: string) => new Date(s + "T12:00:00");

/** Lays the course plan onto school days, skipping holidays and teacher-skipped dates. */
export function buildCalendar(skips: Record<string, string> = {}): CalDay[] {
  const out: CalDay[] = [];
  const d = parseISO(COURSE_START);
  let i = 0;
  while (i < PLAN.length) {
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) {
      const key = iso(d);
      const off = NO_SCHOOL[key] ?? skips[key];
      if (off) out.push({ date: key, kind: "noschool", title: off });
      else {
        const p = PLAN[i++];
        const l = p.lesson ? lessonById(p.lesson) : undefined;
        out.push({ date: key, kind: p.kind, day: i, title: l ? l.title : p.title, lesson: p.lesson, module: p.module, code: p.code, mod: p.mod });
      }
    }
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export const TOTAL_DAYS = PLAN.length;

/** Today's class, or the next one when today has none (a weekend or a break). */
export const nextClassDay = (cal: CalDay[]) => cal.find((d) => d.date >= TODAY && d.kind !== "noschool");

/** Lessons whose class day is before today: the ones students can have finished. */
export const TAUGHT = new Set(
  buildCalendar()
    .filter((d) => d.lesson && d.date < TODAY)
    .map((d) => d.lesson as string),
);
// Get Hired is self-paced, outside the calendar: it counts whenever a student did it.
for (const l of LESSONS) if (l.pw === "internships") TAUGHT.add(l.id);

function asOfToday(s: RosterStudent): RosterStudent {
  const done = s.done.filter((id) => TAUGHT.has(id));
  const scores = Object.fromEntries(Object.entries(s.scores).filter(([id]) => TAUGHT.has(id)));
  const core = Object.entries(scores).filter(([id]) => !id.startsWith("i")).map(([, v]) => v);
  const avg = core.length ? Math.round(core.reduce((a, b) => a + b, 0) / core.length) : null;
  const coreTaught = [...TAUGHT].some((id) => !id.startsWith("i"));
  const status: RosterStudent["status"] = coreTaught && !done.some((id) => !id.startsWith("i")) ? "new" : s.status;
  return { ...s, done, scores, avg, status };
}
ROSTER.push(...ROSTER_ALL.map(asOfToday));

/** Saved student work counts once its class day has passed, or at once if the student did it in this browser. */
export function visibleResults<T extends { done: boolean; at?: number }>(results: Record<string, T>) {
  return Object.fromEntries(Object.entries(results).filter(([id, r]) => TAUGHT.has(id) || (r.at ?? 0) > 1e12)) as Record<string, T>;
}

/** Keeps the demo student's roster row in step with their own saved work, so the teacher sees what the student did. */
export function syncMe(results: Record<string, { done: boolean; score?: number; at?: number }>) {
  const i = ROSTER.findIndex((s) => s.id === ME_ID);
  if (i < 0) return;
  const mine = visibleResults(results);
  const done = Object.entries(mine).filter(([, r]) => r.done).map(([id]) => id);
  const scores = Object.fromEntries(Object.entries(mine).filter(([, r]) => r.score != null).map(([id, r]) => [id, r.score as number]));
  const core = Object.entries(scores).filter(([id]) => !id.startsWith("i")).map(([, v]) => v);
  const avg = core.length ? Math.round(core.reduce((a, b) => a + b, 0) / core.length) : null;
  const status: RosterStudent["status"] = !done.length ? "new" : avg != null && avg < 70 ? "support" : "ok";
  ROSTER[i] = { ...ROSTER[i], done, scores, avg, status };
}

export const fmtDate = (s: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) =>
  parseISO(s).toLocaleDateString("en-US", opts);
