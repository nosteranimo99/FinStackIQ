"use client";

import { useState } from "react";
import { STATES, STATES_CHECKED } from "@/lib/site/states";

const KIND = { Yes: "yes", "Not always": "some", No: "no" } as const;

export function StateFinder() {
  const [code, setCode] = useState("CA");
  const st = STATES.find((s) => s[0] === code) ?? STATES[0];
  const count = (r: string) => STATES.filter((s) => s[2] === r).length;

  return (
    <div className="sf">
      <div className="sf-grid" role="group" aria-label="Pick a state">
        {STATES.map(([c, name, req]) => (
          <button
            key={c}
            type="button"
            className={`sf-t ${KIND[req]}`}
            aria-pressed={c === code}
            aria-label={`${name}: ${req}`}
            title={name}
            onClick={() => setCode(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="sf-side">
        <label className="sf-sel">
          <span>Your state</span>
          <select value={code} onChange={(e) => setCode(e.target.value)}>
            {STATES.map(([c, name]) => (
              <option key={c} value={c}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="sf-card" aria-live="polite">
          <span className={`pill ${KIND[st[2]]}`}>{st[2] === "Yes" ? "Required" : st[2] === "No" ? "Not required" : "Not always"}</span>
          <h3>{st[1]}</h3>
          <p>{st[3]}.</p>
          <p className="muted">{st[4]}.</p>
        </div>
        <ul className="sf-key">
          <li><i className="yes" /> {count("Yes")} required</li>
          <li><i className="some" /> {count("Not always")} not always</li>
          <li><i className="no" /> {count("No")} not required</li>
        </ul>
        <p className="note">Checked {STATES_CHECKED}. Rules change, so confirm with your state.</p>
      </div>
    </div>
  );
}
