"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDENT_ME } from "@/lib/dash/content";
import { useDashReady } from "@/lib/dash/store";
import { Icon } from "./Icon";
import { BackToSite, SignOut } from "./BackToSite";
import { Logo } from "./ui";

const TABS = [
  { href: "/dashboard/student", label: "Today", icon: "today", exact: true },
  { href: "/dashboard/student/stack", label: "My Stack", icon: "course" },
  { href: "/dashboard/student/tools", label: "Money Tools", icon: "calc" },
  { href: "/dashboard/student/get-hired", label: "Get Hired", icon: "briefcase" },
  { href: "/dashboard/student/me", label: "Me", icon: "me" },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const ready = useDashReady();
  const active = (href: string, exact?: boolean) => (exact ? path === href : path.startsWith(href));
  const tabs = (cls: string) => (
    <nav className={cls} aria-label="Main">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} aria-current={active(t.href, t.exact) ? "page" : undefined}>
          <Icon name={t.icon} />
          {t.label}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="app-top has-bottom-tabs">
      <header className="topnav">
        <Logo href="/dashboard/student" />
        {tabs("top-tabs")}
        <SignOut />
        <BackToSite />
        <span className="avatar" aria-label={`Signed in as ${STUDENT_ME.name}`}>
          {STUDENT_ME.initials}
        </span>
      </header>
      <main className="page page--center" id="main">
        {ready ? children : null}
      </main>
      {tabs("bottom-tabs")}
    </div>
  );
}
