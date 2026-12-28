import Link from "next/link";
import { StatusPill } from "./ui";
import { K8_LESSONS, YEAR, YMONTH, type K8Slug } from "@/lib/site/k8lessons";

/** The full-year course for a K–8 band: 8 units of 4 lessons. Open lessons link to the clickable lesson. */
export function K8Year({ band, base, cta }: { band: K8Slug; base: string; cta: string }) {
  const Y = YEAR[band];
  const open = new Map(K8_LESSONS.filter((l) => l.band === band).map((l) => [l.title, l.id]));
  return (
    <div className="k8-units">
      {Y.units.map(([title, lessons], i) => {
        const has = lessons.some((l) => open.has(l));
        return (
          <details key={title} className="card k8-unit" open={has}>
            <summary>
              <span className="eyebrow">Unit {i + 1} · {YMONTH[i]}</span>
              <strong>{title}</strong>
              <span className="spacer" />
              {has ? <StatusPill kind="pass">Open lessons</StatusPill> : <StatusPill kind="locked">Coming later</StatusPill>}
            </summary>
            <ol className="list list--padded">
              {lessons.map((l) => (
                <li key={l}>
                  {open.has(l) ? <Link className="list__main" href={`${base}/${open.get(l)}`}>{l}</Link> : <span>{l}</span>}
                  <span className="spacer" />
                  {open.has(l) ? (
                    <Link className="btn btn--primary btn--sm" href={`${base}/${open.get(l)}`}>{cta}</Link>
                  ) : (
                    <span className="small muted">Locked</span>
                  )}
                </li>
              ))}
            </ol>
          </details>
        );
      })}
    </div>
  );
}
