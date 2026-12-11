"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SEGMENTS, segmentMinutes, type Media } from "@/lib/dash/content";
import { Icon } from "./Icon";

export function Logo({ href }: { href: string }) {
  return (
    <Link className="logo" href={href} aria-label="FinStack IQ home">
      <span className="logo__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>
        FinStack <span className="logo__iq">IQ</span>
      </span>
    </Link>
  );
}

/** The four-sided "View as" switcher. Principal and District are planned, not built yet. */
export function RoleSwitcher({ role }: { role: "teacher" | "student" }) {
  return (
    <nav className="role-switcher" aria-label="Switch role">
      <span className="role-switcher__label">View as</span>
      <Link href="/dashboard/teacher" aria-current={role === "teacher" ? "true" : undefined}>
        Teacher
      </Link>
      <Link href="/dashboard/student" aria-current={role === "student" ? "true" : undefined}>
        Student
      </Link>
      <span className="is-soon" aria-disabled="true" title="Principal view is coming next">
        Principal <small>Soon</small>
      </span>
      <span className="is-soon" aria-disabled="true" title="District view is coming next">
        District <small>Soon</small>
      </span>
    </nav>
  );
}

export function SegmentBar({ teach = 20, legend = true }: { teach?: number; legend?: boolean }) {
  const m = segmentMinutes(teach);
  const label = SEGMENTS.map((s) => `${s.label.toLowerCase()} ${m[s.id]}`).join(", ");
  return (
    <>
      <div className="segment-bar" role="img" aria-label={`60-minute lesson: ${label} minutes`}>
        {SEGMENTS.map((s) => (
          <span key={s.id} className={`seg-${s.id}`} style={{ "--m": m[s.id] } as CSSProperties} />
        ))}
      </div>
      {legend && (
        <ul className="segment-legend">
          {SEGMENTS.map((s) => (
            <li key={s.id}>
              <i className={`seg-${s.id}`} />
              {s.label} <b>{m[s.id]}</b>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Meter({ pct, color, label, lg }: { pct: number; color?: string; label: string; lg?: boolean }) {
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  return (
    <div
      className={`meter${lg ? " meter--lg" : ""}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={p}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ "--p": `${p}%`, ...(color ? { "--c": color } : {}) } as CSSProperties} />
    </div>
  );
}

export function StackMeter({ total, done, current = -1, partial = 0 }: { total: number; done: number; current?: number; partial?: number }) {
  return (
    <div className="stack-meter" role="img" aria-label={`${done} of ${total} lessons stacked`}>
      {Array.from({ length: total }, (_, i) => {
        const cls = i < done ? "is-done" : i === current ? `is-current${partial ? " is-partial" : ""}` : "";
        return (
          <span
            key={i}
            className={`stack-meter__block ${cls}`}
            style={{ animationDelay: `${i * 40}ms`, ...(i === current && partial ? { "--p": `${partial}%` } : {}) } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

export type Pill = "pass" | "reteach" | "not-started" | "locked" | "info" | "purple";
export function StatusPill({ kind, children }: { kind: Pill; children: React.ReactNode }) {
  return <span className={`status-pill status-pill--${kind}`}>{children}</span>;
}

/** Plays the real lesson or prep video, with captions; transcript below on demand. */
export function VideoPlayer({ media, title, transcript }: { media?: Media; title: string; transcript?: string[] }) {
  const [show, setShow] = useState(false);
  if (!media)
    return (
      <div className="video">
        <div className="placeholder">video · 16:9</div>
        <div className="video__bar">
          <strong>{title}</strong>
        </div>
      </div>
    );
  return (
    <div className="stack-y" style={{ gap: 8 }}>
      <div className="video video--real">
        <video controls preload="none" poster={media.poster} playsInline>
          <source src={media.src} type="video/mp4" />
          <track kind="captions" src={media.vtt} srcLang="en" label="English" default />
        </video>
        <div className="video__bar">
          <Icon name="video" size={16} />
          <strong>{title}</strong>
          <span className="spacer" />
          {transcript && transcript.length > 0 && (
            <button className="link-btn small" type="button" onClick={() => setShow((v) => !v)} aria-expanded={show}>
              {show ? "Hide transcript" : "Transcript"}
            </button>
          )}
          <span className="num muted">{media.dur}</span>
        </div>
      </div>
      {show && transcript && (
        <div className="card">
          <div className="card__body transcript">
            {transcript.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Notice({ tone, title, children, icon = "info" }: { tone?: "green" | "amber" | "quiet"; title?: string; children?: React.ReactNode; icon?: string }) {
  return (
    <div className={`notice${tone ? ` notice--${tone}` : ""}`} role="status">
      <Icon name={icon} />
      <div>
        {title && <strong>{title}</strong>}
        {children}
      </div>
    </div>
  );
}

export const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
export const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
