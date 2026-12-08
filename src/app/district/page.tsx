import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Stat } from "@/components/ui";
import { DISTRICT_SCHOOLS } from "@/lib/seed";

export const metadata: Metadata = { title: "District view" };

export default function DistrictPage() {
  const t = DISTRICT_SCHOOLS.reduce(
    (a, r) => ({ students: a.students + r.students, workReady: a.workReady + r.workReady, applied: a.applied + r.applied, placed: a.placed + r.placed, teachers: a.teachers + r.teachers }),
    { students: 0, workReady: 0, applied: 0, placed: 0, teachers: 0 },
  );
  const avgHours = 160;
  const avgPay = 22;

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <PageHead eyebrow="District partner view · sample data" title="Oakland pathway overview">
        What a district partner sees at the end of a term: every school, from free teacher use to full partnership. Numbers are illustrative.
      </PageHead>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Schools" value={DISTRICT_SCHOOLS.length} sub={`${t.teachers} teachers`} />
        <Stat label="Students" value={t.students} />
        <Stat label="Work-Ready" value={`${Math.round((t.workReady / t.students) * 100)}%`} sub={`${t.workReady} certificates`} tone="green" />
        <Stat label="Placed" value={t.placed} sub={`${Math.round((t.placed / t.applied) * 100)}% of applicants`} tone="gold" />
        <Stat label="Wages earned" value={`$${Math.round((t.placed * avgHours * avgPay) / 1000)}k`} sub={`~${avgHours} verified hrs each`} />
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="p-3">School</th>
              <th className="p-3">Plan</th>
              <th className="p-3 text-right">Students</th>
              <th className="p-3 text-right">Work-Ready</th>
              <th className="p-3 text-right">Applied</th>
              <th className="p-3 text-right">Placed</th>
              <th className="p-3">Readiness</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {DISTRICT_SCHOOLS.map((r) => {
              const pct = Math.round((r.workReady / r.students) * 100);
              return (
                <tr key={r.school}>
                  <td className="p-3 font-bold">{r.school}</td>
                  <td className="p-3">
                    <span className={`chip ${r.tier === "Free teacher" ? "" : "border-green/30 bg-green/10 text-green"}`}>{r.tier}</span>
                  </td>
                  <td className="p-3 text-right">{r.students}</td>
                  <td className="p-3 text-right">{r.workReady}</td>
                  <td className="p-3 text-right">{r.applied}</td>
                  <td className="p-3 text-right font-bold">{r.placed}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-28 overflow-hidden rounded-full bg-paper-2">
                        <div className="h-full rounded-full bg-green" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-muted">{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Partner schools place more students", "In this sample, School partner schools placed 13% of enrolled students, compared with 9% at free-teacher schools, helped by priority seats and counselor permit support."],
          ["Every hour is verified", "Hours count only after a supervisor approves the timesheet, so reports reflect work actually done."],
          ["Ready for board reporting", "Export by school, grade and term for board updates, grant reports and the personal finance requirement."],
        ].map(([title, body]) => (
          <div key={title} className="card p-5">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-1 text-sm text-ink-2">{body}</p>
          </div>
        ))}
      </div>
      <Link href="/schools" className="btn btn-ghost">
        Compare school plans
      </Link>
    </main>
  );
}
