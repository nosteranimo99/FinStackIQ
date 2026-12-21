"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type Role = "teacher" | "student";
const HOME: Record<Role, string> = { teacher: "/dashboard/teacher", student: "/dashboard/student" };
const SESSION_KEY = "finstackiq:session";

/** Demo sign-in: there are no real accounts yet, so any email and password opens the dashboard for the chosen role. */
export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [role, setRole] = useState<Role>(params.get("as") === "student" ? "student" : "teacher");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const enter = (r: Role, who: string) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ role: r, email: who, at: Date.now() }));
    } catch {}
    router.push(HOME[r]);
  };

  return (
    <div className="card">
      <p className="eye">Welcome back</p>
      <h1 className="h2">Log in to FinStack IQ</h1>
      <div className="seg" role="group" aria-label="I am a">
        {(["teacher", "student"] as Role[]).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}>
            {r === "teacher" ? "Teacher" : "Student"}
          </button>
        ))}
      </div>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setMsg("Enter your school email address.");
          if (!password) return setMsg("Enter your password.");
          enter(role, email.trim());
        }}
      >
        <label className="field">
          School email
          <input className="in" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field">
          Password
          <input className="in" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <p className="msg" role="alert">
          {msg}
        </p>
        <button className="btn full" type="submit">
          Log in as a {role}
        </button>
      </form>
      <div className="or">or</div>
      <button className="btn ghost full" type="button" style={{ width: "100%" }} onClick={() => enter(role, "demo")}>
        Try the {role} demo, no account needed
      </button>
      <p className="note" style={{ marginTop: 14 }}>
        Demo sign-in: accounts aren’t live yet, so any email and password opens the {role} dashboard. Names and results inside are made up.
      </p>
    </div>
  );
}
