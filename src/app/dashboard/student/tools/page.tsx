"use client";

import { useState } from "react";
import { Meter } from "@/components/dash/ui";

const SPLIT = [
  { k: "Save and invest", p: 50, c: "var(--brand-green)", d: "Emergency fund first, then long-term investing." },
  { k: "Needs", p: 25, c: "var(--brand-blue)", d: "Phone, transportation, food and bills you must pay." },
  { k: "Wants", p: 25, c: "var(--brand-purple)", d: "Fun money. Spend it guilt-free." },
];

export default function ToolsPage() {
  const [pay, setPay] = useState(600);
  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Money Tools</span>
          <h1 className="page-title">Split your paycheck</h1>
          <p className="page-lede">
            Stack First: every paycheck goes 50% to save and invest, 25% to needs and 25% to wants. Try it with your own
            numbers.
          </p>
        </div>
      </header>
      <div className="layout-60">
        <section className="card">
          <div className="card__body stack-y" style={{ gap: 24 }}>
            <div className="field">
              <label htmlFor="pay">Take-home pay for this paycheck</label>
              <input id="pay" className="input" type="number" min={0} step={10} value={pay} onChange={(e) => setPay(Math.max(0, Number(e.target.value) || 0))} />
              <input type="range" min={0} max={3000} step={10} value={pay} onChange={(e) => setPay(Number(e.target.value))} aria-label="Take-home pay" />
            </div>
            {SPLIT.map((s) => (
              <div key={s.k} className="stack-y" style={{ gap: 6 }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <strong>
                    {s.k} · {s.p}%
                  </strong>
                  <span className="num" style={{ fontSize: 22 }}>
                    {fmt((pay * s.p) / 100)}
                  </span>
                </div>
                <Meter pct={s.p * 2} color={s.c} label={s.k} lg />
                <span className="small muted">{s.d}</span>
              </div>
            ))}
          </div>
        </section>
        <aside className="col">
          <section className="card card--tint-green">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">In a year</span>
              <span className="num" style={{ fontSize: 36 }}>
                {fmt(pay * 0.5 * 26)}
              </span>
              <span className="small">saved and invested if you get paid every two weeks, before any interest or growth.</span>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
