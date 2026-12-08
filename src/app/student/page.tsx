"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Shell } from "@/components/Shell";
import { ButtonLink, Kicker, LabelBadge, Loading, Meter, Monogram, Stat } from "@/components/ui";
import { LESSONS, TOPICS, labelFor, lessonById, topicById } from "@/lib/course";
import { useReady } from "@/lib/hooks";
import { SAMPLE_CLASS } from "@/lib/sample";
import { decisionScore, masteryFromResults } from "@/lib/scoring";
import { findClass, useApp } from "@/lib/store";

export default function StudentPage() {
  const ready = useReady();
  const student = useApp((s) => s.student);
  return <Shell>{!ready ? <Loading /> : student ? <MyCourse /> : <Join />}</Shell>;
}

function Join() {
  const classes = useApp((s) => s.classes);
  const joinClass = useApp((s) => s.joinClass);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Add your first name and last initial, like Maya R.");
    const c = findClass(code, classes);
    if (!c) return setErr(`No class has the code ${code.toUpperCase() || "you typed"}. Try ${SAMPLE_CLASS.code}, the sample class.`);
    joinClass(name, c.code);
  };

  return (
    <div className="mx-auto max-w-lg pt-14 pb-16">
      <Kicker>Student</Kicker>
      <h1 className="font-display mt-2 text-3xl sm:text-4xl">Join your class</h1>
      <p className="mt-3 text-muted leading-relaxed">Your teacher has a six-character class code. Enter it once and your lessons, scores and reflections live here.</p>
      <form onSubmit={submit} className="card mt-8 grid gap-4 p-6">
        <label className="grid gap-1.5 text-sm font-bold">
          Your name
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Maya R." autoComplete="off" />
        </label>
        <label className="grid gap-1.5 text-sm font-bold">
          Class code
          <input
            className="input uppercase tracking-[0.25em]"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="FSIQ11"
            maxLength={6}
            autoComplete="off"
          />
        </label>
        {err ? (
          <p className="text-sm font-semibold text-teal" role="alert">
            {err}
          </p>
        ) : null}
        <button type="submit" className="btn btn-primary">
          Join the class
        </button>
        <p className="text-xs text-faint">
          No code yet?{" "}
          <button type="button" onClick={() => setCode(SAMPLE_CLASS.code)} className="font-bold text-teal hover:underline">
            Use {SAMPLE_CLASS.code}
          </button>
          , the sample class.
        </p>
      </form>
    </div>
  );
}

function MyCourse() {
  const student = useApp((s) => s.student)!;
  const classes = useApp((s) => s.classes);
  const results = useApp((s) => s.results);
  const assigned = useApp((s) => s.assigned[student.classCode]) ?? [];
  const leaveClass = useApp((s) => s.leaveClass);

  const cls = findClass(student.classCode, classes);
  const assignedLessons = assigned.map(lessonById).filter((l): l is NonNullable<typeof l> => Boolean(l));
  const list = assignedLessons.length ? assignedLessons : LESSONS;
  const done = list.filter((l) => results[l.id]);
  const upNext = list.find((l) => !results[l.id]);
  const score = decisionScore(results);
  const mastery = masteryFromResults(results);
  const topicsTouched = TOPICS.filter((t) => mastery[t.id] !== undefined);
  const first = student.name.split(/\s+/)[0];

  return (
    <div className="pb-16">
      <div className="flex flex-col gap-5 pt-10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <Monogram name={student.name} size={52} />
          <div>
            <Kicker>Student</Kicker>
            <h1 className="font-display mt-1 text-3xl sm:text-4xl leading-tight">Hi, {first}.</h1>
            <p className="mt-1 text-muted">
              {cls ? `${cls.name} · ${cls.grade} · ${cls.school}` : "Your class"} · Code {student.classCode}
            </p>
          </div>
        </div>
        <button onClick={leaveClass} className="text-sm font-bold text-muted hover:text-ink self-start sm:self-auto">
          Leave class
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Decision score" value={score ?? "—"} sub={score === null ? "Decide your first scenario" : labelFor(score)} accent />
        <Stat label="Lessons done" value={`${done.length} of ${list.length}`} sub={assignedLessons.length ? "Assigned by your teacher" : "The full course"} />
        <Stat label="Topics covered" value={`${topicsTouched.length} of 13`} sub="Ed Code 51284.5 subjects" />
      </div>

      {upNext ? (
        <section className="card teal-wash mt-8 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Kicker>Up next · {topicById(upNext.topic).name}</Kicker>
            <h2 className="font-display mt-2 text-2xl">{upNext.title}</h2>
            <p className="mt-1 text-muted">
              {upNext.question} · {upNext.minutes} min
            </p>
          </div>
          <ButtonLink href={`/student/play/${upNext.id}`}>Start</ButtonLink>
        </section>
      ) : (
        <section className="card teal-wash mt-8 p-5 sm:p-6">
          <Kicker>All done</Kicker>
          <h2 className="font-display mt-2 text-2xl">You have decided every lesson here.</h2>
          <p className="mt-1 text-muted">Open any lesson to decide differently and see where that road goes.</p>
        </section>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section>
          <h2 className="font-display text-2xl">{assignedLessons.length ? "Your lessons" : "The course"}</h2>
          {!assignedLessons.length ? <p className="mt-1 text-sm text-muted">Your teacher has not assigned lessons yet, so the whole course is open.</p> : null}
          <ol className="mt-4 grid gap-2">
            {list.map((l) => {
              const r = results[l.id];
              const t = topicById(l.topic);
              return (
                <li key={l.id} className="card-2 flex items-center gap-4 p-4">
                  <span className="font-display w-8 text-2xl text-teal">{t.n}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">{t.name}</p>
                    <Link href={`/student/play/${l.id}`} className="font-display text-lg hover:underline">
                      {l.title}
                    </Link>
                    <p className="truncate text-sm text-muted">{l.question}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {r ? (
                      <>
                        <LabelBadge label={labelFor(r.score)} />
                        <span className="hidden text-sm font-extrabold sm:inline">{r.score}</span>
                      </>
                    ) : (
                      <span className="text-xs font-bold text-faint">Not started</span>
                    )}
                    <ButtonLink href={`/student/play/${l.id}`} size="sm" variant={r ? "ghost" : "outline"}>
                      {r ? "Review" : "Play"}
                    </ButtonLink>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <aside>
          <h2 className="font-display text-2xl">Your topics</h2>
          <p className="mt-1 text-sm text-muted">Your best decision score in each subject you have met so far.</p>
          <div className="card mt-4 grid gap-4 p-5">
            {topicsTouched.length === 0 ? <p className="text-sm text-faint">Nothing here yet. Your first decision starts the picture.</p> : null}
            {topicsTouched.map((t) => (
              <div key={t.id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="font-extrabold">{mastery[t.id]}</span>
                </div>
                <Meter value={mastery[t.id] ?? 0} className="mt-1.5" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
