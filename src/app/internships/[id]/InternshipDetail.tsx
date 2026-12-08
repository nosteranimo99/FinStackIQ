"use client";

import Link from "next/link";
import { useState } from "react";
import { StageChip } from "@/components/ui";
import { cohort, employer, internship } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { matchReasons } from "@/lib/match";
import { estimatePaycheck, usd } from "@/lib/payroll";
import { moduleDef } from "@/lib/ready";
import { useApp } from "@/lib/store";

export default function InternshipDetail({ id }: { id: string }) {
  const job = internship(id)!;
  const emp = employer(job.employerId);
  const ready = useAppReady();
  const s = useApp();
  const [msg, setMsg] = useState<string | null>(null);

  const me = ready ? s.student : null;
  const app = me ? s.applications.find((a) => a.internshipId === id) : undefined;
  const missing = job.requires.filter((m) => !s.modules[m]);
  const check = estimatePaycheck(job.pay, job.hoursPerWeek * 2);
  const weeks = cohort(job.cohorts[0]).weeks;
  const placedElsewhere = ready && s.placement && s.placement.internshipId !== id;

  const apply = () => {
    const r = s.apply(id);
    setMsg(r.ok ? "Application sent. You'll see updates on your dashboard." : r.reason ?? null);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/internships" className="text-sm font-bold text-muted hover:text-ink">
        ← All internships
      </Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="eyebrow">{job.field}</p>
            <h1 className="font-display text-4xl font-extrabold md:text-5xl">{job.title}</h1>
            <p className="text-lg text-ink-2">
              {emp.name} · {job.neighborhood}, {job.city}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="chip">{job.mode}</span>
              <span className="chip">{job.hoursPerWeek} hrs/week</span>
              <span className="chip">{job.seats} seats</span>
              <span className="chip">{job.transit}</span>
              {job.cohorts.map((c) => (
                <span key={c} className="chip">
                  {cohort(c).name}
                </span>
              ))}
            </div>
            {me && matchReasons(job, me).length > 0 && <p className="text-sm font-semibold text-green">✓ {matchReasons(job, me).join(" · ")}</p>}
          </div>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">The role</h2>
            <p className="text-ink-2">{job.summary}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">What you&apos;ll do</h2>
            <ul className="space-y-2">
              {job.duties.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                  {d}
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold">Skills you&apos;ll build</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((k) => (
                <span key={k} className="chip bg-lime/40">
                  {k}
                </span>
              ))}
            </div>
          </section>
          <section className="card space-y-2 p-5">
            <h2 className="font-display text-xl font-extrabold">About {emp.name}</h2>
            <p className="text-ink-2">{emp.blurb}</p>
            <p className="text-sm text-muted">
              {emp.kind} · Verified FinStack IQ employer · Supervisor: {emp.supervisor}
            </p>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-4 p-5">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-4xl font-extrabold">${job.pay}</p>
              <p className="text-muted">per hour</p>
            </div>
            <dl className="space-y-1.5 text-sm">
              <Row k="Paycheck every 2 weeks (before tax)" v={usd(check.gross)} />
              <Row k="Estimated take-home" v={usd(check.net)} />
              <Row k={`Over ${weeks} weeks (before tax)`} v={usd(job.pay * job.hoursPerWeek * weeks)} />
            </dl>
            <Link href={`/paycheck?rate=${job.pay}&hours=${job.hoursPerWeek * 2}`} className="text-sm font-bold text-green hover:underline">
              See the full paycheck breakdown →
            </Link>
          </div>

          <div className="card space-y-4 p-5">
            <h2 className="font-bold">Before you apply</h2>
            <ul className="space-y-2 text-sm">
              {job.requires.map((m) => {
                const done = ready && !!s.modules[m];
                return (
                  <li key={m} className="flex items-center justify-between gap-2">
                    <span className={done ? "text-ink" : "text-ink-2"}>
                      {done ? "✓" : "○"} {moduleDef(m).title}
                    </span>
                    {!done && (
                      <Link href={`/ready/${m}?then=${id}`} className="font-bold text-green hover:underline">
                        Start
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {!ready ? null : !me ? (
              <Link href="/apply" className="btn btn-primary w-full">
                Create a profile to apply
              </Link>
            ) : app && app.stage !== "withdrawn" ? (
              <div className="flex items-center justify-between rounded-xl bg-paper p-3">
                <span className="text-sm font-semibold">Your application</span>
                <StageChip stage={app.stage} />
              </div>
            ) : placedElsewhere ? (
              <p className="rounded-xl bg-paper p-3 text-sm text-ink-2">You&apos;re already placed this term. Nice work.</p>
            ) : (
              <button className="btn btn-primary w-full" disabled={missing.length > 0} onClick={apply}>
                {missing.length ? `Finish ${missing.length} module${missing.length > 1 ? "s" : ""} to apply` : "Apply with my profile"}
              </button>
            )}
            {msg && <p className="text-sm font-semibold text-green" role="status">{msg}</p>}
          </div>
        </aside>
      </div>
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-2">{k}</dt>
      <dd className="font-bold">{v}</dd>
    </div>
  );
}
