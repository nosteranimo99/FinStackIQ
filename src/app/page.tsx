import Link from "next/link";
import { COHORTS } from "@/lib/data";

const STEPS = [
  { n: "01", title: "Apply", body: "Juniors and seniors, 16 and up, at any San Francisco or Oakland high school. Ten minutes, no résumé needed." },
  { n: "02", title: "Get Work-Ready", body: "Six short, decision-based modules: work permits, your first paycheck, banking, scams, workplace skills and budgeting." },
  { n: "03", title: "Match & interview", body: "See paid roles with local employers that fit your interests, schedule and commute. Apply with one profile." },
  { n: "04", title: "Earn & get verified", body: "Log hours, your supervisor approves them, and you finish with a credential anyone can verify." },
];

const AUDIENCES = [
  {
    who: "Students",
    title: "Get paid. Build a résumé. Keep more of what you earn.",
    points: ["$20–$25/hour paid internships", "Help with work permits and paperwork", "A verified credential for college and job applications"],
    href: "/students",
    cta: "How it works for students",
    tone: "bg-lime",
  },
  {
    who: "Employers",
    title: "Hire prepared, local talent, without the paperwork maze.",
    points: ["Candidates arrive Work-Ready", "Permits, hour limits and timesheets in one place", "Mid-point and final evaluations built in"],
    href: "/employers",
    cta: "Host interns",
    tone: "bg-gold",
  },
  {
    who: "Schools & districts",
    title: "Start free in one classroom. Grow into a district pathway.",
    points: ["Free for teachers, with a class code", "Track readiness, permits and placements", "Outcome reporting for school and district partners"],
    href: "/schools",
    cta: "See school options",
    tone: "bg-[#9ed2ff]",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div className="space-y-6 rise">
          <p className="eyebrow">FinStack IQ Plus · San Francisco &amp; Oakland</p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.98] md:text-7xl">
            Your first paid job, <span className="bg-lime px-1">before</span> you graduate.
          </h1>
          <p className="max-w-xl text-lg text-ink-2 md:text-xl">
            FinStack IQ connects 11th and 12th graders to paid internships with local employers, gets them work-ready, and turns every hour they work into experience they can prove.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/apply" className="btn btn-primary">
              Apply for Summer 2027
            </Link>
            <Link href="/employers" className="btn btn-ghost">
              I&apos;m an employer
            </Link>
            <Link href="/schools" className="btn btn-ghost">
              I work at a school
            </Link>
          </div>
          <p className="text-sm text-muted">Open to students 16 and older in grades 11–12. Summer 2027 pilot: 100 paid seats.</p>
        </div>
        <HeroCard />
      </section>

      {/* Numbers */}
      <section className="border-y border-line bg-night text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {[
            ["100", "paid seats in the Summer 2027 pilot"],
            ["200", "students in fall and spring internships"],
            ["16+", "juniors and seniors only"],
            ["2", "cities: San Francisco and Oakland"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-5xl font-extrabold text-lime">{n}</p>
              <p className="mt-1 text-sm text-paper/75">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow">How it works</p>
        <h2 className="font-display mt-2 max-w-2xl text-4xl font-extrabold">Learn it. Earn it. Prove it.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-5">
              <p className="font-display text-sm font-extrabold text-green">{s.n}</p>
              <h3 className="font-display mt-2 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-ink-2">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Audiences */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <div key={a.who} className="card flex flex-col overflow-hidden">
              <div className={`${a.tone} stack-stripes px-5 py-3 text-sm font-extrabold uppercase tracking-wider`}>{a.who}</div>
              <div className="flex flex-1 flex-col gap-4 p-5">
                <h3 className="font-display text-2xl font-extrabold leading-tight">{a.title}</h3>
                <ul className="space-y-2 text-ink-2">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={a.href} className="mt-auto font-bold text-green hover:underline">
                  {a.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Money skills */}
      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="card grid gap-8 p-8 md:grid-cols-[1fr_1.2fr] md:p-12">
          <div className="space-y-4">
            <p className="eyebrow">Why it&apos;s different</p>
            <h2 className="font-display text-4xl font-extrabold leading-tight">A job is the best financial lesson there is.</h2>
            <p className="text-ink-2">
              Most job programs stop at placement. FinStack IQ starts with financial intelligence: students learn what to do with a paycheck before the first one arrives, then practice it with real money.
            </p>
            <Link href="/paycheck" className="btn btn-ghost">
              Try the paycheck calculator
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Know your rights", "Work permits, hour limits for 16 and 17 year olds, and what to do if a check is short."],
              ["Read a pay stub", "Gross vs. net, the W-4, payroll taxes, and why filing can mean a refund."],
              ["Bank it safely", "Youth accounts, direct deposit, and fees that quietly eat a paycheck."],
              ["Spot the scam", "Fake job offers and overpayment checks that target teens looking for work."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-2xl bg-paper p-4">
                <p className="font-bold">{t}</p>
                <p className="mt-1 text-sm text-ink-2">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="eyebrow">The road ahead</p>
        <h2 className="font-display mt-2 text-4xl font-extrabold">2027 at a glance</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          <li className="card p-5">
            <p className="text-sm font-bold text-muted">April 2027</p>
            <p className="font-display mt-1 text-xl font-extrabold">Platform launch</p>
            <p className="mt-2 text-sm text-ink-2">Student applications, Work-Ready Stack, employer and school dashboards.</p>
          </li>
          {COHORTS.map((c) => (
            <li key={c.id} className="card p-5">
              <p className="text-sm font-bold text-muted">{c.dates.replace(" (proposed)", "")}</p>
              <p className="font-display mt-1 text-xl font-extrabold">{c.name}</p>
              <p className="mt-2 text-sm text-ink-2">
                {c.id === "summer-2027" ? "100 seats" : "Part of 200 school-year seats"} · {c.hoursPerWeek}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4 rounded-3xl bg-lime p-8">
          <p className="font-display mr-auto text-3xl font-extrabold">Summer 2027 applications are open in the demo.</p>
          <Link href="/apply" className="btn btn-primary">
            Start my application
          </Link>
          <Link href="/demo" className="btn btn-ghost">
            Take the demo tour
          </Link>
        </div>
      </section>
    </main>
  );
}

function HeroCard() {
  return (
    <div className="relative rise" style={{ animationDelay: "120ms" }}>
      <div className="absolute -right-3 -top-3 hidden rotate-3 rounded-2xl bg-gold px-4 py-2 font-display font-extrabold shadow md:block">$22/hr</div>
      <div className="card space-y-5 p-6 shadow-[0_30px_60px_-30px_rgba(14,27,43,0.35)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Placed · Summer 2027</p>
            <p className="font-display text-2xl font-extrabold">Member Services Intern</p>
            <p className="text-sm text-ink-2">Harbor &amp; Main Credit Union · Fruitvale</p>
          </div>
          <span className="chip border-green bg-green text-white">Verified</span>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            ["70", "verified hrs"],
            ["$1,540", "earned"],
            ["6/6", "Work-Ready"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl bg-paper p-3">
              <p className="font-display text-2xl font-extrabold">{v}</p>
              <p className="text-xs text-muted">{l}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-dashed border-line p-4 text-sm">
          <p className="font-bold">Week 4 timesheet approved</p>
          <p className="text-ink-2">24 hours · approved by Dana O., supervisor</p>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-semibold">Laptop for senior year</span>
            <span className="text-muted">$675 / $900</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-paper-2">
            <div className="h-full w-3/4 rounded-full bg-green" />
          </div>
        </div>
      </div>
    </div>
  );
}
