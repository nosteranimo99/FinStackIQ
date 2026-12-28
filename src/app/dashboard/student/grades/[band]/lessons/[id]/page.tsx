import Link from "next/link";
import { notFound } from "next/navigation";
import { K8LessonPlayer } from "@/components/dash/K8Lesson";
import { BANDS } from "@/lib/site/grades";
import { K8_LESSONS, k8Lesson } from "@/lib/site/k8lessons";
import { asBand } from "../../shared";

export const generateStaticParams = () => K8_LESSONS.map((l) => ({ band: l.band, id: l.id }));

export default async function Page({ params }: PageProps<"/dashboard/student/grades/[band]/lessons/[id]">) {
  const p = await params;
  const band = asBand(p.band);
  const l = k8Lesson(p.id);
  if (!l || l.band !== band) notFound();
  const b = BANDS.find((x) => x.slug === band)!;
  const home = `/dashboard/student/grades/${band}`;
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <Link className="small" href={home}>← My home</Link>
          <h1 className="page-title">{l.title}</h1>
          <span className="small muted">Grades {b.label} · {l.mins} · {l.about}</span>
        </div>
      </header>
      <K8LessonPlayer lesson={l} video={b.videos[l.n]} home={home} />
    </>
  );
}
