import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

const APPROACH: [string, string][] = [
  ["Attitudes", "Confidence, hope and a sense that money skills are for them."],
  ["Motivations", "Real goals: a first job, family, community and generational wealth."],
  ["Behaviors", "Money habits practiced in simulations until they stick."],
  ["Self-regulation", "Planning, self-control and weighing trade-offs over time."],
  ["Content knowledge", "Banking, budgeting, credit, taxes, investing and more."],
];

const TEACHER_FEATURES: [string, string][] = [
  ["Today", "the lesson you’re teaching, who’s behind and what to do next"],
  ["Course calendar", "every class day of the 16-week course, by month"],
  ["Prep videos and materials", "a short prep video and slides for every lesson"],
  ["Student progress", "lesson completion and status for every student"],
  ["Assessments", "pre- and post-test growth for the whole class"],
];

const STUDENT_FEATURES: [string, string][] = [
  ["My Stack", "every lesson in the course, with the next one ready to go"],
  ["Lessons", "a video, a simulation, a real decision and a knowledge check"],
  ["Money Tools", "calculators for budgets, savings and paychecks"],
  ["Get Hired", "a self-paced path to a first job, from résumé to paycheck"],
];

export default function SiteHome() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="h-hero">
          <div>
            <p className="eye">K–12 financial literacy</p>
            <h1 id="h-hero">
              Every classroom. Every student. <span className="gt">Financially intelligent.</span>
            </h1>
            <p className="sub">
              Teachers lead every lesson. Students practice with videos, simulations and team challenges. FinStack IQ measures the results, from
              the first pre-test to the last post-test.
            </p>
            <div className="row">
              <Link className="btn lg" href="/dashboard/teacher">
                Check out our demo
              </Link>
              <a className="btn ghost lg" href="#how">
                See how it works
              </a>
            </div>
          </div>
          <ol className="flow" id="how" aria-label="How FinStack IQ works">
            <li className="card">
              <span className="n">1</span>
              <div>
                <h2 className="h3">Teachers lead every lesson</h2>
                <p className="muted">Discussion prompts, team tasks and a short prep video for every lesson.</p>
              </div>
            </li>
            <li className="card">
              <span className="n">2</span>
              <div>
                <h2 className="h3">Students practice</h2>
                <p className="muted">Videos, simulations and team challenges at three levels. Every answer is scored.</p>
              </div>
            </li>
            <li className="card">
              <span className="n">3</span>
              <div>
                <h2 className="h3">Everyone sees the results</h2>
                <p className="muted">Pre- and post-test growth for teachers, and progress for every student.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="sec" id="app" aria-labelledby="h-app">
          <div className="sec-h">
            <p className="eye">Inside the app</p>
            <h2 className="h2" id="h-app">One dashboard for teachers and students</h2>
            <p className="muted">See the teacher view that runs the class, or the student view that learns at their own pace. Everyone sees the same course.</p>
          </div>
          <div className="grid g2">
            <div className="card appcard t">
              <span className="pill ok">For teachers</span>
              <h3 className="h3">Everything you need to teach tomorrow</h3>
              <ul className="feat">
                {TEACHER_FEATURES.map(([b, t]) => (
                  <li key={b}>
                    <span>
                      <b>{b}:</b> {t}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="btn" href="/dashboard/teacher">
                See the teacher demo
              </Link>
            </div>
            <div className="card appcard s">
              <span className="pill vio">For students</span>
              <h3 className="h3">Learn by making real money decisions</h3>
              <ul className="feat">
                {STUDENT_FEATURES.map(([b, t]) => (
                  <li key={b}>
                    <span>
                      <b>{b}:</b> {t}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="btn" href="/dashboard/student">
                See the student demo
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" id="courses" aria-labelledby="h-courses">
          <div className="sec-h">
            <p className="eye">Courses</p>
            <h2 className="h2" id="h-courses">Built for state personal finance requirements</h2>
            <p className="muted">
              Thirteen courses cover the core content areas states require. The first two are open now, plus a free bonus class for students 16 and
              older.
            </p>
          </div>
          <div className="paths">
            <div className="card path open">
              <span className="num">COURSE 1 · OPEN</span>
              <h3 className="h3">Banking &amp; Everyday Money</h3>
              <p>Choose accounts that fit, avoid fees, and know how your deposits are protected.</p>
              <ul>
                <li>Checking vs. savings</li>
                <li>Reading fee schedules</li>
                <li>APY and deposit insurance</li>
              </ul>
            </div>
            <div className="card path open">
              <span className="num">COURSE 2 · OPEN</span>
              <h3 className="h3">Budgeting &amp; Independent Living</h3>
              <p>Plan with take-home pay, sort needs and wants, price a first apartment and build a My Money Plan.</p>
              <ul>
                <li>Net vs. gross pay</li>
                <li>Pay yourself first</li>
                <li>Emergency funds</li>
              </ul>
            </div>
            <div className="card path bonus">
              <span className="num">FREE BONUS CLASS · AGES 16+</span>
              <h3 className="h3">Get Hired: The Teen Job Playbook</h3>
              <p>Eight self-paced lessons: résumé, job search, work permits, interviews, your first paycheck and starting strong at work.</p>
              <ul>
                <li>Résumé, LinkedIn and networking</li>
                <li>Interviews and a mock interview</li>
                <li>Your first pay stub</li>
              </ul>
            </div>
          </div>
          <p className="note" style={{ marginTop: 12 }}>
            Eleven more courses, from credit and taxes to investing and paying for college, come with the full course.
          </p>
        </section>

        <section className="sec card" aria-labelledby="h-stack">
          <span className="pill ok">A plan for every paycheck</span>
          <h2 className="h2" id="h-stack" style={{ marginTop: 12 }}>
            Stack First
          </h2>
          <p className="muted" style={{ marginTop: 8, maxWidth: "64ch" }}>
            Save and invest first, then spend. Students compare Stack First with the common 50/30/20 guideline and see why saving more, sooner, builds
            generational wealth.
          </p>
          <div className="split" role="img" aria-label="Stack First: 50% save and invest, 25% needs, 25% wants">
            <span style={{ flex: 50, background: "var(--mint)" }}>
              <b>50%</b> Saving and investing
            </span>
            <span style={{ flex: 25, background: "var(--cyan)" }}>
              <b>25%</b> Needs
            </span>
            <span style={{ flex: 25, background: "var(--violet)" }}>
              <b>25%</b> Wants
            </span>
          </div>
        </section>

        <section className="sec card" aria-labelledby="h-ap">
          <p className="eye">Our approach</p>
          <h2 className="h3" id="h-ap">Built to change financial behavior, not just test scores</h2>
          <ol className="ap">
            {APPROACH.map(([b, t], i) => (
              <li key={b}>
                <span className="ap-n">{i + 1}</span>
                <div>
                  <b>{b}</b>
                  <p>{t}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="sec card" aria-labelledby="h-req">
          <h2 className="h2" id="h-req">Ready for your state’s graduation requirement</h2>
          <div className="facts">
            <div>
              <b>30</b>
              <span>states now require a standalone personal finance course of at least one semester to graduate</span>
            </div>
            <div>
              <b>1 semester</b>
              <span>an 80-day course made of 13 short courses, ready for a full semester requirement</span>
            </div>
            <div>
              <b>Pre + post</b>
              <span>the same test before and after every course, so teachers and schools see real growth</span>
            </div>
          </div>
        </section>

        <section className="sec grid g2" aria-label="Free and Plus">
          <div className="card">
            <span className="pill ok">Always free</span>
            <h2 className="h3" style={{ marginTop: 10 }}>
              Free for every teacher and student
            </h2>
            <ul className="list">
              <li>Banking &amp; Everyday Money and Budgeting &amp; Independent Living</li>
              <li>Pre- and post-tests and the teacher progress dashboard</li>
              <li>Get Hired: The Teen Job Playbook, for ages 16+ and grades 11–12</li>
            </ul>
          </div>
          <div className="card">
            <span className="pill vio">FinStack IQ Plus · district license</span>
            <h2 className="h3" style={{ marginTop: 10 }}>
              Plus for schools and districts
            </h2>
            <ul className="list">
              <li>The full 13-course semester</li>
              <li>Principal and district dashboards</li>
              <li>Graduation tracking across schools</li>
            </ul>
          </div>
        </section>

        <section className="sec card job" id="get-hired" aria-labelledby="h-job">
          <div>
            <span className="pill vio">Get Hired · Free · Ages 16+ · Grades 11–12</span>
            <h2 className="h2" id="h-job" style={{ marginTop: 12 }}>
              Summer jobs go fast. Will you be ready?
            </h2>
            <p className="muted" style={{ marginTop: 8 }}>
              A résumé, STAR interview stories, a practice mock interview and paycheck know-how. FinStack IQ provides the preparation; employers make
              the final decision.
            </p>
            <p className="note" style={{ marginTop: 10 }}>
              Limited summer 2027 internship pilot in San Francisco and Oakland, California, only. Parent/Guardian supervision is required before
              students pursue employment opportunities.
            </p>
          </div>
          <Link className="btn" href="/dashboard/student">
            Start Get Hired
          </Link>
        </section>

        <section className="sec card cta" aria-labelledby="h-cta">
          <div>
            <h2 className="h2" id="h-cta">
              Bring FinStack IQ to your school
            </h2>
            <p className="muted" style={{ marginTop: 6 }}>
              Want to see it first? Try the demo, no account needed.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a className="btn ghost" href="mailto:edu@finstackiq.com?subject=FinStack%20IQ%20access">
              Request access
            </a>
            <Link className="btn" href="/dashboard/teacher">
              Check out our demo
            </Link>
          </div>
        </section>
      </main>
      <footer className="ft">
        <div className="wrap">
          <b style={{ color: "#fff" }}>FinStack IQ</b> · Financial literacy for every classroom · <a href="mailto:edu@finstackiq.com">edu@finstackiq.com</a>
          <br />
          Demo only: all names and results in the app are made up.
        </div>
      </footer>
    </>
  );
}
