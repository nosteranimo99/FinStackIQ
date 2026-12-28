import Link from "next/link";
import { demoHref, type DemoBand } from "@/lib/site/demo";
import { BANDS, bandClass } from "@/lib/site/grades";

/** The four grade bands as equal cards. */
export function BandCards({ skip }: { skip?: string }) {
  return (
    <div className="bands4">
      {BANDS.filter((b) => b.slug !== skip).map((b) => (
        <Link key={b.slug} className={`pick-card ${bandClass(b.slug)}`} href={demoHref("teacher", { grades: b.slug as DemoBand })}>
          <span className="g">Grades {b.label}</span>
          <b>{b.title}</b>
          <span className="muted">{b.blurb}</span>
          <span className="go">See grades {b.label} →</span>
        </Link>
      ))}
    </div>
  );
}
