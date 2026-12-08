import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { COHORTS } from "@/lib/data";

export const metadata: Metadata = { title: "2027 program" };

const FAQ = [
  ["Who's eligible?", "Students who are at least 16 and in 11th or 12th grade at a high school in San Francisco or Oakland."],
  ["Is it really paid?", "Yes. Every internship is paid hourly, at or above the local minimum wage, by direct deposit."],
  ["Do I need a work permit?", "If you're under 18, yes. California requires one from your school. FinStack IQ tracks each step and reminds your employer to sign."],
  ["How many hours can I work?", "It depends on the term and your permit. In general, 16 and 17 year olds can work up to 8 hours a day and 48 a week in summer, and up to 4 hours on a school day and 28 a week during the school year."],
  ["What if I'm not placed?", "Your Work-Ready Certificate is yours either way, and your application carries over to the next term."],
  ["What do I get at the end?", "Your pay, a final evaluation from your supervisor, and a verified internship credential with a code colleges and employers can check."],
];

export default function ProgramPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      <PageHead eyebrow="FinStack IQ Plus · 2027" title="The paid internship program">
        A Summer 2027 pilot for 100 students, then fall and spring internships for 200 students. All participants are 16+ juniors and seniors in San Francisco and Oakland.
      </PageHead>

      <section className="grid gap-5 md:grid-cols-3">
        {COHORTS.map((c, i) => (
          <div key={c.id} className={`card space-y-3 p-6 ${i === 0 ? "border-ink" : ""}`}>
            {i === 0 && <span className="chip border-ink bg-lime">Pilot</span>}
            <h2 className="font-display text-2xl font-extrabold">{c.name}</h2>
            <p className="font-semibold">{c.dates}</p>
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Length</dt>
                <dd className="font-bold">{c.weeks} weeks</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Schedule</dt>
                <dd className="font-bold">{c.hoursPerWeek}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Applications close</dt>
                <dd className="font-bold">{c.applicationsClose}</dd>
              </div>
            </dl>
            <p className="text-sm text-ink-2">{c.note}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-3xl font-extrabold">Every term, step by step</h2>
        <ol className="grid gap-3 md:grid-cols-5">
          {[
            ["Apply", "Profile, interests and term"],
            ["Work-Ready", "Six modules, about 35 minutes total"],
            ["Match", "Apply to roles; interviews with employers"],
            ["Start", "Work permit issued, first shift, first paycheck"],
            ["Finish", "Final evaluation and verified credential"],
          ].map(([t, b], i) => (
            <li key={t} className="card p-4">
              <p className="font-display text-sm font-extrabold text-green">0{i + 1}</p>
              <p className="font-bold">{t}</p>
              <p className="text-sm text-ink-2">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold">Questions</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="card group p-5">
              <summary className="cursor-pointer list-none font-bold">
                {q} <span className="float-right text-muted group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/apply" className="btn btn-primary">
          Apply for 2027
        </Link>
        <Link href="/internships" className="btn btn-ghost">
          See internships
        </Link>
      </div>
    </main>
  );
}
