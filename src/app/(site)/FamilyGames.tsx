"use client";

import { useState } from "react";
import { NEED_WANT, SCAMS } from "@/lib/site/grades";

type Item = { text: string; ans: string; why: string };

function Game({ title, intro, items, opts }: { title: string; intro: string; items: Item[]; opts: [string, string][] }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const done = i >= items.length;
  return (
    <div className="card fgame">
      <h3>{title}</h3>
      <p className="muted">{intro}</p>
      {done ? (
        <>
          <p className="fg-big">{score} of {items.length}</p>
          <button type="button" className="btn sm" onClick={() => { setI(0); setScore(0); setMsg(""); }}>Play again</button>
        </>
      ) : (
        <>
          <p className="q0">{items[i].text}</p>
          <div className="row">
            {opts.map(([k, label]) => (
              <button key={k} type="button" className="btn sm ghost" onClick={() => {
                const ok = items[i].ans === k;
                if (ok) setScore(score + 1);
                setMsg((ok ? "Yes! " : "Not quite. ") + items[i].why);
                setI(i + 1);
              }}>{label}</button>
            ))}
          </div>
        </>
      )}
      <p className="note" role="status">{msg}</p>
    </div>
  );
}

export function FamilyGames() {
  return (
    <div className="duo">
      <Game title="Need or want?" intro="Decide together. Do you all agree?" opts={[["n", "Need"], ["w", "Want"]]}
        items={NEED_WANT.map(([t, a]) => ({ text: t, ans: a, why: `${t}: that’s a ${a === "n" ? "need" : "want"}.` }))} />
      <Game title="Scam Spotter" intro="Is it a trick, or is it OK?" opts={[["s", "It’s a trick"], ["o", "It’s OK"]]}
        items={SCAMS.map(([t, a, w]) => ({ text: t, ans: a, why: w }))} />
    </div>
  );
}
