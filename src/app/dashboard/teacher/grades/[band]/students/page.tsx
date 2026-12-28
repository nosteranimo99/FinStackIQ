import { Notice, StatusPill } from "@/components/dash/ui";
import { K8_BANDS, RETEACH, avg, k8Band, k8Roster, needsHelp } from "@/lib/site/k8";

export function generateStaticParams() {
  return K8_BANDS.map((band) => ({ band }));
}

/** K–8 teacher Students: the sample class with pre- and post-test growth. */
export default async function BandStudents({ params }: PageProps<"/dashboard/teacher/grades/[band]/students">) {
  const { band } = await params;
  const b = k8Band(band);
  const r = k8Roster(band);
  const fin = r.filter((x) => x.post != null);
  const ready = fin.filter((x) => x.post! >= 90);

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Grades {b.label} · {r.length} students</span>
          <h1 className="page-title">Students</h1>
          <p className="page-lede">The same questions come before and after each lesson, so you can see each student grow. You assign grades.</p>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Pre-test average</span>
          <span className="stat-tile__value">{avg(fin.map((x) => x.pre))}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Post-test average</span>
          <span className="stat-tile__value">{avg(fin.map((x) => x.post!))}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Need support</span>
          <span className="stat-tile__value">{r.filter(needsHelp).length}</span>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th className="is-num">Pre-test</th>
              <th className="is-num">Post-test</th>
              <th className="is-num">Growth</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {r.map((x) => (
              <tr key={x.name}>
                <td>{x.name}</td>
                <td className="is-num">{x.pre}%</td>
                <td className="is-num">{x.post == null ? "–" : `${x.post}%`}</td>
                <td className="is-num">{x.post == null ? "–" : `+${x.post - x.pre}`}</td>
                <td>
                  {x.post == null ? (
                    <StatusPill kind="not-started">Not finished</StatusPill>
                  ) : x.post < 70 ? (
                    <StatusPill kind="reteach">Needs support</StatusPill>
                  ) : (
                    <StatusPill kind="pass">On track</StatusPill>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Notice tone="green" title="Reteach idea">
        {" "}{RETEACH[band]}
        {ready.length > 0 && <> Ready for more: {ready.map((x) => x.name).join(", ")} can try the next level or help a classmate.</>}
      </Notice>
      <p className="small muted">Sample class. All names and results are made up.</p>
    </>
  );
}
