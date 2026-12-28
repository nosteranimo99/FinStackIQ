"use client";

import Link from "next/link";
import { Clip, FamilyGames } from "@/components/dash/BandParts";
import { Meter, StatusPill } from "@/components/dash/ui";
import { CORE_MODULES, STUDENT_ME, TEACHER, lessonsIn } from "@/lib/dash/content";
import { useResults } from "@/lib/dash/store";
import { BANDS } from "@/lib/site/grades";

const HS = BANDS.find((b) => b.slug === "9-12")!;
const G35 = BANDS.find((b) => b.slug === "3-5")!;

/** Family view: each child's progress, a dinner question, the videos they watch, family games and internship updates. */
export default function FamilyPage() {
  const results = useResults();
  const core = CORE_MODULES.flatMap((m) => lessonsIn(m.id));
  const coreDone = core.filter((l) => results[l.id]?.done).length;
  const gh = lessonsIn("internships");
  const ghDone = gh.filter((l) => results[l.id]?.done).length;

  const kids = [
    {
      name: STUDENT_ME.name,
      first: STUDENT_ME.first,
      grade: STUDENT_ME.grade,
      cls: `Personal Finance with ${TEACHER.short}`,
      rows: [
        { label: "Banking & Budgeting", done: coreDone, total: core.length },
        { label: "Get Hired", done: ghDone, total: gh.length },
      ],
      ask: HS.ask,
      videos: HS.videos.slice(0, 2),
    },
    {
      name: "Maya Carter",
      first: "Maya",
      grade: "4th grade",
      cls: "Grades 3–5 money lessons",
      rows: [{ label: "This year’s lessons", done: 1, total: G35.open.length }],
      ask: G35.ask,
      videos: G35.videos,
    },
  ];

  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Family view</span>
          <h1 className="page-title">Hi, Carter family</h1>
          <p className="page-lede">See what your kids are learning, watch together and play a quick money game at home.</p>
        </div>
      </header>

      <div className="grid-2">
        {kids.map((k) => (
          <section key={k.name} className="card" aria-labelledby={`k-${k.first}`}>
            <div className="card__head">
              <div>
                <h2 id={`k-${k.first}`}>{k.name}</h2>
                <span className="small muted">{k.grade} · {k.cls}</span>
              </div>
            </div>
            <div className="card__body stack-y" style={{ gap: 14 }}>
              {k.rows.map((r) => (
                <div key={r.label} className="stack-y" style={{ gap: 6 }}>
                  <div className="row">
                    <span className="small">{r.label}</span>
                    <span className="spacer" />
                    <span className="small muted num">{r.done} of {r.total}</span>
                  </div>
                  <Meter pct={(r.done / r.total) * 100} label={`${k.first}: ${r.label}`} />
                </div>
              ))}
              <div className="notice notice--quiet">
                <div>
                  <strong>Ask at dinner</strong> “{k.ask}”
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="w-h">
        <h2 id="w-h" className="section-title" style={{ margin: 0 }}>Watch together</h2>
        <div className="clip-grid">
          {kids.flatMap((k) => k.videos.map((v) => <Clip key={v.src} v={v} label={`${k.first} watches`} />))}
        </div>
      </section>

      <section className="stack-y" style={{ gap: 16 }} aria-labelledby="g-h">
        <h2 id="g-h" className="section-title" style={{ margin: 0 }}>Family games</h2>
        <FamilyGames />
      </section>

      <div className="grid-2">
        <section className="card" aria-labelledby="ps-h">
          <div className="card__head">
            <h2 id="ps-h">Paid internship</h2>
            <StatusPill kind="info">Summer 2027</StatusPill>
          </div>
          <div className="card__body stack-y" style={{ gap: 10 }}>
            <p>When {STUDENT_ME.first} applies for a paid internship, you’ll sign the permission slip here and get every schedule update.</p>
            <Link className="btn btn--secondary btn--sm" style={{ alignSelf: "flex-start" }} href="/paid-internships">
              How internships work
            </Link>
          </div>
        </section>
        <section className="card" aria-labelledby="gk-h">
          <div className="card__head">
            <h2 id="gk-h">Good to know</h2>
          </div>
          <ul className="list list--padded">
            <li>We never ask what your family earns, owes or owns.</li>
            <li>You see progress, never your kids’ drawings or writing.</li>
            <li>Teachers lead the lessons and give grades.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
