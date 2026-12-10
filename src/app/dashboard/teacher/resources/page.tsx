"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/dash/Icon";
import { VideoPlayer } from "@/components/dash/ui";
import { CORE_MODULES as MODULES, FREE_RES, PREP, STANDARDS, lessonCode, lessonsIn } from "@/lib/dash/content";

export default function ResourcesPage() {
  const [playing, setPlaying] = useState<string>("b1");
  const all = MODULES.flatMap((m) => lessonsIn(m.id));
  const cur = all.find((l) => l.id === playing)!;
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Teacher resources</span>
          <h1 className="page-title">Prep videos and materials</h1>
          <p className="page-lede">
            A 3-minute prep video for every lesson, plus the free real-world resources and standards alignment behind the
            course. Each lesson’s handouts, slides and exit ticket live on its prep page.
          </p>
        </div>
      </header>

      <div className="layout-60">
        <div className="col">
          <VideoPlayer media={PREP[cur.id]} title={`Prep · Lesson ${lessonCode(cur)}: ${cur.title}`} transcript={PREP[cur.id]?.transcript} />
          <Link className="btn btn--secondary" href={`/dashboard/teacher/lessons/${cur.id}`} style={{ alignSelf: "flex-start" }}>
            Open Lesson {lessonCode(cur)} materials
          </Link>
        </div>
        <section className="card" aria-labelledby="pv-h">
          <div className="card__head">
            <h2 id="pv-h">All prep videos</h2>
            <span className="num hint">{all.length}</span>
          </div>
          <ul className="list list--padded" style={{ maxHeight: 520, overflow: "auto" }}>
            {all.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  className="row link-btn"
                  style={{ flex: 1, textAlign: "left", color: l.id === playing ? "var(--brand-blue)" : "var(--ink)", fontWeight: l.id === playing ? 700 : 500 }}
                  onClick={() => setPlaying(l.id)}
                >
                  <Icon name="play" size={16} />
                  <span className="num muted" style={{ width: 32 }}>
                    {lessonCode(l)}
                  </span>
                  <span style={{ flex: 1 }}>{l.title}</span>
                </button>
                <span className="num hint">{PREP[l.id]?.dur}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="fr-h">
        <h2 id="fr-h" className="section-title" style={{ margin: 0 }}>
          Free resources for teachers and students
        </h2>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
          {FREE_RES.map((g) => (
            <section key={g.g} className="card">
              <div className="card__head">
                <h3>{g.g}</h3>
              </div>
              <ul className="list list--padded">
                {g.items.map((it) => (
                  <li key={it.u} style={{ alignItems: "flex-start" }}>
                    <Icon name="link" />
                    <div>
                      <a href={it.u} target="_blank" rel="noreferrer" className="list__main">
                        {it.t}
                      </a>
                      <div className="small muted">{it.how ?? it.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="card" aria-labelledby="st-h">
        <div className="card__head">
          <h2 id="st-h">Standards alignment</h2>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Standards</th>
              <th>Where it shows up</th>
            </tr>
          </thead>
          <tbody>
            {STANDARDS.map(([a, b, c]) => (
              <tr key={a}>
                <td style={{ fontWeight: 600 }}>{a}</td>
                <td className="num small">{b}</td>
                <td className="small">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
