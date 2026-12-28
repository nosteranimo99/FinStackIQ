// Links from the public website into the demo app. Every link goes through the demo sign-in page,
// which stands where a real login will go later.

export type DemoRole = "teacher" | "student" | "principal" | "district" | "family";
export type DemoBand = "k-2" | "3-5" | "6-8" | "9-12";

export const DEMO_ROLES: { id: DemoRole; label: string; who: string; what: string }[] = [
  { id: "teacher", label: "Teacher", who: "Ms. Elena Rivera", what: "Lessons, prep videos, calendar and student progress" },
  { id: "student", label: "Student", who: "Jaylen Carter, 11th grade", what: "My Stack, Money Tools and Get Hired" },
  { id: "principal", label: "Principal", who: "Dr. Angela Brooks", what: "Every class and teacher at a glance" },
  { id: "district", label: "District", who: "Marcus Lee, Bayview Unified", what: "Progress across all schools" },
  { id: "family", label: "Family", who: "The Carter family", what: "Your child’s progress, videos and family games" },
];

export const DEMO_BANDS: { id: DemoBand; label: string }[] = [
  { id: "k-2", label: "K–2" },
  { id: "3-5", label: "3–5" },
  { id: "6-8", label: "6–8" },
  { id: "9-12", label: "9–12" },
];

/** Link to the demo sign-in page with a role (and grade band or Get Hired) picked. */
export function demoHref(as?: DemoRole, opts: { grades?: DemoBand; go?: "get-hired" } = {}) {
  const q = new URLSearchParams();
  if (as) q.set("as", as);
  if (opts.grades) q.set("grades", opts.grades);
  if (opts.go) q.set("go", opts.go);
  const s = q.toString();
  return `/dashboard/sign-in${s ? `?${s}` : ""}`;
}

/** Where the demo sign-in sends each role. */
export function demoTarget(as: DemoRole, grades: DemoBand = "9-12", go?: string) {
  if (as === "teacher") return grades === "9-12" ? "/dashboard/teacher" : `/dashboard/teacher/grades/${grades}`;
  if (as === "student" && grades !== "9-12") return `/dashboard/student/grades/${grades}`;
  if (as === "student") return go === "get-hired" ? "/dashboard/student/get-hired" : "/dashboard/student";
  return `/dashboard/${as}`;
}
