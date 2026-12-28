"use client";

import Link from "next/link";
import { useState } from "react";
import { BANDS } from "@/lib/site/grades";
import { ASKS, CHOICES, JOBS, K8_STUDENT, SHINE, lessonsFor, type K8Slug } from "@/lib/site/k8lessons";
import { useK8 } from "@/lib/site/k8store";
import { MuvzCard } from "./BandParts";
import { StatusPill } from "./ui";

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

/** What an everyday purchase could become if it were invested instead. */
function MoneyBecome() {
  const [i, setI] = useState(0);
  const [name, price] = CHOICES[i];
  return (
    <section className="card" aria-labelledby="mb-h">
      <div className="card__head">
        <h2 id="mb-h">What your money could become</h2>
        <span className="tag">Practice</span>
      </div>
      <div className="card__body stack-y" style={{ gap: 12 }}>
        <label className="field">
          <span className="field__label">Pick something people buy</span>
          <select className="input" value={i} onChange={(e) => setI(+e.target.value)}>
            {CHOICES.map(([n, p], k) => <option key={n} value={k}>{n} · ${p}</option>)}
          </select>
        </label>
        <p className="mz-q" role="status">{usd(price)} today could become about {usd(price * Math.pow(1.1, 25))} in 25 years.</p>
        <p className="small muted">{name}. Example only: 10% a year is an average, not a promise. This is for learning, not investment advice.</p>
      </div>
    </section>
  );
}

