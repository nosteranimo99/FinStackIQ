"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { Notice, StatusPill } from "@/components/dash/ui";
import {
  CLASSES,
  CORE_MODULES,
  TODAY,
  buildCalendar,
  dayLessonLabel,
  fmtDate,
  iso,
  moduleById,
  parseISO,
  type CalDay,
} from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

export default function CalendarPage() {
  const skips = useDash((s) => s.skips);
  const toggleSkip = useDash((s) => s.toggleSkip);
  const classId = useDash((s) => s.classId);
  const cls = CLASSES.find((c) => c.id === classId) ?? CLASSES[0];
  const [skipMode, setSkipMode] = useState(false);
  const [month, setMonth] = useState(TODAY.slice(0, 7));

  const cal = useMemo(() => buildCalendar(skips), [skips]);
  const byDate = useMemo(() => new Map(cal.map((d) => [d.date, d])), [cal]);
  const months = [...new Set(cal.map((c) => c.date.slice(0, 7)))];
  const inMonth = cal.filter((c) => c.date.startsWith(month));
  const first = parseISO(inMonth[0]?.date ?? cal[0].date);
  const last = parseISO(inMonth[inMonth.length - 1]?.date ?? cal[0].date);
  const today = byDate.get(TODAY);
  const taught = cal.filter((d) => d.day && d.date < TODAY).length;

  // Week rows from the Monday of the first week to the Friday of the last.
  const weeks: { label: string; days: string[] }[] = [];
  const d = new Date(first);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  let wk = 1;
  while (iso(d) <= iso(last)) {
    const days = Array.from({ length: 5 }, (_, i) => {
      const x = new Date(d);
      x.setDate(d.getDate() + i);
      return iso(x);
    });
    weeks.push({ label: `Wk ${wk++}`, days });
    d.setDate(d.getDate() + 7);
  }

  const cell = (key: string) => {
    const day: CalDay | undefined = key.startsWith(month) ? byDate.get(key) : undefined;
    if (!day) return <div key={key} className="cal__cell" aria-hidden="true" />;
    if (day.kind === "noschool") {
      const removable = !!skips[key];
      return (
        <div key={key} className="cal__cell is-skip">
          <span className="cal__date">
            <span>{fmtDate(key)}</span>
            {removable && (
              <button className="link-btn small" type="button" onClick={() => toggleSkip(key)}>
                Undo
              </button>
            )}
          </span>
          <span>{day.title}</span>
        </div>
      );
    }
    const isToday = key === TODAY;
    const past = key < TODAY;
    const m = day.module ? moduleById(day.module) : undefined;
    const locked = !day.module;
    const cn = `cal__cell${isToday ? " is-today" : past ? " is-taught" : ""}${locked ? " is-locked" : ""}`;
    const inner = (
      <>
        <span className="cal__date">
          <span>{fmtDate(key)}</span>
          {isToday ? (
            <StatusPill kind="info">Today</StatusPill>
          ) : locked ? (
            <Icon name="lock" size={13} />
          ) : past ? (
            <span className="cal__check">
              <Icon name="check" size={14} />
            </span>
          ) : null}
        </span>
        <span className="cal__lesson stack-y" style={{ gap: 4 }}>
          {dayLessonLabel(day) && <span className="cal__day">{dayLessonLabel(day)}</span>}
          <span className="cal__title">{day.title}</span>
        </span>
      </>
    );
    const style = { "--c": m?.color ?? "var(--line-2)" } as React.CSSProperties;
    if (skipMode && !past && !isToday)
      return (
        <button
          key={key}
          type="button"
          className={cn}
          style={{ ...style, textAlign: "left", font: "inherit", background: "var(--surface)", border: 0, borderLeft: "1px solid var(--line)", borderBottom: "1px solid var(--line)", cursor: "crosshair" }}
          onClick={() => {
            toggleSkip(key, "No school");
            setSkipMode(false);
          }}
        >
          {inner}
        </button>
      );
    return day.lesson ? (
      <Link key={key} className={cn} href={`/dashboard/teacher/lessons/${day.lesson}`} style={style}>
        {inner}
      </Link>
    ) : (
      <div key={key} className={cn} style={style}>
        {inner}
      </div>
    );
  };

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">{cls.name}</span>
          <h1 className="page-title">Course calendar</h1>
        </div>
        <div className="page-actions">
          <button className="btn btn--secondary" type="button" aria-pressed={skipMode} onClick={() => setSkipMode((v) => !v)}>
            <Icon name="calendar" />
            {skipMode ? "Cancel skip" : "Skip date"}
          </button>
          {today?.lesson && (
            <Link className="btn btn--primary" href={`/dashboard/teacher/lessons/${today.lesson}`}>
              Prep {dayLessonLabel(today)}
            </Link>
          )}
        </div>
      </header>

      <div className="row row--wrap" style={{ gap: 16 }}>
        <div className="month-tabs" role="tablist" aria-label="Month">
          {months.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={k === month} className={`month-tab${k === month ? " is-on" : ""}`} onClick={() => setMonth(k)}>
              {fmtDate(k + "-01", { month: "long" })}
              {k.slice(0, 4) !== TODAY.slice(0, 4) && ` ${k.slice(0, 4)}`}
            </button>
          ))}
        </div>
        <span className="spacer" />
        <span className="row small muted" style={{ gap: 16 }}>
          {CORE_MODULES.map((m) => (
            <span key={m.id} className="row" style={{ gap: 6 }}>
              <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
              {m.short}
            </span>
          ))}
          <span className="row" style={{ gap: 6 }}>
            <Icon name="lock" size={14} />
            Modules 3–13
          </span>
          <span className="row" style={{ gap: 6 }}>
            <Icon name="check" size={14} />
            Taught ({taught})
          </span>
          <span className="row" style={{ gap: 6 }}>
            <i style={{ width: 14, height: 14, border: "2px solid var(--brand-blue)", borderRadius: 3, display: "block" }} />
            Today
          </span>
        </span>
      </div>

      {skipMode && (
        <Notice title="Skip mode is on" tone="amber">
          Select an upcoming day to mark it as no school. Lessons after it move one school day later.
        </Notice>
      )}

      <div className={`cal${skipMode ? " is-skip-mode" : ""}`} role="grid" aria-label="Course calendar">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((x) => (
          <div key={x} className="cal__head">
            {x}
          </div>
        ))}
        {weeks.map((w) => (
          <Fragment key={w.days[0]}>{w.days.map(cell)}</Fragment>
        ))}
      </div>
    </>
  );
}
