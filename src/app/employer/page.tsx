"use client";

import Link from "next/link";
import { useState } from "react";
import { Loading, PageHead, PermitChip, StageChip, Stat } from "@/components/ui";
import { cohort, EMPLOYERS, employer, INTERNSHIPS, internship } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { MODULES } from "@/lib/ready";
import { CANDIDATES, EMPLOYER_DEMO_ID } from "@/lib/seed";
import { useApp, verifiedHours } from "@/lib/store";
import type { AppStage, Evaluation } from "@/lib/types";

interface Row {
  key: string;
  name: string;
  school: string;
  grade: number;
  internshipId: string;
  readiness: number;
  stage: AppStage;
  highlight: string;
  live: boolean;
}

export default function EmployerDashboard() {
  const ready = useAppReady();
  const s = useApp();
  const [empId, setEmpId] = useState(EMPLOYER_DEMO_ID);

  if (!ready) return <Loading />;

  const emp = employer(empId);
  const roles = INTERNSHIPS.filter((j) => j.employerId === empId);
  const roleIds = new Set(roles.map((r) => r.id));

  const rows: Row[] = [
    ...(s.student
      ? s.applications
          .filter((a) => roleIds.has(a.internshipId) && a.stage !== "withdrawn")
          .map((a) => ({
            key: `me-${a.internshipId}`,
            name: s.student!.name,
            school: s.student!.school,
            grade: s.student!.grade,
            internshipId: a.internshipId,
            readiness: MODULES.filter((m) => s.modules[m.id]).length,
            stage: a.stage,
            highlight: `Interested in ${s.student!.interests.join(", ")}`,
            live: true,
          }))
      : []),
    ...CANDIDATES.filter((c) => roleIds.has(c.internshipId)).map((c) => ({
      key: c.id,
      name: c.name,
      school: c.school,
      grade: c.grade,
      internshipId: c.internshipId,
      readiness: c.readiness,
      stage: s.employerStages[c.id] ?? c.stage,
      highlight: c.highlight,
      live: false,
    })),
  ];

  const move = (r: Row, stage: AppStage) => (r.live ? s.setStage(r.internshipId, stage) : s.setEmployerStage(r.key, stage));
  const myIntern = s.placement && roleIds.has(s.placement.internshipId) ? s.placement : null;
  const pending = myIntern?.timesheets.filter((t) => t.status === "submitted") ?? [];

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHead eyebrow="Employer dashboard · demo" title={emp.name}>
          {emp.kind} · {emp.city} · Signed in as {emp.supervisor}
        </PageHead>
        <label className="grid gap-1 text-sm font-bold">
          Viewing as
          <select className="input py-2 text-sm font-normal" value={empId} onChange={(e) => setEmpId(e.target.value)}>
            {EMPLOYERS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Open roles" value={roles.length} sub={`${roles.reduce((n, r) => n + r.seats, 0)} seats`} />
        <Stat label="Applicants" value={rows.length} sub={`${rows.filter((r) => r.stage === "interview").length} interviewing`} />
        <Stat label="Interns placed" value={rows.filter((r) => r.stage === "accepted").length} tone="green" />
        <Stat label="Hours to approve" value={pending.reduce((n, t) => n + t.hours, 0)} sub={`${pending.length} timesheet${pending.length === 1 ? "" : "s"}`} tone={pending.length ? "coral" : "ink"} />
      </div>

      {myIntern && <InternPanel />}

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-extrabold">Applicants</h2>
        {rows.length === 0 ? (
          <p className="card p-5 text-ink-2">
            No applicants for these roles in this browser yet. Apply as a student from <Link href="/internships" className="font-bold text-green underline">Internships</Link> to see yourself here.
          </p>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="p-3">Candidate</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Work-Ready</th>
                  <th className="p-3">Stage</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.key} className={r.live ? "bg-lime/15" : ""}>
                    <td className="p-3">
                      <p className="font-bold">
                        {r.name} {r.live && <span className="chip ml-1 border-ink bg-ink text-paper">You (this browser)</span>}
                      </p>
                      <p className="text-muted">
                        {r.school} · Grade {r.grade}
                      </p>
                      <p className="text-ink-2">{r.highlight}</p>
                    </td>
                    <td className="p-3">{internship(r.internshipId)!.title}</td>
                    <td className="p-3 font-bold">{r.readiness}/6</td>
                    <td className="p-3">
                      <StageChip stage={r.stage} />
                    </td>
                    <td className="p-3">
                      <div className="flex justify-end gap-2">
                        {r.stage === "applied" && (
                          <button className="btn btn-sm btn-ghost" onClick={() => move(r, "interview")}>
                            Invite to interview
                          </button>
                        )}
                        {r.stage === "interview" && (
                          <button className="btn btn-sm btn-lime" onClick={() => move(r, "offer")}>
                            Make offer
                          </button>
                        )}
                        {(r.stage === "applied" || r.stage === "interview") && (
                          <button className="btn btn-sm btn-ghost" onClick={() => move(r, "not_selected")}>
                            Decline
                          </button>
                        )}
                        {r.stage === "offer" && <span className="text-muted">Waiting for student</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-extrabold">Your roles</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {roles.map((r) => (
            <Link key={r.id} href={`/internships/${r.id}`} className="card flex items-center justify-between gap-3 p-4 hover:border-ink">
              <span>
                <span className="block font-bold">{r.title}</span>
                <span className="text-sm text-muted">
                  ${r.pay}/hr · {r.hoursPerWeek} hrs/wk · {r.cohorts.map((c) => cohort(c).short).join(", ")}
                </span>
              </span>
              <span className="chip">{r.seats} seats</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

const CRITERIA = ["Reliability", "Communication", "Initiative", "Learning & feedback"];

function InternPanel() {
  const s = useApp();
  const p = s.placement!;
  const job = internship(p.internshipId)!;
  const emp = employer(job.employerId);
  const [kind, setKind] = useState<"midpoint" | "final">(p.midpoint ? "final" : "midpoint");
  const [ratings, setRatings] = useState<Record<string, 1 | 2 | 3 | 4>>(Object.fromEntries(CRITERIA.map((c) => [c, 3])) as Record<string, 3>);
  const [comment, setComment] = useState("");
  const hrs = verifiedHours(p);

  const submit = () => {
    const ev: Omit<Evaluation, "at"> = { by: emp.supervisor, ratings, comment: comment.trim() || "Great work this term." };
    s.submitEvaluation(kind, ev);
    setComment("");
    if (kind === "midpoint") setKind("final");
  };

  return (
    <section className="card space-y-5 border-ink p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Your intern</p>
          <h2 className="font-display text-2xl font-extrabold">
            {s.student?.name} · {job.title}
          </h2>
          <p className="text-sm text-muted">
            {cohort(p.cohortId).name} · {hrs} verified hours
          </p>
        </div>
        <PermitChip status={s.permit} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <h3 className="font-bold">Timesheets</h3>
          {p.timesheets.length === 0 && <p className="text-sm text-muted">Nothing submitted yet.</p>}
          {p.timesheets.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center gap-2 rounded-xl bg-paper px-3 py-2 text-sm">
              <span className="flex-1">{t.week}</span>
              <span className="font-bold">{t.hours} hrs</span>
              {t.status === "submitted" ? (
                <>
                  <button className="btn btn-sm btn-primary" onClick={() => s.reviewTimesheet(t.id, "approved", emp.supervisor)}>
                    Approve
                  </button>
                  <button className="btn btn-sm btn-ghost" onClick={() => s.reviewTimesheet(t.id, "flagged", emp.supervisor)}>
                    Flag
                  </button>
                </>
              ) : (
                <span className={`chip ${t.status === "approved" ? "border-green/30 bg-green/10 text-green" : "border-coral/30 bg-coral/10 text-coral"}`}>{t.status === "approved" ? "Approved" : "Flagged"}</span>
              )}
            </div>
          ))}
          {s.permit !== "approved" && <p className="rounded-xl bg-gold/15 p-3 text-sm">This intern&apos;s work permit isn&apos;t issued yet. They can&apos;t start until it is.</p>}
        </div>

        <div className="space-y-3">
          <h3 className="font-bold">{p.final ? "Evaluations complete" : kind === "midpoint" ? "Mid-point check-in" : "Final evaluation"}</h3>
          {p.final ? (
            <p className="text-sm text-ink-2">Final evaluation submitted. The student received a verified internship credential.</p>
          ) : (
            <>
              {CRITERIA.map((c) => (
                <div key={c} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold">{c}</span>
                  <div className="flex gap-1" role="radiogroup" aria-label={c}>
                    {(["Starting", "Growing", "Strong", "Exceptional"] as const).map((l, i) => (
                      <button
                        key={l}
                        role="radio"
                        aria-checked={ratings[c] === i + 1}
                        onClick={() => setRatings({ ...ratings, [c]: (i + 1) as 1 | 2 | 3 | 4 })}
                        className={`rounded-full border px-2 py-1 text-xs font-semibold ${ratings[c] === i + 1 ? "border-ink bg-ink text-paper" : "border-line"}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <textarea className="input min-h-20 text-sm" placeholder="One or two sentences the student will see" value={comment} onChange={(e) => setComment(e.target.value)} />
              <button className="btn btn-sm btn-primary" onClick={submit} disabled={kind === "final" && hrs === 0}>
                Submit {kind === "midpoint" ? "check-in" : "final evaluation"}
              </button>
              {kind === "final" && hrs === 0 && <p className="text-xs text-muted">Approve at least one timesheet first.</p>}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