export function K8Home({ band }: { band: K8Slug }) {
  const me = K8_STUDENT[band];
  const b = BANDS.find((x) => x.slug === band)!;
  const tests = useK8((s) => s.tests);
  const fin = useK8((s) => s.fin);
  const base = `/dashboard/student/grades/${band}`;
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">{me.grade} · Grades {b.label}</span>
          <h1 className="page-title">Hi, {me.name.split(" ")[0]}!</h1>
          <p className="page-lede">Pick a lesson. Take the pre-test, play the lesson, then see how much you grew.</p>
        </div>
      </header>
      <div className="grid-2">
        {lessonsFor(band).map((l, i) => {
          const t = tests[l.id];
          const state = t?.post ? "done" : fin[l.id] ? "post" : t?.pre ? "going" : "new";
          return (
            <section key={l.id} className="card k8-lcard" aria-labelledby={`lc-${l.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.videos[l.n].poster} alt="" />
              <div className="card__body stack-y" style={{ gap: 10 }}>
                <span className="eyebrow">Lesson {i + 1} · {l.mins}</span>
                <h2 id={`lc-${l.id}`}>{l.title}</h2>
                <span className="small muted">{l.about}</span>
                <div className="row" style={{ flexWrap: "wrap" }}>
                  <Link className="btn btn--primary" href={`${base}/lessons/${l.id}`}>
                    {{ new: "Start with the pre-test", going: "Keep going", post: "Take the post-test", done: "Play again" }[state]}
                  </Link>
                  {state === "done" && <StatusPill kind="pass">Grew {t!.post!.pct - t!.pre!.pct >= 0 ? "+" : ""}{t!.post!.pct - t!.pre!.pct} points</StatusPill>}
                  {state === "new" && <StatusPill kind="info">Open now</StatusPill>}
                </div>
              </div>
            </section>
          );
        })}
      </div>
      {band === "k-2" ? (
        b.muvz && <MuvzCard m={b.muvz} />
      ) : (
        <div className="grid-2">
          {b.muvz && <MuvzCard m={b.muvz} />}
          <MoneyBecome />
        </div>
      )}
    </>
  );
}

export function FutureMe({ band }: { band: K8Slug }) {
  const seen = useK8((s) => s.jobs);
  const shine = useK8((s) => s.shine);
  const { openJob, setShine } = useK8.getState();
  const [job, setJob] = useState<number | null>(null);
  const [ask, setAsk] = useState(0);
  const sc = shine[ask] ?? [0, 0, 0, 0];
  const total = sc.reduce((a, b) => a + b, 0);
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Future Me · Grades {BANDS.find((x) => x.slug === band)!.label}</span>
          <h1 className="page-title">Future Me</h1>
          <p className="page-lede">Explore jobs, then practice introducing yourself.</p>
        </div>
      </header>

      <section className="card" aria-labelledby="jobs-h">
        <div className="card__head">
          <div>
            <h2 id="jobs-h">Explore jobs</h2>
            <span className="small muted">Open three to earn the Future me badge.</span>
          </div>
          {seen.length >= 3 ? <StatusPill kind="pass">Badge earned · {seen.length} of {JOBS.length}</StatusPill> : <span className="tag">{seen.length} of 3 explored</span>}
        </div>
        <div className="card__body stack-y" style={{ gap: 16 }}>
          <div className="k8-jobs">
            {JOBS.map(([name], i) => (
              <button key={name} type="button" className="opt" aria-pressed={job === i} onClick={() => { setJob(i); openJob(name); }}>
                <span>{name}</span>
                {seen.includes(name) && <span className="small muted" aria-label="explored">✓</span>}
              </button>
            ))}
          </div>
          {job == null ? (
            <p className="small muted" role="status">Tap a job to see what they do.</p>
          ) : (
            <div className="k8-job" role="status">
              <h3>{JOBS[job][0]}</h3>
              <dl className="k8-words">
                <div><dt>What they do</dt><dd>{JOBS[job][1]}</dd></div>
                <div><dt>Skills</dt><dd>{JOBS[job][2]}</dd></div>
                <div><dt>Try it</dt><dd>{JOBS[job][3]}</dd></div>
              </dl>
            </div>
          )}
        </div>
      </section>

      <section className="card" aria-labelledby="intro-h">
        <div className="card__head">
          <div>
            <h2 id="intro-h">Introduce yourself</h2>
            <span className="small muted">Answer out loud to a partner or a grown-up. Then score how you did.</span>
          </div>
          <span className="tag">{total} of 16</span>
        </div>
        <div className="card__body stack-y" style={{ gap: 16 }}>
          <div className="mz-opts">
            {ASKS.map((q, i) => (
              <button key={q} type="button" className="opt" aria-pressed={ask === i} onClick={() => setAsk(i)}>
                <span>{i + 1}. {q}</span>
                {shine[i] && shine[i].every(Boolean) && <span className="small muted">{shine[i].reduce((a, b) => a + b, 0)} of 16</span>}
              </button>
            ))}
          </div>
          <div className="k8-shine">
            {SHINE.map(([name, what], k) => (
              <div key={name}>
                <div><b>{name}</b><span className="small muted">{what}</span></div>
                <div className="segmented" role="group" aria-label={`${name} score`}>
                  {[1, 2, 3, 4].map((v) => (
                    <button key={v} type="button" aria-pressed={sc[k] === v} onClick={() => setShine(ask, sc.map((x, j) => (j === k ? v : x)))}>{v}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="small" role="status">
            {sc.every(Boolean) ? (total >= 13 ? "You shine! Try the next question." : "Nice practice. Pick one thing to make stronger, then try again.") : "1 means just starting. 4 means you nailed it."}
          </p>
        </div>
      </section>
    </>
  );
}

export function K8Progress({ band }: { band: K8Slug }) {
  const s = useK8();
  const ls = lessonsFor(band);
  const done = ls.filter((l) => s.fin[l.id]).length;
  const best = Math.max(0, ...Object.values(s.shine).map((a) => a.reduce((x, y) => x + y, 0)));
  const badges: [string, boolean][] = [
    ["First lesson", done > 0],
    ["Perfect check", ls.some((l) => s.check[l.id] === 100)],
    ["Big growth", ls.some((l) => { const t = s.tests[l.id]; return !!t?.pre && !!t.post && t.post.pct > t.pre.pct; })],
    ["Deep thinker", ls.some((l) => (s.text[l.id] ?? "").trim().length > 12)],
    ["Future me", s.jobs.length >= 3],
    ["Interview ready", best >= 13],
  ];
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">{K8_STUDENT[band].name} · {K8_STUDENT[band].grade}</span>
          <h1 className="page-title">My progress</h1>
        </div>
      </header>
      <div className="stat-row">
        <div className="stat-tile"><span className="stat-tile__label">Lessons finished</span><span className="stat-tile__value">{done} of {ls.length}</span></div>
        <div className="stat-tile"><span className="stat-tile__label">Jobs explored</span><span className="stat-tile__value">{s.jobs.length} of {JOBS.length}</span></div>
        <div className="stat-tile"><span className="stat-tile__label">Best introduction</span><span className="stat-tile__value">{best} of 16</span></div>
      </div>
      <section className="card" aria-labelledby="tp-h">
        <div className="card__head"><h2 id="tp-h">My tests</h2></div>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th scope="col">Lesson</th><th scope="col" className="is-num">Pre-test</th><th scope="col" className="is-num">Post-test</th><th scope="col" className="is-num">Growth</th><th scope="col" /></tr></thead>
            <tbody>
              {ls.map((l) => {
                const t = s.tests[l.id];
                return (
                  <tr key={l.id}>
                    <th scope="row">{l.title}</th>
                    <td className="is-num">{t?.pre ? `${t.pre.pct}%` : "–"}</td>
                    <td className="is-num">{t?.post ? `${t.post.pct}%` : "–"}</td>
                    <td className="is-num">{t?.pre && t.post ? `${t.post.pct - t.pre.pct >= 0 ? "+" : ""}${t.post.pct - t.pre.pct}` : "–"}</td>
                    <td><Link href={`/dashboard/student/grades/${band}/lessons/${l.id}`}>{t?.pre ? "Open" : "Take the pre-test"}</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card" aria-labelledby="bd-h">
        <div className="card__head"><h2 id="bd-h">Badges</h2><span className="tag">{badges.filter((x) => x[1]).length} of {badges.length}</span></div>
        <div className="card__body k8-badges">
          {badges.map(([n, on]) => <StatusPill key={n} kind={on ? "pass" : "locked"}>{n}</StatusPill>)}
        </div>
      </section>
      <p className="small muted">Saved only in this browser.</p>
    </>
  );
}
