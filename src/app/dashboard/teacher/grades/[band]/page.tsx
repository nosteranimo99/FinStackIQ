import { notFound, redirect } from "next/navigation";
import { BANDS } from "@/lib/site/grades";
import { Clip, MuvzCard } from "@/components/dash/BandParts";
import { Notice } from "@/components/dash/ui";

export function generateStaticParams() {
  return BANDS.map((b) => ({ band: b.slug }));
}

/** Teacher demo for one K–8 grade band: lessons with student and prep videos, the year, a lesson game and prompts. */
export default async function TeacherBand({ params }: PageProps<"/dashboard/teacher/grades/[band]">) {
  const { band } = await params;
  const b = BANDS.find((x) => x.slug === band);
  if (!b) notFound();
  if (b.slug === "9-12") redirect("/dashboard/teacher");

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label} · {b.mins}</span>
          <h1 className="page-title">{b.title}</h1>
          <p className="page-lede">{b.blurb}</p>
        </div>
      </header>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="open-h">
        <h2 id="open-h" className="section-title" style={{ margin: 0 }}>Lessons ready to teach</h2>
        {b.open.map(([t, d, mins], i) => (
          <section key={t} className="card" aria-labelledby={`l${i}`}>
            <div className="card__head">
              <div>
                <h3 id={`l${i}`}>Lesson {i + 1}: {t}</h3>
                <span className="small muted">{d}</span>
              </div>
              <span className="tag">{mins}</span>
            </div>
            <div className="card__body clip-pair">
              {b.prep?.[i] && <Clip v={b.prep[i]} label="Your prep video" />}
              {b.videos[i] && <Clip v={b.videos[i]} label="Students watch" />}
            </div>
          </section>
        ))}
      </section>

      <div className="grid-2">
        <section className="card" aria-labelledby="yr-h">
          <div className="card__head">
            <h2 id="yr-h">The full year</h2>
            <span className="num hint">{b.topics.length} topics</span>
          </div>
          <ol className="list list--padded">
            {b.topics.map(([t, d], i) => (
              <li key={t} style={{ alignItems: "flex-start" }}>
                <span className="num muted" style={{ width: 20 }}>{i + 1}</span>
                <div>
                  <strong>{t}</strong>
                  <div className="small muted">{d}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="stack-y" style={{ gap: 24 }}>
          <section className="card card--tint-green" aria-labelledby="sf-h">
            <div className="card__head">
              <h2 id="sf-h">Stack First</h2>
            </div>
            <div className="card__body">
              <p>{b.stack}</p>
            </div>
          </section>
          {b.muvz && <MuvzCard m={b.muvz} />}
        </div>
      </div>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="pr-h">
        <h2 id="pr-h" className="section-title" style={{ margin: 0 }}>Ask the class</h2>
        <div className="grid-3 even3">
          {b.prompts.map(([k, t]) => (
            <section key={t} className="card">
              <div className="card__body stack-y" style={{ gap: 6 }}>
                <span className="eyebrow">{k}</span>
                <p>{t}</p>
              </div>
            </section>
          ))}
        </div>
        <Notice tone="quiet" title="Send home">
          {" "}Families get this dinner question: “{b.ask}”
        </Notice>
      </section>
    </>
  );
}
