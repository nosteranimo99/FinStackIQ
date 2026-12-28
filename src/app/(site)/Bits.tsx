import Link from "next/link";
import { BANDS, bandClass, type Video } from "@/lib/site/grades";

export function VideoCard({ v }: { v: Video }) {
  return (
    <figure className="vid">
      <video controls playsInline preload="none" poster={v.poster} aria-label={v.title}>
        <source src={v.src} type="video/mp4" />
      </video>
      <figcaption><b>{v.title}</b><span className="muted">{v.dur}</span></figcaption>
    </figure>
  );
}

/** The four grade bands as equal cards. */
export function BandCards({ skip }: { skip?: string }) {
  return (
    <div className="bands4">
      {BANDS.filter((b) => b.slug !== skip).map((b) => (
        <Link key={b.slug} className={`pick-card ${bandClass(b.slug)}`} href={`/grades/${b.slug}`}>
          <span className="g">Grades {b.label}</span>
          <b>{b.title}</b>
          <span className="muted">{b.blurb}</span>
          <span className="go">See grades {b.label} →</span>
        </Link>
      ))}
    </div>
  );
}
