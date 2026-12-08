import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { DecisionLabel } from "@/lib/types";
import type { Status } from "@/lib/scoring";
import { STATUS_LABEL } from "@/lib/scoring";

export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`kicker ${className}`}>{children}</p>;
}

export function Card({ children, className = "", tone = "card" }: { children: ReactNode; className?: string; tone?: "card" | "card-2" }) {
  return <section className={`${tone} p-5 sm:p-6 ${className}`}>{children}</section>;
}

export function Stat({ label, value, sub, accent }: { label: string; value: ReactNode; sub?: ReactNode; accent?: boolean }) {
  return (
    <div className={`card-2 p-4 ${accent ? "teal-wash" : ""}`}>
      <p className="text-sm font-bold text-muted">{label}</p>
      <p className={`font-display mt-1 text-3xl leading-none ${accent ? "text-teal" : ""}`}>{value}</p>
      {sub ? <p className="mt-1.5 text-xs text-faint">{sub}</p> : null}
    </div>
  );
}

/** Three states, three treatments, all in the palette: filled teal needs you most, outlined teal next, quiet purple is fine. */
export function StatusBadge({ status }: { status: Status }) {
  const cls =
    status === "attention"
      ? "bg-teal text-bg"
      : status === "nudge"
        ? "border border-teal-deep text-teal"
        : "bg-panel-2 text-muted border border-line";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] font-extrabold tracking-wide whitespace-nowrap ${cls}`}>{STATUS_LABEL[status]}</span>;
}

export function LabelBadge({ label }: { label: DecisionLabel }) {
  const cls = label === "Strong" ? "bg-teal text-bg" : label === "Solid" ? "border border-teal-deep text-teal" : "bg-panel-2 text-ink border border-line";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] font-extrabold tracking-wide ${cls}`}>{label}</span>;
}

export function Meter({ value, className = "", animate = true }: { value: number; className?: string; animate?: boolean }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-panel-2 ${className}`} role="meter" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full bg-teal ${animate ? "meter-fill" : ""}`} style={{ width: `${v}%` }} />
    </div>
  );
}

export function Monogram({ name, size = 36, tone = "teal" }: { name: string; size?: number; tone?: "teal" | "purple" }) {
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const cls = tone === "teal" ? "bg-teal text-bg" : "bg-panel-2 text-ink border border-line";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full font-extrabold ${cls}`} style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
      {initials}
    </span>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div role="tablist" className="flex flex-wrap gap-1 rounded-full bg-bg-2 p-1 border border-line w-fit">
      {tabs.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${active ? "bg-teal text-bg" : "text-muted hover:text-ink"}`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export function Loading({ label = "Loading the preview" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-16 text-muted" role="status">
      <span className="h-3 w-3 rounded-full bg-teal pulse" />
      <span className="text-sm font-semibold">{label}…</span>
    </div>
  );
}

export function Empty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="card-2 p-8 text-center">
      <p className="font-display text-xl">{title}</p>
      <p className="mt-2 text-sm text-muted max-w-md mx-auto">{body}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}

export function Section({ kicker, title, lead, children, id, className = "" }: { kicker?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">
        {kicker ? <Kicker>{kicker}</Kicker> : null}
        <h2 className="font-display mt-3 text-3xl sm:text-4xl leading-tight max-w-3xl">{title}</h2>
        {lead ? <p className="mt-4 max-w-2xl text-lg text-muted leading-relaxed">{lead}</p> : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}

export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className={`font-display font-semibold tracking-tight ${size === "lg" ? "text-3xl" : "text-xl"}`}>
      FinStack <span className="text-teal">IQ</span>
    </span>
  );
}

export function ButtonLink({ href, children, variant = "primary", className = "", size }: { href: string; children: ReactNode; variant?: "primary" | "ghost" | "outline"; className?: string; size?: "sm" }) {
  return (
    <Link href={href} className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`}>
      {children}
    </Link>
  );
}

/** A photo on top, an eyebrow, a line or two, and a link. The whole card is the link. */
export function PhotoTile({ eyebrow, title, body, href, cta, photo, alt = "" }: { eyebrow: string; title: string; body: string; href: string; cta: string; photo: StaticImageData; alt?: string }) {
  return (
    <Link href={href} className="tile">
      <div className="photo">
        <Image src={photo} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="kicker">{eyebrow}</p>
        <p className="font-display mt-2 text-2xl leading-tight">{title}</p>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
        <p className="mt-auto pt-5 font-bold text-teal">{cta} →</p>
      </div>
    </Link>
  );
}
