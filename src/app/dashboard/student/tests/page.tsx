"use client";

import { useState } from "react";
import { MODULES, TESTS, type ModuleId } from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

type When = "pre" | "post";

/** Pre- and post-tests: the same 10 questions before the first lesson and after the last one. */
export default function StudentTestsPage() {
  const tests = useDash((s) => s.tests);
  const [open, setOpen] = useState<{ mod: ModuleId; when: When } | null>(null);
  const [ans, setAns] = useState<Record<number, number>>({});

  if (open) {
    const q = TESTS[open.mod];
    const m = MODULES.find((x) => x.id === open.mod)!;
    const ready = Object.keys(ans).length === q.length;
    return (
      <div className="k8-stage">
        <span className="eyebrow">{open.when === "pre" ? "Before the first lesson" : "After the last lesson"} · {q.length} questions · about 5 to 8 minutes</span>
        <h1 className="page-title">{open.when === "pre" ? "Pre-test" : "Post-test"}: {m.title}</h1>
        <p className="k8-lead">{open.when === "pre" ? "Show what you know now. It’s OK not to know yet." : "Same questions as before. See how much you grew."}</p>
        {q.map((x, i) => (
          <fieldset key={x.q} className="k8-q">
            <legend>{i + 1}. {x.q}</legend>
            <div className="mz-opts">
              {x.o.map((o, k) => (
                <button key={o} type="button" className="opt" aria-pressed={ans[i] === k} onClick={() => setAns({ ...ans, [i]: k })}>{o}</button>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn--primary btn--lg"
            disabled={!ready}
            onClick={() => {
              const pct = Math.round((q.filter((x, i) => ans[i] === x.a).length / q.length) * 100);
              useDash.getState().saveTest(`${open.mod}:${open.when}`, pct);
              setOpen(null);
              setAns({});
            }}
          >
            {ready ? "Turn in my test" : "Answer every question to finish"}
          </button>
          <button type="button" className="btn btn--secondary btn--lg" onClick={() => { setOpen(null); setAns({}); }}>Back to Tests</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Pre-tests and post-tests</span>
          <h1 className="page-title">Tests</h1>
          <p className="page-lede">Take the pre-test before the first lesson of a course. Take the same test again after the last lesson to see how much you grew.</p>
        </div>
      </header>
      <div className="stack-y" style={{ gap: 16 }}>
        {MODULES.map((m) => {
          const pre = tests[`${m.id}:pre`];
          const post = tests[`${m.id}:post`];
          return (
            <section key={m.id} className="card" aria-labelledby={`t-${m.id}`}>
              <div className="card__head">
                <h2 id={`t-${m.id}`}>{m.title}</h2>
                <span className="num hint">{TESTS[m.id].length} questions</span>
              </div>
              <div className="card__body stack-y" style={{ gap: 14 }}>
                <div className="stat-row">
                  <div className="stat-tile">
                    <span className="stat-tile__label">Pre-test</span>
                    <span className="stat-tile__value">{pre != null ? `${pre}%` : "Not yet"}</span>
                  </div>
                  <div className="stat-tile">
                    <span className="stat-tile__label">Post-test</span>
                    <span className="stat-tile__value">{post != null ? `${post}%` : "Not yet"}</span>
                  </div>
                  <div className="stat-tile">
                    <span className="stat-tile__label">Growth</span>
                    <span className="stat-tile__value">{pre != null && post != null ? `${post - pre >= 0 ? "+" : ""}${post - pre} points` : "–"}</span>
                  </div>
                </div>
                <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  <button type="button" className={`btn ${pre == null ? "btn--primary" : "btn--secondary"}`} onClick={() => setOpen({ mod: m.id, when: "pre" })}>
                    {pre == null ? "Take the pre-test" : "Retake the pre-test"}
                  </button>
                  <button type="button" className={`btn ${pre != null && post == null ? "btn--primary" : "btn--secondary"}`} disabled={pre == null} onClick={() => setOpen({ mod: m.id, when: "post" })}>
                    {post == null ? "Take the post-test" : "Retake the post-test"}
                  </button>
                </div>
                {pre == null && <span className="small muted">The post-test opens after you take the pre-test.</span>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
