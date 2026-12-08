"use client";

import Link from "next/link";
import { PageHead, Shell } from "@/components/Shell";
import { ButtonLink, Kicker, Loading } from "@/components/ui";
import { useReady } from "@/lib/hooks";
import { FACTS, ROADMAP } from "@/lib/sample";
import { useApp } from "@/lib/store";

const STOPS = [
  { n: 1, title: "The mandate", href: "/", body: `${FACTS.statesRequiring} states. California’s ${FACTS.californiaClass}. ${FACTS.studentsPerYear.toLowerCase()} students a year, and teachers handed the course without finance training.` },
  { n: 2, title: "The teacher’s week", href: "/teacher", body: "Period 3 on a Tuesday: who needs attention, who needs a nudge, and what to say to Tyler." },
  { n: 3, title: "A lesson, ready to teach", href: "/teacher/lessons/minimum-payment", body: "Objective, the idea in plain words, the 45 minutes and an answer key. Nothing to prepare." },
  { n: 4, title: "The student’s decision", href: "/student/play/minimum-payment", body: "Minimum payment or $150 a month. The consequence does the teaching; the coach asks the next question." },
  { n: 5, title: "The district", href: "/district", body: "Free teachers become a pipeline the district can see. A license is $25 per student per year." },
  { n: 6, title: "What comes next", href: "/#roadmap", body: "The free beta in January 2027, district licenses, Money Muvz before 2027–28, and FinStack IQ Plus." },
];

export default function TourPage() {
  const ready = useReady();
  const demo = useApp((s) => s.demo);
  const loadPreview = useApp((s) => s.loadPreview);
  const resetAll = useApp((s) => s.resetAll);

  return (
    <Shell>
      <PageHead
        kicker="Guided tour · six stops"
        title="See the whole preview in ten minutes."
        lead="Start by loading the preview data, so no screen opens empty: you become Jordan P., a junior in the sample class, seven lessons in."
        right={
          !ready ? (
            <Loading label="Loading" />
          ) : demo ? (
            <button onClick={resetAll} className="btn btn-ghost">
              Clear preview data
            </button>
          ) : (
            <button onClick={loadPreview} className="btn btn-primary">
              Load preview data
            </button>
          )
        }
      />

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STOPS.map((s) => (
          <li key={s.n}>
            <Link href={s.href} className="card block h-full p-5 transition hover:border-teal-deep">
              <p className="font-display text-4xl text-teal leading-none">{s.n}</p>
              <p className="font-display mt-3 text-xl">{s.title}</p>
              <p className="mt-2 text-sm text-muted leading-relaxed">{s.body}</p>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] pb-16">
        <section className="card p-6">
          <Kicker>The pitch</Kicker>
          <p className="mt-3 text-lg leading-relaxed">
            Personal finance is becoming a high school graduation requirement in {FACTS.statesRequiring} states. In California, it starts with the {FACTS.californiaClass}. Most teachers assigned to the
            course have no finance training. FinStack IQ gives them a ready-to-teach, AI-powered course where students learn by making real money decisions and seeing the consequences.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Our users are high school students and their teachers. Our customers are school districts, starting in California. Teachers start free; districts pay $25 per student for a yearly
            license that unlocks the full platform. {FACTS.studentsPerYear} students a year will need this course. Through FL4KID$, the founder has already brought this approach to{" "}
            {FACTS.fl4kidsStudents} Bay Area students.
          </p>
        </section>
        <section className="grid gap-6 self-start">
          <div className="card-2 p-5">
            <Kicker>What is real here</Kicker>
            <ul className="mt-3 grid gap-2 text-sm text-muted">
              <li>· The 13 lessons, their numbers and the 45-minute flow.</li>
              <li>· The dashboard logic: scores, statuses and what they trigger.</li>
              <li>· The pricing and the timeline.</li>
            </ul>
          </div>
          <div className="card-2 p-5">
            <Kicker>What is sample</Kicker>
            <ul className="mt-3 grid gap-2 text-sm text-muted">
              <li>· Every student, teacher, school and district name.</li>
              <li>· The coach’s replies, which follow a script in this preview.</li>
              <li>· Outcome figures on the district view.</li>
            </ul>
          </div>
          <div className="card-2 p-5">
            <Kicker>Roadmap</Kicker>
            <ol className="mt-3 grid gap-2 text-sm">
              {ROADMAP.map((r) => (
                <li key={r.when} className="flex gap-3">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${r.done ? "bg-teal" : "border border-teal-deep"}`} />
                  <span>
                    <span className="font-semibold">{r.when}.</span> <span className="text-muted">{r.what}</span>
                  </span>
                </li>
              ))}
            </ol>
            <ButtonLink href="/#roadmap" variant="outline" size="sm" className="mt-4">
              Full roadmap
            </ButtonLink>
          </div>
        </section>
      </div>
    </Shell>
  );
}
