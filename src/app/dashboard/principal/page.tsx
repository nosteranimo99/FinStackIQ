"use client";

import Link from "next/link";
import { Meter } from "@/components/dash/ui";
import { CORE_MODULES, TODAY, fmtDate } from "@/lib/dash/content";
import { CORE_TOTAL, PRINCIPAL, coreTaught, getHiredSchool, schoolClasses, schoolTotals } from "@/lib/dash/leaders";
import { moduleStats } from "@/lib/dash/stats";

export default function PrincipalPage() {
  const rows = schoolClasses();
  const t = schoolTotals(rows);
  const gh = getHiredSchool();
  const taught = coreTaught();

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">
            {PRINCIPAL.school} · {fmtDate(TODAY, { weekday: "long", month: "long", day: "numeric" })}
          </span>
          <h1 className="page-title">School overview</h1>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Students</span>
          <span className="stat-tile__value">{t.students}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Teachers · classes</span>
          <span className="stat-tile__value">
            {t.teachers} · {t.classes}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Lessons taught</span>
          <span className="stat-tile__value">
            {taught} of {CORE_TOTAL}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">School average</span>
          <span className="stat-tile__value">{t.avg != null ? `${t.avg}%` : "–"}</span>
        </div>
      </div>

      <section className="stack-y" style={{ gap: 12 }} aria-labelledby="cl-h">
        <div className="section-head" style={{ margin: 0 }}>
          <h2 id="cl-h">Classes</h2>
          <span className="small muted">{t.support} students need support</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Class</th>
                <th className="is-num">Students</th>
                <th>Lessons completed</th>
                <th className="is-num">Average</th>
                <th className="is-num">Need support</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.live ? <Link href="/dashboard/teacher/progress">{r.teacher}</Link> : r.teacher}</td>
                  <td>{r.name}</td>
                  <td className="is-num">{r.students}</td>
                  <td>
                    <div className="row" style={{ gap: 8, minWidth: 140 }}>
                      <Meter pct={r.completion} label={`${r.name} lessons completed`} />
                      <span className="num small">{r.completion}%</span>
                    </div>
                  </td>
                  <td className="is-num">{r.avg != null ? `${r.avg}%` : "–"}</td>
                  <td className="is-num">{r.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid-2">
        <section className="card" aria-labelledby="mod-h">
          <div className="card__head">
            <h2 id="mod-h">Modules · {rows[0].name.split(" · ")[0]}</h2>
          </div>
          <div className="card__body stack-y" style={{ gap: 16 }}>
            {CORE_MODULES.map((m) => {
              const s = moduleStats(m.id);
              return (
                <div key={m.id} className="stack-y" style={{ gap: 6 }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>{m.title}</span>
                    <span className="num small">{s.completion}%</span>
                  </div>
                  <Meter pct={s.completion} color={m.color} label={`${m.title} completion`} />
                </div>
              );
            })}
          </div>
        </section>
        <section className="card" aria-labelledby="gh-h">
          <div className="card__head">
            <h2 id="gh-h">Get Hired · 11th and 12th grade</h2>
          </div>
          <div className="card__body stack-y" style={{ gap: 8 }}>
            <span className="num" style={{ fontSize: 32 }}>{gh.enrolled}</span>
            <span className="small muted">students working through the {gh.units} self-paced units</span>
            <span className="num" style={{ fontSize: 32, marginTop: 8 }}>{gh.finished}</span>
            <span className="small muted">finished all {gh.units} units</span>
          </div>
        </section>
      </div>
      <p className="small muted">Sample school data. Period 2 is the live demo class from the teacher view.</p>
    </>
  );
}
