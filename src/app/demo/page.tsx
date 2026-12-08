"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHead } from "@/components/ui";
import { useAppReady } from "@/lib/hooks";
import { buildDemoState } from "@/lib/seed";
import { useApp } from "@/lib/store";

const TOUR: { who: string; what: string; href: string }[] = [
  { who: "Student", what: "Nia's dashboard: placed at a credit union, 70 verified hours, permit issued, savings goal on track", href: "/student" },
  { who: "Employer", what: "Hiring manager view: approve Nia's week 4 timesheet, move applicants, then submit her final evaluation", href: "/employer" },
  { who: "Student", what: "Back on the dashboard, the verified internship credential appears with a shareable code", href: "/student#credentials" },
  { who: "Anyone", what: "Verify the credential the way a college or employer would", href: "/verify" },
  { who: "Teacher", what: "Free classroom view: Nia shows up live in her class roster with readiness, permit and hours", href: "/teacher" },
  { who: "District", what: "How free classrooms add up to a paid school and district partnership", href: "/district" },
  { who: "Student", what: "The Work-Ready Stack: decision-based modules, no quizzes", href: "/ready/paycheck" },
];

export default function DemoPage() {
  const ready = useAppReady();
  const s = useApp();
  const router = useRouter();

  const load = (href = "/student") => {
    s.load(buildDemoState());
    router.push(href);
  };

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Demo tour" title="See the whole loop in five minutes">
        One click loads Nia, a senior at Oakland High halfway through the Summer 2027 pilot. Then step through each side of the platform.
      </PageHead>

      <div className="card flex flex-wrap items-center gap-4 p-6">
        <div className="flex-1">
          <p className="font-display text-2xl font-extrabold">Load the sample student</p>
          <p className="text-ink-2">Replaces any profile saved in this browser.</p>
        </div>
        <button className="btn btn-lime" onClick={() => load()}>
          Load Nia and start
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            s.reset();
            router.push("/apply");
          }}
        >
          Start as a new student
        </button>
      </div>

      <ol className="space-y-3">
        {TOUR.map((t, i) => (
          <li key={t.href + i} className="card flex flex-wrap items-center gap-4 p-4">
            <span className="font-display grid h-10 w-10 place-items-center rounded-full bg-paper-2 font-extrabold">{i + 1}</span>
            <span className="chip">{t.who}</span>
            <p className="min-w-60 flex-1">{t.what}</p>
            <Link
              href={t.href}
              className="btn btn-sm btn-ghost"
              onClick={(e) => {
                if (ready && !s.student) {
                  e.preventDefault();
                  load(t.href);
                }
              }}
            >
              Open
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
