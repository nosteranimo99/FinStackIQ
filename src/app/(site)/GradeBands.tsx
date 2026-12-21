"use client";

import Link from "next/link";
import { useState } from "react";

type Band = { id: string; label: string; mins: string; lessons: [string, string][] };

const K8: Band[] = [
  { id: "k2", label: "K–2", mins: "30-minute lessons", lessons: [["Nia and the red kite", "Needs, wants and stacking coins first"], ["Leo and the sunflower seeds", "Naming, counting and trading coins"]] },
  { id: "35", label: "3–5", mins: "45-minute lessons", lessons: [["Make a plan for your money", "Earn, save, spend and give with a simple plan"], ["Kai starts a plant stand", "Costs, prices and a first small business"]] },
  { id: "68", label: "6–8", mins: "60-minute lessons", lessons: [["Save it or invest it?", "How money grows over time"], ["Amara picks an account", "Choosing a bank account that fits"]] },
];

const COURSES = [
  "Banking & Everyday Money", "Budgeting & Independent Living", "Employment & Net Income", "Credit & Credit Scores",
  "Loans & Borrowing", "Insurance & Managing Risk", "Taxes & the Tax System", "Investing & Building Wealth",
  "Consumer Protection & Scams", "Paying for College & Career Training", "Money Psychology", "Charitable Giving",
  "Major Decisions & Digital Money",
];
const BONUS = ["Get Hired", "Gambling and the Prediction Markets", "Invest in Yourself", "Stack First"];

export function GradeBands() {
  const [sel, setSel] = useState("912");
  const k8 = K8.find((b) => b.id === sel);

  return (
    <div className="gb">
      <div className="gb-tabs" role="tablist" aria-label="Grades">
        {K8.map((b) => (
          <button key={b.id} type="button" role="tab" aria-selected={sel === b.id} aria-controls="gb-panel" className={`gb-tab c-${b.id}`} onClick={() => setSel(b.id)}>
            <span className="g">Grades {b.label}</span>
            <span className="m">{b.mins}</span>
          </button>
        ))}
        <button type="button" role="tab" aria-selected={sel === "912"} aria-controls="gb-panel" className="gb-tab c-912 main" onClick={() => setSel("912")}>
          <span className="tag">Main course</span>
          <span className="g">Grades 9–12</span>
          <span className="m">13 courses · one semester</span>
        </button>
      </div>

      <div id="gb-panel" role="tabpanel" className={`gb-panel c-${sel}`}>
        {k8 ? (
          <>
            <div className="gb-head">
              <h3>Grades {k8.label}</h3>
              <span className="pill yes">Free · Open now</span>
            </div>
            <div className="gb-lessons">
              {k8.lessons.map(([t, d]) => (
                <div key={t} className="gb-lesson">
                  <b>{t}</b>
                  <span className="muted">{d}</span>
                  <span className="note">{k8.mins.replace(" lessons", "")} · stories, games and videos</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="gb-head">
              <div>
                <h3>The personal finance course</h3>
                <p className="muted">13 courses in 80 class days, built for state graduation requirements. Pre- and post-tests show growth.</p>
              </div>
              <Link className="btn" href="/dashboard/teacher">Check out our demo</Link>
            </div>
            <ol className="gb-courses">
              {COURSES.map((c, i) => (
                <li key={c}><span>{i + 1}</span>{c}</li>
              ))}
            </ol>
            <p className="gb-bonus"><b>Free Level Up classes:</b> {BONUS.join(" · ")}</p>
          </>
        )}
      </div>
    </div>
  );
}
