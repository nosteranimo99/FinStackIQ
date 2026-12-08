"use client";

import Link from "next/link";
import { useState } from "react";
import { Bar, Loading, PageHead, PermitChip, StageChip, Stat } from "@/components/ui";
import { useAppReady } from "@/lib/hooks";
import { MODULES } from "@/lib/ready";
import { classRoster, DEMO_CLASS, type ClassStudent } from "@/lib/seed";
import { useApp, verifiedHours } from "@/lib/store";
import { useTeacher, useTeacherReady } from "@/lib/teacher";

export default function TeacherPage() {
  const ready = useAppReady();
  const tReady = useTeacherReady();
  const s = useApp();
  const { classes, addClass } = useTeacher();
  const [selected, setSelected] = useState(DEMO_CLASS.code);
  const [newName, setNewName] = useState("");

  if (!ready || !tReady) return <Loading />;

  const all = [{ code: DEMO_CLASS.code, name: DEMO_CLASS.name, seeded: true }, ...classes.map((c) => ({ ...c, seeded: false }))];
  const current = all.find((c) => c.code === selected) ?? all[0];

  const live: ClassStudent | null =
    s.student && s.student.classCode === current.code
      ? {
          id: "live",
          name: `${s.student.name} (this browser)`,
          modules: MODULES.filter((m) => s.modules[m.id]).length,
          permit: s.permit,
          stage: s.placement ? "placed" : (s.applications.filter((a) => a.stage !== "withdrawn").sort((a, b) => b.appliedAt - a.appliedAt)[0]?.stage ?? "not_applied"),
          hours: verifiedHours(s.placement),
          live: true,
        }
      : null;
  const roster = [...(live ? [live] : []), ...(current.seeded ? classRoster() : [])];
  const n = roster.length || 1;
  const workReady = roster.filter((r) => r.modules === 6).length;
  const placed = roster.filter((r) => r.stage === "placed").length;
  const applied = roster.filter((r) => r.stage !== "not_applied").length;

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHead eyebrow="Teacher dashboard · free" title={current.name}>
          {current.seeded ? `${DEMO_CLASS.teacher} · ${DEMO_CLASS.school}` : "Your class"} · Join code{" "}
          <code className="rounded-md bg-ink px-2 py-0.5 font-bold tracking-widest text-lime">{current.code}</code>
        </PageHead>
        <label className="grid gap-1 text-sm font-bold">
          Class
          <select className="input py-2 text-sm font-normal" value={current.code} onChange={(e) => setSelected(e.target.value)}>
            {all.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Students" value={roster.length} />
        <Stat label="Work-Ready" value={`${Math.round((workReady / n) * 100)}%`} sub={`${workReady} finished all 6 modules`} tone="green" />
        <Stat label="Applied" value={applied} sub={`${Math.round((applied / n) * 100)}% of class`} />
        <Stat label="Placed in paid internships" value={placed} sub={`${roster.reduce((h, r) => h + r.hours, 0)} verified hours`} tone="gold" />
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-extrabold">Roster</h2>
        {roster.length === 0 ? (
          <p className="card p-5 text-ink-2">
            No students yet. Share the code <b>{current.code}</b>; students enter it when they <Link href="/apply" className="font-bold text-green underline">apply</Link>.
          </p>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="p-3">Student</th>
                  <th className="p-3">Work-Ready</th>
                  <th className="p-3">Work permit</th>
                  <th className="p-3">Internship</th>
                  <th className="p-3 text-right">Verified hrs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {roster.map((r) => (
                  <tr key={r.id} className={r.live ? "bg-lime/15" : ""}>
                    <td className="p-3 font-bold">{r.name}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24">
                          <Bar value={r.modules} max={6} label={`${r.name} Work-Ready`} />
                        </div>
                        <span className="text-muted">{r.modules}/6</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <PermitChip status={r.permit} />
                    </td>
                    <td className="p-3">
                      <StageChip stage={r.stage} />
                    </td>
                    <td className="p-3 text-right font-bold">{r.hours || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <form
          className="card space-y-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newName.trim()) return;
            setSelected(addClass(newName.trim()).code);
            setNewName("");
          }}
        >
          <h2 className="font-bold">Create a class</h2>
          <input className="input" placeholder="e.g. Personal Finance, Period 4" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <button className="btn btn-sm btn-primary">Create and get a join code</button>
        </form>
        <div className="card space-y-2 bg-gold/15 p-5">
          <p className="eyebrow">School partner</p>
          <h2 className="font-display text-xl font-extrabold">Want priority seats for your students?</h2>
          <p className="text-sm text-ink-2">School partners get counselor tools for work permits, priority internship seats, and term reports for the whole school.</p>
          <Link href="/schools" className="text-sm font-bold text-green hover:underline">
            Compare plans →
          </Link>
        </div>
      </div>
    </main>
  );
}
