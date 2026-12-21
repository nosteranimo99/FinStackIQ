import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { StateFinder } from "./StateFinder";

const GRADES: [string, string, string][] = [
  ["K–2", "Stories and coin games", "30-minute lessons"],
  ["3–5", "Plans and first businesses", "45-minute lessons"],
  ["6–8", "Save it or invest it?", "60-minute lessons"],
  ["9–12", "The full personal finance course", "13 courses, one semester"],
];

const APP: [string, string, string, string[]][] = [
  ["For teachers", "/dashboard/teacher", "See the teacher demo", ["Today’s lesson and who needs help", "A 3-minute prep video for every lesson", "Pre- and post-test growth"]],
  ["For students", "/dashboard/student", "See the student demo", ["Every lesson, next one ready", "Videos, simulations and real decisions", "Money tools and Get Hired"]],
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
          <p className="eye">Financial literacy, K–12</p>
          <h1 id="h-hero">
            Every student, <span className="gt">financially intelligent.</span>
          </h1>
          <p className="sub">Ready-to-teach personal finance lessons, with results you can see.</p>
          <div className="row">
            <Link className="btn lg" href="/dashboard/teacher">
              Check out our demo
            </Link>
            <a className="btn ghost lg" href="#states">
              Requirements by state
            </a>
          </div>
          <ul className="stats" aria-label="At a glance">
            <li><b>13</b> courses</li>
            <li><b>80</b> class days</li>
            <li><b>Free</b> for every school</li>
          </ul>
        </section>

        <section className="sec wrap" id="grades" aria-labelledby="h-grades">
          <p className="eye">Every grade</p>
          <h2 id="h-grades">Lessons from kindergarten to senior year</h2>
          <ul className="bands">
            {GRADES.map(([g, t, m]) => (
              <li key={g} className="band">
                <span className="g">Grades {g}</span>
                <b>{t}</b>
                <span className="muted">{m}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec wrap" id="app" aria-labelledby="h-app">
          <p className="eye">The app</p>
          <h2 id="h-app">One dashboard for the whole class</h2>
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
            <p className="eye">Requirements by state</p>
            <h2 id="h-states">Is personal finance required where you teach?</h2>
            <p className="lead">FinStack IQ fits any state: one semester, a full year, or inside another class.</p>
            <StateFinder />
          </div>
        </section>

        <section className="sec wrap" id="get-hired" aria-labelledby="h-job">
          <div className="job card">
            <div>
              <p className="eye">Get Hired · free · ages 16+</p>
              <h2 id="h-job">From résumé to first paycheck</h2>
              <p className="muted">Eight self-paced lessons. Summer 2027 internship pilot in San Francisco and Oakland.</p>
            </div>
            <Link className="btn" href="/dashboard/student">
              Start Get Hired
            </Link>
          </div>
        </section>

        <section className="cta wrap" aria-labelledby="h-cta">
          <h2 id="h-cta">Bring FinStack IQ to your school</h2>
          <div className="row">
            <Link className="btn lg" href="/dashboard/teacher">
              Check out our demo
            </Link>
            <a className="btn ghost lg" href="mailto:info@finstackiq.com?subject=FinStack%20IQ%20access">
              Request access
            </a>
          </div>
        </section>
      </main>
      <footer className="ft">
        <div className="wrap">
          <span>© 2027 FinStack IQ · info@finstackiq.com</span>
          <span>Demo only: names and results in the app are made up.</span>
        </div>
      </footer>
    </>
  );
}
