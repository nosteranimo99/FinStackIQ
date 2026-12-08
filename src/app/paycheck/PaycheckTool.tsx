"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { PageHead } from "@/components/ui";
import { estimatePaycheck, RATES, usd } from "@/lib/payroll";

export default function PaycheckTool() {
  const q = useSearchParams();
  const [rate, setRate] = useState(Number(q.get("rate")) || 22);
  const [hours, setHours] = useState(Number(q.get("hours")) || 48);
  const [exempt, setExempt] = useState(false);
  const [savePct, setSavePct] = useState(30);
  const [checks, setChecks] = useState(4);

  const p = estimatePaycheck(rate, hours, 26, exempt);
  const parts = [
    { k: "Take-home pay", v: p.net, c: "bg-green" },
    { k: "Social Security (6.2%)", v: p.socialSecurity, c: "bg-ink" },
    { k: "Medicare (1.45%)", v: p.medicare, c: "bg-sky" },
    { k: `CA SDI (${(RATES.caSdi * 100).toFixed(1)}%)`, v: p.caSdi, c: "bg-gold" },
    { k: "Federal income tax (estimate)", v: p.federal, c: "bg-coral" },
  ];
  const saved = Math.round((p.net * savePct) / 100) * checks;

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Paycheck calculator" title="Where does my paycheck go?">
        Enter your hourly pay and hours for a two-week pay period. This is an estimate for a California employee who files single; your pay stub is the final word.
      </PageHead>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="card space-y-5 p-6">
          <Num label="Hourly pay" value={rate} onChange={setRate} min={16} max={40} step={0.5} prefix="$" />
          <Num label="Hours in two weeks" value={hours} onChange={setHours} min={4} max={96} step={1} />
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1" checked={exempt} onChange={(e) => setExempt(e.target.checked)} />
            <span>
              <span className="font-bold">I claimed exempt on my W-4</span>
              <span className="block text-ink-2">Only if you had no federal tax liability last year and expect none this year. Ask a trusted adult first.</span>
            </span>
          </label>
        </div>

        <div className="card space-y-5 p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-muted">Gross pay</p>
              <p className="font-display text-3xl font-extrabold">{usd(p.gross, true)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-muted">Estimated take-home</p>
              <p className="font-display text-4xl font-extrabold text-green">{usd(p.net, true)}</p>
            </div>
          </div>
          <div className="flex h-5 overflow-hidden rounded-full" aria-hidden>
            {parts.map((x) => (
              <div key={x.k} className={x.c} style={{ width: `${p.gross ? (x.v / p.gross) * 100 : 0}%` }} />
            ))}
          </div>
          <dl className="space-y-2 text-sm">
            {parts.map((x) => (
              <div key={x.k} className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-sm ${x.c}`} />
                  {x.k}
                </dt>
                <dd className="font-bold">{usd(x.v, true)}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted">
            Federal estimate uses the 2026 standard deduction and brackets for a single filer, annualized over 26 pay periods. Students who earn less than the standard deduction for the year can usually get withheld federal tax back by filing a return.
          </p>
        </div>
      </div>

      <div className="card grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-extrabold">Pay yourself first</h2>
          <Num label="Save from each check" value={savePct} onChange={setSavePct} min={0} max={80} step={5} suffix="%" />
          <Num label="Number of paychecks" value={checks} onChange={setChecks} min={1} max={8} step={1} />
        </div>
        <div className="rounded-2xl bg-lime p-6 text-center">
          <p className="text-sm font-bold">You&apos;d save</p>
          <p className="font-display text-5xl font-extrabold">{usd(saved)}</p>
          <p className="text-sm">and still have {usd(p.net * checks - saved)} to spend</p>
        </div>
      </div>
    </main>
  );
}

function Num({ label, value, onChange, min, max, step, prefix, suffix }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; prefix?: string; suffix?: string }) {
  const id = label.replace(/\W+/g, "-").toLowerCase();
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        <span className="font-display text-xl font-extrabold">
          {prefix}
          {value}
          {suffix}
        </span>
      </div>
      <input id={id} type="range" className="w-full accent-[#0d7a4e]" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
