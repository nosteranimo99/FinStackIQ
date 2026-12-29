import { ACCESS_MAIL } from "@/lib/site/contact";
import type { Metadata } from "next";
import { demoHref } from "@/lib/site/demo";
import Link from "next/link";
import { STATES } from "@/lib/site/states";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";

export const metadata: Metadata = { title: "About · FinStack IQ" };

const APPROACH: [string, string][] = [
  ["Attitudes", "Confidence that money skills are for them."],
  ["Motivations", "Real goals: a first job, family and generational wealth."],
  ["Behaviors", "Money habits practiced in simulations until they stick."],
  ["Self-regulation", "Planning, self-control and weighing trade-offs."],
  ["Content knowledge", "Banking, budgeting, credit, taxes, investing and more."],
];

export default function AboutPage() {
  const required = STATES.filter((s) => s[2] === "Yes").length;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-a">
          <p className="eye">About us</p>
          <h1 id="h-a">
            Real-life money skills <span className="gt">for every student.</span>
          </h1>
          <p className="sub">
            FinStack IQ helps every student leave high school ready to manage money, work and independent life.
          </p>
        </section>

        <section className="wrap sec-tight">
          <div className="why">
            <div className="card">
              <span className="big">{required}</span>
              <h3>states now require personal finance to graduate</h3>
              <p className="muted">Many through a one-semester course. Districts need a course that is ready to teach.</p>
            </div>
            <div className="card">
              <span className="big">1</span>
              <h3>semester to cover all 13 topics</h3>
              <p className="muted">From banking and budgeting to credit, taxes and investing, in 80 class days.</p>
            </div>
            <div className="card">
              <span className="big">Ready</span>
              <h3>Help your teachers teach financial literacy</h3>
              <p className="muted">Every lesson comes ready to teach, with a 3-minute prep video, discussion prompts and team tasks.</p>
            </div>
          </div>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-ap">
          <p className="eye">Our approach</p>
          <h2 id="h-ap">Built to change financial behavior, not just test scores</h2>
          <ul className="ap-grid">
            {APPROACH.map(([t, d], i) => (
              <li key={t} className="card">
                <span className="n">{i + 1}</span>
                <b>{t}</b>
                <span className="muted">{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-how">
          <p className="eye">How it works</p>
          <h2 id="h-how">Teachers lead. Students practice. Everyone sees results.</h2>
          <ol className="steps">
            <li><b>Teachers lead every lesson</b><span className="muted">A 3-minute prep video, discussion prompts and team tasks.</span></li>
            <li><b>Students learn by doing</b><span className="muted">A video, a simulation, a real decision and a reflection.</span></li>
            <li><b>Growth is measured</b><span className="muted">The same pre- and post-test shows what students learned.</span></li>
          </ol>
        </section>

        <section className="cta wrap" aria-labelledby="h-cta">
          <h2 id="h-cta">Bring FinStack IQ to your school</h2>
          <div className="row">
            <Link className="btn lg" href={demoHref()}>Take the 2 minute tour</Link>
            <a className="btn ghost lg" href={ACCESS_MAIL}>Request access</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
