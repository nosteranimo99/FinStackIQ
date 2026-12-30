"use client";

import { useState } from "react";

const SCALE = ["1", "2", "3", "4", "5"];
type Q = { id: string; text: string; kind: "scale" | "choice" | "text"; opts?: string[]; hint?: string };

/** End-of-course educator feedback: 10 questions. */
const QUESTIONS: Q[] = [
  { id: "overall", text: "Overall, how would you rate FinStack IQ?", kind: "scale", hint: "1 is poor, 5 is excellent" },
  { id: "prep", text: "How easy was it to prep each lesson?", kind: "scale", hint: "1 is hard, 5 is easy" },
  { id: "engage", text: "How engaged were your students?", kind: "scale", hint: "1 is not engaged, 5 is very engaged" },
  { id: "time", text: "Did the lessons fit your class time?", kind: "choice", opts: ["Too short", "About right", "Too long"] },
  { id: "tests", text: "Were the pre- and post-tests useful for showing growth?", kind: "choice", opts: ["Yes", "Somewhat", "No"] },
  { id: "best", text: "Which lesson or activity worked best, and why?", kind: "text" },
  { id: "change", text: "What should we change or add?", kind: "text" },
  { id: "behavior", text: "What changes did you see in how students think or act with money?", kind: "text" },
  { id: "recommend", text: "How likely are you to recommend FinStack IQ to another teacher?", kind: "scale", hint: "1 is not likely, 5 is very likely" },
  { id: "follow", text: "May we follow up with you?", kind: "choice", opts: ["Yes", "No"] },
];

export default function EducatorFeedbackPage() {
  const [a, setA] = useState<Record<string, string>>({});
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const answered = QUESTIONS.filter((q) => q.kind !== "text").every((q) => a[q.id]);
  const set = (id: string, v: string) => setA((x) => ({ ...x, [id]: v }));

  const send = () => {
    const body = ["End-of-course educator feedback", "", ...QUESTIONS.flatMap((q, i) => [`${i + 1}. ${q.text}`, a[q.id] || "(no answer)", ""]), a.follow === "Yes" ? `Email for follow-up: ${email}` : ""].join("\n");
    window.location.href = `mailto:info@finstackiq.com?subject=${encodeURIComponent("FinStack IQ educator feedback")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">End of course · 10 questions · about 5 minutes</span>
          <h1 className="page-title">Educator feedback</h1>
          <p className="page-lede">Tell us how the course went. Your answers shape the next version.</p>
        </div>
      </header>
      <form className="card" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <div className="card__body stack-y" style={{ gap: 22 }}>
          {QUESTIONS.map((q, i) => (
            <div key={q.id} className="stack-y" style={{ gap: 8 }}>
              <label className="field__label" htmlFor={q.kind === "text" ? `fb-${q.id}` : undefined} id={`fbl-${q.id}`} style={{ fontSize: 16 }}>
                {i + 1}. {q.text}
              </label>
              {q.hint && <span className="small muted">{q.hint}</span>}
              {q.kind === "text" ? (
                <textarea id={`fb-${q.id}`} className="input" rows={3} maxLength={800} value={a[q.id] ?? ""} onChange={(e) => set(q.id, e.target.value)} />
              ) : (
                <div className="segmented" role="group" aria-labelledby={`fbl-${q.id}`} style={{ alignSelf: "flex-start" }}>
                  {(q.kind === "scale" ? SCALE : q.opts!).map((o) => (
                    <button key={o} type="button" aria-pressed={a[q.id] === o} onClick={() => set(q.id, o)}>{o}</button>
                  ))}
                </div>
              )}
              {q.id === "follow" && a.follow === "Yes" && (
                <div className="field" style={{ maxWidth: 360 }}>
                  <label className="field__label" htmlFor="fb-email">School email</label>
                  <input id="fb-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              )}
            </div>
          ))}
          <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
            <button className="btn btn--primary btn--lg" type="submit" disabled={!answered}>{answered ? "Send feedback" : "Answer the rating questions to send"}</button>
            {sent && <span className="small" role="status">Your email app opened with your answers. Press send to finish.</span>}
          </div>
          <p className="small muted">Feedback goes to info@finstackiq.com.</p>
        </div>
      </form>
    </>
  );
}
