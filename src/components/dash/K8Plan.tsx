"use client";

import { useState } from "react";

/** K–8 lesson plan with a class-minutes slider: every step rescales to fit the time you have. */
export function K8Plan({ time, mins }: { time: [string, string][]; mins: number }) {
  const [total, setTotal] = useState(mins);
  const rows = time.map(([t, what]) => ({ base: parseInt(t, 10), t, what }));
  const timed = rows.filter((r) => !Number.isNaN(r.base));
  const sum = timed.reduce((a, r) => a + r.base, 0);
  // Scale each step, keep at least 1 minute, and put any rounding remainder on the longest step.
  const scaled = timed.map((r) => Math.max(1, Math.round((r.base * total) / sum)));
  const big = timed.reduce((bi, r, i) => (r.base > timed[bi].base ? i : bi), 0);
  scaled[big] = Math.max(1, scaled[big] + total - scaled.reduce((a, b) => a + b, 0));
  let k = 0;
  const pct = ((total - 15) / (90 - 15)) * 100;
  return (
    <>
      <div className="card__body stack-y" style={{ gap: 8, paddingBottom: 4 }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <strong>Class time: you decide</strong>
          <span className="small muted num" role="status">{total} min class</span>
        </div>
        <input type="range" className="ct__range" min={15} max={90} step={5} value={total} onChange={(e) => setTotal(+e.target.value)}
          aria-label="Class minutes" aria-valuetext={`${total} minutes`}
          style={{ background: `linear-gradient(90deg, #2563EB ${pct}%, #E2E8F0 ${pct}%)` }} />
        {total !== mins && (
          <button type="button" className="link-btn small" style={{ alignSelf: "flex-start" }} onClick={() => setTotal(mins)}>Back to {mins} minutes</button>
        )}
      </div>
      <ul className="list list--padded">
        {rows.map((r) => (
          <li key={r.what} style={{ alignItems: "flex-start" }}>
            <b className="num" style={{ width: 58, flex: "none" }}>{Number.isNaN(r.base) ? r.t : `${scaled[k++]} min`}</b>
            <span>{r.what}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
