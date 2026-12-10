"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { SegmentBar, StatusPill, VideoPlayer } from "@/components/dash/ui";
import {
  LESSON_STANDARDS,
  LEVELS,
  PREP,
  PROMPTS,
  SIM_NAME,
  SOURCES,
  TOTAL_DAYS,
  VIDEOS,
  buildCalendar,
  lessonById,
  lessonCode,
  moduleById,
  type LevelId,
} from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";
import { lessonStats } from "@/lib/dash/stats";

const strip = (h: string) => h.replace(/<[^>]+>/g, "");

export function PrepClient({ id }: { id: string }) {
  const l = lessonById(id)!;
  const m = moduleById(l.pw);
  const skips = useDash((s) => s.skips);
  const teach = useDash((s) => s.teachMins[id] ?? 20);
  const setTeach = useDash((s) => s.setTeach);
  const opened = useDash((s) => !!s.opened[id]);
  const openLesson = useDash((s) => s.openLesson);
  const prepped = useDash((s) => s.prepped);
  const togglePrepped = useDash((s) => s.togglePrepped);
  const [level, setLevel] = useState<LevelId>("mover");
  const day = useMemo(() => buildCalendar(skips).find((d) => d.lesson === id), [skips, id]);
  const stats = lessonStats(id);
  const std = LESSON_STANDARDS[id];
  const prompts = PROMPTS.filter((p) => p.lesson === id);
  const lv = l.levels[level];
  const prep = PREP[id];

  const materials = [
    { key: "slides", icon: "slides", label: "Slides", meta: `${8 + l.explain.length * 2}`, body: l.explain.map(strip) },
    {
      key: "handout",
      icon: "doc",
      label: `${l.team.solo ? "Solo" : "Team"} challenge handout: ${l.team.title}`,
      meta: l.team.time,
      body: [l.team.scenario, l.team.problem, ...l.team.steps, l.team.deliverable ? `Deliverable: ${l.team.deliverable}` : ""].filter(Boolean),
    },
    { key: "sim", icon: "calc", label: SIM_NAME[l.sim] ?? "Online practice", meta: "Online", body: ["Students practice on their own device during the online practice segment. Three levels: Money Starter, Money Mover and Money Master."] },
    { key: "video", icon: "video", label: `Student video: ${l.video.title}`, meta: VIDEOS[id]?.dur ?? l.video.dur, body: [l.video.desc] },
    { key: "exit", icon: "assess", label: "Exit ticket", meta: `${lv.check.length} questions`, body: lv.check.map((c) => c.q) },
  ];

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <nav className="breadcrumb">
            <Link href="/dashboard/teacher/calendar">Calendar</Link>
            <Icon name="chevron" size={14} />
            <span>{day?.day ? `Day ${day.day}` : `Lesson ${lessonCode(l)}`}</span>
          </nav>
          <span className="lesson-card__course">
            <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
            {day?.day ? `Day ${day.day} of ${TOTAL_DAYS} · ` : ""}
            {m.title} · Lesson {lessonCode(l)}
          </span>
          <h1 className="page-title">{l.title}</h1>
          <ul className="checklist" style={{ marginTop: 4 }}>
            {l.objectives.map((o) => (
              <li key={o}>
                <Icon name="check" size={18} />
                <span>{o}.</span>
              </li>
            ))}
          </ul>
          <div className="row row--wrap">
            {std?.ca.map((c) => (
              <span key={c} className="tag" title={c}>
                CA EC 51284.5 {c.split(" ")[0]}
              </span>
            ))}
            {std?.ns.map((c) => (
              <span key={c} className="tag">
                National Standards · {c}
              </span>
            ))}
            <span className="tag">
              <Icon name="clock" size={14} />
              {l.mins} min
            </span>
          </div>
        </div>
        <div className="page-actions">
          <Link className="btn btn--secondary" href={`/dashboard/student/lessons/${id}`}>
            <Icon name="me" />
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
          <VideoPlayer media={prep} title={`3-minute teacher prep · Lesson ${lessonCode(l)}`} transcript={prep?.transcript} />

          <section className="card" aria-labelledby="tp-h">
            <div className="card__head">
              <h2 id="tp-h">Talking points</h2>
              <span className="hint">Teach · {teach} min</span>
            </div>
            <div className="card__body">
              <ol className="ordered explain">
                {l.explain.map((e, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: e }} />
                ))}
              </ol>
            </div>
          </section>

          <section className="card" aria-labelledby="lv-h">
            <div className="card__head">
              <h2 id="lv-h">Practice and answer key</h2>
              <div className="segmented" role="group" aria-label="Level">
                {LEVELS.map(([lid, name]) => (
                  <button key={lid} type="button" aria-pressed={level === lid} onClick={() => setLevel(lid)}>
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="card__body stack-y" style={{ gap: 16 }}>
              <p className="small muted">
                <strong>Support:</strong> {lv.support}
              </p>
              <div className="stack-y" style={{ gap: 8 }}>
                <span className="eyebrow">Decision</span>
                <p>{lv.decision.setup}</p>
                <ul className="list">
                  {lv.decision.opts.map((o, i) => (
                    <li key={i} style={{ alignItems: "flex-start" }}>
                      {o.best ? <StatusPill kind="pass">Best</StatusPill> : <StatusPill kind="locked">Try again</StatusPill>}
                      <div style={{ flex: 1 }}>
                        <strong style={{ fontWeight: 600 }}>{o.t}</strong>
                        <div className="small muted">{o.r}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="stack-y" style={{ gap: 8 }}>
                <span className="eyebrow">Knowledge check</span>
                <ol className="ordered">
                  {lv.check.map((c) => (
                    <li key={c.q}>
                      <strong>{c.q}</strong> {c.o[c.a]}. <span className="muted">{c.why}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </div>

        <aside className="col">
          <section className="card" aria-labelledby="seg-h">
            <div className="card__head">
              <h2 id="seg-h">Segment plan</h2>
              <span className="num hint">60 min</span>
            </div>
            <div className="card__body stack-y" style={{ gap: 16 }}>
              <SegmentBar teach={teach} />
              <div className="field">
                <label htmlFor="balance">Teaching vs. computer time</label>
                <input
                  type="range"
                  id="balance"
                  min={10}
                  max={30}
                  step={5}
                  value={teach}
                  onChange={(e) => setTeach(id, Number(e.target.value))}
                  aria-valuetext={`Teach ${teach} minutes, online practice ${35 - teach} minutes`}
                />
                <div className="row small muted" style={{ justifyContent: "space-between" }}>
                  <span>More teaching</span>
                  <span className="num">
                    Teach {teach} · Practice {35 - teach}
                  </span>
                  <span>More practice</span>
                </div>
              </div>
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
                    <input
                      type="checkbox"
                      aria-label={`Prepped: ${x.label}`}
                      checked={!!prepped[`${id}:${x.key}`]}
                      onChange={() => togglePrepped(`${id}:${x.key}`)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </summary>
                  <div className="mat__body">
                    {x.body.map((b, i) => (
                      <p key={i}>{b}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {SOURCES[id] && (
            <section className="card" aria-labelledby="src-h">
              <div className="card__head">
                <h2 id="src-h">Real-world sources</h2>
              </div>
              <ul className="list list--padded">
                {SOURCES[id].map((s) => (
                  <li key={s.u} style={{ alignItems: "flex-start" }}>
                    <Icon name="link" />
                    <div style={{ flex: 1 }}>
                      <a href={s.u} target="_blank" rel="noreferrer" className="list__main">
                        {s.t}
                      </a>
                      <div className="small muted">
                        {s.d} · For {s.who.toLowerCase()}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="card" aria-labelledby="dp-h">
            <div className="card__head">
              <h2 id="dp-h">Discussion prompts</h2>
            </div>
            <div className="card__body stack-y" style={{ gap: 16 }}>
              {prompts.map((p) => (
                <div key={p.text} className="stack-y" style={{ gap: 4 }}>
                  <span className="eyebrow">{p.type}</span>
                  <p>{p.text}</p>
                </div>
              ))}
              {(l.team.reflect ?? []).map((r) => (
                <div key={r} className="stack-y" style={{ gap: 4 }}>
                  <span className="eyebrow">Debrief</span>
                  <p>{r}</p>
                </div>
              ))}
              <div className="stack-y" style={{ gap: 4 }}>
                <span className="eyebrow">Exit reflection</span>
                <p>{l.reflection}</p>
              </div>
            </div>
          </section>

          <section className="card card--tint-blue" aria-labelledby="tt-h">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">{l.team.solo ? "Solo" : "Team"} task · {l.team.time}</span>
              <h3 id="tt-h" style={{ fontSize: 20 }}>
                {l.team.title}
              </h3>
              <p className="small">{l.team.problem}</p>
              {l.team.criteria && (
                <ul className="checklist small">
                  {l.team.criteria.map((c) => (
                    <li key={c}>
                      <Icon name="check" size={16} />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="card">
            <div className="card__body stack-y" style={{ gap: 6 }}>
              <span className="eyebrow">Class results so far</span>
              <span className="num" style={{ fontSize: 28 }}>
                {stats.avg != null ? `${stats.avg}%` : "–"}
              </span>
              <span className="small muted">
                {stats.done} students finished · {stats.below} below 70%
              </span>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
