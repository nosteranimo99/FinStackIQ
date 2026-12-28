import { StatusPill } from "@/components/dash/ui";
import { K8_BANDS, k8Band } from "@/lib/site/k8";

export function generateStaticParams() {
  return K8_BANDS.map((band) => ({ band }));
}

/** K–8 teacher Full year: every topic in the band's year, with what is open now. */
export default async function BandCourse({ params }: PageProps<"/dashboard/teacher/grades/[band]/course">) {
  const { band } = await params;
  const b = k8Band(band);
  const open = new Set(b.open.map((o) => o[0]));
  const isOpen = (t: string, i: number) => open.has(t) || i < b.open.length;

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label} · {b.topics.length} topics</span>
          <h1 className="page-title">The full year</h1>
          <p className="page-lede">About one topic a month. The first {b.open.length} are open now; the rest open with full platform access.</p>
        </div>
      </header>

      <section className="card" aria-label="Topics">
        <ol className="list list--padded">
          {b.topics.map(([t, d], i) => (
            <li key={t} style={{ alignItems: "flex-start" }}>
              <span className="num muted" style={{ width: 20 }}>{i + 1}</span>
              <div>
                <strong>{t}</strong>
                <div className="small muted">{d}</div>
              </div>
              <span className="spacer" />
              {isOpen(t, i) ? <StatusPill kind="pass">Open now</StatusPill> : <StatusPill kind="locked">Coming later</StatusPill>}
            </li>
          ))}
        </ol>
      </section>

      <section className="card card--tint-green" aria-labelledby="sf-h">
        <div className="card__head">
          <h2 id="sf-h">Stack First at this age</h2>
        </div>
        <div className="card__body">
          <p>{b.stack}</p>
        </div>
      </section>
    </>
  );
}
