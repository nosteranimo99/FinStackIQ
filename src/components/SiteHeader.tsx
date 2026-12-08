"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAppReady } from "@/lib/hooks";
import { useApp } from "@/lib/store";
import Logo from "./Logo";

const NAV = [
  { href: "/students", label: "Students" },
  { href: "/internships", label: "Internships" },
  { href: "/employers", label: "Employers" },
  { href: "/schools", label: "Schools & districts" },
  { href: "/program", label: "2027 program" },
];

export default function SiteHeader() {
  const path = usePathname();
  const ready = useAppReady();
  const student = useApp((s) => s.student);
  const [open, setOpen] = useState(false);
  const signedIn = ready && student;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" aria-label="FinStack IQ home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition hover:bg-paper-2 ${path.startsWith(n.href) ? "bg-paper-2 text-ink" : "text-ink-2"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <Link href="/demo" className="btn btn-sm btn-ghost">
            Demo tour
          </Link>
          {signedIn ? (
            <Link href="/student" className="btn btn-sm btn-primary">
              {student.name.split(" ")[0]}&apos;s dashboard
            </Link>
          ) : (
            <Link href="/apply" className="btn btn-sm btn-lime">
              Apply for 2027
            </Link>
          )}
        </div>
        <button
          className="btn btn-sm btn-ghost ml-auto lg:hidden sm:ml-0"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1">
            {[...NAV, { href: "/demo", label: "Demo tour" }, signedIn ? { href: "/student", label: "My dashboard" } : { href: "/apply", label: "Apply for 2027" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-semibold hover:bg-paper-2">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
