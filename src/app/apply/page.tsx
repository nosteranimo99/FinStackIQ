"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loading, PageHead } from "@/components/ui";
import { CITIES, COHORTS, DEMO_CLASS_CODE, FIELDS, SCHOOLS } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { useApp } from "@/lib/store";
import type { City, CohortId, Field, Grade } from "@/lib/types";

export default function ApplyPage() {
  const ready = useAppReady();
  const student = useApp((s) => s.student);
  const createProfile = useApp((s) => s.createProfile);
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [age, setAge] = useState("");
  const [gradeChoice, setGradeChoice] = useState<number | null>(null);
  const grade: Grade | null = gradeChoice === 11 || gradeChoice === 12 ? gradeChoice : null;
  const [city, setCity] = useState<City | null>(null);
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [classCode, setClassCode] = useState("");
  const [interests, setInterests] = useState<Field[]>([]);
  const [cohortId, setCohortId] = useState<CohortId>("summer-2027");

  if (!ready) return <Loading />;

  if (student)
    return (
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-16">
        <PageHead eyebrow="Application" title={`You're already in, ${student.name.split(" ")[0]}.`}>
          Your profile is saved in this browser. Head to your dashboard to keep going.
        </PageHead>
        <Link href="/student" className="btn btn-primary">
          Go to my dashboard
        </Link>
      </main>
    );

  const ageNum = Number(age);
  const eligible = ageNum >= 16 && grade !== null && city !== null;
  const tooYoung = age !== "" && ageNum > 0 && ageNum < 16;

  const toggle = (f: Field) =>
    setInterests((xs) => (xs.includes(f) ? xs.filter((x) => x !== f) : xs.length < 3 ? [...xs, f] : xs));

  const submit = () => {
    if (!city || !grade) return;
    createProfile({
      name: name.trim(),
      age: ageNum,
      grade,
      city,
      school,
      interests,
      cohortId,
      classCode: classCode.trim().toUpperCase() || undefined,
    });
    router.push("/student");
  };

  const steps = ["Eligibility", "About you", "Interests & timing"];

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Apply · 2027 internships" title="Start your application">
        Three quick steps. You&apos;ll do the Work-Ready modules after this, from your dashboard.
      </PageHead>

      <ol className="flex gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-ink" : "bg-paper-2"}`} />
            <p className={`mt-1 text-xs font-bold ${i === step ? "text-ink" : "text-muted"}`}>{s}</p>
          </li>
        ))}
      </ol>

      <div className="card space-y-6 p-6">
        {step === 0 && (
          <>
            <Field label="How old are you?" htmlFor="age">
              <input id="age" className="input max-w-32" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, "").slice(0, 2))} />
            </Field>
            <Field label="What grade are you in?">
              <Choices options={[11, 12, 10]} value={gradeChoice} labels={{ 11: "11th", 12: "12th", 10: "10th or below" }} onChange={setGradeChoice} />
              {gradeChoice === 10 && <p className="text-sm text-muted">Internships are open to 11th and 12th graders.</p>}
            </Field>
            <Field label="Where do you go to school?">
              <Choices options={CITIES} value={city} onChange={(c) => { setCity(c); setSchool(""); }} />
            </Field>
            {tooYoung && (
              <p className="rounded-xl bg-gold/15 p-4 text-sm">
                Internships start at 16. You can still try the <Link href="/ready" className="font-bold underline">Work-Ready modules</Link> now and apply when you&apos;re eligible.
              </p>
            )}
            <div className="flex justify-end">
              <button className="btn btn-primary" disabled={!eligible} onClick={() => setStep(1)}>
                Continue
              </button>
            </div>
          </>
        )}

        {step === 1 && city && (
          <>
            <Field label="Your name" htmlFor="name">
              <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </Field>
            <Field label="Your school" htmlFor="school">
              <select id="school" className="input" value={school} onChange={(e) => setSchool(e.target.value)}>
                <option value="">Choose your school</option>
                {SCHOOLS[city].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Class code (optional)" htmlFor="code" hint={`From your teacher, so they can cheer you on. Demo class: ${DEMO_CLASS_CODE}`}>
              <input id="code" className="input max-w-48 uppercase tracking-widest" maxLength={6} value={classCode} onChange={(e) => setClassCode(e.target.value.toUpperCase())} />
            </Field>
            <div className="flex justify-between">
              <button className="btn btn-ghost" onClick={() => setStep(0)}>
                Back
              </button>
              <button className="btn btn-primary" disabled={name.trim().length < 2 || !school} onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <Field label="What are you curious about? Pick up to 3.">
              <div className="flex flex-wrap gap-2">
                {FIELDS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={interests.includes(f)}
                    onClick={() => toggle(f)}
                    className={`rounded-full border-[1.5px] px-3 py-1.5 text-sm font-semibold transition ${interests.includes(f) ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="When do you want to work?">
              <div className="grid gap-2">
                {COHORTS.map((c) => (
                  <label key={c.id} className={`flex cursor-pointer gap-3 rounded-xl border-[1.5px] p-3 ${cohortId === c.id ? "border-ink bg-paper" : "border-line"}`}>
                    <input type="radio" name="cohort" className="mt-1" checked={cohortId === c.id} onChange={() => setCohortId(c.id)} />
                    <span>
                      <span className="font-bold">{c.name}</span> <span className="text-sm text-muted">· {c.dates}</span>
                      <span className="block text-sm text-ink-2">
                        {c.hoursPerWeek}. Applications close {c.applicationsClose}.
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </Field>
            <div className="flex justify-between">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="btn btn-lime" disabled={interests.length === 0} onClick={submit}>
                Create my profile
              </button>
            </div>
          </>
        )}
      </div>
      <p className="text-xs text-muted">Demo: your answers are saved only in this browser. No account is created and nothing is sent anywhere.</p>
    </main>
  );
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="block font-bold">
          {label}
        </label>
      ) : (
        <p className="font-bold">{label}</p>
      )}
      {children}
      {hint && <p className="text-sm text-muted">{hint}</p>}
    </div>
  );
}

function Choices<T extends string | number>({ options, value, onChange, labels }: { options: readonly T[]; value: T | null; onChange: (v: T) => void; labels?: Record<string, string> }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={String(o)}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full border-[1.5px] px-4 py-2 font-semibold transition ${value === o ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}
        >
          {labels?.[String(o)] ?? String(o)}
        </button>
      ))}
    </div>
  );
}
