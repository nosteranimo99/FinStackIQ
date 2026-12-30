"use client";

import { VocabCard } from "@/components/dash/Vocab";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { Notice, VideoPlayer } from "@/components/dash/ui";
import { LESSONS, VIDEOS, lessonById, lessonCode, moduleById, type LevelId } from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

const STUDENT_LEVELS: [LevelId, string, string][] = [
  ["starter", "Money Starter", "Core ideas with guided examples."],
  ["mover", "Money Mover", "Multi-step decisions in real situations."],
  ["master", "Money Master", "Harder trade-offs that take analysis."],
];

export function LessonClient({ id }: { id: string }) {
  const l = lessonById(id)!;
  const m = moduleById(l.pw);
  const result = useDash((s) => s.results[id]);
  const save = useDash((s) => s.saveResult);
  const [level, setLevelRaw] = useState<LevelId>(result?.level ?? "mover");
  const setLevel = (x: LevelId) => { setLevelRaw(x); setChoice(undefined); setAnswers({}); };
  const [choice, setChoice] = useState<number | undefined>(result?.choice);
  const [answers, setAnswers] = useState<Record<number, number>>(result?.answers ?? {});
  const [reflection, setReflection] = useState(result?.reflection ?? "");
  const lv = l.levels[level];
  const checked = Object.keys(answers).length === lv.check.length;
  const right = lv.check.filter((c, i) => answers[i] === c.a).length;
  const score = Math.round((right / lv.check.length) * 100);
  const siblings = LESSONS.filter((x) => x.pw === l.pw);
  const next = siblings[siblings.findIndex((x) => x.id === id) + 1];

  const finish = () => save(id, { level, choice, answers, reflection, score, done: true, at: Date.now() });

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <nav className="breadcrumb">
            <Link href={l.pw === "internships" ? "/dashboard/student/get-hired" : "/dashboard/student/stack"}>
              {l.pw === "internships" ? "Get Hired" : "My Stack"}
            </Link>
            <Icon name="chevron" size={14} />
            <span>{l.pw === "internships" ? `Unit ${l.n}` : `Lesson ${lessonCode(l)}`}</span>
          </nav>
          <span className="lesson-card__course">
            <i className="course-dot" style={{ "--c": m.color } as React.CSSProperties} />
            {m.title}
          </span>
          <h1 className="page-title">{l.title}</h1>
        </div>
      </header>

      {result?.done && (
        <Notice tone="green" icon="check" title={`Lesson complete · ${result.score ?? "–"}%`}>
          You can redo it anytime. Your best work is saved on this device.
        </Notice>
      )}

      <div className="layout-60">
        <div className="col">
          {l.pw === "internships" && <span className="eyebrow">Start here: watch the unit video</span>}
          <VideoPlayer media={VIDEOS[id]} title={l.video.title} transcript={l.video.transcript} />

          <div className="k8-level">
            <span className="field__label">Pick your level</span>
            <div className="segmented" role="group" aria-label="Level">
              {STUDENT_LEVELS.map(([lid, name]) => (
                <button key={lid} type="button" aria-pressed={level === lid} onClick={() => setLevel(lid)}>{name}</button>
              ))}
            </div>
            <span className="small muted">{STUDENT_LEVELS.find((x) => x[0] === level)![2]}</span>
          </div>

          <section className="card" aria-labelledby="ex-h">
            <div className="card__head">
              <h2 id="ex-h">Learn it</h2>
            </div>
            <div className="card__body stack-y explain" style={{ gap: 12 }}>
              {l.explain.map((e, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: e }} />
              ))}
              <p className="small muted">
                <strong>Tip:</strong> {lv.support}
              </p>
            </div>
          </section>

          <section className="card" aria-labelledby="dc-h">
            <div className="card__head">
              <h2 id="dc-h">Make the call</h2>
            </div>
            <div className="card__body stack-y" style={{ gap: 12 }}>
              <p>{lv.decision.setup}</p>
              {lv.decision.opts.map((o, i) => {
                const picked = choice === i;
                return (
                  <button
                    key={i}
                    type="button"
                    className={`opt${picked ? (o.best ? " is-right" : " is-wrong") : ""}`}
                    aria-pressed={picked}
                    onClick={() => setChoice(i)}
                  >
                    <span className="opt__key">{String.fromCharCode(65 + i)}</span>
                    <span className="stack-y" style={{ gap: 4 }}>
                      <span>{o.t}</span>
                      {picked && <span className="small muted">{o.r}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card" aria-labelledby="kc-h">
            <div className="card__head">
              <h2 id="kc-h">Knowledge check</h2>
              {checked && <span className="num">{score}%</span>}
            </div>
            <div className="card__body stack-y" style={{ gap: 20 }}>
              {lv.check.map((c, qi) => (
                <fieldset key={c.q} className="stack-y" style={{ gap: 8, border: 0, padding: 0, margin: 0 }}>
                  <legend style={{ fontWeight: 600, marginBottom: 8 }}>
                    {qi + 1}. {c.q}
                  </legend>
                  {c.o.map((o, oi) => {
                    const picked = answers[qi] === oi;
                    return (
                      <button
                        key={o}
                        type="button"
                        className={`opt${picked ? (oi === c.a ? " is-right" : " is-wrong") : ""}`}
                        aria-pressed={picked}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                      >
                        <span className="opt__key">{String.fromCharCode(65 + oi)}</span>
                        <span>{o}</span>
                      </button>
                    );
                  })}
                  {answers[qi] != null && <p className="small muted">{c.why}</p>}
                </fieldset>
              ))}
            </div>
          </section>
        </div>

        <aside className="col">
          <section className="card" aria-labelledby="ob-h">
            <div className="card__head">
              <h2 id="ob-h">Lesson objectives</h2>
            </div>
            <div className="card__body">
              <ul className="checklist">
                {l.objectives.map((o) => (
                  <li key={o}>
                    <Icon name="check" size={18} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <VocabCard lessonId={id} />

          <section className="card card--tint-blue" aria-labelledby="tm-h">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">
                {l.team.solo ? "Solo" : "Team"} challenge · {l.team.time}
              </span>
              <h3 id="tm-h" style={{ fontSize: 20 }}>
                {l.team.title}
              </h3>
              <p className="small">{l.team.scenario}</p>
              <p className="small">
                <strong>Your task:</strong> {l.team.problem}
              </p>
              <ol className="ordered small">
                {l.team.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </section>

          <section className="card" aria-labelledby="rf-h">
            <div className="card__head">
              <h2 id="rf-h">Reflect</h2>
            </div>
            <div className="card__body stack-y" style={{ gap: 12 }}>
              <label htmlFor="refl" className="small">
                {l.reflection}
              </label>
              <textarea id="refl" className="input" value={reflection} onChange={(e) => setReflection(e.target.value)} />
              <button className="btn btn--primary btn--block" type="button" disabled={!checked} onClick={finish}>
                {checked ? `Finish lesson · ${score}%` : "Answer every question to finish"}
              </button>
              {result?.done && next && (
                <Link className="btn btn--secondary btn--block" href={`/dashboard/student/lessons/${next.id}`}>
                  Next: {next.title}
                </Link>
              )}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
