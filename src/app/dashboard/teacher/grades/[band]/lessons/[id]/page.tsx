import Link from "next/link";
import { notFound } from "next/navigation";
import { Clip } from "@/components/dash/BandParts";
import { K8LessonPlayer } from "@/components/dash/K8Lesson";
import { k8Band } from "@/lib/site/k8";
import { K8_LESSONS, k8Lesson } from "@/lib/site/k8lessons";

export const generateStaticParams = () => K8_LESSONS.map((l) => ({ band: l.band, id: l.id }));

const UL = ({ a }: { a: string[] }) => <ul className="k8-ol">{a.map((x) => <li key={x}>{x}</li>)}</ul>;

/** K–8 teacher lesson page: prep video, the teacher guide and the clickable lesson students see. */
export default async function Page({ params }: PageProps<"/dashboard/teacher/grades/[band]/lessons/[id]">) {
  const p = await params;
  const b = k8Band(p.band);
  const l = k8Lesson(p.id);
  if (!l || l.band !== b.slug) notFound();
  const g = l.guide;
  const year = `/dashboard/teacher/grades/${b.slug}/course`;
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <Link className="small" href={year}>← The full year</Link>
          <h1 className="page-title">{l.title}</h1>
          <span className="small muted">Grades {b.label} · {l.mins} · {l.about}</span>
        </div>
      </header>

      <div className="clip-pair">
        {b.prep?.[l.n] && <Clip v={b.prep[l.n]} label="Your prep video" />}
        <Clip v={b.videos[l.n]} label="Students watch" />
      </div>

      <div className="grid-2">
        <section className="card" aria-labelledby="lp-h">
          <div className="card__head"><h2 id="lp-h">Lesson plan</h2><span className="tag">{l.mins}</span></div>
          <ul className="list list--padded">
            {g.time.map(([t, what]) => <li key={what} style={{ alignItems: "flex-start" }}><b className="num" style={{ width: 52, flex: "none" }}>{t}</b><span>{what}</span></li>)}
          </ul>
        </section>
        <section className="card" aria-labelledby="tg-h">
          <div className="card__head"><h2 id="tg-h">Teacher guide</h2></div>
          <div className="card__body stack-y k8-guide" style={{ gap: 14 }}>
            <div><h3>Students will</h3><UL a={g.goal} /></div>
            <div><h3>Have ready</h3><UL a={g.need} /></div>
            <div><h3>Ask the class</h3><UL a={g.ask} /></div>
            <div><h3>Support and stretch</h3><UL a={g.help} /></div>
            <div><h3>Look for</h3><p>{g.look}</p></div>
            <div><h3>Send home</h3><p>{g.home}</p></div>
          </div>
        </section>
      </div>

      <section className="card" aria-labelledby="st-h">
        <div className="card__head"><h2 id="st-h">National standards</h2></div>
        <ul className="list list--padded">
          {g.std.map(([c, d]) => <li key={c} style={{ alignItems: "flex-start" }}><b style={{ width: 150, flex: "none" }}>{c}</b><span>{d}</span></li>)}
        </ul>
      </section>

      <section className="stack-y" style={{ gap: 12 }} aria-labelledby="try-h">
        <h2 id="try-h" className="section-title" style={{ margin: 0 }}>The lesson your students play</h2>
        <p className="small muted">Click through every step. Students also take a pre-test before and a post-test after ({l.test.q.length} questions, plus {l.test.h.length} habit questions that aren’t scored).</p>
        <K8LessonPlayer lesson={l} video={b.videos[l.n]} home={year} preview />
      </section>
    </>
  );
}
