"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Meter } from "@/components/dash/ui";
import { MODULES, PREP, lessonCode, lessonsIn } from "@/lib/dash/content";
import { lessonStats, moduleStats } from "@/lib/dash/stats";

export default function CoursePage() {
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Course map</span>
          <h1 className="page-title">Banking, Budgeting and Get Hired</h1>
          <p className="page-lede">
            Every 60-minute lesson is ready to teach: a 3-minute prep video, talking points, a student video, a team challenge,
            online practice on three levels and an exit ticket.
          </p>
        </div>
      </header>
      {MODULES.map((m) => {
        const s = moduleStats(m.id);
        return (
          <section key={m.id} className="card" aria-labelledby={`m-${m.id}`}>
            <div className="card__head" style={{ borderLeft: `4px solid ${m.color}` }}>
              <div className="stack-y" style={{ gap: 4 }}>
                <span className="eyebrow">{m.id === "internships" ? "Bonus class · ages 16+" : `Module ${m.n}`}</span>
                <h2 id={`m-${m.id}`}>{m.title}</h2>
                <span className="small muted">{m.blurb}</span>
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
                  <li key={l.id}>
                    <span className="num muted" style={{ width: 36 }}>
                      {lessonCode(l)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <Link className="list__main" href={`/dashboard/teacher/lessons/${l.id}`}>
                        {l.title}
                      </Link>
                      <div className="small muted">
                        {l.mins} min · prep video {PREP[l.id]?.dur ?? "–"} · {l.objectives.length} objectives
                      </div>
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
    </>
  );
}
