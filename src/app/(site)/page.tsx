import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { StateFinder } from "./StateFinder";
import { GradeBands } from "./GradeBands";
import { SiteFooter } from "./SiteFooter";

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
          <p className="eye">Financial literacy</p>
          <h1 id="h-hero">
            Every student, <span className="gt">financially intelligent.</span>
          </h1>
          <p className="sub">The personal finance course for students, ready to teach, with results you can see.</p>
          <div className="row">
            <Link className="btn lg" href="/dashboard/teacher">
              Check out our demo
            </Link>
          </div>
          <ul className="stats" aria-label="At a glance">
            <li><b>13</b> courses</li>
            <li><b>80</b> class days</li>
            <li><b>1</b> semester</li>
          </ul>
        </section>

        <section className="sec wrap" id="grades" aria-labelledby="h-grades">
          <h2 id="h-grades" className="sr">Grades 9–12</h2>
          <GradeBands />
          <p className="more"><Link href="/grades">See all grades →</Link></p>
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
            <p className="eye">Requirements by state</p>
            <h2 id="h-states">Is personal finance required where you teach?</h2>
            <p className="lead">FinStack IQ fits any state: one semester, a full year, or inside another class.</p>
            <StateFinder />
          </div>
        </section>

        <section className="sec wrap" id="get-hired" aria-labelledby="h-job">
          <div className="job card">
            <div>
              <p className="eye">Get Hired · free · 11th and 12th graders</p>
              <h2 id="h-job">From résumé to first paycheck</h2>
              <p className="muted">Where the course meets real life: students put the money skills they learned in class to work at a paid internship and manage their first real paycheck. Summer 2027 pilot in San Francisco and Oakland.</p>
            </div>
            <Link className="btn" href="/level-up">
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
      <SiteFooter />
    </>
  );
}
