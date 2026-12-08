"use client";

import { useState } from "react";
import { Monogram } from "./ui";

// The example scenario from finstackiq.com, playable. Each answer gets a consequence and one line from the coach.
const Q = "You made $120 selling phone cases. Restock today at 20% off, or hit the mall with friends?";
const OPTIONS = [
  {
    text: "Spend it all at the mall. I earned it.",
    outcome: "Great Saturday. Monday, a customer wants ten cases and you have none. Restocking at full price costs $150, and you have $0.",
    coach: "The mall didn't cost $120. It cost the next $150 of sales. Was it worth it?",
    score: 30,
  },
  {
    text: "Put all $120 into restocking at the discount.",
    outcome: "Forty cases instead of thirty-two. Two weeks later you've sold twenty-five and have $300 coming in. Your friends went without you.",
    coach: "Strong for the business. What did it cost you that isn't money?",
    score: 80,
  },
  {
    text: "Restock some, save some, spend a little.",
    outcome: "$70 of cases, $30 saved, $20 at the mall. Smaller restock, still a profit, and you kept your Saturday.",
    coach: "Balanced. The question is whether 'a little' stays little next time.",
    score: 90,
  },
];

export function HeroScenario() {
  const [pick, setPick] = useState<number | null>(null);
  const chosen = pick === null ? null : OPTIONS[pick];

  return (
    <div className="card glow p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="kicker">A decision, not a quiz</p>
        <span className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-faint">Try it</span>
      </div>
      <p className="font-display mt-3 text-xl leading-snug">{Q}</p>

      {chosen === null ? (
        <div className="mt-5 grid gap-2">
          {OPTIONS.map((o, i) => (
            <button key={o.text} onClick={() => setPick(i)} className="btn btn-ghost justify-start text-left font-semibold">
              {o.text}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-5 grid gap-3">
          <div className="card-2 p-4 slide-up">
            <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">You chose</p>
            <p className="mt-1 font-semibold">{chosen.text}</p>
            <p className="mt-3 text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">What happened</p>
            <p className="mt-1 text-muted leading-relaxed">{chosen.outcome}</p>
          </div>
          <div className="flex gap-3 slide-up" style={{ animationDelay: "160ms" }}>
            <Monogram name="C" size={32} />
            <div className="card-2 teal-wash p-3.5 flex-1">
              <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-teal">Coach</p>
              <p className="mt-1 text-sm leading-relaxed">{chosen.coach}</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <p className="text-xs text-faint">
              Decision score <span className="font-extrabold text-ink">{chosen.score}</span> · {chosen.score >= 80 ? "Strong" : chosen.score >= 50 ? "Solid" : "Risky"}
            </p>
            <button onClick={() => setPick(null)} className="text-sm font-bold text-teal hover:underline">
              Try another answer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
