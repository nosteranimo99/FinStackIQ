import type { Metadata } from "next";
import Link from "next/link";
import { BANDS, bandClass } from "@/lib/site/grades";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FamilyGames } from "../FamilyGames";
import { VideoCard } from "../Bits";

export const metadata: Metadata = { title: "Families · FinStack IQ" };

export default function FamiliesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-f">
          <p className="eye">For families</p>
          <h1 id="h-f">Money talk <span className="gt">starts at home.</span></h1>
          <p className="sub">See what your child is learning, follow their progress and play together. Free, with no ads.</p>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-learn">
          <p className="eye">What your child is learning</p>
          <h2 id="h-learn">One question to ask at dinner</h2>
          <div className="bands4">
            {BANDS.map((b) => (
              <div key={b.slug} className={`pick-card ${bandClass(b.slug)}`}>
                <span className="g">Grades {b.label}</span>
                <b>{b.open[0][0]}</b>
                <span className="muted">{b.open[0][1]}</span>
                <span className="note" style={{ marginTop: 6 }}>Ask: “{b.ask}”</span>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-watch">
          <p className="eye">Watch together</p>
          <h2 id="h-watch">See the videos your child sees</h2>
          <div className="vids">
            {BANDS.map((b) => (b.slug === "9-12" ? b.videos.slice(0, 2) : b.videos).map((v) => (
              <VideoCard key={v.src} v={{ ...v, title: `Grades ${b.label}: ${v.title}` }} />
            )))}
          </div>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-games">
          <p className="eye">Family games</p>
          <h2 id="h-games">Play together</h2>
          <FamilyGames />
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-how">
          <p className="eye">How it works</p>
          <h2 id="h-how">Stay in the loop</h2>
          <ol className="steps">
            <li><b>Get a family code</b><span className="muted">Your child shares a code from their progress page.</span></li>
            <li><b>See their progress</b><span className="muted">Lessons finished, growth and badges, never their drawings or writing.</span></li>
            <li><b>Back their first job</b><span className="muted">For internships, sign the permission slip and get every schedule update.</span></li>
          </ol>
        </section>

        <section className="wrap sec-tight">
          <div className="card">
            <h3>Good to know</h3>
            <ul className="ticks" style={{ marginTop: 10 }}>
              <li>We never ask what your family earns, owes or owns.</li>
              <li>Nobody’s perfect with money. Talking about it helps.</li>
              <li>Your child’s teacher leads the lessons and gives grades.</li>
            </ul>
          </div>
        </section>

        <section className="cta wrap" aria-labelledby="h-cta">
          <h2 id="h-cta">Questions about FinStack IQ?</h2>
          <div className="row">
            <a className="btn lg" href="mailto:info@finstackiq.com?subject=FinStack%20IQ%20for%20families">Contact us</a>
            <Link className="btn ghost lg" href="/grades">See all grades</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
