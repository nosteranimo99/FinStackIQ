"use client";

import { useState } from "react";
import { NEED_WANT, SCAMS, type Muvz, type Video } from "@/lib/site/grades";

/** A plain video card for the K–8 lesson and prep videos. */
export function Clip({ v, label }: { v: Video; label?: string }) {
  return (
    <figure className="clip">
      <video key={v.src} controls playsInline preload="none" poster={v.poster} aria-label={v.title}>
        <source src={v.src} type="video/mp4" />
      </video>
      <figcaption>
        <span>
          {label && <span className="eyebrow">{label}</span>}
          <strong>{v.title}</strong>
        </span>
        <span className="num muted">{v.dur}</span>
      </figcaption>
    </figure>
  );
}

/** Money Muvz: a choice, what happens next and a coach line. No grades. */
export function MuvzCard({ m }: { m: Muvz }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <section className="card" aria-labelledby="mz-h">
      <div className="card__head">
        <h2 id="mz-h">Money Muvz</h2>
        <span className="tag">Lesson game</span>
      </div>
      <div className="card__body stack-y" style={{ gap: 12 }}>
        <p className="mz-q">{m.q}</p>
        <div className="mz-opts">
          {m.a.map(([t], i) => (
            <button key={t} type="button" className="opt" aria-pressed={pick === i} onClick={() => setPick(i)}>
              {t}
            </button>
          ))}
        </div>
        <p className="small" role="status">
          <b>Coach:</b> {pick == null ? "Pick a move. There’s no grade, just what happens next." : m.a[pick][1]}
        </p>
      </div>
    </section>
  );
}

type Item = { text: string; ans: string; why: string };

function Game({ title, intro, items, opts }: { title: string; intro: string; items: Item[]; opts: [string, string][] }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const done = i >= items.length;
  return (
    <section className="card">
      <div className="card__head">
        <h3>{title}</h3>
        <span className="num hint">{Math.min(i + 1, items.length)} of {items.length}</span>
      </div>
      <div className="card__body stack-y" style={{ gap: 12 }}>
        <p className="muted small">{intro}</p>
        {done ? (
          <>
            <p className="mz-q">You got {score} of {items.length}.</p>
            <button type="button" className="btn btn--secondary btn--sm" style={{ alignSelf: "flex-start" }} onClick={() => { setI(0); setScore(0); setMsg(""); }}>
              Play again
            </button>
          </>
        ) : (
          <>
            <p className="mz-q">{items[i].text}</p>
            <div className="row" style={{ gap: 8 }}>
              {opts.map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    const ok = items[i].ans === k;
                    if (ok) setScore(score + 1);
                    setMsg((ok ? "Yes! " : "Not quite. ") + items[i].why);
                    setI(i + 1);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </>
        )}
        <p className="small muted" role="status">{msg}</p>
      </div>
    </section>
  );
}

export function FamilyGames() {
  return (
    <div className="grid-2">
      <Game title="Need or want?" intro="Decide together. Do you all agree?" opts={[["n", "Need"], ["w", "Want"]]}
        items={NEED_WANT.map(([t, a]) => ({ text: t, ans: a, why: `${t}: that’s a ${a === "n" ? "need" : "want"}.` }))} />
      <Game title="Scam Spotter" intro="Is it a trick, or is it OK?" opts={[["s", "It’s a trick"], ["o", "It’s OK"]]}
        items={SCAMS.map(([t, a, w]) => ({ text: t, ans: a, why: w }))} />
    </div>
  );
}
