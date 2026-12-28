// K–8 teacher demo data, modeled on the FinStack IQ 2027 demo (K–8 slice). All names and scores are made up.
import { notFound, redirect } from "next/navigation";
import { BANDS, type Band } from "./grades";

export const K8_BANDS = ["k-2", "3-5", "6-8"] as const;

/** The band for a K–8 teacher page; 9–12 goes to the high school teacher view. */
export function k8Band(slug: string): Band {
  const b = BANDS.find((x) => x.slug === slug);
  if (!b) notFound();
  if (b.slug === "9-12") redirect("/dashboard/teacher");
  return b;
}

export type K8Student = { name: string; pre: number; post: number | null };

const NAMES = [
  "Amara J.", "Ben T.", "Camila R.", "Darius M.", "Elena P.", "Felix W.", "Grace L.", "Hiro S.", "Imani D.", "Jonah K.",
  "Kira N.", "Luis G.", "Maya C.", "Nate B.", "Olivia H.", "Priya V.", "Quinn A.", "Rosa F.", "Sam E.", "Tariq O.",
];
const SEED: Record<string, number> = { "k-2": 3, "3-5": 7, "6-8": 11 };

/** A 20-student sample class for the band: pre-test, post-test (null = not finished). */
export function k8Roster(slug: string): K8Student[] {
  const s = SEED[slug] ?? 5;
  return NAMES.map((name, i) => {
    const pre = 30 + ((i * 17 + s * 13) % 41);
    const done = (i * 7 + s) % 6 !== 0;
    const post = done ? Math.min(100, pre + 16 + ((i * 11 + s * 5) % 30)) : null;
    return { name, pre, post };
  });
}

export const needsHelp = (x: K8Student) => x.post == null || x.post < 70;
export const avg = (a: number[]) => (a.length ? Math.round(a.reduce((p, q) => p + q, 0) / a.length) : 0);

export const RETEACH: Record<string, string> = {
  "k-2": "Use cups and counters. Stack 2 coins, then count by twos together.",
  "3-5": "Rebuild the plan with 16 counters. Sort them into stack, needs and wants.",
  "6-8": "Go year by year with $100 on paper, then show how the extra earns extra.",
};

export const SETUP = [
  "Watch the short prep video for your lesson.",
  "Open the lesson and try each activity yourself.",
  "Gather cups, counters and paper.",
  "Send the family letter home.",
  "Give the pre-test, teach, then give the post-test.",
];

export const LETTER = `Dear families,

Our class is learning about money with FinStack IQ. Younger students learn about needs, wants and coins. Grades 3 to 5 make a plan and run a pretend business. Middle school students compare bank accounts and see how money can grow.

We will not ask about your family's money. You can help by asking your child to teach you one thing from class.

Thank you,
[Teacher name]`;

export const OUTSIDE: [string, string, string][] = [
  ["https://www.consumerfinance.gov/consumer-tools/educator-tool/youth-financial-education/", "Youth financial education", "Consumer Financial Protection Bureau: classroom activities for K–12"],
  ["https://www.fdic.gov/consumer-resource-center/teacher-online-resource-center", "Money Smart for Young People", "FDIC: lessons from pre-K to grade 12"],
];
