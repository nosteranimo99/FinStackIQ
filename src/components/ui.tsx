import type { ReactNode } from "react";
import type { AppStage, PermitStatus } from "@/lib/types";

export function PageHead({ eyebrow, title, children }: { eyebrow?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="space-y-3">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">{title}</h1>
      {children && <div className="max-w-2xl text-lg text-ink-2">{children}</div>}
    </div>
  );
}

export function Stat({ label, value, sub, tone = "ink" }: { label: string; value: ReactNode; sub?: ReactNode; tone?: "ink" | "green" | "gold" | "coral" }) {
  const color = { ink: "text-ink", green: "text-green", gold: "text-[#9a7400]", coral: "text-coral" }[tone];
  return (
    <div className="card p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className={`font-display mt-1 text-3xl font-extrabold ${color}`}>{value}</p>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}

export function Bar({ value, max, tone = "green", label }: { value: number; max: number; tone?: "green" | "gold" | "ink" | "lime"; label?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const bg = { green: "bg-green", gold: "bg-gold", ink: "bg-ink", lime: "bg-lime" }[tone];
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-paper-2" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <div className={`h-full rounded-full ${bg} transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}

const STAGE: Record<AppStage | "not_applied" | "placed", [string, string]> = {
  applied: ["Applied", "bg-sky/10 text-sky border-sky/30"],
  interview: ["Interview", "bg-gold/15 text-[#7a5c00] border-gold/40"],
  offer: ["Offer", "bg-lime/40 text-ink border-lime"],
  accepted: ["Placed", "bg-green text-white border-green"],
  placed: ["Placed", "bg-green text-white border-green"],
  not_selected: ["Not selected", "bg-paper-2 text-muted"],
  withdrawn: ["Withdrawn", "bg-paper-2 text-muted"],
  not_applied: ["Not applied", "bg-paper text-muted"],
};

export function StageChip({ stage }: { stage: keyof typeof STAGE }) {
  const [label, cls] = STAGE[stage];
  return <span className={`chip ${cls}`}>{label}</span>;
}

export const PERMIT_STEPS: { id: PermitStatus; label: string; detail: string }[] = [
  { id: "not_started", label: "Not started", detail: "You'll start this once you accept an offer." },
  { id: "form_requested", label: "Form requested", detail: "Get the Statement of Intent to Employ a Minor from your school's work permit office." },
  { id: "employer_signed", label: "Employer and parent signed", detail: "Your employer and a parent or guardian have filled in their parts." },
  { id: "approved", label: "Permit issued", detail: "Your school issued the work permit. You're cleared to start." },
];

export function PermitChip({ status }: { status: PermitStatus }) {
  const map: Record<PermitStatus, string> = {
    not_started: "bg-paper text-muted",
    form_requested: "bg-gold/15 text-[#7a5c00] border-gold/40",
    employer_signed: "bg-sky/10 text-sky border-sky/30",
    approved: "bg-green/10 text-green border-green/30",
  };
  return <span className={`chip ${map[status]}`}>{PERMIT_STEPS.find((p) => p.id === status)!.label}</span>;
}

export function Loading() {
  return <div className="mx-auto max-w-6xl px-4 py-16 text-muted">Loading…</div>;
}
