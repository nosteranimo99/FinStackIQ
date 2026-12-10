"use client";

import Link from "next/link";
import { Icon } from "@/components/dash/Icon";
import { InternshipEmbed } from "@/components/dash/InternshipEmbed";
import { Meter } from "@/components/dash/ui";
import { BONUS, MOCK, PREP, lessonCode, lessonsIn } from "@/lib/dash/content";
import { lessonStats, moduleStats } from "@/lib/dash/stats";

export default function TeacherGetHired() {
  const s = moduleStats("internships");
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Bonus class · Ages {BONUS.ages} · Grades {BONUS.grades}</span>
          <h1 className="page-title">Get Hired: The Teen Job Playbook</h1>
          <p className="page-lede">{BONUS.lead}</p>
        </div>
        <div className="page-actions">
          <Link className="btn btn--primary" href="/dashboard/teacher/lessons/i1">
            <Icon name="video" />
            Prep Lesson B.1
          </Link>
        </div>
      </header>

      <div className="layout-60">
        <section className="card" aria-labelledby="gl-h">
          <div className="card__head">
            <h2 id="gl-h">Lessons</h2>
            <span className="small muted">
              <span className="num">{s.completion}%</span> class completion
            </span>
          </div>
          <ul className="list list--padded">
            {lessonsIn("internships").map((l) => {
              const ls = lessonStats(l.id);
              return (
                <li key={l.id}>
                  <span className="num muted" style={{ width: 32 }}>
                    {lessonCode(l)}
                  </span>
                  <div style={{ flex: 1 }}>
                    <Link className="list__main" href={`/dashboard/teacher/lessons/${l.id}`}>
                      {l.title}
                    </Link>
                    <div className="small muted">
                      Prep video {PREP[l.id]?.dur ?? "–"} · {ls.done} students finished
                    </div>
                  </div>
                  <div style={{ width: 120 }}>
                    <Meter pct={(ls.done / s.n) * 100} color="var(--brand-purple)" label={`${l.title} completion`} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <aside className="col">
          <section className="card" aria-labelledby="mk-h">
            <div className="card__head">
              <h2 id="mk-h">Capstone: mock interview rubric</h2>
            </div>
            <ul className="list list--padded">
              {MOCK.rubric.map(([a, d]) => (
                <li key={a} style={{ alignItems: "flex-start" }}>
                  <Icon name="check" />
                  <div>
                    <strong style={{ fontWeight: 600 }}>{a}</strong>
                    <div className="small muted">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="card__foot small muted">Scored 1 to 4: {MOCK.scale.map(([n, l]) => `${n} ${l}`).join(" · ")}</div>
          </section>
          <section className="card card--tint-blue">
            <div className="card__body stack-y" style={{ gap: 8 }}>
              <span className="eyebrow">Skills students leave with</span>
              <ul className="checklist small">
                {BONUS.skills.map((k) => (
                  <li key={k}>
                    <Icon name="check" size={16} />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </aside>
      </div>

      <InternshipEmbed view="school" />
    </>
  );
}
