"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CLASSES, ROSTER, TEACHER } from "@/lib/dash/content";
import { BANDS } from "@/lib/site/grades";
import { useDash, useDashReady } from "@/lib/dash/store";
import { Icon } from "./Icon";
import { BackToSite, SignOut } from "./BackToSite";
import { Logo } from "./ui";

const NAV = [
  { href: "/dashboard/teacher", label: "Today", icon: "today", exact: true },
  { href: "/dashboard/teacher/calendar", label: "Calendar", icon: "calendar" },
  { href: "/dashboard/teacher/course", label: "Course map", icon: "course" },
  { href: "/dashboard/teacher/progress", label: "Student Progress", icon: "progress" },
  { href: "/dashboard/teacher/assessments", label: "Assessments", icon: "assess" },
  { href: "/dashboard/teacher/resources", label: "Prep videos & materials", icon: "folder" },
  { href: "/dashboard/teacher/guide", label: "Course guide", icon: "book" },
  { href: "/dashboard/teacher/feedback", label: "Educator feedback", icon: "edit" },
];

const K8_SCHOOL: Record<string, string> = { "k-2": "Bayview Elementary School", "3-5": "Bayview Elementary School", "6-8": "Bayview Middle School" };

/** A K–8 teacher account: only that teacher's grade band, nothing else. */
function BandShell({ band, children }: { band: string; children: React.ReactNode }) {
  const b = BANDS.find((x) => x.slug === band)!;
  const home = `/dashboard/teacher/grades/${band}`;
  const path = usePathname();
  const NAVB = [
    { href: home, label: "Today", icon: "today" },
    { href: `${home}/course`, label: "The full year", icon: "course" },
    { href: `${home}/students`, label: "Students", icon: "users" },
    { href: `${home}/resources`, label: "Class resources", icon: "folder" },
  ];
  return (
    <div className="app">
      <aside className="sidebar" aria-label="Teacher navigation">
        <div className="sidebar__logo">
          <Logo href={home} />
        </div>
        <div className="class-switcher">
          <span className="class-switcher__label">
            <small>My classes</small>
            <span>Grades {b.label} · Money lessons</span>
          </span>
        </div>
        <nav className="side-nav" aria-label="Main">
          {NAVB.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              <Icon name={n.icon} />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar__foot">
          <span className="avatar">{TEACHER.initials}</span>
          <div>
            <strong>{TEACHER.name}</strong>
            <span className="muted">{K8_SCHOOL[band]}</span>
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <span className="topbar__title">Grades {b.label} teacher</span>
          <SignOut />
          <BackToSite />
          <span className="avatar" aria-label={`Signed in as ${TEACHER.name}`}>
            {TEACHER.initials}
          </span>
        </header>
        <main className="page" id="main">
          {children}
        </main>
      </div>
    </div>
  );
}

export function TeacherShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const band = path.match(/^\/dashboard\/teacher\/grades\/(k-2|3-5|6-8)/)?.[1];
  if (band) return <BandShell band={band}>{children}</BandShell>;
  return <TeacherShell912>{children}</TeacherShell912>;
}

function TeacherShell912({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const ready = useDashReady();
  const classId = useDash((s) => s.classId);
  const setClass = useDash((s) => s.setClass);
  const cls = CLASSES.find((c) => c.id === classId) ?? CLASSES[0];
  const active = (href: string, exact?: boolean) => (exact ? path === href : path.startsWith(href));

  return (
    <div className="app">
      <aside className="sidebar" aria-label="Teacher navigation">
        <div className="sidebar__logo">
          <Logo href="/dashboard/teacher" />
        </div>
        <details className="menu-wrap class-switcher">
          <summary aria-label="Switch class">
            <span className="class-switcher__label">
              <small>Class</small>
              <span>{cls.name}</span>
            </span>
            <Icon name="updown" size={16} />
          </summary>
          <div className="menu">
            {CLASSES.map((c) => (
              <a
                key={c.id}
                href="#"
                aria-current={c.id === cls.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setClass(c.id);
                  (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open");
                }}
              >
                {c.name}
                <span className="spacer" />
                <span className="hint">{ROSTER.length}</span>
              </a>
            ))}
          </div>
        </details>
        <nav className="side-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href, n.exact) ? "page" : undefined}>
              <Icon name={n.icon} />
              {n.label}
            </Link>
          ))}
          <span className="side-nav__label">Bonus class</span>
          <Link href="/dashboard/teacher/get-hired" aria-current={active("/dashboard/teacher/get-hired") ? "page" : undefined}>
            <Icon name="briefcase" />
            Get Hired
          </Link>
        </nav>
        <div className="sidebar__foot">
          <span className="avatar">{TEACHER.initials}</span>
          <div>
            <strong>{TEACHER.name}</strong>
            <span className="muted">{TEACHER.school}</span>
          </div>
        </div>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <label className="topbar__search input-icon">
            <span className="visually-hidden">Search lessons, students and resources</span>
            <Icon name="search" />
            <input className="input" type="search" placeholder="Search lessons, students, resources" />
          </label>
          <SignOut />
          <BackToSite />
          <span className="avatar" aria-label={`Signed in as ${TEACHER.name}`}>
            {TEACHER.initials}
          </span>
        </header>
        <main className="page" id="main">
          {ready ? children : null}
        </main>
      </div>
    </div>
  );
}
