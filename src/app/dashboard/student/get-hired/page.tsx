"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Meter, StatusPill } from "@/components/dash/ui";
import { BONUS, VIDEOS, lessonCode, lessonsIn } from "@/lib/dash/content";
import { useResults } from "@/lib/dash/store";

const PARTS: [string, string][] = [
  ["Watch", "A short video on what you’ll learn."],
  ["Learn it", "The key ideas and five vocab words."],
  ["Practice", "Make a real decision and see what happens."],
  ["Quick check", "A few questions to lock it in."],
  ["Reflect", "Write one thing you’ll do next."],
];

export default function StudentGetHired() {
  const results = useResults();
  const ls = lessonsIn("internships");
  const done = ls.filter((l) => results[l.id]?.done).length;
  const next = ls.find((l) => !results[l.id]?.done);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Bonus class · Grades {BONUS.grades} · Self-paced</span>
          <h1 className="page-title">Get Hired: The Teen Job Playbook</h1>
        </div>
        {next && (
          <div className="page-actions">
            <Link className="btn btn--primary" href={`/dashboard/student/lessons/${next.id}`}>
              <Icon name="play" />
              {done ? "Continue" : "Start"} Unit {next.n}
            </Link>
          </div>
        )}
      </header>

      <div className="layout-60">
        <section className="card" aria-labelledby="units-h">
          <div className="card__head">
            <h2 id="units-h">Units</h2>
            <span className="small muted">
              <span className="num">{done}</span> of {ls.length} done
            </span>
          </div>
          <ul className="list list--padded">
            {ls.map((l) => {
              const r = results[l.id];
              return (
                <li key={l.id} style={{ alignItems: "flex-start" }}>
                  <span className="num muted" style={{ width: 32 }}>
                    {lessonCode(l)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link className="list__main" href={`/dashboard/student/lessons/${l.id}`}>
                      {l.title}
                    </Link>
                    <div className="small muted">{l.objectives[0]}</div>
                    <div className="small muted">Video {VIDEOS[l.id]?.dur ?? "–"} · practice · quick check</div>
                  </div>
                  {r?.done ? (
                    <span className="check-badge">
                      <Icon name="check" size={14} />
                      Done{r.score != null ? ` · ${r.score}%` : ""}
                    </span>
                  ) : l.id === next?.id ? (
                    <StatusPill kind="info">Up next</StatusPill>
                  ) : (
                    <Link className="btn btn--secondary btn--sm" href={`/dashboard/student/lessons/${l.id}`}>
                      Open
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
        <aside className="col">
          <section className="card" aria-labelledby="pg-h">
            <div className="card__head">
              <h2 id="pg-h">My progress</h2>
            </div>
            <div className="card__body stack-y" style={{ gap: 10 }}>
              <Meter pct={(done / ls.length) * 100} color="var(--brand-blue)" label="Get Hired progress" lg />
              <span className="small muted">
                <span className="num">{done}</span> of {ls.length} units{next ? ` · next: ${next.title}` : " · all done"}
              </span>
            </div>
          </section>
          <section className="card" aria-labelledby="pt-h">
            <div className="card__head">
              <h2 id="pt-h">What’s in every unit</h2>
            </div>
            <ul className="list list--padded">
              {PARTS.map(([a, d]) => (
                <li key={a} style={{ alignItems: "flex-start" }}>
                  <Icon name="check" />
                  <div>
                    <strong style={{ fontWeight: 600 }}>{a}</strong>
                    <div className="small muted">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="card card--tint-blue">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">Skills you’ll leave with</span>
              <ul className="checklist small">
                {BONUS.skills.map((k) => (
                  <li key={k}>
                    <Icon name="check" size={16} />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </aside>
      </div>

      <p className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
        Parent/Guardian supervision is required before students pursue employment opportunities.
      </p>
    </>
  );
}
