"use client";

import { useDashReady } from "@/lib/dash/store";
import { BackToSite } from "./BackToSite";
import { Logo, RoleSwitcher } from "./ui";

/** Shell for the principal, district and family views: one page each, no side menu. */
export function LeaderShell({ role, initials, name, children }: { role: "principal" | "district" | "family"; initials: string; name: string; children: React.ReactNode }) {
  const ready = useDashReady();
  return (
    <div className="app-top">
      <header className="topnav">
        <Logo href={`/dashboard/${role}`} />
        <span className="spacer" />
        <RoleSwitcher role={role} />
        <BackToSite />
        <span className="avatar" aria-label={`Signed in as ${name}`}>
          {initials}
        </span>
      </header>
      <main className="page page--center" id="main">
        {ready ? children : null}
      </main>
    </div>
  );
}
