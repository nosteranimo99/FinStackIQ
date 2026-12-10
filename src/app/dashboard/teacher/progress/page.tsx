"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { Meter, StatusPill, initials } from "@/components/dash/ui";
import { MODULES, ROSTER, levelName, lessonById, lessonCode, type RosterStudent } from "@/lib/dash/content";
import { STATUS, lowLessons, moduleStats, studentModulePct, testAverages } from "@/lib/dash/stats";

type Filter = "all" | RosterStudent["status"];

export default function ProgressPage() {
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);
  const rows = useMemo(
    () => ROSTER.filter((s) => (f === "all" || s.status === f) && s.name.toLowerCase().includes(q.toLowerCase())),
    [q, f],
  );
  const onTrack = ROSTER.filter((s) => s.status === "ok" || s.status === "ahead").length;
  const support = ROSTER.length - onTrack;
  const pre = Math.round((testAverages("banking").pre + testAverages("budgeting").pre) / 2);
  const post = Math.round(((testAverages("banking").post ?? 0) + (testAverages("budgeting").post ?? 0)) / 2);
  const sel = ROSTER.find((s) => s.id === open);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Period 2 · Personal Finance · {ROSTER.length} students</span>
          <h1 className="page-title">Progress</h1>
          <p className="page-lede">Pass mark is 70% on a knowledge check. Students below it are flagged for support.</p>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Pre-test avg</span>
          <span className="stat-tile__value">{pre}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Post-test avg</span>
          <span className="stat-tile__value">{post}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Growth</span>
          <span className="stat-tile__value">
            +{post - pre}
            <span className="delta-chip">pts</span>
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">On track</span>
          <span className="stat-tile__value">{onTrack}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Need support</span>
          <span className="stat-tile__value">{support}</span>
        </div>
      </div>

      <section className="card" aria-labelledby="g-h">
        <div className="card__head">
          <h2 id="g-h">Growth by module</h2>
          <div className="chart-legend">
            <span>
              <i style={{ background: "var(--line-2)" }} />
              Pre-test
            </span>
            <span>
              <i style={{ background: "var(--brand-blue)" }} />
              Post-test
            </span>
          </div>
        </div>
        <div className="card__body stack-y" style={{ gap: 20 }}>
          {MODULES.map((m) => {
            const t = testAverages(m.id);
            const s = moduleStats(m.id);
            return (
              <div key={m.id} className="stack-y" style={{ gap: 8 }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <strong style={{ fontWeight: 600 }}>{m.title}</strong>
                  <span className="small muted">
                    {t.post ? (
                      <>
                        <span className="num">{t.pre}%</span> → <span className="num">{t.post}%</span> ·{" "}
                      </>
                    ) : (
                      <>
                        Pre-test <span className="num">{t.pre}%</span> · post-test after the mock interview ·{" "}
                      </>
                    )}
                    {s.finished} of {s.n} finished
                  </span>
                </div>
                <div className="stack-y" style={{ gap: 4 }}>
                  <Meter pct={t.pre} color="var(--line-2)" label={`${m.title} pre-test average`} />
                  <Meter pct={t.post ?? 0} color="var(--brand-blue)" label={`${m.title} post-test average`} />
                  <Meter pct={s.completion} color={m.color} label={`${m.title} lessons complete`} />
                </div>
              </div>
            );
          })}
          <p className="chart-summary small muted">
            Bars, top to bottom: pre-test, post-test, and share of lessons the class has finished.
          </p>
        </div>
      </section>

      <section className="stack-y" style={{ gap: 12 }} aria-labelledby="t-h">
        <div className="section-head" style={{ margin: 0 }}>
          <h2 id="t-h">Students</h2>
        </div>
        <div className="table-wrap">
          <div className="table-toolbar">
            <label className="input-icon" style={{ flex: "0 1 280px" }}>
              <span className="visually-hidden">Filter students</span>
              <Icon name="search" />
              <input className="input" type="search" placeholder="Filter students" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <div className="segmented" role="group" aria-label="Status">
              {(["all", "ok", "ahead", "support", "new"] as Filter[]).map((k) => (
                <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
                  {k === "all" ? "All" : STATUS[k].label}
                </button>
              ))}
            </div>
            <span className="spacer" />
            <span className="small muted">{rows.length} shown</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                {MODULES.map((m) => (
                  <th key={m.id}>{m.short}</th>
                ))}
                <th className="is-num">Check avg</th>
                <th>Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id} data-href onClick={() => setOpen(s.id)}>
                  <td>
                    <button className="person link-btn" type="button" style={{ color: "var(--ink)" }} onClick={() => setOpen(s.id)}>
                      <span className="avatar avatar--sm">{initials(s.name)}</span>
                      {s.name}
                    </button>
                  </td>
                  {MODULES.map((m) => {
                    const p = studentModulePct(s, m.id);
                    return (
                      <td key={m.id} style={{ minWidth: 130 }}>
                        <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
                          <Meter pct={p} color={m.color} label={`${s.name} ${m.short}`} />
                          <span className="num small">{p}%</span>
                        </div>
                      </td>
                    );
                  })}
                  <td className="is-num">{s.avg != null ? `${s.avg}%` : "–"}</td>
                  <td>{levelName(s.level)}</td>
                  <td>
                    <StatusPill kind={STATUS[s.status].pill}>{STATUS[s.status].label}</StatusPill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {sel && (
        <>
          <div className="scrim" onClick={() => setOpen(null)} />
          <aside className="drawer" aria-label={`${sel.name} profile`} style={{ display: "flex" }}>
            <div className="drawer__head">
              <div className="person">
                <span className="avatar">{initials(sel.name)}</span>
                <div>
                  <strong>{sel.name}</strong>
                  <div className="small muted">
                    {levelName(sel.level)} · active {sel.last}d ago · {sel.mins} min in lessons
                  </div>
                </div>
              </div>
              <button className="icon-btn" type="button" aria-label="Close" onClick={() => setOpen(null)}>
                ✕
              </button>
            </div>
            <div className="drawer__body stack-y" style={{ gap: 20 }}>
              {MODULES.map((m) => (
                <div key={m.id} className="stack-y" style={{ gap: 6 }}>
                  <span className="eyebrow">{m.title}</span>
                  <Meter pct={studentModulePct(sel, m.id)} color={m.color} label={m.title} />
                </div>
              ))}
              <div className="stack-y" style={{ gap: 6 }}>
                <span className="eyebrow">Lesson scores</span>
                <ul className="list">
                  {Object.entries(sel.scores).map(([id, v]) => {
                    const l = lessonById(id)!;
                    return (
                      <li key={id}>
                        <span className="num muted" style={{ width: 32 }}>
                          {lessonCode(l)}
                        </span>
                        <span style={{ flex: 1 }}>{l.title}</span>
                        <span className="num" style={{ color: v < 70 ? "var(--reteach-ink)" : undefined }}>
                          {v}%
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="notice">
                <Icon name="info" />
                <div>
                  <strong>Recommended next step</strong>
                  {sel.status === "new"
                    ? "Send a welcome nudge and start Lesson 1.1 on Money Starter."
                    : lowLessons(sel).length
                      ? `Reteach “${lessonById(lowLessons(sel)[0])!.title}” on Money Starter before moving on.`
                      : (sel.avg ?? 0) >= 88 && sel.level !== "master"
                        ? "Ready for more challenge: recommend Money Master."
                        : "Keep going: next lesson on the same level."}
                </div>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
