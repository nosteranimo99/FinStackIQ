"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { Notice, StatusPill } from "@/components/dash/ui";
import {
  CLASSES,
  CORE_MODULES,
  TODAY,
  TOTAL_DAYS,
  buildCalendar,
  dayLessonLabel,
  fmtDate,
  iso,
  moduleById,
  parseISO,
  type CalDay,
  type ModuleId,
} from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

export default function CalendarPage() {
  const skips = useDash((s) => s.skips);
  const toggleSkip = useDash((s) => s.toggleSkip);
  const classId = useDash((s) => s.classId);
  const cls = CLASSES.find((c) => c.id === classId) ?? CLASSES[0];
  const [skipMode, setSkipMode] = useState(false);
  const [filter, setFilter] = useState<ModuleId | "">("");

  const cal = useMemo(() => buildCalendar(skips), [skips]);
  const byDate = useMemo(() => new Map(cal.map((d) => [d.date, d])), [cal]);
  const first = parseISO(cal[0].date);
  const last = parseISO(cal[cal.length - 1].date);
  const today = byDate.get(TODAY);
  const taught = cal.filter((d) => d.day && d.date < TODAY).length;

  // Week rows from the Monday of the first week to the Friday of the last.
  const weeks: { label: string; days: string[] }[] = [];
  const d = new Date(first);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  let wk = 1;
  while (d <= last) {
    const days = Array.from({ length: 5 }, (_, i) => {
      const x = new Date(d);
      x.setDate(d.getDate() + i);
      return iso(x);
    });
    weeks.push({ label: `Wk ${wk++}`, days });
    d.setDate(d.getDate() + 7);
  }

  const cell = (key: string) => {
    const day: CalDay | undefined = byDate.get(key);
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
    const dim = filter && day.module !== filter;
    const cn = `cal__cell${isToday ? " is-today" : past ? " is-taught" : ""}${dim ? " is-dim" : ""}`;
    const inner = (
      <>
        <span className="cal__date">
          <span>{fmtDate(key)}</span>
          {isToday ? (
            <StatusPill kind="info">Today</StatusPill>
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
    const style = { "--c": m?.color } as React.CSSProperties;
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
          <span className="eyebrow">{cls.name} · Banking and Budgeting</span>
          <h1 className="page-title">Course calendar</h1>
          <p className="page-lede">
            {TOTAL_DAYS} school days, {fmtDate(cal[0].date)} to {fmtDate(cal[cal.length - 1].date)}. Skip a date and the rest of
            the course moves one school day later. Holidays are already blocked out. Get Hired runs separately, outside the calendar.
          </p>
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
        <label className="row" style={{ gap: 8 }}>
          <span className="small" style={{ fontWeight: 600 }}>
            Module
          </span>
          <select className="input" style={{ width: 300, minHeight: 40 }} value={filter} onChange={(e) => setFilter(e.target.value as ModuleId | "")}>
            <option value="">All modules</option>
            {CORE_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.n}. {m.title}
              </option>
            ))}
          </select>
        </label>
        <span className="spacer" />
        <span className="row small muted" style={{ gap: 16 }}>
          {CORE_MODULES.map((m) => (
            <span key={m.id} className="row" style={{ gap: 6 }}>
              <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
              {m.short}
            </span>
          ))}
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
        <div className="cal__head">Week</div>
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((x) => (
          <div key={x} className="cal__head">
            {x}
          </div>
        ))}
        {weeks.map((w) => (
          <Row key={w.days[0]} label={w.label} first={w.days[0]}>
            {w.days.map(cell)}
          </Row>
        ))}
      </div>
    </>
  );
}

function Row({ label, first, children }: { label: string; first: string; children: React.ReactNode }) {
  return (
    <>
      <div className="cal__week">
        {label}
        <br />
        {fmtDate(first)}
      </div>
      {children}
    </>
  );
}
