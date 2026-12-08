"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Bar } from "@/components/ui";
import { internship } from "@/lib/data";
import { useAppReady } from "@/lib/hooks";
import { MODULES, moduleDef } from "@/lib/ready";
import { allModulesDone, useApp } from "@/lib/store";
import type { ModuleId } from "@/lib/types";

export default function ModulePlayer({ id }: { id: ModuleId }) {
  const mod = moduleDef(id);
  const ready = useAppReady();
  const completeModule = useApp((s) => s.completeModule);
  const modules = useApp((s) => s.modules);
  const hasStudent = useApp((s) => !!s.student);
  const then = useSearchParams().get("then");
  const thenJob = then ? internship(then) : undefined;

  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [best, setBest] = useState(0);
  const [finished, setFinished] = useState(false);

  const s = mod.steps[step];
  const choice = picked !== null ? s.choices[picked] : null;

  const next = () => {
    const nextBest = best + (choice?.best ? 1 : 0);
    setBest(nextBest);
    if (step + 1 < mod.steps.length) {
      setStep(step + 1);
      setPicked(null);
    } else {
      completeModule(id, nextBest);
      setFinished(true);
    }
  };

  const idx = MODULES.findIndex((m) => m.id === id);
  const nextMod = MODULES.slice(idx + 1).concat(MODULES.slice(0, idx)).find((m) => !modules[m.id] && m.id !== id);

  if (finished) {
    const allDone = allModulesDone(useApp.getState().modules);
    return (
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-16 text-center rise">
        <p className="eyebrow">Module complete</p>
        <h1 className="font-display text-4xl font-extrabold">{mod.title}: done.</h1>
        <p className="text-lg text-ink-2">
          You made the strongest call on {best} of {mod.steps.length} situations. Every choice counts as practice, so there&apos;s nothing to retake.
        </p>
        {allDone && hasStudent && (
          <div className="card mx-auto max-w-md border-green p-5">
            <p className="font-display text-2xl font-extrabold text-green">Work-Ready Certificate earned</p>
            <p className="text-sm text-ink-2">It&apos;s on your dashboard with a code anyone can verify.</p>
          </div>
        )}
        {!hasStudent && ready && <p className="text-sm text-muted">Progress is saved in this browser. Create a profile to apply with it.</p>}
        <div className="flex flex-wrap justify-center gap-3">
          {thenJob && (
            <Link href={`/internships/${thenJob.id}`} className="btn btn-primary">
              Back to {thenJob.title}
            </Link>
          )}
          {nextMod && (
            <Link href={`/ready/${nextMod.id}${then ? `?then=${then}` : ""}`} className={`btn ${thenJob ? "btn-ghost" : "btn-primary"}`}>
              Next: {nextMod.title}
            </Link>
          )}
          <Link href={hasStudent ? "/student" : "/ready"} className="btn btn-ghost">
            {hasStudent ? "My dashboard" : "All modules"}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <div className="flex items-center gap-4">
        <Link href="/ready" className="text-sm font-bold text-muted hover:text-ink">
          ← Work-Ready Stack
        </Link>
        <div className="flex-1">
          <Bar value={step + (picked !== null ? 1 : 0)} max={mod.steps.length} tone="lime" label="Module progress" />
        </div>
        <span className="text-sm font-bold text-muted">
          {step + 1}/{mod.steps.length}
        </span>
      </div>
      <p className="eyebrow">{mod.title}</p>

      <div key={step} className="card space-y-6 p-6 md:p-8 rise">
        <div className="rounded-2xl bg-night p-5 text-paper">
          <p className="text-xs font-bold uppercase tracking-wider text-lime">The situation</p>
          <p className="mt-2 text-lg">{s.situation}</p>
        </div>
        <h1 className="font-display text-2xl font-extrabold">{s.prompt}</h1>
        <div className="grid gap-3">
          {s.choices.map((c, i) => {
            const isPicked = picked === i;
            const reveal = picked !== null;
            const cls = !reveal
              ? "border-line bg-white hover:border-ink"
              : isPicked
                ? c.best
                  ? "border-green bg-green/10"
                  : "border-coral bg-coral/10"
                : c.best
                  ? "border-green/60 bg-white"
                  : "border-line bg-white opacity-60";
            return (
              <button key={c.label} disabled={reveal} onClick={() => setPicked(i)} className={`rounded-2xl border-[1.5px] p-4 text-left font-semibold transition ${cls}`}>
                {c.label}
                {reveal && (isPicked || c.best) && (
                  <span className="mt-2 block text-sm font-normal text-ink-2">
                    {c.best && !isPicked ? "Strongest move: " : ""}
                    {c.outcome}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {choice && (
          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-lime/40 p-4 rise">
            <p className="flex-1 font-semibold">{s.takeaway}</p>
            <button className="btn btn-primary" onClick={next}>
              {step + 1 < mod.steps.length ? "Next situation" : "Finish module"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
