"use client";

import { useEffect, useState } from "react";

const KEY = "finstackiq:classtime:v1";
const PERIOD = 60;
const PRESETS: [number, string][] = [
  [75, "Mostly teach"],
  [50, "Half and half"],
  [25, "Mostly practice"],
];
const TEACH: [string, number][] = [
  ["Big idea", 0.4],
  ["Class discussion", 0.2],
  ["Team challenge", 0.3],
  ["Wrap-up", 0.1],
];
const PRACTICE: [string, number][] = [
  ["Simulation", 0.35],
  ["Knowledge check", 0.2],
  ["Lesson video", 0.15],
  ["Decision", 0.15],
  ["Reflection", 0.15],
];

/** Split `mins` by the given fractions, putting any rounding remainder on the first item. */
function split(mins: number, parts: [string, number][]) {
  const r = parts.map(([n, f]) => [n, Math.round(mins * f)] as [string, number]);
  r[0][1] += mins - r.reduce((s, x) => s + x[1], 0);
  return r.filter((x) => x[1] > 0);
}

function load(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

/** "Class time: you decide" slider, ported from the FinStack IQ slice. Saved per lesson on this device. */
export function ClassTime({ lessonId }: { lessonId: string }) {
  const [pct, setPct] = useState(50);
  useEffect(() => {
    const v = load()[lessonId];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved split after hydration
    if (v != null) setPct(v);
  }, [lessonId]);
  const set = (v: number) => {
    setPct(v);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...load(), [lessonId]: v }));
    } catch {}
  };
  const t = Math.round((PERIOD * pct) / 100);
  const p = PERIOD - t;

  return (
    <div className="ct stack-y" style={{ gap: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>Class time: you decide</strong>
        <span className="small muted">{PERIOD} min</span>
      </div>
      <div className="segmented" role="group" aria-label="Class time presets">
        {PRESETS.map(([v, n]) => (
          <button key={v} type="button" aria-pressed={pct === v} onClick={() => set(v)}>
            {n}
          </button>
        ))}
      </div>
      <input
        type="range"
        min={25}
        max={75}
        step={5}
        value={pct}
        onChange={(e) => set(+e.target.value)}
        aria-label="Teaching time"
        className="ct__range"
      />
      <div className="ct__bar" role="img" aria-label={`${t} minutes teaching, ${p} minutes self-guided practice`}>
        <span style={{ flex: t, background: "var(--brand-blue)" }} />
        <span style={{ flex: p, background: "#10B981" }} />
      </div>
      <div className="ct__cols">
        <div>
          <p className="ct__label" style={{ color: "var(--brand-blue)" }}>
            You teach · {t} min
          </p>
          <ul className="ct__list">
            {split(t, TEACH).map(([n, m]) => (
              <li key={n}>
                <span>{n}</span>
                <span className="num">{m}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="ct__label" style={{ color: "#059669" }}>
            Students on their own · {p} min
          </p>
          <ul className="ct__list">
            {split(p, PRACTICE).map(([n, m]) => (
              <li key={n}>
                <span>{n}</span>
                <span className="num">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
