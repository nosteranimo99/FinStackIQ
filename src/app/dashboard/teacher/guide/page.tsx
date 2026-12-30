import Link from "next/link";
import { PATHWAYS, STANDARDS } from "@/lib/dash/content";

/** Week ranges for a roadmap: each course gets its class days plus one day for its pre- and post-test. */
function roadmap(daysPerWeek: number) {
  let day = 0;
  return PATHWAYS.map((p) => {
    const from = Math.floor(day / daysPerWeek) + 1;
    day += p.days + 1;
    const to = Math.ceil(day / daysPerWeek);
    return { ...p, weeks: from === to ? `Week ${from}` : `Weeks ${from}–${to}` };
  });
}

const FAQ: [string, string][] = [
  ["How long is a lesson?", "High school lessons are planned for 60 minutes. Every lesson plan has a class-time picker, so you can stretch it to 90 minutes or trim it to 45."],
  ["Do I need a finance background?", "No. Each lesson has a short prep video, objectives, vocabulary and discussion prompts, so you can prep in a few minutes."],
  ["When do students take the tests?", "The pre-test comes before the first lesson of a course and the same post-test comes after the last lesson. Each takes about 5 to 8 minutes."],
  ["Do test scores count as grades?", "That is up to you. The pre-test shows a starting point, so most teachers grade only lesson work and the post-test."],
  ["What if I only have one semester?", "Use the 18-week roadmap: class meets every day and all 13 courses fit in one semester."],
  ["What if a student is absent?", "Students can open any lesson that has been taught and finish the practice on their own. Their results show up in Student Progress."],
  ["How do I see growth?", "Assessments shows class pre-test and post-test averages by course. Student Progress shows each student."],
  ["What is Get Hired?", "A bonus class for 11th and 12th graders. Students work through eight units on their own. It is not part of the 13 courses."],
];

export default function CourseGuidePage() {
  const r18 = roadmap(5);
  const r36 = roadmap(2.5);
  const total = PATHWAYS.reduce((a, p) => a + p.days, 0);
  return (
    <>
      <header className="page-head">
        <div className="page-head__text">
          <span className="eyebrow">Teacher resources</span>
          <h1 className="page-title">Course guide</h1>
          <p className="page-lede">The course at a glance, how to use the tests, standards alignment, two pacing roadmaps and answers to common questions.</p>
        </div>
      </header>

      <section className="card" aria-labelledby="ov-h">
        <div className="card__head">
          <h2 id="ov-h">Course overview</h2>
          <span className="num hint">{PATHWAYS.length} courses · {total} class days</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th className="is-num">#</th><th>Course</th><th>What students learn</th><th className="is-num">Class days</th></tr>
            </thead>
            <tbody>
              {PATHWAYS.map((p) => (
                <tr key={p.id}><td className="is-num">{p.n}</td><td><strong>{p.title}</strong></td><td>{p.desc}</td><td className="is-num">{p.days}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" aria-labelledby="ag-h">
        <div className="card__head"><h2 id="ag-h">Assessment guidance</h2></div>
        <div className="card__body">
          <ol className="ordered">
            <li><strong>Give the pre-test first.</strong> Students take the 10-question pre-test before you teach the first lesson of a course.</li>
            <li><strong>Check as you go.</strong> Every lesson ends with a quick check. Scores under 70% show up as “Needs support”.</li>
            <li><strong>Give the same post-test last.</strong> After the final lesson, students answer the same 10 questions, so growth is measured on identical items.</li>
            <li><strong>Share the growth.</strong> Pre-test to post-test growth is ready for families and administrators on the Assessments page.</li>
          </ol>
          <Link className="btn btn--secondary" href="/dashboard/teacher/assessments" style={{ marginTop: 12 }}>Open Assessments</Link>
        </div>
      </section>

      <section className="card" aria-labelledby="st-h">
        <div className="card__head"><h2 id="st-h">Standards alignment</h2></div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Standards</th><th>Codes</th><th>Where it shows up</th></tr>
            </thead>
            <tbody>
              {STANDARDS.map(([area, codes, how]) => (
                <tr key={area}><td><strong>{area}</strong></td><td>{codes}</td><td>{how}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="guide-two">
        {([["18-week roadmap", "One semester. Class meets every day.", r18], ["36-week roadmap", "A full year. Class meets two or three days a week.", r36]] as const).map(([t, sub, rows]) => (
          <section key={t} className="card" aria-label={t}>
            <div className="card__head"><h2>{t}</h2></div>
            <div className="card__body stack-y" style={{ gap: 10 }}>
              <span className="small muted">{sub} Each course includes a day for its pre- and post-test.</span>
              <ul className="list">
                {rows.map((p) => (
                  <li key={p.id}><span className="num muted" style={{ width: 104, flex: "none" }}>{p.weeks}</span><span style={{ flex: 1 }}>{p.title}</span></li>
                ))}
                <li><span className="num muted" style={{ width: 104, flex: "none" }}>{t.startsWith("18") ? "Week 18" : "Weeks 35–36"}</span><span style={{ flex: 1 }}>Money Plan presentations and wrap-up</span></li>
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="card" aria-labelledby="faq-h">
        <div className="card__head"><h2 id="faq-h">Questions teachers ask</h2></div>
        <div className="card__body stack-y" style={{ gap: 8 }}>
          {FAQ.map(([q, a]) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
