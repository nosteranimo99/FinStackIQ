"use client";

import { useState } from "react";
import { STATES } from "@/lib/site/states";

const ROLES = ["Teacher", "Principal or school leader", "District leader", "Counselor", "Parent or family member", "Other"];
const BANDS = ["K–2", "3–5", "6–8", "9–12"];

export function RequestForm() {
  const [bands, setBands] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      "Hello FinStack IQ team,",
      "",
      "I'm interested in bringing FinStack IQ to my school or district.",
      "",
      `My name: ${f.get("name")}`,
      "",
      `My role: ${f.get("role")}`,
      "",
      `School or district: ${f.get("school")}`,
      "",
      `Grades: ${bands.join(", ")}`,
      "",
      `State: ${f.get("state")}`,
      "",
      `School email: ${f.get("email")}`,
      "",
      "Thank you!",
    ].join("\n");
    window.location.href = `mailto:info@finstackiq.com?subject=${encodeURIComponent("FinStack IQ access request")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="card rq" onSubmit={submit}>
      <label className="sf-sel">
        Your name
        <input name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label className="sf-sel">
        Your role
        <select name="role" required defaultValue="">
          <option value="" disabled>Choose a role</option>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <label className="sf-sel">
        School or district
        <input name="school" required autoComplete="organization" maxLength={120} />
      </label>
      <label className="sf-sel">
        State
        <select name="state" required defaultValue="">
          <option value="" disabled>Choose a state</option>
          {STATES.map((s) => <option key={s[0]}>{s[1]}</option>)}
        </select>
      </label>
      <fieldset className="rq-full rq-bands">
        <legend>Grades you teach or lead</legend>
        <div>
          {BANDS.map((b) => (
            <button key={b} type="button" className="rq-chip" aria-pressed={bands.includes(b)} onClick={() => setBands(bands.includes(b) ? bands.filter((x) => x !== b) : [...bands, b])}>
              {b}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="sf-sel rq-full">
        School email
        <input name="email" type="email" required autoComplete="email" maxLength={120} />
      </label>
      <div className="rq-full rq-end">
        <button className="btn lg" type="submit" disabled={bands.length === 0}>Request access</button>
        {bands.length === 0 && <span className="rq-note">Pick at least one grade band.</span>}
        {sent && <span className="rq-note" role="status">Your email app opened with your request. Press send to finish.</span>}
      </div>
    </form>
  );
}
