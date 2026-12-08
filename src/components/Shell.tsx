"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useApp } from "@/lib/store";
import { Wordmark } from "./ui";

const NAV = [
  { href: "/", label: "Preview" },
  { href: "/teacher", label: "Teacher" },
  { href: "/student", label: "Student" },
  { href: "/district", label: "District" },
  { href: "/tour", label: "Tour" },
];

export function Shell({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  const path = usePathname();
  const demo = useApp((s) => s.demo);
  const resetAll = useApp((s) => s.resetAll);

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="shrink-0" aria-label="FinStack IQ home">
            <Wordmark />
          </Link>
          <nav className="flex gap-1 overflow-x-auto" aria-label="Primary">
            {NAV.map((n) => {
              const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-2.5 py-1.5 text-[13px] font-bold whitespace-nowrap transition sm:px-3.5 sm:py-2 sm:text-sm ${active ? "bg-panel-2 text-ink" : "text-muted hover:text-ink"}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </div>
        {demo ? (
          <div className="border-t border-line bg-bg-2">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2 text-xs">
              <p className="text-muted">
                <span className="font-extrabold text-teal">Preview data loaded.</span> You are Jordan P. in the sample class. Names and numbers are made up.
              </p>
              <button onClick={resetAll} className="font-bold text-teal hover:underline whitespace-nowrap">
                Clear
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <main className={bare ? "flex-1 w-full" : "flex-1 w-full mx-auto max-w-6xl px-5"}>{children}</main>

      <footer className="border-t border-line mt-16">
        <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-xs text-faint">
          <p>
            <span className="font-display text-sm text-muted">FinStack IQ</span> · Ready-to-teach, AI-powered personal finance for high school. Preview build.
          </p>
          <p>
            Sample data throughout: names and numbers are made up.{" "}
            <a href="https://finstackiq.com/" className="text-teal hover:underline" target="_blank" rel="noreferrer">
              finstackiq.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export function PageHead({ kicker, title, lead, right }: { kicker?: string; title: ReactNode; lead?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 pt-10 pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1 className="font-display mt-2 text-3xl sm:text-4xl leading-tight">{title}</h1>
        {lead ? <p className="mt-3 max-w-2xl text-muted leading-relaxed">{lead}</p> : null}
      </div>
      {right ? <div className="flex flex-wrap gap-2 shrink-0">{right}</div> : null}
    </div>
  );
}
