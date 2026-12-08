"use client";

import { useMemo, useState } from "react";
import InternshipCard from "@/components/InternshipCard";
import { PageHead, StageChip } from "@/components/ui";
import { CITIES, COHORTS, FIELDS, INTERNSHIPS } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { matchReasons, matchScore } from "@/lib/match";
import { useApp } from "@/lib/store";
import type { City, CohortId, Field } from "@/lib/types";

export default function InternshipsPage() {
  const ready = useAppReady();
  const student = useApp((s) => s.student);
  const applications = useApp((s) => s.applications);
  const me = ready ? student : null;

  const [city, setCity] = useState<City | "all">("all");
  const [field, setField] = useState<Field | "all">("all");
  const [term, setTerm] = useState<CohortId | "all">("all");

  const list = useMemo(() => {
    return INTERNSHIPS.filter((j) => (city === "all" || j.city === city) && (field === "all" || j.field === field) && (term === "all" || j.cohorts.includes(term))).sort(
      (a, b) => matchScore(b, me) - matchScore(a, me) || b.pay - a.pay,
    );
  }, [city, field, term, me]);

  const seats = INTERNSHIPS.reduce((s, j) => s + j.seats, 0);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Internships" title="Paid roles near you">
        {INTERNSHIPS.length} roles and {seats} seats in this demo, all with verified employers in San Francisco and Oakland. {me ? "Sorted by how well they match your profile." : "Create a profile to see your matches."}
      </PageHead>

      <div className="card flex flex-wrap items-end gap-4 p-4">
        <Select label="City" value={city} onChange={(v) => setCity(v as City | "all")} options={[["all", "Both cities"], ...CITIES.map((c) => [c, c] as [string, string])]} />
        <Select label="Field" value={field} onChange={(v) => setField(v as Field | "all")} options={[["all", "All fields"], ...FIELDS.map((f) => [f, f] as [string, string])]} />
        <Select label="Term" value={term} onChange={(v) => setTerm(v as CohortId | "all")} options={[["all", "Any term"], ...COHORTS.map((c) => [c.id, c.name] as [string, string])]} />
        <p className="ml-auto text-sm text-muted">{list.length} shown</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((j) => {
          const app = me ? applications.find((a) => a.internshipId === j.id) : undefined;
          return <InternshipCard key={j.id} job={j} reasons={matchReasons(j, me)} badge={app ? <StageChip stage={app.stage} /> : null} />;
        })}
        {list.length === 0 && <p className="text-muted">No roles match those filters yet.</p>}
      </div>
    </main>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="grid gap-1 text-sm font-bold">
      {label}
      <select className="input min-w-44 py-2 text-sm font-normal" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
