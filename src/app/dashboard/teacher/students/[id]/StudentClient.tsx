"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Meter, StatusPill, initials } from "@/components/dash/ui";
import { CORE_MODULES, ROSTER, lessonCode, lessonsIn } from "@/lib/dash/content";
import { PASS_MARK, STATUS, lowLessons, studentModuleDone, studentModulePct } from "@/lib/dash/stats";

export function StudentClient({ id }: { id: string }) {
  const s = ROSTER.find((x) => x.id === id)!;
  const low = lowLessons(s).filter((lid) => CORE_MODULES.some((m) => lessonsIn(m.id).some((l) => l.id === lid)));
  const lowTitles = low.map((lid) => CORE_MODULES.flatMap((m) => lessonsIn(m.id)).find((l) => l.id === lid)!);

  const why =
    s.status === "new"
      ? "Hasn’t started any lessons yet."
      : low.length
        ? `Scored below ${PASS_MARK}% on ${low.length === 1 ? "one lesson" : `${low.length} lessons`}.`
        : s.last > 5
          ? `No activity in ${s.last} days.`
          : "On track.";
  const next =
    s.status === "new"
      ? "Send a welcome nudge and start Lesson 1.1 on Q1."
      : lowTitles.length
        ? `Reteach “${lowTitles[0].title}” on Q1 before moving on.`
        : "Keep going with the next lesson.";

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <nav className="breadcrumb">
            <Link href="/dashboard/teacher/progress">Student Progress</Link>
            <Icon name="chevron" size={14} />
            <span>{s.name}</span>
          </nav>
          <div className="person" style={{ gap: 16 }}>
            <span className="avatar avatar--lg">{initials(s.name)}</span>
            <h1 className="page-title">{s.name}</h1>
          </div>
        </div>
        <div className="page-actions">
          <StatusPill kind={STATUS[s.status].pill}>{STATUS[s.status].label}</StatusPill>
        </div>
      </header>

      <div className="layout-60">
        <div className="col">
          <section className="card card--tint-blue">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">{s.status === "support" || s.status === "new" ? "Why they need help" : "Status"}</span>
              <p style={{ fontSize: 20, fontWeight: 600 }}>{why}</p>
              <p className="small">
                <strong>Next step:</strong> {next}
              </p>
            </div>
          </section>

          <section className="card" aria-labelledby="ls-h">
            <div className="card__head">
              <h2 id="ls-h">Lesson scores</h2>
            </div>
            <ul className="list list--padded">
              {CORE_MODULES.flatMap((m) => lessonsIn(m.id)).map((l) => {
                const v = s.scores[l.id];
                return (
                  <li key={l.id}>
                    <span className="num muted" style={{ width: 32 }}>
                      {lessonCode(l)}
                    </span>
                    <span style={{ flex: 1 }}>{l.title}</span>
                    <span className="num" style={{ fontWeight: v != null && v < PASS_MARK ? 700 : 500, color: v == null ? "var(--ink-3)" : undefined }}>
                      {v != null ? `${v}%` : "Not yet"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
        <aside className="col">
          <div className="stat-row stat-row--stack">
            <div className="stat-tile">
              <span className="stat-tile__label">Average score</span>
              <span className="stat-tile__value">{s.avg != null ? `${s.avg}%` : "–"}</span>
            </div>
            <div className="stat-tile">
              <span className="stat-tile__label">Last active</span>
              <span className="stat-tile__value">{s.status === "new" ? "Never" : s.last === 0 ? "Today" : `${s.last}d ago`}</span>
            </div>
          </div>
          <section className="card" aria-labelledby="lc-h">
            <div className="card__head">
              <h2 id="lc-h">Lessons completed</h2>
            </div>
            <div className="card__body stack-y" style={{ gap: 16 }}>
              {CORE_MODULES.map((m) => (
                <div key={m.id} className="stack-y" style={{ gap: 6 }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="small" style={{ fontWeight: 600 }}>
                      {m.title}
                    </span>
                    <span className="small muted">
                      {studentModuleDone(s, m.id).done} of {studentModuleDone(s, m.id).total} lessons
                    </span>
                  </div>
                  <Meter pct={studentModulePct(s, m.id)} color={m.color} label={m.title} />
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
