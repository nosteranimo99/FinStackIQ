"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { demoHref } from "@/lib/site/demo";

// Ten screens, each a real screenshot of the app with one short line about it.
const STEPS: { img: string; who: string; title: string; body: string }[] = [
  { img: "signin", who: "Start here", title: "One app, five views", body: "Teachers, students, principals, districts and families each sign in to their own view." },
  { img: "grades", who: "Teachers", title: "Lessons for every grade, K–12", body: "Each grade band opens to lessons that are ready to teach, 30 to 90 minutes long." },
  { img: "prep", who: "Teachers", title: "Prep in about three minutes", body: "A short prep video, the lesson objectives and the materials sit on one page." },
  { img: "calendar", who: "Teachers", title: "The whole course on a calendar", body: "13 high school courses are laid out across 80 class days, with holidays already skipped." },
  { img: "k8lesson", who: "Students", title: "Lessons students click through", body: "Students watch a short video, then learn by making choices, with a test before and after." },
  { img: "student", who: "Students", title: "A dashboard of their own", body: "Students see the next class, what is due and how far they have come." },
  { img: "progress", who: "Teachers", title: "Growth you can measure", body: "Pre- and post-test scores show what each student learned and who needs support." },
  { img: "gethired", who: "Grades 11–12", title: "Get Hired, the bonus class", body: "Juniors and seniors work on their own through résumés, interviews and a first paycheck." },
  { img: "principal", who: "Principals and districts", title: "Results, school by school", body: "Leaders see every class and every school at a glance." },
  { img: "family", who: "Families", title: "Families stay in the loop", body: "Families see their student's progress and get a money question to ask at dinner." },
];

export function Tour() {
  const [i, setI] = useState(0);
  const n = STEPS.length;
  const done = i === n;
  const go = (to: number) => setI(Math.max(0, Math.min(n, to)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((v) => Math.min(n, v + 1));
      if (e.key === "ArrowLeft") setI((v) => Math.max(0, v - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  if (done) {
    return (
      <section className="tour wrap" aria-labelledby="h-tour">
        <div className="tour-end">
          <p className="eye">That’s the tour</p>
          <h1 id="h-tour">
            <span>Every classroom.</span> <span>Every student.</span> <span className="gt">Financially intelligent.</span>
          </h1>
          <p className="sub">Now try it yourself. Pick a view and click around.</p>
          <div className="row">
            <Link className="btn lg" href={demoHref()}>Check out the app</Link>
            <button className="btn ghost lg" type="button" onClick={() => go(0)}>Watch again</button>
          </div>
        </div>
      </section>
    );
  }

  const s = STEPS[i];
  return (
    <section className="tour wrap" aria-labelledby="h-tour">
      <div className="tour-top">
        <p className="eye">The 2 minute tour</p>
        <p className="tour-count" aria-live="polite">{i + 1} of {n}</p>
      </div>
      <div className="tour-bar" aria-hidden="true">
        {STEPS.map((x, k) => (
          <i key={x.img} className={k <= i ? "on" : undefined} />
        ))}
      </div>
      <div className="tour-text">
        <p className="tour-who">{s.who}</p>
        <h1 id="h-tour">{s.title}</h1>
        <p className="sub">{s.body}</p>
      </div>
      <div className="tour-nav">
        <button className="btn ghost lg" type="button" onClick={() => go(i - 1)} disabled={i === 0}>Back</button>
        <Link className="tour-skip" href={demoHref()}>Skip to the app</Link>
        <button className="btn lg" type="button" onClick={() => go(i + 1)}>{i === n - 1 ? "Finish" : "Next"}</button>
      </div>
      <div className="tour-shot">
        <Image key={s.img} src={`/tour/${s.img}.jpg`} alt={`The FinStack IQ app: ${s.title}`} width={1920} height={1200} priority={i === 0} sizes="(max-width: 1120px) 100vw, 1072px" />
      </div>
    </section>
  );
}
