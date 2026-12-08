import Link from "next/link";
import { cohort, employer } from "@/lib/data";
import type { Internship } from "@/lib/types";

export default function InternshipCard({ job, reasons, badge }: { job: Internship; reasons?: string[]; badge?: React.ReactNode }) {
  const emp = employer(job.employerId);
  return (
    <Link href={`/internships/${job.id}`} className="card group flex flex-col gap-3 p-5 transition hover:-translate-y-0.5 hover:border-ink">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-green">{job.field}</p>
          <h3 className="font-display text-xl font-extrabold leading-tight group-hover:underline">{job.title}</h3>
          <p className="text-sm text-ink-2">
            {emp.name} · {job.neighborhood}, {job.city === "San Francisco" ? "SF" : "Oakland"}
          </p>
        </div>
        <p className="font-display shrink-0 rounded-xl bg-gold/20 px-2.5 py-1 text-lg font-extrabold">${job.pay}/hr</p>
      </div>
      <p className="text-sm text-ink-2">{job.summary}</p>
      <div className="mt-auto flex flex-wrap gap-1.5">
        <span className="chip">{job.mode}</span>
        <span className="chip">{job.hoursPerWeek} hrs/wk</span>
        {job.cohorts.map((c) => (
          <span key={c} className="chip">
            {cohort(c).short}
          </span>
        ))}
        {badge}
      </div>
      {reasons && reasons.length > 0 && (
        <p className="text-xs font-semibold text-green">✓ {reasons.join(" · ")}</p>
      )}
    </Link>
  );
}
