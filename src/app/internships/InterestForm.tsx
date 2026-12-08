"use client";

import { useState, type FormEvent } from "react";

const ROLES = ["Student", "Teacher", "Employer", "District"] as const;
type Role = (typeof ROLES)[number];

const PLACEHOLDER: Record<Role, string> = {
  Student: "Your name and school",
  Teacher: "Your name and school",
  Employer: "Your name and company",
  District: "Your name and district",
};

export function InterestForm() {
  const [role, setRole] = useState<Role>("Student");
  const [who, setWho] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!who.trim()) return;
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="card teal-wash grid gap-4 p-6 sm:p-8">
      <div>
        <p className="kicker">Hear first</p>
        <h2 className="font-display mt-2 text-2xl">Applications are not open yet.</h2>
      </div>
      <div role="radiogroup" aria-label="I am a" className="flex flex-wrap gap-2">
        {ROLES.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={role === r}
            onClick={() => {
              setRole(r);
              setSent(false);
            }}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${role === r ? "bg-teal text-bg" : "border border-line text-muted hover:text-ink"}`}
          >
            {r}
          </button>
        ))}
      </div>
      <input
        className="input"
        value={who}
        onChange={(e) => {
          setWho(e.target.value);
          setSent(false);
        }}
        placeholder={PLACEHOLDER[role]}
        aria-label={PLACEHOLDER[role]}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={!who.trim()}>
          Keep me posted
        </button>
        {sent ? <span className="pop-in font-bold text-teal">Noted in this preview. Nothing is sent.</span> : null}
      </div>
    </form>
  );
}
