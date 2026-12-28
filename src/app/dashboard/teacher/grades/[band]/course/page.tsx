import { K8Year } from "@/components/dash/K8Year";
import { YEAR, type K8Slug } from "@/lib/site/k8lessons";
import { K8_BANDS, k8Band } from "@/lib/site/k8";

export function generateStaticParams() {
  return K8_BANDS.map((band) => ({ band }));
}

/** K–8 teacher Full year: every topic in the band's year, with what is open now. */
export default async function BandCourse({ params }: PageProps<"/dashboard/teacher/grades/[band]/course">) {
  const { band } = await params;
  const b = k8Band(band);
  const Y = YEAR[b.slug as K8Slug];

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label} · 8 units · 32 lessons</span>
          <h1 className="page-title">The full year: {Y.name}</h1>
          <p className="page-lede">One unit a month, {Y.mins} minutes a lesson. Two lessons are open now. Open one for the guide and the clickable lesson.</p>
        </div>
      </header>

      <K8Year band={b.slug as K8Slug} base={`/dashboard/teacher/grades/${b.slug}/lessons`} cta="Open lesson" />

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
