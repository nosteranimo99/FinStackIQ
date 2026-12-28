"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { Meter, StatusPill } from "@/components/dash/ui";
import { VIDEOS, lessonsIn } from "@/lib/dash/content";
import { useResults } from "@/lib/dash/store";

export default function StudentGetHired() {
  const results = useResults();
  const ls = lessonsIn("internships");
  const done = ls.filter((l) => results[l.id]?.done).length;
  const next = ls.find((l) => !results[l.id]?.done);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Bonus class · Grades 11–12 · Self-paced</span>
          <h1 className="page-title">Get Hired: The Teen Job Playbook</h1>
          <p className="page-lede">
            Work through all {ls.length} units on your own time. Each unit starts with a short video on what you’ll learn,
            then you practice, take a quick check and do a challenge on your own.
          </p>
          <div className="row" style={{ gap: 12, maxWidth: 420 }}>
            <Meter pct={(done / ls.length) * 100} color="var(--brand-blue)" label="Get Hired progress" lg />
            <span className="small muted" style={{ whiteSpace: "nowrap" }}>
              <span className="num">{done}</span> of {ls.length} units
            </span>
          </div>
        </div>
        {next && (
          <div className="page-actions">
            <Link className="btn btn--primary" href={`/dashboard/student/lessons/${next.id}`}>
              {done ? "Continue" : "Start"} Unit {next.n}
            </Link>
          </div>
        )}
      </header>

      <section aria-labelledby="units-h" className="stack-y" style={{ gap: 12 }}>
        <h2 id="units-h">Units</h2>
        <div className="unit-grid">
          {ls.map((l) => {
            const r = results[l.id];
            const v = VIDEOS[l.id];
            return (
              <Link key={l.id} className="unit-card" href={`/dashboard/student/lessons/${l.id}`}>
                <span className="unit-card__thumb" style={{ backgroundImage: v?.poster ? `url(${v.poster})` : undefined }}>
                  <span className="unit-card__play" aria-hidden>
                    ▶
                  </span>
                  {v?.dur && <span className="unit-card__dur num">{v.dur}</span>}
                </span>
                <span className="unit-card__body">
                  <span className="row" style={{ justifyContent: "space-between" }}>
                    <span className="eyebrow">Unit {l.n}</span>
                    {r?.done ? (
                      <span className="check-badge">
                        <Icon name="check" size={14} />
                        Done
                      </span>
                    ) : l.id === next?.id ? (
                      <StatusPill kind="info">Up next</StatusPill>
                    ) : null}
                  </span>
                  <strong className="unit-card__title">{l.title}</strong>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <p className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
        Parent/Guardian supervision is required before students pursue employment opportunities.
      </p>
    </>
  );
}
