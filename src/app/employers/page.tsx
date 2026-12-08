import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "For employers" };

export default function EmployersPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      <PageHead eyebrow="For employers" title="Host a paid intern. We handle the hard parts.">
        Bring motivated San Francisco and Oakland juniors and seniors onto your team. FinStack IQ recruits, prepares and supports them, and keeps the paperwork and hour rules for minors in one place.
      </PageHead>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Work-Ready candidates", "Every applicant has finished the Work-Ready modules your role requires: workplace skills, paychecks, banking and more. You interview people who are prepared."],
          ["Minor-employment made simple", "Permit steps are tracked per student, and timesheets enforce the weekly hour limits for 16 and 17 year olds during summer and the school year."],
          ["Verified, not just placed", "Approve hours weekly and complete a mid-point and final evaluation. Your sign-off becomes a credential the student can share."],
        ].map(([t, b]) => (
          <div key={t} className="card p-6">
            <h2 className="font-display text-xl font-extrabold">{t}</h2>
            <p className="mt-2 text-ink-2">{b}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <p className="eyebrow">How hosting works</p>
          <h2 className="font-display text-3xl font-extrabold">From posting to final evaluation</h2>
        </div>
        <ol className="space-y-3">
          {[
            ["Post a role", "Describe the work, pay, hours and the term: Summer 2027, Fall 2027 or Spring 2028."],
            ["Review matched applicants", "See readiness, interests and school, then move candidates to interview and offer."],
            ["Sign the permit form", "We prompt you when a student needs your part of the work permit form."],
            ["Approve hours weekly", "Two clicks per intern per week. Flag anything that looks off."],
            ["Evaluate", "A short mid-point check-in and a final evaluation."],
          ].map(([t, b], i) => (
            <li key={t} className="card flex gap-4 p-4">
              <span className="font-display text-2xl font-extrabold text-green">{i + 1}</span>
              <span>
                <span className="block font-bold">{t}</span>
                <span className="text-ink-2">{b}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-gold p-8">
        <p className="font-display mr-auto text-3xl font-extrabold">Want to host in Summer 2027?</p>
        <Link href="/employer" className="btn btn-primary">
          Open the employer dashboard demo
        </Link>
      </div>
    </main>
  );
}
