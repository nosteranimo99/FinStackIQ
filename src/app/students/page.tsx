import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { INTERNSHIPS } from "@/lib/data";
import { MODULES } from "@/lib/ready";

export const metadata: Metadata = { title: "For students" };

const pays = INTERNSHIPS.map((i) => i.pay);

export default function StudentsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      <PageHead eyebrow="For juniors and seniors" title={<>Get paid to find out what you&apos;re good at.</>}>
        If you&apos;re 16 or older, in 11th or 12th grade, and go to school in San Francisco or Oakland, you can apply. Internships pay ${Math.min(...pays)}–${Math.max(...pays)} an hour.
      </PageHead>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Who can apply", "Students who are 16+ and in grade 11 or 12 at a San Francisco or Oakland high school. Public, charter and private schools all count."],
          ["What it costs", "Nothing. You get paid for every hour you work, by direct deposit, like any other job."],
          ["What you need", "A work permit from your school (we walk you through it), a parent or guardian's signature, and a bank account (we help with that too)."],
        ].map(([t, b]) => (
          <div key={t} className="card p-6">
            <h2 className="font-display text-xl font-extrabold">{t}</h2>
            <p className="mt-2 text-ink-2">{b}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-3">
          <p className="eyebrow">Work-Ready Stack</p>
          <h2 className="font-display text-3xl font-extrabold">Six short modules. No quizzes.</h2>
          <p className="text-ink-2">
            Each module drops you into a real situation (a short paycheck, a sketchy DM, a late train) and lets you decide. You see what happens, then move on. Finish all six to earn your Work-Ready Certificate.
          </p>
          <Link href="/ready" className="btn btn-ghost">
            Preview the modules
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {MODULES.map((m, i) => (
            <li key={m.id} className="card p-4">
              <p className="text-xs font-bold text-muted">
                {String(i + 1).padStart(2, "0")} · {m.minutes} min
              </p>
              <p className="font-bold">{m.title}</p>
              <p className="mt-1 text-sm text-ink-2">{m.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card grid gap-6 p-8 md:grid-cols-3">
        {[
          ["Verified hours", "Every week you submit a timesheet. Your supervisor approves it, and the hours count toward your credential."],
          ["Real evaluations", "A mid-point check-in and a final evaluation from your supervisor, so you know exactly what to work on."],
          ["A credential you can share", "Each credential has a code that colleges and employers can check at finstackiq.com/verify."],
        ].map(([t, b]) => (
          <div key={t}>
            <h3 className="font-display text-xl font-extrabold">{t}</h3>
            <p className="mt-2 text-ink-2">{b}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/apply" className="btn btn-primary">
          Apply for 2027
        </Link>
        <Link href="/internships" className="btn btn-ghost">
          Browse internships
        </Link>
      </div>
    </main>
  );
}
