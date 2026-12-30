"use client";

import { useState } from "react";
import { Meter } from "@/components/dash/ui";
import { CORE_MODULES as MODULES, TESTS, type ModuleId } from "@/lib/dash/content";
import { testAverages } from "@/lib/dash/stats";

export default function AssessmentsPage() {
  const [mod, setMod] = useState<ModuleId>("banking");
  const t = testAverages(mod);
  const m = MODULES.find((x) => x.id === mod)!;
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Pre-tests and post-tests</span>
          <h1 className="page-title">Assessments</h1>
          <p className="page-lede">
            Each module opens with a pre-test and closes with the same questions as a post-test, so growth is easy to show
            families and administrators.
          </p>
        </div>
      </header>
      <div className="guide-two">
        <section className="card" aria-labelledby="how-h">
          <div className="card__head"><h2 id="how-h">How to give the tests</h2></div>
          <div className="card__body">
            <ol className="ordered">
              <li><strong>Before you teach anything,</strong> have students open the Tests tab and take the pre-test. It has 10 questions and takes about 5 to 8 minutes.</li>
              <li><strong>Tell students it is not graded.</strong> The pre-test only shows where the class starts.</li>
              <li><strong>Teach the course.</strong> Each lesson has its own quick check.</li>
              <li><strong>After the last lesson,</strong> students take the post-test. It is the same 10 questions, so the growth is real.</li>
            </ol>
          </div>
        </section>
        <section className="card" aria-labelledby="grow-h">
          <div className="card__head"><h2 id="grow-h">Course growth</h2></div>
          <div className="card__body stack-y" style={{ gap: 14 }}>
            {MODULES.map((x) => {
              const g = testAverages(x.id);
              return (
                <div key={x.id} className="stack-y" style={{ gap: 6 }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <strong>{x.title}</strong>
                    <span className="num">{g.post ? `+${g.post - g.pre} points` : "Post-test not yet given"}</span>
                  </div>
                  <Meter pct={g.pre} color="var(--line-2)" label={`${x.short} pre-test average`} />
                  <Meter pct={g.post ?? 0} color="var(--brand-green)" label={`${x.short} post-test average`} />
                  <span className="small muted">Pre-test {g.pre}%{g.post ? ` · post-test ${g.post}%` : ""}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <div className="segmented" role="group" aria-label="Module" style={{ alignSelf: "flex-start" }}>
        {MODULES.map((x) => (
          <button key={x.id} type="button" aria-pressed={mod === x.id} onClick={() => setMod(x.id)}>
            {x.short}
          </button>
        ))}
      </div>
      <div className="layout-60">
        <section className="card" aria-labelledby="q-h">
          <div className="card__head">
            <h2 id="q-h">{m.title} · questions and answer key</h2>
            <span className="num hint">{TESTS[mod].length} questions</span>
          </div>
          <div className="card__body">
            <ol className="ordered">
              {TESTS[mod].map((q) => (
                <li key={q.q}>
                  <strong>{q.q}</strong>
                  <ul className="small" style={{ listStyle: "none", margin: "6px 0" }}>
                    {q.o.map((o, i) => (
                      <li key={o} style={{ color: i === q.a ? "var(--pass-ink)" : "var(--ink-2)", fontWeight: i === q.a ? 600 : 400 }}>
                        {String.fromCharCode(65 + i)}. {o}
                        {i === q.a ? " ✓" : ""}
                      </li>
                    ))}
                  </ul>
                  <span className="small muted">{q.why}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <aside className="col">
          <div className="stat-row stat-row--stack">
            <div className="stat-tile">
              <span className="stat-tile__label">Class pre-test avg</span>
              <span className="stat-tile__value">{t.pre}%</span>
              <Meter pct={t.pre} color="var(--line-2)" label="Pre-test average" />
            </div>
            <div className="stat-tile">
              <span className="stat-tile__label">Class post-test avg</span>
              <span className="stat-tile__value">{t.post ? `${t.post}%` : "Not yet"}</span>
              <Meter pct={t.post ?? 0} color="var(--brand-blue)" label="Post-test average" />
            </div>
            {t.post && (
              <div className="stat-tile">
                <span className="stat-tile__label">Growth</span>
                <span className="stat-tile__value">
                  +{t.post - t.pre}
                  <span className="delta-chip">pts</span>
                </span>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
