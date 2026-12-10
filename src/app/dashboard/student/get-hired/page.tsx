"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { InternshipEmbed } from "@/components/dash/InternshipEmbed";
import { Meter, StatusPill } from "@/components/dash/ui";
import { BONUS, MOCK, VIDEOS, lessonCode, lessonsIn } from "@/lib/dash/content";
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
          <span className="eyebrow">Bonus class · Students {BONUS.ages} or grades {BONUS.grades}</span>
          <h1 className="page-title">Get Hired</h1>
          <p className="page-lede">{BONUS.lead}</p>
          <div className="row row--wrap small muted" style={{ gap: 16 }}>
            <span>
              <span className="num">{ls.length}</span> lessons × <span className="num">60</span> min
            </span>
            <span>
              <span className="num">{done}</span> of {ls.length} done
            </span>
          </div>
          <div style={{ maxWidth: 420 }}>
            <Meter pct={(done / ls.length) * 100} color="var(--brand-purple)" label="Get Hired progress" lg />
          </div>
        </div>
        {next && (
          <div className="page-actions">
            <Link className="btn btn--primary" href={`/dashboard/student/lessons/${next.id}`}>
              Continue Lesson {lessonCode(next)}
            </Link>
          </div>
        )}
      </header>

      <div className="layout-60">
        <section className="card" aria-labelledby="ll-h">
          <div className="card__head">
            <h2 id="ll-h">Lessons</h2>
          </div>
          <ol className="list list--padded">
            {ls.map((l) => {
              const r = results[l.id];
              return (
                <li key={l.id}>
                  <span className="num muted" style={{ width: 32 }}>
                    {lessonCode(l)}
                  </span>
                  <Link className="list__main" style={{ flex: 1 }} href={`/dashboard/student/lessons/${l.id}`}>
                    {l.title}
                  </Link>
                  <span className="hint num">{VIDEOS[l.id]?.dur}</span>
                  {r?.done ? (
                    <span className="check-badge">
                      <Icon name="check" size={14} />
                      Done
                    </span>
                  ) : l.id === next?.id ? (
                    <StatusPill kind="info">Up next</StatusPill>
                  ) : (
                    <span style={{ width: 64 }} />
                  )}
                </li>
              );
            })}
          </ol>
        </section>
        <aside className="col">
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
        </aside>
      </div>

      <InternshipEmbed view="student" />
      <p className="small muted" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>
        Parent/Guardian supervision is required before students pursue employment opportunities.
      </p>
    </>
  );
}
