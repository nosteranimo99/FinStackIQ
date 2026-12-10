"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { StatusPill, VideoPlayer } from "@/components/dash/ui";
import { LEVELS, PREP, PROMPTS, SIM_NAME, SOURCES, VIDEOS, buildCalendar, lessonById, lessonCode, moduleById, type LevelId } from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";
import { lessonStats } from "@/lib/dash/stats";

const strip = (h: string) => h.replace(/<[^>]+>/g, "");

export function PrepClient({ id }: { id: string }) {
  const l = lessonById(id)!;
  const m = moduleById(l.pw);
  const skips = useDash((s) => s.skips);
  const opened = useDash((s) => !!s.opened[id]);
  const openLesson = useDash((s) => s.openLesson);
  const [level, setLevel] = useState<LevelId>("mover");
  const day = useMemo(() => buildCalendar(skips).find((d) => d.lesson === id), [skips, id]);
  const stats = lessonStats(id);
  const prompts = PROMPTS.filter((p) => p.lesson === id);
  const lv = l.levels[level];
  const prep = PREP[id];
  const back = l.pw === "internships" ? { href: "/dashboard/teacher/get-hired", label: "Get Hired" } : { href: "/dashboard/teacher/calendar", label: "Calendar" };

  const materials = [
    { key: "slides", icon: "slides", label: "Slides", meta: `${8 + l.explain.length * 2} slides`, body: l.explain.map(strip) },
    {
      key: "handout",
      icon: "doc",
      label: `${l.team.solo ? "Solo" : "Team"} challenge handout`,
      meta: l.team.time,
      body: [l.team.scenario, l.team.problem, ...l.team.steps, l.team.deliverable ? `Deliverable: ${l.team.deliverable}` : ""].filter(Boolean),
    },
    { key: "sim", icon: "calc", label: SIM_NAME[l.sim] ?? "Online practice", meta: "3 levels", body: ["Students practice on their own device near the end of class, on Money Starter, Money Mover or Money Master."] },
    { key: "video", icon: "video", label: "Student video", meta: VIDEOS[id]?.dur ?? l.video.dur, body: [`${l.video.title} ${l.video.desc}`] },
    { key: "exit", icon: "assess", label: "Exit ticket", meta: `${lv.check.length} questions`, body: lv.check.map((c) => c.q) },
  ];

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <nav className="breadcrumb">
            <Link href={back.href}>{back.label}</Link>
            <Icon name="chevron" size={14} />
            <span>{day?.day ? `Day ${day.day}` : `Lesson ${lessonCode(l)}`}</span>
          </nav>
          <span className="lesson-card__course">
            <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
            {m.title} · Lesson {lessonCode(l)}
          </span>
          <h1 className="page-title">{l.title}</h1>
        </div>
        <div className="page-actions">
          <Link className="btn btn--secondary" href={`/dashboard/student/lessons/${id}`}>
            Preview as student
          </Link>
          <button className="btn btn--primary" type="button" onClick={() => openLesson(id, !opened)}>
            <Icon name="play" />
            {opened ? "Close practice" : "Start lesson"}
          </button>
        </div>
      </header>

      <div className="layout-60">
        <div className="col">
          <VideoPlayer media={prep} title="Your 3-minute prep" transcript={prep?.transcript} />

          <section className="card" aria-labelledby="tp-h">
            <div className="card__head">
              <h2 id="tp-h">Teach it</h2>
            </div>
            <div className="card__body">
              <ol className="ordered explain">
                {l.explain.map((e, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: e }} />
                ))}
              </ol>
            </div>
          </section>

          <section className="card" aria-labelledby="dp-h">
            <div className="card__head">
              <h2 id="dp-h">Ask the class</h2>
            </div>
            <ul className="list list--padded">
              {[...prompts.map((p) => p.text), l.reflection].map((t, i) => (
                <li key={i} style={{ alignItems: "flex-start" }}>
                  <span className="num muted" style={{ width: 20 }}>
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <details className="card mat">
            <summary className="card__head" style={{ borderBottom: 0 }}>
              <h2>Answer key</h2>
              <span className="small muted">Show</span>
            </summary>
            <div className="card__body stack-y" style={{ gap: 16, borderTop: "1px solid var(--line)" }}>
              <div className="segmented" role="group" aria-label="Level" style={{ alignSelf: "flex-start" }}>
                {LEVELS.map(([lid, name]) => (
                  <button key={lid} type="button" aria-pressed={level === lid} onClick={() => setLevel(lid)}>
                    {name}
                  </button>
                ))}
              </div>
              <p>{lv.decision.setup}</p>
              <ul className="list">
                {lv.decision.opts.map((o, i) => (
                  <li key={i} style={{ alignItems: "flex-start" }}>
                    {o.best ? <StatusPill kind="pass">Best</StatusPill> : <StatusPill kind="locked">No</StatusPill>}
                    <span style={{ flex: 1 }}>{o.t}</span>
                  </li>
                ))}
              </ul>
              <ol className="ordered">
                {lv.check.map((c) => (
                  <li key={c.q}>
                    {c.q} <strong>{c.o[c.a]}</strong>
                  </li>
                ))}
              </ol>
            </div>
          </details>
        </div>

        <aside className="col">
          <section className="card" aria-labelledby="ob-h">
            <div className="card__head">
              <h2 id="ob-h">Students will</h2>
            </div>
            <div className="card__body">
              <ul className="checklist">
                {l.objectives.map((o) => (
                  <li key={o}>
                    <Icon name="check" size={18} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card" aria-labelledby="mat-h">
            <div className="card__head">
              <h2 id="mat-h">Materials</h2>
              <button className="btn btn--quiet btn--sm" type="button" onClick={() => window.print()}>
                <Icon name="printer" size={16} />
                Print
              </button>
            </div>
            <div>
              {materials.map((x) => (
                <details key={x.key} className="mat" style={{ borderBottom: "1px solid var(--line)" }}>
                  <summary className="row" style={{ padding: "14px 20px", gap: 12 }}>
                    <Icon name={x.icon} />
                    <span style={{ flex: 1 }}>{x.label}</span>
                    <span className="num hint">{x.meta}</span>
                  </summary>
                  <div className="mat__body">
                    {x.body.map((b, i) => (
                      <p key={i}>{b}</p>
                    ))}
                  </div>
                </details>
              ))}
              {(SOURCES[id] ?? []).map((s) => (
                <a key={s.u} href={s.u} target="_blank" rel="noreferrer" className="row" style={{ padding: "14px 20px", gap: 12, borderBottom: "1px solid var(--line)", color: "var(--ink)" }}>
                  <Icon name="link" />
                  <span style={{ flex: 1 }}>{s.t}</span>
                  <span className="hint">Source</span>
                </a>
              ))}
            </div>
          </section>

          <section className="card card--tint-blue" aria-labelledby="tt-h">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">
                {l.team.solo ? "Solo" : "Team"} task · {l.team.time}
              </span>
              <h3 id="tt-h" style={{ fontSize: 20 }}>
                {l.team.title}
              </h3>
              <p className="small">{l.team.problem}</p>
            </div>
          </section>

          {stats.done > 0 && (
            <section className="card">
              <div className="card__body row" style={{ justifyContent: "space-between" }}>
                <span className="small muted">Class average so far</span>
                <span className="num" style={{ fontSize: 24 }}>
                  {stats.avg}%
                </span>
              </div>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
