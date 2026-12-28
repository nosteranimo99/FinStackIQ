import Link from "next/link";
import { Clip } from "@/components/dash/BandParts";
import { StatusPill } from "@/components/dash/ui";
import { lessonsFor } from "@/lib/site/k8lessons";
import { K8_BANDS, avg, k8Band, k8Roster, needsHelp } from "@/lib/site/k8";

export function generateStaticParams() {
  return K8_BANDS.map((band) => ({ band }));
}

/** K–8 teacher Today: the two open lessons with prep and student videos, and who needs help. */
export default async function BandToday({ params }: PageProps<"/dashboard/teacher/grades/[band]">) {
  const { band } = await params;
  const b = k8Band(band);
  const r = k8Roster(band);
  const fin = r.filter((x) => x.post != null);
  const need = r.filter(needsHelp);
  const growth = avg(fin.map((x) => x.post!)) - avg(fin.map((x) => x.pre));

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label} · {b.mins}</span>
          <h1 className="page-title">Today</h1>
          <p className="page-lede">Watch the prep video, then teach. {b.blurb}</p>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Finished a lesson</span>
          <span className="stat-tile__value">{fin.length} of {r.length}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Average growth</span>
          <span className="stat-tile__value">+{growth} points</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Need support</span>
          <span className="stat-tile__value">{need.length} students</span>
        </div>
      </div>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="open-h">
        <h2 id="open-h" className="section-title" style={{ margin: 0 }}>Lessons ready to teach</h2>
        {b.open.map(([t, d, mins], i) => (
          <section key={t} className="card" aria-labelledby={`l${i}`}>
            <div className="card__head">
              <div>
                <h3 id={`l${i}`}>Lesson {i + 1}: {t}</h3>
                <span className="small muted">{d}</span>
              </div>
              <div className="row">
                <span className="tag">{mins}</span>
                {lessonsFor(band)[i] && (
                  <Link className="btn btn--primary btn--sm" href={`/dashboard/teacher/grades/${band}/lessons/${lessonsFor(band)[i].id}`}>Open lesson</Link>
                )}
              </div>
            </div>
            <div className="card__body clip-pair">
              {b.prep?.[i] && <Clip v={b.prep[i]} label="Your prep video" />}
              {b.videos[i] && <Clip v={b.videos[i]} label="Students watch" />}
            </div>
          </section>
        ))}
      </section>

      <section className="card" aria-labelledby="nd-h">
        <div className="card__head">
          <h2 id="nd-h">Students who need you</h2>
          <Link className="btn btn--secondary btn--sm" href={`/dashboard/teacher/grades/${band}/students`}>
            See all students
          </Link>
        </div>
        <ul className="list list--padded">
          {need.slice(0, 5).map((x) => (
            <li key={x.name}>
              <strong>{x.name}</strong>
              <span className="spacer" />
              {x.post == null ? (
                <StatusPill kind="not-started">Hasn’t finished</StatusPill>
              ) : (
                <StatusPill kind="reteach">Post-test {x.post}%</StatusPill>
              )}
            </li>
          ))}
        </ul>
      </section>
      <p className="small muted">Sample class. All names and results are made up.</p>
    </>
  );
}
