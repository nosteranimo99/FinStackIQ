"use client";

import { Meter } from "@/components/dash/ui";
import { TODAY, fmtDate } from "@/lib/dash/content";
import { CORE_TOTAL, DISTRICT, coreTaught, districtSchools } from "@/lib/dash/leaders";
import Link from "next/link";

export default function DistrictPage() {
  const rows = districtSchools();
  const students = rows.reduce((a, r) => a + r.students, 0);
  const teachers = rows.reduce((a, r) => a + r.teachers, 0);
  const scored = rows.filter((r) => r.avg != null);
  const n = scored.reduce((a, r) => a + r.students, 0);
  const avg = n ? Math.round(scored.reduce((a, r) => a + (r.avg as number) * r.students, 0) / n) : null;
  const completion = Math.round(rows.reduce((a, r) => a + r.completion * r.students, 0) / students);
  const gh = rows.reduce((a, r) => a + r.getHired, 0);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">
            {DISTRICT.name} · {fmtDate(TODAY, { weekday: "long", month: "long", day: "numeric" })}
          </span>
          <h1 className="page-title">District overview</h1>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Schools</span>
          <span className="stat-tile__value">{rows.length}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Students · teachers</span>
          <span className="stat-tile__value">
            {students.toLocaleString()} · {teachers}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Lessons completed</span>
          <span className="stat-tile__value">{completion}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">District average</span>
          <span className="stat-tile__value">{avg != null ? `${avg}%` : "–"}</span>
        </div>
      </div>

      <section className="stack-y" style={{ gap: 12 }} aria-labelledby="sc-h">
        <div className="section-head" style={{ margin: 0 }}>
          <h2 id="sc-h">Schools</h2>
          <span className="small muted">
            {coreTaught()} of {CORE_TOTAL} lessons taught so far
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>School</th>
                <th className="is-num">Students</th>
                <th className="is-num">Teachers</th>
                <th>Lessons completed</th>
                <th className="is-num">Average</th>
                <th className="is-num">Get Hired</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name}>
                  <td>{r.live ? <Link href="/dashboard/principal">{r.name}</Link> : r.name}</td>
                  <td className="is-num">{r.students}</td>
                  <td className="is-num">{r.teachers}</td>
                  <td>
                    <div className="row" style={{ gap: 8, minWidth: 140 }}>
                      <Meter pct={r.completion} label={`${r.name} lessons completed`} />
                      <span className="num small">{r.completion}%</span>
                    </div>
                  </td>
                  <td className="is-num">{r.avg != null ? `${r.avg}%` : "–"}</td>
                  <td className="is-num">{r.getHired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" aria-labelledby="gh-h">
        <div className="card__body row row--wrap" style={{ gap: 24, justifyContent: "space-between" }}>
          <div className="stack-y" style={{ gap: 4 }}>
            <h2 id="gh-h">Get Hired · 11th and 12th grade</h2>
            <span className="small muted">Self-paced job-readiness units, across all schools</span>
          </div>
          <span className="num" style={{ fontSize: 32 }}>{gh} students</span>
        </div>
      </section>
      <p className="small muted">Sample district data. Lakeview High School rolls up from the principal view.</p>
    </>
  );
}
