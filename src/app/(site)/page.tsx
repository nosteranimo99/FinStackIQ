import { ACCESS_MAIL } from "@/lib/site/contact";
import Link from "next/link";
import { demoHref } from "@/lib/site/demo";
import { SiteHeader } from "./SiteHeader";
import { StateFinder } from "./StateFinder";
import { BandCards } from "./Bits";
import { SiteFooter } from "./SiteFooter";

const APP: [string, string, string, string[]][] = [
  ["For teachers", demoHref("teacher"), "See the teacher demo", ["Today’s lesson and who needs help", "A 3-minute prep video for every lesson", "Pre- and post-test growth"]],
  ["For students", demoHref("student"), "See the student demo", ["Every lesson, next one ready", "Videos, simulations and real decisions", "Money tools and Get Hired"]],
];

export default function SiteHome() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero wrap" aria-labelledby="h-hero">
          <p className="eye">Financial literacy</p>
          <h1 id="h-hero">
            <span style={{ display: "block" }}>Every classroom.</span>
            <span style={{ display: "block" }}>Every student.</span>
            <span className="gt">Financially intelligent.</span>
          </h1>
          <p className="sub">Teachers lead every K–12 lesson, 30 to 90 minutes. Level Up bonus courses are done by students on their own. Students practice what they learned. FinStack IQ measures the results, school by school.</p>
          <div className="row">
            <Link className="btn lg" href={demoHref()}>
              Take the 2 minute tour
            </Link>
          </div>
        </section>

        <section className="sec wrap" id="grades" aria-labelledby="h-grades">
          <p className="eye">Grades</p>
          <h2 id="h-grades">Lessons for every teacher, K–12</h2>
          <BandCards />
        </section>

        <section className="sec wrap" id="app" aria-labelledby="h-app">
          <p className="eye">The demo</p>
          <h2 id="h-app">The tools teachers need to teach financial literacy</h2>
          <div className="duo">
            {APP.map(([t, href, cta, items]) => (
              <div key={t} className="card">
                <h3>{t}</h3>
                <ul className="ticks">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <Link className="btn ghost sm" href={href}>
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="sec tint" id="states" aria-labelledby="h-states">
          <div className="wrap">
            <p className="eye">Requirements for high school by state</p>
            <h2 id="h-states">Is personal finance required where you teach?</h2>
            <p className="lead">FinStack IQ fits any state: one semester, a full year, or inside another class.</p>
            <StateFinder />
          </div>
        </section>

        <section className="sec wrap" id="get-hired" aria-labelledby="h-job">
          <p className="eye">For 11th and 12th graders</p>
          <h2 id="h-job">From résumé to first paycheck</h2>
          <p className="lead">Where the course meets real life: students put the money skills they learned in class to work.</p>
          <div className="duo">
            <div className="card">
              <h3>Get Hired</h3>
              <p className="muted">A self-paced course: résumé, LinkedIn, finding real jobs and interviews. Eight short units with videos.</p>
              <Link className="btn ghost sm" href="/get-hired">See Get Hired</Link>
            </div>
            <div className="card">
              <h3>Internships</h3>
              <p className="muted">Internships with partner companies, and a first real paycheck to manage. Summer 2027 pilot in San Francisco and Oakland.</p>
              <Link className="btn ghost sm" href="/internships">See internships</Link>
            </div>
          </div>
        </section>

        <section className="cta wrap" aria-labelledby="h-cta">
          <h2 id="h-cta">Bring FinStack IQ to your school</h2>
          <div className="row">
            <Link className="btn lg" href={demoHref()}>
              Take the 2 minute tour
            </Link>
            <a className="btn ghost lg" href={ACCESS_MAIL}>
              Request access
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
