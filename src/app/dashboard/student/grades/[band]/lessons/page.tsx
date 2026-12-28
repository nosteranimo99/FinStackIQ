import { K8Year } from "@/components/dash/K8Year";
import { BANDS } from "@/lib/site/grades";
import { YEAR } from "@/lib/site/k8lessons";
import { asBand, bandParams } from "../shared";

export const generateStaticParams = bandParams;

export default async function Page({ params }: PageProps<"/dashboard/student/grades/[band]/lessons">) {
  const band = asBand((await params).band);
  const Y = YEAR[band];
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {BANDS.find((b) => b.slug === band)!.label} · 8 units · 32 lessons</span>
          <h1 className="page-title">{Y.name}</h1>
          <p className="page-lede">Your whole year. Two lessons are open now.</p>
        </div>
      </header>
      <K8Year band={band} base={`/dashboard/student/grades/${band}/lessons`} cta="Open" />
    </>
  );
}
