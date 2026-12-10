"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Icon } from "@/components/dash/Icon";
import { SegmentBar, initials } from "@/components/dash/ui";
import {
  CLASSES,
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
import { moduleStats, needsYou } from "@/lib/dash/stats";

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
                    {lesson.video.desc}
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
                      {isOpen ? "Practice is open on student devices." : `Prep video is ${PREP[lesson.id]?.dur ?? "3:00"}.`}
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
                const body = (
                  <>
                    <span className="stack-y" style={{ gap: 4 }}>
                      <span className="lesson-card__day">{fmtDate(d.date, { weekday: "long" })}</span>
                      {"day" in d && d.day ? <span className="lesson-card__day">Day {d.day}</span> : null}
                    </span>
                    <span className="lesson-card__title" style={{ fontSize: 18, overflowWrap: "break-word", hyphens: "auto" }}>
                      {d.title}
                    </span>
                  </>
                );
                const cn = `lesson-card${isToday ? " is-today" : past ? " is-taught" : ""}`;
                const style = { minHeight: 180, padding: 16, gap: 14, minWidth: 0 };
                return "lesson" in d && d.lesson ? (
                  <Link key={d.date} className={cn} style={style} href={`/dashboard/teacher/lessons/${d.lesson}`}>
                    {body}
                  </Link>
                ) : (
                  <div key={d.date} className={cn} style={style}>
                    {body}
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
              <span className="stat-tile__value">{moduleStats("budgeting").avg}%</span>
            </div>
          </div>

          <section className="card" aria-labelledby="need-h">
            <div className="card__head">
              <h2 id="need-h">Needs help</h2>
              <span className="num hint">{need.length}</span>
            </div>
            <ul className="list list--padded">
              {need.map((s) => (
                <li key={s.id}>
                  <Link className="person list__main" href={`/dashboard/teacher/students/${s.id}`} style={{ flex: 1, color: "var(--ink)" }}>
                    <span className="avatar avatar--sm">{initials(s.name)}</span>
                    {s.name}
                  </Link>
                  <Icon name="chevron" size={16} />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

    </>
  );
}
