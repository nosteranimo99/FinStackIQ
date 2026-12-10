"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Icon } from "@/components/dash/Icon";
import { Meter, SegmentBar, StatusPill } from "@/components/dash/ui";
import {
  CLASSES,
  CORE_MODULES,
  PREP,
  ROSTER,
  TEACHER,
  TODAY,
  TOTAL_DAYS,
  buildCalendar,
  fmtDate,
  iso,
  lessonById,
  lessonCode,
  moduleById,
} from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";
import { moduleStats, needsYou, STATUS } from "@/lib/dash/stats";

export default function TeacherToday() {
  const skips = useDash((s) => s.skips);
  const teachMins = useDash((s) => s.teachMins);
  const opened = useDash((s) => s.opened);
  const openLesson = useDash((s) => s.openLesson);
  const classId = useDash((s) => s.classId);
  const cls = CLASSES.find((c) => c.id === classId) ?? CLASSES[0];

  const cal = useMemo(() => buildCalendar(skips), [skips]);
  const today = cal.find((d) => d.date === TODAY);
  const lesson = today?.lesson ? lessonById(today.lesson) : undefined;
  const mod = today?.module ? moduleById(today.module) : undefined;
  const taught = cal.filter((d) => d.day && d.date < TODAY).length;

  // Mon–Fri of this week
  const t = new Date(TODAY + "T12:00:00");
  const monday = new Date(t);
  monday.setDate(t.getDate() - ((t.getDay() + 6) % 7));
  const week = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = iso(d);
    return cal.find((c) => c.date === key) ?? { date: key, kind: "noschool" as const, title: "No class" };
  });

  const need = needsYou();
  const teach = lesson ? (teachMins[lesson.id] ?? 20) : 20;
  const isOpen = lesson ? !!opened[lesson.id] : false;

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">
            {fmtDate(TODAY, { weekday: "long", month: "long", day: "numeric" })} · Day {today?.day ?? "–"} of {TOTAL_DAYS}
          </span>
          <h1 className="page-title">Good morning, {TEACHER.short}</h1>
        </div>
        <div className="page-actions">
          <Link className="btn btn--quiet" href="/dashboard/teacher/calendar">
            <Icon name="calendar" />
            Open calendar
          </Link>
        </div>
      </header>

      <div className="layout-2">
        <div className="col">
          {today && (
            <article className="card" aria-labelledby="today-title">
              <div className="card__body stack-y" style={{ gap: 20, padding: 32 }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span className="lesson-card__course">
                    <i className="course-dot" style={{ "--c": mod?.color } as React.CSSProperties} />
                    Day {today.day} · {mod?.title}
                    {lesson ? ` · Lesson ${lessonCode(lesson)}` : ""}
                  </span>
                  <span className="tag">
                    <Icon name="clock" size={14} />
                    {cls.name.split(" · ")[0]} · {cls.time}
                  </span>
                </div>
                <h2 id="today-title" style={{ fontSize: 44, letterSpacing: "-0.025em" }}>
                  {today.title}
                </h2>
                {lesson && (
                  <p className="muted" style={{ maxWidth: "60ch" }}>
                    {lesson.video.desc} Students will {lesson.objectives[0].charAt(0).toLowerCase() + lesson.objectives[0].slice(1)}.
                  </p>
                )}
                <SegmentBar teach={teach} />
                {lesson && (
                  <div className="row row--wrap" style={{ paddingTop: 8 }}>
                    <button className="btn btn--primary btn--lg" type="button" onClick={() => openLesson(lesson.id, !isOpen)}>
                      <Icon name="play" />
                      {isOpen ? "Close student practice" : "Start lesson"}
                    </button>
                    <Link className="btn btn--secondary btn--lg" href={`/dashboard/teacher/lessons/${lesson.id}`}>
                      <Icon name="video" />
                      Prep in 5 min
                    </Link>
                    <span className="hint">
                      {isOpen
                        ? "Practice is open on student devices."
                        : `Prep video is ${PREP[lesson.id]?.dur ?? "3:00"}. Slides, prompts and sources are ready.`}
                    </span>
                  </div>
                )}
              </div>
            </article>
          )}

          <section aria-labelledby="week-h">
            <div className="section-head">
              <h2 id="week-h">This week</h2>
              <Link href="/dashboard/teacher/calendar" className="small">
                Full calendar
              </Link>
            </div>
            <div className="grid-5">
              {week.map((d) => {
                const isToday = d.date === TODAY;
                const past = d.date < TODAY;
                const m = "module" in d && d.module ? moduleById(d.module) : undefined;
                const body = (
                  <>
                    <div className="lesson-card__top">
                      <span className="lesson-card__day">
                        {fmtDate(d.date, { weekday: "short" })}
                        {"day" in d && d.day ? ` · Day ${d.day}` : ""}
                      </span>
                      {isToday ? (
                        <StatusPill kind="info">Today</StatusPill>
                      ) : past && d.kind !== "noschool" ? (
                        <span className="check-badge">
                          <Icon name="check" size={14} />
                          Taught
                        </span>
                      ) : null}
                    </div>
                    <span className="lesson-card__title">{d.title}</span>
                    {m && (
                      <span className="lesson-card__course">
                        <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
                        {m.short}
                      </span>
                    )}
                    {d.kind === "lesson" && <SegmentBar legend={false} />}
                  </>
                );
                const cls = `lesson-card${isToday ? " is-today" : past ? " is-taught" : ""}`;
                return "lesson" in d && d.lesson ? (
                  <Link key={d.date} className={cls} href={`/dashboard/teacher/lessons/${d.lesson}`}>
                    {body}
                  </Link>
                ) : (
                  <div key={d.date} className={cls}>
                    {body}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card" aria-labelledby="mods-h">
            <div className="card__head">
              <h2 id="mods-h">Class progress by module</h2>
              <Link className="small" href="/dashboard/teacher/progress">
                Progress
              </Link>
            </div>
            <div className="card__body stack-y" style={{ gap: 20 }}>
              {CORE_MODULES.map((m) => {
                const s = moduleStats(m.id);
                return (
                  <div key={m.id} className="stack-y" style={{ gap: 8 }}>
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <span className="row" style={{ gap: 8, fontWeight: 600 }}>
                        <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
                        {m.title}
                      </span>
                      <span className="small muted">
                        <span className="num">{s.completion}%</span> complete · avg <span className="num">{s.avg ?? "–"}%</span>
                      </span>
                    </div>
                    <Meter pct={s.completion} color={m.color} label={`${m.title} class completion`} />
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="col">
          <div className="stat-row stat-row--stack">
            <div className="stat-tile">
              <span className="stat-tile__label">Students</span>
              <span className="stat-tile__value">{ROSTER.length}</span>
            </div>
            <div className="stat-tile">
              <span className="stat-tile__label">Avg knowledge check</span>
              <span className="stat-tile__value">
                {moduleStats("budgeting").avg}%<span className="delta-chip">+{(moduleStats("budgeting").avg ?? 0) - 41}</span>
              </span>
            </div>
            <Link className="stat-tile" href="/dashboard/teacher/progress">
              <span className="stat-tile__label">Need support</span>
              <span className="stat-tile__value">
                {need.length}
                <span className="delta-chip delta-chip--warn">Budgeting</span>
              </span>
            </Link>
          </div>

          <section className="card" aria-labelledby="need-h">
            <div className="card__head">
              <h2 id="need-h">Students who need you</h2>
            </div>
            <ul className="list list--padded">
              {need.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <span className="avatar avatar--sm">{s.name.split(" ").map((p) => p[0]).join("")}</span>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontWeight: 600 }}>{s.name}</strong>
                    <div className="small muted">{s.status === "new" ? "Not started yet" : `Avg ${s.avg}% · active ${s.last}d ago`}</div>
                  </div>
                  <StatusPill kind={STATUS[s.status].pill}>{STATUS[s.status].label}</StatusPill>
                </li>
              ))}
            </ul>
          </section>

          <section className="card card--tint-blue" aria-labelledby="gh-h">
            <div className="card__body stack-y" style={{ gap: 10 }}>
              <span className="eyebrow">Bonus class · 16+</span>
              <h3 id="gh-h" style={{ fontSize: 20 }}>
                Get Hired
              </h3>
              <p className="small">
                The bonus job-readiness class runs on its own, outside the course calendar: 8 lessons, a mock interview and the internship job board.
              </p>
              <Link className="btn btn--secondary btn--sm" href="/dashboard/teacher/get-hired" style={{ alignSelf: "flex-start" }}>
                Open Get Hired
              </Link>
            </div>
          </section>

          <section className="card">
            <div className="card__body" style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
              <div className="stack-y" style={{ gap: 6 }}>
                <span className="eyebrow">Class stack</span>
                <span className="num" style={{ fontSize: 32, lineHeight: 1 }}>
                  {taught}
                  <span className="muted" style={{ fontSize: 20 }}> / {TOTAL_DAYS}</span>
                </span>
                <span className="small muted">days taught. Banking is complete; Budgeting is in progress.</span>
                <Link className="small" href="/dashboard/teacher/course">
                  Course map
                </Link>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
