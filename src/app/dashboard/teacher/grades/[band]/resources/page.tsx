import { MuvzCard } from "@/components/dash/BandParts";
import { K8_BANDS, LETTER, OUTSIDE, SETUP, k8Band } from "@/lib/site/k8";

export function generateStaticParams() {
  return K8_BANDS.map((band) => ({ band }));
}

/** K–8 teacher Class resources: the lesson game, talk prompts, setup and the letter home. */
export default async function BandResources({ params }: PageProps<"/dashboard/teacher/grades/[band]/resources">) {
  const { band } = await params;
  const b = k8Band(band);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label}</span>
          <h1 className="page-title">Class resources</h1>
          <p className="page-lede">Set up in about 15 minutes, then use these during and after the lesson.</p>
        </div>
      </header>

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
      </section>

      <div className="grid-2">
        {b.muvz && <MuvzCard m={b.muvz} />}
        <section className="card" aria-labelledby="su-h">
          <div className="card__head">
            <h2 id="su-h">Set up</h2>
          </div>
          <ol className="list list--padded">
            {SETUP.map((s, i) => (
              <li key={s}>
                <span className="num muted" style={{ width: 20 }}>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="grid-2">
        <section className="card" aria-labelledby="lt-h">
          <div className="card__head">
            <h2 id="lt-h">Letter home</h2>
          </div>
          <div className="card__body stack-y" style={{ gap: 10 }}>
            <pre className="letter">{LETTER}</pre>
            <p className="small"><b>Dinner question:</b> “{b.ask}”</p>
          </div>
        </section>
        <section className="card" aria-labelledby="ox-h">
          <div className="card__head">
            <h2 id="ox-h">More lessons from other groups</h2>
          </div>
          <ul className="list list--padded">
            {OUTSIDE.map(([href, t, d]) => (
              <li key={href} style={{ alignItems: "flex-start" }}>
                <div>
                  <a href={href} target="_blank" rel="noopener noreferrer"><strong>{t}</strong></a>
                  <div className="small muted">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
