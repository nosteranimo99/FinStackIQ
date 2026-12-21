"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { InternshipEmbed } from "@/components/dash/InternshipEmbed";
import { Meter, StatusPill } from "@/components/dash/ui";
import { BONUS, MOCK, VIDEOS, lessonsIn } from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

export default function StudentGetHired() {
  const results = useDash((s) => s.results);
  const mock = useDash((s) => s.mock);
  const setMock = useDash((s) => s.setMock);
  const prepped = useDash((s) => s.prepped);
  const togglePrepped = useDash((s) => s.togglePrepped);
  const ls = lessonsIn("internships");
  const done = ls.filter((l) => results[l.id]?.done).length;
  const next = ls.find((l) => !results[l.id]?.done);
  const scored = Object.values(mock);
  const total = scored.reduce((a, b) => a + b, 0);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Self-paced · Ages {BONUS.ages} · No teacher needed</span>
          <h1 className="page-title">Get Hired</h1>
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

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20, alignItems: "start" }}>
          <section className="card" aria-labelledby="pc-h">
            <div className="card__head">
              <h2 id="pc-h">Mock interview prep</h2>
              <span className="num hint">
                {MOCK.prep.filter((_, i) => prepped[`mock:${i}`]).length}/{MOCK.prep.length}
              </span>
            </div>
            <ul className="list list--padded">
              {MOCK.prep.map((p, i) => (
                <li key={p}>
                  <label className="row" style={{ gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
                    <input type="checkbox" checked={!!prepped[`mock:${i}`]} onChange={() => togglePrepped(`mock:${i}`)} />
                    <span className="small">{p}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
          <section className="card" aria-labelledby="sc-h">
            <div className="card__head">
              <h2 id="sc-h">Score your mock interview</h2>
              <span className="num">{scored.length ? `${total}/${MOCK.rubric.length * 4}` : ""}</span>
            </div>
            <div className="card__body stack-y" style={{ gap: 14 }}>
              {MOCK.rubric.map(([a, d]) => (
                <div key={a} className="stack-y" style={{ gap: 6 }}>
                  <strong className="small">{a}</strong>
                  <span className="small muted">{d}</span>
                  <div className="segmented" role="group" aria-label={`${a} score`}>
                    {MOCK.scale.map(([n, label]) => (
                      <button key={n} type="button" aria-pressed={mock[a] === n} onClick={() => setMock(a, n)} title={label}>
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
      </div>

      <InternshipEmbed view="student" />
      <p className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
        Parent/Guardian supervision is required before students pursue employment opportunities.
      </p>
    </>
  );
}
