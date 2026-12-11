"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Vocab } from "@/components/dash/Vocab";
import { Meter, StatusPill } from "@/components/dash/ui";
import {
  CORE_MODULES as MODULES,
  PATHWAYS,
  VIDEOS,
  lessonCode,
  lessonsIn,
} from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

export default function MyStack() {
  const results = useDash((s) => s.results);
  const tests = useDash((s) => s.tests);
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Personal finance · 13 modules</span>
          <h1 className="page-title">My Stack</h1>
          <p className="page-lede">
            One block per lesson. Banking and Budgeting are open now; the other
            11 modules unlock as your class reaches them.
          </p>
        </div>
      </header>
      <div className="layout-60">
        <div className="col" style={{ gap: 28 }}>
          {MODULES.map((m) => {
            const ls = lessonsIn(m.id);
            const done = ls.filter((l) => results[l.id]?.done).length;
            const firstOpen = ls.find((l) => !results[l.id]?.done)?.id;
            return (
              <section
                key={m.id}
                className="stack-y"
                style={{ gap: 10 }}
                aria-labelledby={`s-${m.id}`}
              >
                <div className="stack-y" style={{ gap: 8 }}>
                  <div
                    className="row"
                    style={{ justifyContent: "space-between" }}
                  >
                    <h2 id={`s-${m.id}`} style={{ fontSize: 22 }}>
                      {m.n}. {m.title}
                    </h2>
                    <span className="num small">
                      {done}/{ls.length}
                    </span>
                  </div>
                  <Meter
                    pct={(done / ls.length) * 100}
                    color={m.color}
                    label={`${m.title} progress`}
                    lg
                  />
                </div>
                <div className="stack-y" style={{ gap: 4 }}>
                  {ls.map((l) => {
                    const r = results[l.id];
                    const cur = l.id === firstOpen;
                    return (
                      <div key={l.id}>
                        <Link
                          href={`/dashboard/student/lessons/${l.id}`}
                          className={`course-block${r?.done ? " is-done" : cur ? " is-current" : ""}`}
                          style={{ "--c": m.color } as React.CSSProperties}
                        >
                          <span className="course-block__n">
                            {lessonCode(l)}
                          </span>
                          <span className="stack-y" style={{ gap: 2 }}>
                            <span className="course-block__title">
                              {l.title}
                            </span>
                            <span className="course-block__meta">
                              {r?.done
                                ? `Done · ${r.score ?? "–"}%`
                                : `Video ${VIDEOS[l.id]?.dur ?? ""}`}
                            </span>
                          </span>
                          <span className="course-block__end">
                            {r?.done ? (
                              <span className="check-badge">
                                <Icon name="check" size={14} />
                                Done
                              </span>
                            ) : cur ? (
                              <StatusPill kind="info">Up next</StatusPill>
                            ) : (
                              <span className="hint">Coming up</span>
                            )}
                          </span>
                        </Link>
                        <div style={{ padding: "0 16px 8px 56px" }}>
                          <Vocab lessonId={l.id} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
          <section
            className="stack-y"
            style={{ gap: 10 }}
            aria-labelledby="s-locked"
          >
            <h2 id="s-locked" style={{ fontSize: 22 }}>
              Coming up
            </h2>
            <div className="stack-y" style={{ gap: 4 }}>
              {PATHWAYS.filter((p) => p.n > 2).map((p) => (
                <div
                  key={p.id}
                  className="course-block is-locked"
                  aria-disabled="true"
                >
                  <span className="course-block__n">
                    {String(p.n).padStart(2, "0")}
                  </span>
                  <span className="stack-y" style={{ gap: 2 }}>
                    <span className="course-block__title">{p.title}</span>
                    <span className="course-block__meta">{p.desc}</span>
                  </span>
                  <span className="course-block__end">
                    <span className="status-pill status-pill--locked">
                      Locked
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <aside className="col">
          {MODULES.filter((m) => tests[`${m.id}:pre`] != null).map((m) => {
            const pre = tests[`${m.id}:pre`]!;
            const post = tests[`${m.id}:post`];
            return (
              <section key={m.id} className="card">
                <div className="card__body stack-y" style={{ gap: 10 }}>
                  <span className="eyebrow">Growth · {m.short}</span>
                  <div
                    className="row"
                    style={{ gap: 12, alignItems: "baseline" }}
                  >
                    <span
                      className="num"
                      style={{ fontSize: 32, color: "var(--ink-2)" }}
                    >
                      {pre}%
                    </span>
                    <span aria-hidden="true">→</span>
                    <span className="num" style={{ fontSize: 44 }}>
                      {post != null ? `${post}%` : "–"}
                    </span>
                  </div>
                  <span className="small muted">
                    Pre-test {pre}%
                    {post != null
                      ? ` → post-test ${post}%. That’s +${post - pre} points.`
                      : ". Post-test after the last lesson."}
                  </span>
                </div>
              </section>
            );
          })}
          <Link className="card card-link" href="/dashboard/student/me">
            <div className="card__body row" style={{ gap: 14 }}>
              <span
                className="badge-mark"
                style={{
                  width: 40,
                  height: 40,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 8,
                  background: "var(--tint-purple)",
                  color: "var(--brand-purple)",
                }}
              >
                <Icon name="award" />
              </span>
              <div>
                <strong>Badges and credentials</strong>
                <div className="small muted">
                  Bank Smart earned · Budget Builder next
                </div>
              </div>
            </div>
          </Link>
        </aside>
      </div>
    </>
  );
}
