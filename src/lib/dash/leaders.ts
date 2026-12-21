import { CORE_IDS, LESSONS, ROSTER, TAUGHT, TEACHER } from "./content";

/** Principal and district views: Ms. Rivera's Period 2 is live demo data; the other classes and schools are sample data scaled to the same point in the course. */

export const PRINCIPAL = { name: "Dr. Angela Brooks", initials: "AB", school: TEACHER.school };
export const DISTRICT = { name: "Bayview Unified School District", lead: "Marcus Lee", initials: "ML", title: "Director of College and Career Readiness" };

/** Banking and Budgeting lessons taught so far (class days before today). */
export const coreTaught = () => CORE_IDS.filter((id) => TAUGHT.has(id)).length;
export const CORE_TOTAL = CORE_IDS.length;
const GH_IDS = LESSONS.filter((l) => l.pw === "internships").map((l) => l.id);

export interface ClassRow {
  id: string;
  teacher: string;
  name: string;
  students: number;
  /** Share of taught lessons students have finished. */
  completion: number;
  avg: number | null;
  support: number;
  live?: boolean;
}

/** Ms. Rivera's Period 2, straight from the class roster the teacher and student views use. */
function liveClass(): ClassRow {
  const taught = CORE_IDS.filter((id) => TAUGHT.has(id));
  const done = ROSTER.reduce((a, s) => a + taught.filter((id) => s.done.includes(id)).length, 0);
  const avgs = ROSTER.map((s) => s.avg).filter((v): v is number => v != null);
  return {
    id: "p2",
    teacher: TEACHER.name,
    name: "Period 2 · Personal Finance",
    students: ROSTER.length,
    completion: taught.length ? Math.round((done / (ROSTER.length * taught.length)) * 100) : 0,
    avg: avgs.length ? Math.round(avgs.reduce((a, b) => a + b, 0) / avgs.length) : null,
    support: ROSTER.filter((s) => s.status !== "ok").length,
    live: true,
  };
}

const SAMPLE: [string, string, number, number, number, number][] = [
  // teacher, class, students, completion %, average, needs support
  [TEACHER.name, "Period 4 · Personal Finance", 24, 88, 79, 5],
  ["Mr. David Okafor", "Period 1 · Personal Finance", 28, 93, 82, 4],
  ["Mr. David Okafor", "Period 3 · Personal Finance", 26, 81, 74, 7],
  ["Ms. Grace Kim", "Period 5 · Economics", 30, 76, 71, 9],
  ["Ms. Grace Kim", "Period 6 · Economics", 29, 90, 80, 4],
  ["Mr. Luis Ortega", "Period 2 · Senior Seminar", 22, 85, 77, 5],
];

export function schoolClasses(): ClassRow[] {
  const started = coreTaught() > 0;
  return [
    liveClass(),
    ...SAMPLE.map(([teacher, name, students, completion, avg, support], i) => ({
      id: `c${i}`,
      teacher,
      name,
      students,
      completion: started ? completion : 0,
      avg: started ? avg : null,
      support: started ? support : 0,
    })),
  ];
}

export function schoolTotals(rows = schoolClasses()) {
  const students = rows.reduce((a, r) => a + r.students, 0);
  const w = (f: (r: ClassRow) => number | null) => {
    const ok = rows.filter((r) => f(r) != null);
    const n = ok.reduce((a, r) => a + r.students, 0);
    return n ? Math.round(ok.reduce((a, r) => a + (f(r) as number) * r.students, 0) / n) : null;
  };
  return {
    students,
    teachers: new Set(rows.map((r) => r.teacher)).size,
    classes: rows.length,
    completion: w((r) => r.completion) ?? 0,
    avg: w((r) => r.avg),
    support: rows.reduce((a, r) => a + r.support, 0),
  };
}

/** Get Hired is self-paced for 11th and 12th graders: units finished across the school. */
export function getHiredSchool() {
  const mine = ROSTER.filter((s) => GH_IDS.some((id) => s.done.includes(id))).length;
  return { enrolled: 112 + mine, units: GH_IDS.length, finished: 31 + ROSTER.filter((s) => GH_IDS.every((id) => s.done.includes(id))).length };
}

export interface SchoolRow {
  name: string;
  students: number;
  teachers: number;
  completion: number;
  avg: number | null;
  getHired: number;
  live?: boolean;
}

export function districtSchools(): SchoolRow[] {
  const t = schoolTotals();
  const started = coreTaught() > 0;
  const s = (name: string, students: number, teachers: number, completion: number, avg: number, getHired: number): SchoolRow => ({
    name,
    students,
    teachers,
    completion: started ? completion : 0,
    avg: started ? avg : null,
    getHired,
  });
  return [
    { name: TEACHER.school, students: t.students, teachers: t.teachers, completion: t.completion, avg: t.avg, getHired: getHiredSchool().enrolled, live: true },
    s("Harbor View High School", 212, 5, 84, 76, 98),
    s("Eastside Academy", 164, 3, 71, 70, 64),
    s("Mission Ridge High School", 238, 6, 92, 81, 131),
    s("Oak Park Early College", 96, 2, 88, 83, 57),
    s("Bayview Continuation School", 58, 2, 63, 66, 21),
  ];
}
