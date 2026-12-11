"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Meter } from "@/components/dash/ui";
import { Vocab } from "@/components/dash/Vocab";
import { CORE_MODULES, PATHWAYS, lessonCode, lessonsIn } from "@/lib/dash/content";
import { lessonStats, moduleStats } from "@/lib/dash/stats";

export default function CoursePage() {
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Course map</span>
          <h1 className="page-title">Banking and Budgeting</h1>
        </div>
      </header>
      {CORE_MODULES.map((m) => {
        const s = moduleStats(m.id);
        return (
          <section key={m.id} className="card" aria-labelledby={`m-${m.id}`}>
            <div className="card__head" style={{ borderLeft: `4px solid ${m.color}` }}>
              <div className="stack-y" style={{ gap: 4 }}>
                <span className="eyebrow">Module {m.n}</span>
                <h2 id={`m-${m.id}`}>{m.title}</h2>
              </div>
              <div className="stack-y" style={{ gap: 6, minWidth: 200 }}>
                <span className="small muted">
                  Class completion <span className="num">{s.completion}%</span>
                </span>
                <Meter pct={s.completion} color={m.color} label={`${m.title} completion`} />
              </div>
            </div>
            <ul className="list list--padded">
              {lessonsIn(m.id).map((l) => {
                const ls = lessonStats(l.id);
                return (
                  <li key={l.id} style={{ alignItems: "flex-start" }}>
                    <span className="num muted" style={{ width: 36 }}>
                      {lessonCode(l)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <Link className="list__main" href={`/dashboard/teacher/lessons/${l.id}`}>
                        {l.title}
                      </Link>
                      <Vocab lessonId={l.id} />
                    </div>
                    <div className="row" style={{ width: 200, gap: 8 }}>
                      <Meter pct={ls.avg ?? 0} color={m.color} label={`${l.title} class average`} />
                      <span className="num small">{ls.avg != null ? `${ls.avg}%` : "–"}</span>
                    </div>
                    <Link className="btn btn--secondary btn--sm" href={`/dashboard/teacher/lessons/${l.id}`}>
                      <Icon name="video" size={16} />
                      Prep
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <section className="card" aria-labelledby="more-h">
        <div className="card__head">
          <h2 id="more-h">Modules 3 to 13</h2>
          <span className="small muted">Coming soon</span>
        </div>
        <ul className="list list--padded">
          {PATHWAYS.filter((p) => p.n > 2).map((p) => (
            <li key={p.id}>
              <span className="num muted" style={{ width: 36 }}>
                {p.n}
              </span>
              <span style={{ flex: 1, color: "var(--ink-2)" }}>{p.title}</span>
              <span className="status-pill status-pill--locked">Locked</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
