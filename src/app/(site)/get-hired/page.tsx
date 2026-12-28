import type { Metadata } from "next";
import { demoHref } from "@/lib/site/demo";
import Link from "next/link";
import { GET_HIRED } from "@/lib/site/grades";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";

export const metadata: Metadata = { title: "Get Hired · FinStack IQ" };

const STEPS: [string, string][] = [
  ["Build your résumé", "Turn school, clubs and helping out into a one-page résumé and a LinkedIn page."],
  ["Find real jobs", "Search openings in person and remote, and skip the scams."],
  ["Nail the interview", "Practice real questions, then take a mock interview."],
];

export default function GetHired() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-gh">
          <p className="eye">Get Hired · free · 11th and 12th graders</p>
          <h1 id="h-gh">Get Hired: <span className="gt">land your first job.</span></h1>
          <p className="sub">A self-paced course that takes students from résumé to job offer to first paycheck, no teacher needed.</p>
          <div className="row">
            <Link className="btn lg" href={demoHref("student", { go: "get-hired" })}>Try it as a student</Link>
            <Link className="btn ghost lg" href="/paid-internships">See paid internships</Link>
          </div>
          <ul className="stats" aria-label="At a glance">
            <li><b>8</b> short units</li>
            <li><b>1</b> mock interview</li>
          </ul>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-st">
          <h2 id="h-st">How it works</h2>
          <ol className="steps">
            {STEPS.map(([t, d]) => (
              <li key={t}><b>{t}</b><span className="muted">{d}</span></li>
            ))}
          </ol>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-u">
          <p className="eye">The course</p>
          <h2 id="h-u">Eight short units</h2>
          <ol className="units">
            {GET_HIRED.map(([t]) => (
              <li key={t} className="card"><b>{t}</b></li>
            ))}
          </ol>
        </section>

        <section className="wrap sec-tight" style={{ paddingBottom: 64 }}>
          <div className="job card">
            <div>
              <p className="eye">Next step</p>
              <h2>Ready for a real paycheck?</h2>
              <p className="muted">Students who finish Get Hired can apply for paid internships with our partner companies.</p>
            </div>
            <Link className="btn" href="/paid-internships">See paid internships</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
