"use client";

import { useState } from "react";
import type { Muvz } from "@/lib/site/grades";

/** Money Muvz: a choice, what happens next and a coach question. No grades. */
export function MuvzCard({ m }: { m: Muvz }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="card muvz">
      <p className="eye">Try a lesson game: Money Muvz</p>
      <p className="q0">{m.q}</p>
      <div className="mz-opts">
        {m.a.map(([t], i) => (
          <button key={t} type="button" aria-pressed={pick === i} onClick={() => setPick(i)}>{t}</button>
        ))}
      </div>
      <p className="mz-coach" role="status"><b>Coach:</b> {pick == null ? "Pick a move. There’s no grade, just what happens next." : m.a[pick][1]}</p>
    </div>
  );
}
