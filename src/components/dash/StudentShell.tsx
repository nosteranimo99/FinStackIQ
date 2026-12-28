"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDENT_ME } from "@/lib/dash/content";
import { useDashReady } from "@/lib/dash/store";
import { K8_STUDENT, type K8Slug } from "@/lib/site/k8lessons";
import { useK8Ready } from "@/lib/site/k8store";
import { Icon } from "./Icon";
import { BackToSite, SignOut } from "./BackToSite";
import { Logo } from "./ui";

const HS_TABS = [
  { href: "/dashboard/student", label: "Today", icon: "today", exact: true },
  { href: "/dashboard/student/stack", label: "My Stack", icon: "course" },
  { href: "/dashboard/student/tools", label: "Money Tools", icon: "calc" },
  { href: "/dashboard/student/get-hired", label: "Get Hired", icon: "briefcase" },
  { href: "/dashboard/student/me", label: "Me", icon: "me" },
];

export function StudentShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const dashReady = useDashReady();
  const k8Ready = useK8Ready();
  const band = path.match(/^\/dashboard\/student\/grades\/(k-2|3-5|6-8)/)?.[1] as K8Slug | undefined;
  const home = band ? `/dashboard/student/grades/${band}` : "/dashboard/student";
  const TABS = band
    ? [
        { href: home, label: "Home", icon: "today", exact: true },
        { href: `${home}/lessons`, label: "Lessons", icon: "course" },
        { href: `${home}/future-me`, label: "Future Me", icon: "briefcase" },
        { href: `${home}/progress`, label: "My progress", icon: "progress" },
      ]
    : HS_TABS;
  const me = band ? K8_STUDENT[band] : STUDENT_ME;
  const ready = band ? k8Ready : dashReady;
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
        <Logo href={home} />
        {tabs("top-tabs")}
        <SignOut />
        <BackToSite />
        <span className="avatar" aria-label={`Signed in as ${me.name}`}>
          {me.initials}
        </span>
      </header>
      <main className="page page--center" id="main">
        {ready ? children : null}
      </main>
      {tabs("bottom-tabs")}
    </div>
  );
}
