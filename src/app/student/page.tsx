"use client";

import Link from "next/link";
import { useState } from "react";
import InternshipCard from "@/components/InternshipCard";
import { Bar, Loading, PERMIT_STEPS, PageHead, PermitChip, StageChip, Stat } from "@/components/ui";
import { cohort, employer, INTERNSHIPS, internship, weekLabel } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { matchReasons, matchScore } from "@/lib/match";
import { estimatePaycheck, usd } from "@/lib/payroll";
import { MODULES } from "@/lib/ready";
import { useApp, verifiedHours } from "@/lib/store";

export default function StudentDashboard() {
  const ready = useAppReady();
  const s = useApp();

  if (!ready) return <Loading />;
  if (!s.student)
    return (
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-16">
        <PageHead eyebrow="Student dashboard" title="No profile in this browser yet">
          Apply in three quick steps, or load a sample student from the demo tour.
        </PageHead>
        <div className="flex gap-3">
          <Link href="/apply" className="btn btn-primary">
            Apply for 2027
          </Link>
          <Link href="/demo" className="btn btn-ghost">
            Demo tour
          </Link>
        </div>
      </main>
    );

  const st = s.student;
  const modulesDone = MODULES.filter((m) => s.modules[m.id]).length;
  const active = s.applications.filter((a) => a.stage !== "withdrawn");
  const offer = active.find((a) => a.stage === "offer");
  const job = s.placement ? internship(s.placement.internshipId)! : null;
  const hours = verifiedHours(s.placement);
  const pending = s.placement?.timesheets.filter((t) => t.status === "submitted").length ?? 0;
  const earnedGross = job ? hours * job.pay : 0;
  // Take-home estimate on verified hours, using the job's biweekly schedule as the withholding basis.
  const netRatio = job ? estimatePaycheck(job.pay, job.hoursPerWeek * 2).net / (job.pay * job.hoursPerWeek * 2) : 0;
  const earnedNet = earnedGross * netRatio;

  const nextStep = (() => {
    if (modulesDone < 2) return { text: "Start your Work-Ready modules. Most roles need 2 or 3 before you can apply.", href: `/ready/${MODULES.find((m) => !s.modules[m.id])!.id}`, cta: "Start a module" };
    if (!s.placement && offer) return { text: `You have an offer from ${employer(internship(offer.internshipId)!.employerId).name}. Accept it below to lock in your seat.`, href: "#applications", cta: "See offer" };
    if (!s.placement && active.length === 0) return { text: "You're ready to apply. Pick up to three roles that fit you.", href: "/internships", cta: "Browse internships" };
    if (!s.placement) return { text: "Your applications are with employers. In the demo, you can play the hiring manager to move things along.", href: "/employer", cta: "Open employer view" };
    if (s.permit !== "approved") return { text: "Get your work permit finished before your first shift.", href: "#permit", cta: "Work permit steps" };
    if (pending) return { text: `${pending} timesheet${pending > 1 ? "s are" : " is"} waiting for your supervisor's approval.`, href: "/employer", cta: "Open employer view" };
    if (!s.placement.final) return { text: "Log this week's hours. Approved hours count toward your verified credential.", href: "#hours", cta: "Log hours" };
    return { text: "Internship complete. Share your verified credential with colleges and future employers.", href: "#credentials", cta: "My credentials" };
  })();

  const recs = INTERNSHIPS.filter((j) => !s.applications.some((a) => a.internshipId === j.id))
    .sort((a, b) => matchScore(b, st) - matchScore(a, st))
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHead eyebrow={`${cohort(st.cohortId).name} · Grade ${st.grade}`} title={`Hi, ${st.name.split(" ")[0]}.`}>
          {st.school}, {st.city}
        </PageHead>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-night p-5 text-paper md:p-6">
        <span className="rounded-full bg-lime px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">Next step</span>
        <p className="flex-1 text-lg">{nextStep.text}</p>
        <Link href={nextStep.href} className="btn btn-lime">
          {nextStep.cta}
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Work-Ready" value={`${modulesDone}/6`} sub={<Bar value={modulesDone} max={6} label="Work-Ready modules" />} />
        <Stat label="Applications" value={active.length} sub={offer ? "1 offer waiting" : `${active.filter((a) => a.stage === "interview").length} interviews`} />
        <Stat label="Verified hours" value={hours} sub={pending ? `${pending} timesheet${pending > 1 ? "s" : ""} pending` : job ? "All approved" : "Starts with your internship"} tone="green" />
        <Stat label="Earned (est. take-home)" value={usd(earnedNet)} sub={job ? `${usd(earnedGross)} before tax` : "—"} tone="gold" />
      </div>

      {job && s.placement && <Placement />}

      <section id="applications" className="space-y-3">
        <h2 className="font-display text-2xl font-extrabold">My applications</h2>
        {s.applications.length === 0 ? (
          <p className="card p-5 text-ink-2">
            No applications yet. <Link href="/internships" className="font-bold text-green underline">Browse internships</Link>.
          </p>
        ) : (
          <ul className="card divide-y divide-line">
            {s.applications.map((a) => {
              const j = internship(a.internshipId)!;
              return (
                <li key={a.internshipId} className="flex flex-wrap items-center gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <Link href={`/internships/${j.id}`} className="font-bold hover:underline">
                      {j.title}
                    </Link>
                    <p className="text-sm text-muted">
                      {employer(j.employerId).name} · ${j.pay}/hr{a.note ? ` · ${a.note}` : ""}
                    </p>
                  </div>
                  <StageChip stage={a.stage} />
                  {a.stage === "offer" && !s.placement && (
                    <button className="btn btn-sm btn-lime" onClick={() => s.acceptOffer(a.internshipId)}>
                      Accept offer
                    </button>
                  )}
                  {(a.stage === "applied" || a.stage === "interview") && (
                    <button className="btn btn-sm btn-ghost" onClick={() => s.withdraw(a.internshipId)}>
                      Withdraw
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {!s.placement && (
        <section className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-extrabold">Picked for you</h2>
            <Link href="/internships" className="text-sm font-bold text-green hover:underline">
              See all →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {recs.map((j) => (
              <InternshipCard key={j.id} job={j} reasons={matchReasons(j, st)} />
            ))}
          </div>
        </section>
      )}

      <Credentials />

      <div className="flex justify-end">
        <button
          className="text-sm font-semibold text-muted underline hover:text-ink"
          onClick={() => {
            if (confirm("Clear this browser's demo profile and start over?")) s.reset();
          }}
        >
          Reset demo profile
        </button>
      </div>
    </main>
  );
}

function Placement() {
  const s = useApp();
  const p = s.placement!;
  const job = internship(p.internshipId)!;
  const emp = employer(job.employerId);
  const c = cohort(p.cohortId);
  const [hours, setHours] = useState(job.hoursPerWeek);
  const permitIdx = PERMIT_STEPS.findIndex((x) => x.id === s.permit);
  const nextWeek = p.timesheets.length + 1;
  const done = nextWeek > c.weeks;

  return (
    <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <div className="card space-y-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">My internship</p>
            <h2 className="font-display text-3xl font-extrabold">{job.title}</h2>
            <p className="text-ink-2">
              {emp.name} · {job.neighborhood} · Supervisor: {emp.supervisor}
            </p>
          </div>
          <span className="chip border-green bg-green text-white">{c.name}</span>
        </div>

        <div id="hours" className="space-y-3">
          <h3 className="font-bold">Timesheets</h3>
          {p.timesheets.length === 0 && <p className="text-sm text-muted">No hours logged yet.</p>}
          <ul className="space-y-2">
            {p.timesheets.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3 rounded-xl bg-paper px-3 py-2 text-sm">
                <span>{t.week}</span>
                <span className="font-bold">{t.hours} hrs</span>
                <span className={`chip ${t.status === "approved" ? "border-green/30 bg-green/10 text-green" : t.status === "flagged" ? "border-coral/30 bg-coral/10 text-coral" : ""}`}>
                  {t.status === "approved" ? `Approved · ${t.approvedBy}` : t.status === "flagged" ? "Needs a fix" : "Waiting for supervisor"}
                </span>
              </li>
            ))}
          </ul>
          {s.permit !== "approved" ? (
            <p className="rounded-xl bg-gold/15 p-3 text-sm">You can log hours once your work permit is issued.</p>
          ) : done || p.final ? (
            <p className="text-sm text-muted">{p.final ? "Internship complete. Hours are final." : `All ${c.weeks} weeks logged.`}</p>
          ) : (
            <form
              className="flex flex-wrap items-end gap-3 rounded-xl border border-dashed border-line p-3"
              onSubmit={(e) => {
                e.preventDefault();
                s.submitTimesheet(weekLabel(p.cohortId, nextWeek), hours);
              }}
            >
              <div className="text-sm">
                <p className="font-bold">{weekLabel(p.cohortId, nextWeek)}</p>
                <p className="text-muted">Limit for this term: {c.weeklyCap} hrs/week</p>
              </div>
              <label className="ml-auto grid gap-1 text-sm font-bold">
                Hours
                <input type="number" min={1} max={c.weeklyCap} className="input w-24 py-1.5" value={hours} onChange={(e) => setHours(Number(e.target.value))} />
              </label>
              <button className="btn btn-sm btn-primary" disabled={hours < 1 || hours > c.weeklyCap}>
                Submit week
              </button>
            </form>
          )}
        </div>

        {(p.midpoint || p.final) && (
          <div className="space-y-3">
            <h3 className="font-bold">Supervisor feedback</h3>
            {[p.midpoint && ["Mid-point check-in", p.midpoint], p.final && ["Final evaluation", p.final]].filter(Boolean).map((x) => {
              const [label, ev] = x as [string, NonNullable<typeof p.midpoint>];
              return (
                <div key={label} className="rounded-xl bg-paper p-4 text-sm">
                  <p className="font-bold">
                    {label} · {ev.by}
                  </p>
                  <div className="my-2 flex flex-wrap gap-1.5">
                    {Object.entries(ev.ratings).map(([k, v]) => (
                      <span key={k} className="chip">
                        {k}: {["", "Starting", "Growing", "Strong", "Exceptional"][v]}
                      </span>
                    ))}
                  </div>
                  <p className="text-ink-2">“{ev.comment}”</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div id="permit" className="card space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Work permit</h3>
            <PermitChip status={s.permit} />
          </div>
          <ol className="space-y-2">
            {PERMIT_STEPS.slice(1).map((step, i) => {
              const reached = permitIdx >= i + 1;
              return (
                <li key={step.id} className="flex gap-3 text-sm">
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${reached ? "bg-green text-white" : "bg-paper-2"}`}>{reached ? "✓" : i + 1}</span>
                  <span>
                    <span className="font-semibold">{step.label}</span>
                    <span className="block text-ink-2">{step.detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
          {s.permit !== "approved" && (
            <button className="btn btn-sm btn-ghost w-full" onClick={() => s.setPermit(PERMIT_STEPS[permitIdx + 1].id)}>
              {s.permit === "employer_signed" ? "Demo: school issues the permit" : `Mark “${PERMIT_STEPS[permitIdx + 1].label}” done`}
            </button>
          )}
        </div>
        <SavingsGoal />
      </div>
    </section>
  );
}

function SavingsGoal() {
  const s = useApp();
  const job = s.placement ? internship(s.placement.internshipId) : null;
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState(500);
  if (!job) return null;
  const netRatio = estimatePaycheck(job.pay, job.hoursPerWeek * 2).net / (job.pay * job.hoursPerWeek * 2);
  const saved = Math.round(verifiedHours(s.placement) * job.pay * netRatio * 0.3);

  if (!s.savingsGoal)
    return (
      <form
        className="card space-y-3 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          s.setSavingsGoal({ label: label.trim() || "My goal", amount });
        }}
      >
        <h3 className="font-bold">Set a savings goal</h3>
        <input className="input" placeholder="What are you saving for?" value={label} onChange={(e) => setLabel(e.target.value)} />
        <input className="input" type="number" min={50} step={50} value={amount} onChange={(e) => setAmount(Number(e.target.value))} aria-label="Goal amount in dollars" />
        <button className="btn btn-sm btn-primary w-full">Save goal</button>
      </form>
    );

  return (
    <div className="card space-y-3 p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="font-bold">{s.savingsGoal.label}</h3>
        <button className="text-xs font-semibold text-muted underline" onClick={() => s.setSavingsGoal(null)}>
          Change
        </button>
      </div>
      <p className="font-display text-3xl font-extrabold">
        {usd(Math.min(saved, s.savingsGoal.amount))} <span className="text-base font-semibold text-muted">of {usd(s.savingsGoal.amount)}</span>
      </p>
      <Bar value={saved} max={s.savingsGoal.amount} label="Savings goal" />
      <p className="text-xs text-muted">Saving 30% of estimated take-home pay on verified hours.</p>
    </div>
  );
}

function Credentials() {
  const creds = useApp((s) => s.credentials);
  return (
    <section id="credentials" className="space-y-3">
      <h2 className="font-display text-2xl font-extrabold">My credentials</h2>
      {creds.length === 0 ? (
        <p className="card p-5 text-ink-2">Finish all six Work-Ready modules to earn your first credential. Completed internships add a verified internship credential.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {creds.map((c) => (
            <div key={c.code} className="card relative overflow-hidden p-5">
              <div className="absolute inset-y-0 left-0 w-2 bg-green" />
              <p className="text-xs font-bold uppercase tracking-wider text-green">Verified credential</p>
              <p className="font-display text-xl font-extrabold">{c.title}</p>
              <p className="mt-1 text-sm text-ink-2">{c.detail}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <code className="rounded-lg bg-paper px-2 py-1 text-sm font-bold tracking-wider">{c.code}</code>
                <Link href={`/verify?code=${c.code}`} className="text-sm font-bold text-green hover:underline">
                  Verify →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
