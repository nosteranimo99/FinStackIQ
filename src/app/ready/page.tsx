"use client";

import Link from "next/link";
import { Bar, PageHead } from "@/components/ui";
import { useAppReady } from "@/lib/hooks";
import { MODULES } from "@/lib/ready";
import { useApp } from "@/lib/store";

export default function ReadyPage() {
  const ready = useAppReady();
  const modules = useApp((s) => s.modules);
  const done = ready ? MODULES.filter((m) => modules[m.id]).length : 0;

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Work-Ready Stack" title="Get ready before day one">
        Six short modules built on real situations. Make a call, see what happens, keep going. Finish all six for your Work-Ready Certificate.
      </PageHead>
      <div className="card flex items-center gap-4 p-5">
        <p className="font-display text-3xl font-extrabold">
          {done}/{MODULES.length}
        </p>
        <div className="flex-1">
          <Bar value={done} max={MODULES.length} label="Modules complete" />
        </div>
        {done === MODULES.length && <span className="chip border-green bg-green text-white">Certificate earned</span>}
      </div>
      <ol className="grid gap-4 md:grid-cols-2">
        {MODULES.map((m, i) => {
          const d = ready && modules[m.id];
          return (
            <li key={m.id}>
              <Link href={`/ready/${m.id}`} className="card flex h-full gap-4 p-5 transition hover:border-ink">
                <span className={`font-display grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg font-extrabold ${d ? "bg-green text-white" : "bg-paper-2"}`}>
                  {d ? "✓" : i + 1}
                </span>
                <span className="space-y-1">
                  <span className="block font-display text-xl font-extrabold">{m.title}</span>
                  <span className="block text-sm text-ink-2">{m.why}</span>
                  <span className="block text-xs font-bold text-muted">
                    {m.steps.length} situations · {m.minutes} min {d ? "· Done" : ""}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
