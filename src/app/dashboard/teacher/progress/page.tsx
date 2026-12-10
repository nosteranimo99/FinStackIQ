"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { Meter, StatusPill, initials } from "@/components/dash/ui";
import { CORE_MODULES as MODULES, ROSTER, type RosterStudent } from "@/lib/dash/content";
import { STATUS, studentModuleDone, studentModulePct, testAverages } from "@/lib/dash/stats";

type Filter = "all" | RosterStudent["status"];

export default function ProgressPage() {
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filter>("all");
  const router = useRouter();
  const rows = useMemo(
    () => ROSTER.filter((s) => (f === "all" || s.status === f) && s.name.toLowerCase().includes(q.toLowerCase())),
    [q, f],
  );
  const onTrack = ROSTER.filter((s) => s.status === "ok" || s.status === "ahead").length;
  const support = ROSTER.length - onTrack;
  const bank = testAverages("banking");
  const budg = testAverages("budgeting");

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Period 2 · Personal Finance · {ROSTER.length} students</span>
          <h1 className="page-title">Student Progress</h1>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-tile__label">Banking: pre → post</span>
          <span className="stat-tile__value">
            {bank.pre}% → {bank.post}%<span className="delta-chip">+{(bank.post ?? 0) - bank.pre}</span>
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Budgeting: pre-test</span>
          <span className="stat-tile__value">{budg.pre}%</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">On track</span>
          <span className="stat-tile__value">{onTrack}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-tile__label">Need support</span>
          <span className="stat-tile__value">{support}</span>
        </div>
      </div>

      <section className="stack-y" style={{ gap: 12 }} aria-labelledby="t-h">
        <div className="section-head" style={{ margin: 0 }}>
          <h2 id="t-h">Students</h2>
        </div>
        <div className="table-wrap">
          <div className="table-toolbar">
            <label className="input-icon" style={{ flex: "0 1 280px" }}>
              <span className="visually-hidden">Filter students</span>
              <Icon name="search" />
              <input className="input" type="search" placeholder="Filter students" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <div className="segmented" role="group" aria-label="Status">
              {(["all", "ok", "ahead", "support", "new"] as Filter[]).map((k) => (
                <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
                  {k === "all" ? "All" : STATUS[k].label}
                </button>
              ))}
            </div>
            <span className="spacer" />
            <span className="small muted">{rows.length} shown</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                {MODULES.map((m) => (
                  <th key={m.id}>{m.short} lessons done</th>
                ))}
                <th className="is-num">Check avg</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id} data-href onClick={() => router.push(`/dashboard/teacher/students/${s.id}`)} style={{ cursor: "pointer" }}>
                  <td>
                    <Link className="person" href={`/dashboard/teacher/students/${s.id}`} style={{ color: "var(--ink)" }} onClick={(e) => e.stopPropagation()}>
                      <span className="avatar avatar--sm">{initials(s.name)}</span>
                      {s.name}
                    </Link>
                  </td>
                  {MODULES.map((m) => {
                    const p = studentModulePct(s, m.id);
                    return (
                      <td key={m.id} style={{ minWidth: 130 }}>
                        <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
                          <Meter pct={p} color={m.color} label={`${s.name} ${m.short}`} />
                          <span className="num small">
                            {studentModuleDone(s, m.id).done}/{studentModuleDone(s, m.id).total}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                  <td className="is-num">{s.avg != null ? `${s.avg}%` : "–"}</td>
                  <td>
                    <StatusPill kind={STATUS[s.status].pill}>{STATUS[s.status].label}</StatusPill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </>
  );
}
