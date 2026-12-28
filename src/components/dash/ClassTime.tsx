"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VideoPlayer } from "@/components/dash/ui";
import { PROMPTS, SIM_NAME, VIDEOS, lessonById } from "@/lib/dash/content";

const KEY = "finstackiq:classtime:v1";
const PERIODS = [45, 60, 75, 90];
const BLUE = "#2563EB";
const GREEN = "#10B981";

type Part = "big" | "discuss" | "team" | "wrap" | "sim" | "check" | "video" | "decision" | "reflect";
const TEACH: [Part, string, number][] = [
  ["big", "Big idea", 0.4],
  ["discuss", "Class discussion", 0.2],
  ["team", "Team challenge", 0.3],
  ["wrap", "Wrap-up", 0.1],
];
const PRACTICE: [Part, string, number][] = [
  ["sim", "Simulation", 0.35],
  ["check", "Knowledge check", 0.2],
  ["video", "Lesson video", 0.15],
  ["decision", "Decision", 0.15],
  ["reflect", "Reflection", 0.15],
];

/** Split `mins` by the given fractions, putting any rounding remainder on the first item. */
function split(mins: number, parts: [Part, string, number][]) {
  const r = parts.map(([k, n, f]) => [k, n, Math.round(mins * f)] as [Part, string, number]);
  r[0][2] += mins - r.reduce((s, x) => s + x[2], 0);
  return r.filter((x) => x[2] > 0);
}

function load(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

/** "Class time: you decide" — one slider for teaching vs. self-guided practice; each part opens its content. */
export function ClassTime({ lessonId }: { lessonId: string }) {
  const l = lessonById(lessonId)!;
  const [pct, setPct] = useState(50);
  const [PERIOD, setPeriod] = useState(60);
  const [open, setOpen] = useState<[Part, string, number] | null>(null);
  useEffect(() => {
    const v = load()[lessonId];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved split after hydration
    if (v != null) setPct(v);
    const per = load()[`${lessonId}:period`];
    if (per) setPeriod(per);
  }, [lessonId]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const set = (v: number) => {
    setPct(v);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...load(), [lessonId]: v }));
    } catch {}
  };
  const period = (v: number) => {
    setPeriod(v);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...load(), [`${lessonId}:period`]: v }));
    } catch {}
  };
  const t = Math.round((PERIOD * pct) / 100);
  const p = PERIOD - t;
  const teach = split(t, TEACH);
  const practice = split(p, PRACTICE);
  const lv = l.levels.mover;
  const prompts = PROMPTS.filter((x) => x.lesson === lessonId);

  const body = (k: Part) => {
    switch (k) {
      case "big":
        return (
          <ol className="ordered explain">
            {l.explain.map((e, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: e }} />
            ))}
          </ol>
        );
      case "discuss":
        return (
          <ol className="ordered">
            {(prompts.length ? prompts.map((x) => x.text) : [l.reflection]).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        );
      case "team":
        return (
          <div className="stack-y" style={{ gap: 10 }}>
            <strong>{l.team.title}</strong>
            <p className="small">{l.team.scenario}</p>
            <p className="small">
              <strong>Task:</strong> {l.team.problem}
            </p>
            <ol className="ordered small">
              {l.team.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        );
      case "wrap":
        return (
          <div className="stack-y" style={{ gap: 10 }}>
            <p className="small muted">Close by asking:</p>
            <p>{l.reflection}</p>
          </div>
        );
      case "sim":
        return (
          <div className="stack-y" style={{ gap: 12 }}>
            <strong>{SIM_NAME[l.sim] ?? "Online practice"}</strong>
            <p className="small">{lv.support}</p>
            <Link className="btn btn--secondary" href={`/dashboard/student/lessons/${lessonId}`}>
              Preview as student
            </Link>
          </div>
        );
      case "check":
        return (
          <ol className="ordered stack-y" style={{ gap: 12 }}>
            {lv.check.map((c) => (
              <li key={c.q}>
                <strong className="small">{c.q}</strong>
                <div className="small muted">Answer: {c.o[c.a]}</div>
              </li>
            ))}
          </ol>
        );
      case "video":
        return <VideoPlayer media={VIDEOS[lessonId]} title={l.video.title} transcript={l.video.transcript} />;
      case "decision":
        return (
          <div className="stack-y" style={{ gap: 10 }}>
            <p className="small">{lv.decision.setup}</p>
            <ul className="list">
              {lv.decision.opts.map((o) => (
                <li key={o.t} style={{ alignItems: "flex-start" }}>
                  <span className="small" style={{ fontWeight: o.best ? 700 : 400 }}>
                    {o.best ? "✓ " : ""}
                    {o.t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      case "reflect":
        return <p>{l.reflection}</p>;
    }
  };

  const col = (label: string, color: string, mins: number, items: [Part, string, number][]) => (
    <div>
      <p className="ct__label" style={{ color }}>
        {label} · {mins} min
      </p>
      <ul className="ct__list">
        {items.map((it) => (
          <li key={it[0]}>
            <button type="button" className="ct__item" onClick={() => setOpen(it)}>
              <span>{it[1]}</span>
              <span className="num">{it[2]} min</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="ct stack-y" style={{ gap: 12 }}>
      <div className="row" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
        <strong>Class time: you decide</strong>
        <div className="segmented" role="group" aria-label="Class length in minutes">
          {PERIODS.map((v) => (
            <button key={v} type="button" aria-pressed={PERIOD === v} onClick={() => period(v)}>
              {v} min
            </button>
          ))}
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={pct}
        onChange={(e) => set(Math.min(75, Math.max(25, +e.target.value)))}
        aria-label="Teaching time"
        aria-valuetext={`${t} minutes teaching, ${p} minutes practice`}
        className="ct__range"
        style={{ background: `linear-gradient(90deg, ${BLUE} ${pct}%, ${GREEN} ${pct}%)` }}
      />
      <div className="ct__cols">
        {col("You teach", BLUE, t, teach)}
        {col("Students on their own", "#059669", p, practice)}
      </div>

      <div className={`scrim${open ? " is-open" : ""}`} onClick={() => setOpen(null)} />
      <aside className={`drawer${open ? " is-open" : ""}`} aria-label={open?.[1] ?? "Lesson part"} aria-hidden={!open}>
        {open && (
          <>
            <div className="drawer__head">
              <div>
                <strong style={{ fontSize: 20 }}>{open[1]}</strong>
                <div className="small muted">{open[2]} min</div>
              </div>
              <button className="icon-btn" type="button" aria-label="Close" onClick={() => setOpen(null)}>
                ✕
              </button>
            </div>
            <div className="drawer__body stack-y" style={{ gap: 16 }}>
              {body(open[0])}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
