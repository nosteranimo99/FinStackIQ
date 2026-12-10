"use client";

import { BADGES, STUDENT_ME, lessonsIn } from "@/lib/dash/content";
import { useDash } from "@/lib/dash/store";

export default function MePage() {
  const results = useDash((s) => s.results);
  const tests = useDash((s) => s.tests);
  const reset = useDash((s) => s.reset);
  const all = (pw: "banking" | "budgeting" | "internships") => lessonsIn(pw).every((l) => results[l.id]?.done);
  const vals = Object.values(results);
  const earned: Record<string, boolean> = {
    first: vals.some((r) => r.done),
    banking: all("banking") && tests["banking:post"] != null,
    budgeting: all("budgeting") && tests["budgeting:post"] != null,
    master: vals.some((r) => r.done && r.level === "master"),
    team: false,
    perfect: vals.some((r) => r.score === 100),
    reflect: vals.filter((r) => r.reflection && r.reflection.trim()).length >= 3,
    speed: false,
    intern: all("internships") && tests["internships:post"] != null,
    ready: false,
    growth: (["banking", "budgeting", "internships"] as const).some((m) => (tests[`${m}:post`] ?? 0) > (tests[`${m}:pre`] ?? 100)),
  };
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">{STUDENT_ME.grade} · Lakeview High School</span>
          <h1 className="page-title">{STUDENT_ME.name}</h1>
          <p className="page-lede">Badges you’ve earned in FinStack IQ. Progress is saved on this device.</p>
        </div>
        <div className="page-actions">
          <button className="btn btn--secondary" type="button" onClick={() => confirm("Reset the demo progress on this device?") && reset()}>
            Reset demo
          </button>
        </div>
      </header>
      <div className="grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {BADGES.map(([id, name, desc, mark]) => (
          <div key={id} className="card" style={{ opacity: earned[id] ? 1 : 0.5 }}>
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  color: earned[id] ? "#fff" : "var(--ink-3)",
                  background: earned[id] ? "var(--brand-gradient)" : "var(--line)",
                }}
              >
                {mark}
              </span>
              <strong>{name}</strong>
              <span className="small muted">{desc}</span>
              <span className="small" style={{ color: earned[id] ? "var(--pass-ink)" : "var(--ink-3)", fontWeight: 600 }}>
                {earned[id] ? "Earned" : "Not yet"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
