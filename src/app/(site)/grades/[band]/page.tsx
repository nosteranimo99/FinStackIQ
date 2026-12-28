import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BANDS, bandClass } from "@/lib/site/grades";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { GradeBands } from "../../GradeBands";
import { BandCards, VideoCard } from "../../Bits";
import { MuvzCard } from "../../Muvz";

export function generateStaticParams() {
  return BANDS.map((b) => ({ band: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/grades/[band]">): Promise<Metadata> {
  const { band } = await params;
  const b = BANDS.find((x) => x.slug === band);
  return { title: b ? `Grades ${b.label} · FinStack IQ` : "FinStack IQ" };
}

const MAIL = "mailto:info@finstackiq.com?subject=FinStack%20IQ%20access";

export default async function BandPage({ params }: PageProps<"/grades/[band]">) {
  const { band } = await params;
  const b = BANDS.find((x) => x.slug === band);
  if (!b) notFound();
  const hs = b.slug === "9-12";
  const c = bandClass(b.slug);

  return (
    <>
      <SiteHeader />
      <main id="main" className={c}>
        <section className="hero sm wrap band-hero" aria-labelledby="h-b">
          <p className="eye"><Link href="/grades">Grades</Link> · {b.mins}</p>
          <h1 id="h-b">Grades {b.label}: <span className="gt">{b.title.toLowerCase().replace(/^the /, "")}</span></h1>
          <p className="sub">{b.blurb}</p>
          <div className="row">
            <Link className="btn lg" href="/dashboard/teacher">Check out our demo</Link>
            <a className="btn ghost lg" href={MAIL}>Request access</a>
          </div>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-open">
          <p className="eye">Open now</p>
          <h2 id="h-open">{hs ? "Start with banking and budgeting" : "Two lessons ready to teach"}</h2>
          <div className="open2">
            {b.open.map(([t, d, m]) => (
              <div key={t} className="card">
                <b>{t}</b>
                <span className="muted">{d}</span>
                <p className="note" style={{ marginTop: 8 }}>{m}{hs ? "" : " · a story, a money game, a team task and a quick check"}</p>
              </div>
            ))}
          </div>
        </section>

        {b.videos.length > 0 && (
          <section className="wrap sec-tight" aria-labelledby="h-vid">
            <p className="eye">Student videos</p>
            <h2 id="h-vid">Every lesson opens with a short video</h2>
            <div className="vids">
              {b.videos.map((v) => <VideoCard key={v.src} v={v} />)}
            </div>
          </section>
        )}

        {b.prep && b.prep.length > 0 && (
          <section className="wrap sec-tight" aria-labelledby="h-prep">
            <p className="eye">For teachers</p>
            <h2 id="h-prep">Prep each lesson in about 2 minutes</h2>
            <div className="vids">
              {b.prep.map((v) => <VideoCard key={v.src} v={v} />)}
            </div>
          </section>
        )}

        <section className="wrap sec-tight" aria-labelledby="h-year">
          <p className="eye">The full {hs ? "semester" : "year"}</p>
          {hs ? (
            <>
              <h2 id="h-year" className="sr">All 13 courses</h2>
              <GradeBands cta={false} />
            </>
          ) : (
            <>
              <h2 id="h-year">Six topics that build all year</h2>
              <ol className="topics">
                {b.topics.map(([t, d]) => (
                  <li key={t}><b>{t}</b><span className="muted">{d}</span></li>
                ))}
              </ol>
            </>
          )}
        </section>

        <section className="wrap sec-tight">
          <div className={b.muvz ? "duo" : ""}>
            <div className="card stackf">
              <p className="eye">Stack First</p>
              <h3>One money habit that grows with every grade</h3>
              <p className="muted">{b.stack}</p>
              <p className="note" style={{ marginTop: 10 }}>Ask at home: {b.ask}</p>
            </div>
            {b.muvz && <MuvzCard m={b.muvz} />}
          </div>
        </section>

        <section className="wrap sec-tight" aria-labelledby="h-pr">
          <p className="eye">For teachers</p>
          <h2 id="h-pr">Start class with a question</h2>
          <div className="prompts">
            {b.prompts.map(([k, t]) => (
              <div key={t} className="card"><p className="eye">{k}</p><p>{t}</p></div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 12 }}>Every lesson comes with a prep video, a step-by-step guide, three levels (Money Starter, Mover and Master) and a pre- and post-test.</p>
        </section>

        <section className="wrap sec-tight" style={{ paddingBottom: 64 }}>
          <p className="eye">Other grades</p>
          <BandCards skip={b.slug} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
