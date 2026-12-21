"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Icon } from "@/components/dash/Icon";
import { Meter, Notice, StackMeter, StatusPill } from "@/components/dash/ui";
import { CORE_IDS, STUDENT_ME, TEACHER, TODAY, buildCalendar, dayLessonLabel, nextClassDay, fmtDate, lessonById, lessonCode, lessonsIn, moduleById } from "@/lib/dash/content";
import { useDash, useResults } from "@/lib/dash/store";

export default function StudentToday() {
  const skips = useDash((s) => s.skips);
  const opened = useDash((s) => s.opened);
  const openLesson = useDash((s) => s.openLesson);
  const results = useResults();
  const cal = useMemo(() => buildCalendar(skips), [skips]);
  const today = nextClassDay(cal);
  const isNow = today?.date === TODAY;
  const lesson = today?.lesson ? lessonById(today.lesson) : undefined;
  const mod = today?.module ? moduleById(today.module) : undefined;
  const isOpen = lesson ? !!opened[lesson.id] : false;
  const coreDone = CORE_IDS.filter((id) => results[id]?.done).length;
  const gh = lessonsIn("internships");
  const ghDone = gh.filter((l) => results[l.id]?.done).length;
  const nextGh = gh.find((l) => !results[l.id]?.done);
  const upcoming = cal.filter((d) => d.date > (today?.date ?? TODAY) && d.kind !== "noschool").slice(0, 2);

  return (
    <>
      <header className="stack-y" style={{ gap: 6 }}>
        <span className="eyebrow">{fmtDate(TODAY, { weekday: "long", month: "long", day: "numeric" })}</span>
        <h1 className="page-title">Hey {STUDENT_ME.first}</h1>
        <p className="muted">
          Period 2 · Personal Finance · {TEACHER.short}
        </p>
      </header>
      <div className="layout-2">
        <div className="col">
          {today && (
            <article className="card" aria-labelledby="ic-h">
              <div className="card__body stack-y" style={{ gap: 16, padding: 28 }}>
                <span className="lesson-card__course">
                  <i className="course-dot" style={{ "--c": mod?.color } as React.CSSProperties} />
                  {[dayLessonLabel(today), isNow ? "" : fmtDate(today.date, { weekday: "long", month: "short", day: "numeric" })].filter(Boolean).join(" · ") || "In class today"}
                </span>
                <h2 id="ic-h" style={{ fontSize: 32 }}>
                  {isNow ? "In class today" : "Next class"}: {mod?.short}
                </h2>
                <p className="muted">{today.title}. Your teacher leads the lesson; practice opens near the end of class.</p>
                {lesson && !isOpen && (
                  <Notice tone="quiet" title="Your teacher will open practice soon">
                    Stay with the class discussion. This button turns on when practice opens.
                  </Notice>
                )}
                {lesson && (
                  <div className="row row--wrap">
                    {isOpen ? (
                      <Link className="btn btn--primary btn--lg" href={`/dashboard/student/lessons/${lesson.id}`}>
                        <Icon name="play" />
                        Start practice
                      </Link>
                    ) : (
                      <span className="btn btn--primary btn--lg is-disabled" aria-disabled="true">
                        <Icon name="play" />
                        Start practice
                      </span>
                    )}
                  </div>
                )}
                {lesson && (
                  <div className="proto-note">
                    <b>Demo</b>
                    <span>Practice state</span>
                    <div className="segmented" role="group">
                      <button type="button" aria-pressed={!isOpen} onClick={() => openLesson(lesson.id, false)}>
                        Waiting for teacher
                      </button>
                      <button type="button" aria-pressed={isOpen} onClick={() => openLesson(lesson.id, true)}>
                        Open
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          )}
          <section className="card" aria-labelledby="due-h">
            <div className="card__head">
              <h2 id="due-h">Due</h2>
            </div>
            <ul className="list list--padded">
              {lesson && (
                <li>
                  <Icon name="assess" />
                  <div style={{ flex: 1 }}>
                    <Link className="list__main" href={`/dashboard/student/lessons/${lesson.id}`}>
                      Exit ticket · Lesson {lessonCode(lesson)}
                    </Link>
                    <div className="small muted">{lesson.levels.mover.check.length} questions · end of class {isNow ? "today" : fmtDate(today!.date, { weekday: "long" })}</div>
                  </div>
                  <StatusPill kind="info">{isNow ? "Today" : fmtDate(today!.date, { month: "short", day: "numeric" })}</StatusPill>
                </li>
              )}
              {upcoming.map((d) => (
                <li key={d.date}>
                  <Icon name="calendar" />
                  <div style={{ flex: 1 }}>
                    {d.lesson ? (
                      <Link className="list__main" href={`/dashboard/student/lessons/${d.lesson}`}>
                        {d.title}
                      </Link>
                    ) : (
                      <strong className="list__main">{d.title}</strong>
                    )}
                    <div className="small muted">{[dayLessonLabel(d), fmtDate(d.date, { month: "short", day: "numeric" })].filter(Boolean).join(" · ")}</div>
                  </div>
                  <span className="hint">{fmtDate(d.date, { weekday: "short" })}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="col">
          <Link className="card card-link" href="/dashboard/student/stack">
            <div className="card__body" style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
              <StackMeter total={CORE_IDS.length} done={coreDone} current={coreDone} partial={40} />
              <div className="stack-y" style={{ gap: 6 }}>
                <span className="eyebrow">My Stack</span>
                <span className="num" style={{ fontSize: 32, lineHeight: 1 }}>
                  {coreDone}
                  <span className="muted" style={{ fontSize: 20 }}> of {CORE_IDS.length}</span>
                </span>
                <span className="small muted">Banking and Budgeting lessons stacked</span>
              </div>
            </div>
          </Link>
          <Link className="card card-link" href="/dashboard/student/get-hired">
            <div className="card__body stack-y" style={{ gap: 10 }}>
              <span className="eyebrow">Self-paced · On your own time</span>
              <strong style={{ fontSize: 18 }}>Get Hired: The Teen Job Playbook</strong>
              <Meter pct={(ghDone / gh.length) * 100} color="var(--brand-blue)" label="Get Hired progress" />
              <span className="small muted">
                <span className="num">{ghDone}</span> of {gh.length} units{nextGh ? ` · next: ${nextGh.title}` : ""}
              </span>
            </div>
          </Link>
          <Link className="card card-link" href="/dashboard/student/tools">
            <div className="card__body row" style={{ gap: 14 }}>
              <Icon name="calc" />
              <div>
                <strong>Split your paycheck</strong>
                <div className="small muted">Try Stack First with your own numbers</div>
              </div>
            </div>
          </Link>
        </aside>
      </div>
    </>
  );
}
