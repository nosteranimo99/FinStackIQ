import type { Metadata } from "next";
import Link from "next/link";
import { BANDS } from "@/lib/site/grades";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";

export const metadata: Metadata = { title: "Grades · FinStack IQ" };

export default function GradesPage() {
  const [main, ...k8] = BANDS;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-g">
          <p className="eye">Grades</p>
          <h1 id="h-g">Choose your grades</h1>
          <p className="sub">Built for high school, with free lessons open now in every grade band.</p>
        </section>
        <section className="wrap pick" aria-label="Grade bands">
          <Link className="pick-main c-912" href={`/grades/${main.slug}`}>
            <span className="tag">Main course</span>
            <span className="g">Grades {main.label}</span>
            <b>{main.title}</b>
            <span className="muted">{main.blurb}</span>
            <span className="go">See grades {main.label} →</span>
          </Link>
          <div className="pick-k8">
            {k8.map((b) => (
              <Link key={b.slug} className={`pick-card c-${b.slug.replace("-", "")}`} href={`/grades/${b.slug}`}>
                <span className="g">Grades {b.label}</span>
                <b>{b.title}</b>
                <span className="muted">{b.mins}</span>
                <span className="pill yes">Free · Open now</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
