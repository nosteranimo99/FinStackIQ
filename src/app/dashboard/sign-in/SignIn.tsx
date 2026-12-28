"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/dash/ui";
import { K8_STUDENT, type K8Slug } from "@/lib/site/k8lessons";
import { DEMO_BANDS, DEMO_ROLES, demoTarget, type DemoBand, type DemoRole } from "@/lib/site/demo";

/** Demo sign-in: stands where the real login will go. No password; pick who you are and continue. */
export function SignIn({ as, grades, go }: { as: DemoRole; grades: DemoBand | null; go: string }) {
  const router = useRouter();
  const [role, setRole] = useState<DemoRole>(as);
  const [band, setBand] = useState<DemoBand | null>(grades);
  const [student, setStudent] = useState(go === "get-hired" ? "get-hired" : "stack");
  const pick = DEMO_ROLES.find((r) => r.id === role)!;
  const needBand = role === "teacher" && !band;
  const k8 = role === "student" && band && band !== "9-12" ? K8_STUDENT[band as K8Slug] : null;
  const who = k8 ? `${k8.name}, ${k8.grade}` : pick.who + (role === "teacher" && band ? `, grades ${DEMO_BANDS.find((b) => b.id === band)!.label}` : "");
  const target = demoTarget(role, band ?? "9-12", student === "get-hired" ? "get-hired" : undefined);

  return (
    <div className="split signin">
      <aside className="split__panel">
        <Logo href="/" />
        <p className="split__line">Every student, financially intelligent.</p>
        <p className="muted small">
          One app for teachers, students, principals, districts and families.{" "}
          <Link href="/">Back to the website</Link>
        </p>
      </aside>
      <div className="split__form">
        <form
          className="auth"
          onSubmit={(e) => {
            e.preventDefault();
            if (!needBand) router.push(target);
          }}
        >
          <div className="stack-y" style={{ gap: 6 }}>
            <span className="eyebrow">Demo account · no password needed</span>
            <h1>Sign in to FinStack IQ</h1>
          </div>

          <fieldset className="stack-y signin__roles" style={{ gap: 8 }}>
            <legend className="field__label">I’m a</legend>
            {DEMO_ROLES.map((r) => (
              <label key={r.id} className="option-card">
                <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} />
                <span>
                  <strong>{r.label}</strong>
                  <span className="small muted">{r.what}</span>
                </span>
              </label>
            ))}
          </fieldset>

          {(role === "teacher" || role === "student") && (
            <div className="stack-y" style={{ gap: 8 }}>
              <span className="field__label" id="gb-l">{role === "teacher" ? "Grades I teach" : "My grade"}</span>
              <div className="segmented" role="group" aria-labelledby="gb-l">
                {DEMO_BANDS.map((b) => (
                  <button key={b.id} type="button" aria-pressed={(band ?? (role === "student" ? "9-12" : null)) === b.id} onClick={() => setBand(b.id)}>
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {role === "student" && !k8 && (
            <div className="stack-y" style={{ gap: 8 }}>
              <span className="field__label" id="st-l">Open</span>
              <div className="segmented" role="group" aria-labelledby="st-l">
                <button type="button" aria-pressed={student === "stack"} onClick={() => setStudent("stack")}>My Stack</button>
                <button type="button" aria-pressed={student === "get-hired"} onClick={() => setStudent("get-hired")}>Get Hired</button>
              </div>
            </div>
          )}

          <div className="field">
            <span className="field__label">Signed in as</span>
            <input className="input" readOnly value={who} aria-label="Demo account" />
          </div>
          <button className="btn btn--primary btn--lg btn--block" type="submit" disabled={needBand}>
            {needBand ? "Pick your grades to continue" : "Continue to the demo"}
          </button>
          <p className="small muted">Real accounts with your own login are coming soon.</p>
        </form>
      </div>
    </div>
  );
}
