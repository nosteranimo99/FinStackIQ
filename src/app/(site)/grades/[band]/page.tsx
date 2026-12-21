import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BANDS } from "@/lib/site/grades";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { GradeBands } from "../../GradeBands";

export function generateStaticParams() {
  return BANDS.map((b) => ({ band: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/grades/[band]">): Promise<Metadata> {
  const { band } = await params;
  const b = BANDS.find((x) => x.slug === band);
  return { title: b ? `Grades ${b.label} · FinStack IQ` : "FinStack IQ" };
}

export default async function BandPage({ params }: PageProps<"/grades/[band]">) {
  const { band } = await params;
  const b = BANDS.find((x) => x.slug === band);
  if (!b) notFound();
  const main = b.slug === "9-12";
  const others = BANDS.filter((x) => x.slug !== b.slug);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className={`hero sm wrap band-hero c-${b.slug.replace("-", "")}`} aria-labelledby="h-b">
          <p className="eye"><Link href="/grades">Grades</Link> · {main ? "Main course" : "Free · Open now"}</p>
          <h1 id="h-b">Grades {b.label}</h1>
          <p className="sub">{b.blurb}</p>
          {main && (
            <div className="row">
              <Link className="btn lg" href="/dashboard/teacher">Check out our demo</Link>
              <Link className="btn ghost lg" href="/#states">Requirements by state</Link>
            </div>
          )}
        </section>

        <section className="wrap sec-tight">
          {main ? (
            <GradeBands cta={false} />
          ) : (
            <div className={`gb-panel c-${b.slug.replace("-", "")}`}>
              <div className="gb-head">
                <h3>{b.title}</h3>
                <span className="pill yes">Free · Open now</span>
              </div>
              <div className="gb-lessons">
                {b.lessons.map(([t, d]) => (
                  <div key={t} className="gb-lesson">
                    <b>{t}</b>
                    <span className="muted">{d}</span>
                    <span className="note">{b.mins.replace(" lessons", "")} · stories, games and videos</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="wrap sec-tight">
          <p className="eye">Other grades</p>
          <div className="pick-k8">
            {others.map((o) => (
              <Link key={o.slug} className={`pick-card c-${o.slug.replace("-", "")}`} href={`/grades/${o.slug}`}>
                <span className="g">Grades {o.label}</span>
                <b>{o.title}</b>
                <span className="muted">{o.mins}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
