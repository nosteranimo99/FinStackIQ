"use client";

import { useState } from "react";

// A trimmed preview of the FinStack IQ Level Up: Get Hired app (sample data, all fictional).
const VIEWS = ["Student", "Parent", "Employer", "School"] as const;
type View = (typeof VIEWS)[number];

const ROLES: [string, string, string][] = [
  ["Accounts Payable Assistant", "Golden Gate Harbor Bank", "Financial District"],
  ["Help Desk Support", "Fogline Software", "SoMa"],
  ["Data Analytics Assistant", "Sutro Cloud Systems", "Mission Bay"],
  ["Project Coordinator Assistant", "Union Square Grand Hotel", "Union Square"],
];

const STEPS: [string, boolean][] = [
  ["Verified by school", true],
  ["Parent permission signed", true],
  ["Prep course: 10 of 10", true],
  ["Job board unlocked", true],
  ["Hired", false],
];

function Check({ on }: { on: boolean }) {
  return <i className={`hp-dot ${on ? "on" : ""}`} aria-hidden="true">{on ? "✓" : ""}</i>;
}

export function HiredPreview() {
  const [v, setV] = useState<View>("Student");
  return (
    <div className="hp">
      <div className="hp-top">
        <div>
          <b>FinStack IQ internships</b>
          <span>Summer 2027 pilot · San Francisco and Oakland</span>
        </div>
        <div className="hp-tabs" role="tablist" aria-label="Who is looking">
          {VIEWS.map((x) => (
            <button key={x} type="button" role="tab" aria-selected={v === x} onClick={() => setV(x)}>
              {x}
            </button>
          ))}
        </div>
      </div>

      <div className="hp-body" role="tabpanel">
        {v === "Student" && (
          <div className="hp-grid">
            <div className="hp-card">
              <div className="hp-who"><span className="av">MT</span><div><b>Maya T.</b><span>Grade 11 · Harbor View High School</span></div></div>
              <ul className="hp-steps">
                {STEPS.map(([t, on]) => (
                  <li key={t}><Check on={on} />{t}</li>
                ))}
              </ul>
            </div>
            <div className="hp-card">
              <h4>Open roles</h4>
              <ul className="hp-list">
                {ROLES.map(([r, c, n]) => (
                  <li key={r}>
                    <div><b>{r}</b><span>{c} · {n}</span></div>
                    <span className="hp-btn">Apply</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {v === "Parent" && (
          <div className="hp-grid">
            <div className="hp-card">
              <h4>Maya’s progress</h4>
              <ul className="hp-steps">
                <li><Check on />Permission slip signed</li>
                <li><Check on />Prep course finished</li>
                <li><Check on={false} />Work permit</li>
              </ul>
            </div>
            <div className="hp-card">
              <h4>Updates</h4>
              <ul className="hp-list">
                <li><div><b>Running late</b><span>Bus is 20 minutes behind. There by 1:20.</span></div></li>
                <li><div><b>Schedule change</b><span>Field trip Tuesday. Can I work Wednesday?</span></div></li>
              </ul>
            </div>
          </div>
        )}

        {v === "Employer" && (
          <div className="hp-grid">
            <div className="hp-card">
              <h4>Your roles</h4>
              <ul className="hp-list">
                <li><div><b>Accounts Payable Assistant</b><span>Summer · 8 weeks</span></div><span className="pill yes">2 hired</span></li>
                <li><div><b>Junior Financial Analyst</b><span>Fall and spring</span></div><span className="pill some">Open</span></li>
              </ul>
            </div>
            <div className="hp-card">
              <h4>Top candidates</h4>
              <ul className="hp-list">
                <li><div><b>Maya T.</b><span>Harbor View High School</span></div><span className="hp-fit">94% fit</span></li>
                <li><div><b>Jordan P.</b><span>Lakeshore High School</span></div><span className="hp-fit">88% fit</span></li>
                <li><div><b>Ava R.</b><span>Eastside Prep Academy</span></div><span className="hp-fit">81% fit</span></li>
              </ul>
            </div>
          </div>
        )}

        {v === "School" && (
          <div className="hp-grid">
            <div className="hp-card hp-kpis">
              <div><b>42</b><span>students verified</span></div>
              <div><b>31</b><span>finished prep</span></div>
              <div><b>12</b><span>hired</span></div>
            </div>
            <div className="hp-card">
              <h4>Students</h4>
              <ul className="hp-list">
                <li><div><b>Maya T.</b><span>Grade 11</span></div><span className="pill yes">Hired</span></li>
                <li><div><b>Jordan P.</b><span>Grade 12</span></div><span className="pill some">Applying</span></li>
                <li><div><b>Ava R.</b><span>Grade 11</span></div><span className="pill no">Prep course</span></li>
              </ul>
            </div>
          </div>
        )}
      </div>
      <p className="hp-note">Sample data. Every name is made up.</p>
    </div>
  );
}
