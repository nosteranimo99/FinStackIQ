import type { Metadata } from "next";
import { DEMO_BANDS, demoHref } from "@/lib/site/demo";
import { BandCards } from "../Bits";
import Link from "next/link";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";

export const metadata: Metadata = { title: "Who it's for · FinStack IQ" };

type Role = { name: string; role: string; sees: string[]; why: string; href: string; cta: string };

const ROLES: Role[] = [
  {
    name: "Teachers",
    role: "Lead every lesson",
    sees: ["Today’s lesson with a 3-minute prep video", "The full semester calendar", "Each student’s progress and scores"],
    why: "Any teacher can teach financial literacy, no finance background needed.",
    href: demoHref("teacher"),
    cta: "See the teacher view",
  },
  {
    name: "Students",
    role: "Learn by doing",
    sees: ["My Stack: every course and lesson", "Simulations, vocab and real decisions", "Get Hired internships in 11th and 12th grade"],
    why: "Real money skills they will use in their first job and beyond.",
    href: demoHref("student"),
    cta: "See the student view",
  },
  {
    name: "Principals",
    role: "Track the school",
    sees: ["Every class and teacher at a glance", "Progress by course", "Get Hired students and hires"],
    why: "Proof the school meets its graduation requirement.",
    href: demoHref("principal"),
    cta: "See the principal view",
  },
  {
    name: "Districts",
    role: "See every school",
    sees: ["Progress across all schools", "Which schools need support", "Get Hired results district-wide"],
    why: "One view to roll out the course and report results.",
    href: demoHref("district"),
    cta: "See the district view",
  },
  {
    name: "Families",
    role: "Stay in the loop",
    sees: ["What their child is learning, K–12", "Family games: Need or want? and Scam Spotter", "Internship permission slips and updates"],
    why: "Families back every step from first lesson to first paycheck.",
    href: demoHref("family"),
    cta: "See the family page",
  },
];

export default function WhoPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-w">
          <p className="eye">Who it’s for</p>
          <h1 id="h-w">
            One app, <span className="gt">five roles.</span>
          </h1>
          <p className="sub">What each person sees in FinStack IQ, and why they matter.</p>
        </section>

        <section className="wrap sec-tight">
          <ul className="roles">
            {ROLES.map((r) => (
              <li key={r.name} className="card role">
                <div className="role-head">
                  <h2>{r.name}</h2>
                  <span className="tag">{r.role}</span>
                </div>
                <ul className="ticks">
                  {r.sees.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="role-why"><b>Why it matters:</b> {r.why}</p>
                {r.name === "Teachers" ? (
                  <div className="role-bands">
                    <span className="muted">See the teacher view for grades</span>
                    <div className="row">
                      {DEMO_BANDS.map((b) => (
                        <Link key={b.id} className="btn ghost sm" href={demoHref("teacher", { grades: b.id })}>{b.label}</Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link className="btn ghost sm" href={r.href}>{r.cta}</Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec-tight" id="grades" aria-labelledby="h-grades">
          <p className="eye">Grades</p>
          <h2 id="h-grades">Lessons for every teacher, K–12</h2>
          <BandCards />
        </section>

        <section className="cta wrap" aria-labelledby="h-cta">
          <h2 id="h-cta">Bring FinStack IQ to your school</h2>
          <div className="row">
            <Link className="btn lg" href={demoHref()}>Check out our demo</Link>
            <a className="btn ghost lg" href="mailto:info@finstackiq.com?subject=FinStack%20IQ%20access">Request access</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
