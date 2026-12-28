import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { HiredPreview } from "./HiredPreview";

export const metadata: Metadata = { title: "Paid internships · FinStack IQ" };

const MAIL = "mailto:info@finstackiq.com?subject=FinStack%20IQ%20internships";

const STEPS: [string, string][] = [
  ["Get ready", "Finish the free Get Hired course."],
  ["Get matched", "Apply to local employers on the job board."],
  ["Get paid", "Work a real job and earn a paycheck."],
];

export default function PaidInternships() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-lu">
          <p className="eye">Paid internships · 11th and 12th graders</p>
          <h1 id="h-lu">
            Paid internships with <span className="gt">real companies.</span>
          </h1>
          <p className="sub">We partner with local companies so juniors and seniors can put what they learned in class to work at real paid jobs, and manage their first paycheck.</p>
          <div className="row">
            <a className="btn lg" href={MAIL}>Get in touch</a>
          </div>
          <ul className="stats" aria-label="At a glance">
            <li><b>8</b> weeks, summer 2027</li>
            <li><b>2</b> cities, San Francisco and Oakland</li>
          </ul>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-app">
          <h2 id="h-app">One app for students, parents, employers and schools</h2>
          <HiredPreview />
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-st">
          <h2 id="h-st">For students</h2>
          <ol className="steps">
            {STEPS.map(([t, d]) => (
              <li key={t}><b>{t}</b><span className="muted">{d}</span></li>
            ))}
          </ol>
        </section>

        <section className="wrap sec-tight">
          <div className="duo">
            <div className="card">
              <h3>For parents</h3>
              <p className="muted">Sign a permission slip and get every schedule update.</p>
            </div>
            <div className="card">
              <h3>For partner companies</h3>
              <p className="muted">Host an intern, pay them directly and meet local talent early.</p>
              <a className="btn ghost sm" href={MAIL}>Become a partner</a>
            </div>
          </div>
          <p className="note" style={{ marginTop: 14 }}>Parent/Guardian supervision is required before students pursue employment opportunities.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
