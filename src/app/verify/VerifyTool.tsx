"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { PageHead } from "@/components/ui";
import { useAppReady } from "@/lib/hooks";
import { SEEDED_CREDENTIALS } from "@/lib/seed";
import { useApp } from "@/lib/store";

export default function VerifyTool() {
  const initial = useSearchParams().get("code") ?? "";
  const ready = useAppReady();
  const mine = useApp((s) => s.credentials);
  const [input, setInput] = useState(initial);
  const [code, setCode] = useState(initial.trim().toUpperCase());

  const pool = [...SEEDED_CREDENTIALS, ...(ready ? mine : [])];
  const found = code ? pool.find((c) => c.code === code) : undefined;

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-12">
      <PageHead eyebrow="Verify" title="Check a FinStack IQ credential">
        Enter the code from a student&apos;s credential to confirm it&apos;s real.
      </PageHead>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setCode(input.trim().toUpperCase());
        }}
      >
        <label htmlFor="code" className="sr-only">
          Credential code
        </label>
        <input id="code" className="input font-bold uppercase tracking-widest" placeholder="FSIQ-XXXX-XXXX" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn btn-primary">Verify</button>
      </form>
      <p className="text-sm text-muted">
        Try a sample: <button className="font-bold underline" onClick={() => { setInput(SEEDED_CREDENTIALS[0].code); setCode(SEEDED_CREDENTIALS[0].code); }}>{SEEDED_CREDENTIALS[0].code}</button>
      </p>

      {code && ready && (
        found ? (
          <div className="card relative overflow-hidden p-6 rise" role="status">
            <div className="absolute inset-x-0 top-0 h-2 bg-green" />
            <p className="chip border-green bg-green text-white">✓ Verified</p>
            <h2 className="font-display mt-3 text-2xl font-extrabold">{found.title}</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <Row k="Holder" v={found.holder} />
              <Row k="Issued by" v={found.issuer} />
              <Row k="Issued" v={new Date(found.issuedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} />
              {found.hours !== undefined && <Row k="Verified hours" v={String(found.hours)} />}
              <Row k="Code" v={found.code} />
            </dl>
            <p className="mt-4 text-ink-2">{found.detail}</p>
          </div>
        ) : (
          <div className="card border-coral p-6" role="status">
            <p className="font-bold text-coral">No credential found for {code}.</p>
            <p className="text-sm text-ink-2">Check the code for typos. In this demo, only sample credentials and ones earned in this browser can be verified.</p>
          </div>
        )
      )}
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right font-bold">{v}</dd>
    </div>
  );
}
