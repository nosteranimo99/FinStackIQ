"use client";

import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ButtonLink, Empty, Kicker, LabelBadge, Meter } from "@/components/ui";
import { LESSONS, labelFor, lessonById, topicById } from "@/lib/course";
import { useReady } from "@/lib/hooks";
import { allClasses, useApp } from "@/lib/store";

export function LessonClient({ id }: { id: string }) {
  const lesson = lessonById(id);
  const ready = useReady();
  const classes = useApp((s) => s.classes);
  const assigned = useApp((s) => s.assigned);
  const toggle = useApp((s) => s.toggleAssigned);

  if (!lesson) {
    return (
      <Shell>
        <div className="pt-16">
          <Empty title="That lesson is not in the course" body="The course has 13 lessons, one for each subject in Ed Code 51284.5." action={<ButtonLink href="/teacher">Back to the course</ButtonLink>} />
        </div>
      </Shell>
    );
  }

  const topic = topicById(lesson.topic);
  const idx = LESSONS.indexOf(lesson);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];

  const flow: { time: string; name: string; body?: string; list?: string[]; choices?: boolean; second?: string }[] = [
    { time: "5 min", name: "Warm-up", body: lesson.warmUp },
    { time: "10 min", name: "The decision", body: lesson.situation, choices: true },
    { time: "10 min", name: "The consequence and the coach", body: `Each choice plays out on screen with its own consequence. Then the coach asks the room: “${lesson.coachAsk}”` },
    { time: "15 min", name: "Discussion", list: lesson.discussion },
    { time: "5 min", name: "Reflection and exit ticket", body: lesson.reflection, second: lesson.exitTicket },
  ];

  return (
    <Shell>
      <div className="pt-8 pb-16">
        <Link href="/teacher" className="text-sm font-bold text-teal hover:underline">
          ← Teacher workspace
        </Link>
        <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker>
              Lesson {topic.n} of 13 · {topic.name} · {lesson.minutes} min
            </Kicker>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl leading-tight">{lesson.title}</h1>
            <p className="mt-2 text-lg text-muted">{lesson.question}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`/teacher/lessons/${lesson.id}/preview`}>Preview as a student</ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid gap-6">
            <section className="card p-5 sm:p-6">
              <Kicker>Objective</Kicker>
              <p className="mt-2 text-lg leading-relaxed">{lesson.objective}</p>
            </section>
            <section className="card teal-wash p-5 sm:p-6">
              <Kicker>The idea, in plain words</Kicker>
              <p className="mt-2 leading-relaxed">{lesson.keyIdea}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl">The 45 minutes</h2>
              <ol className="mt-4 grid gap-3">
                {flow.map((f, i) => (
                  <li key={f.name} className="card-2 flex gap-4 p-5">
                    <div className="w-16 shrink-0">
                      <p className="font-display text-2xl text-teal leading-none">{i + 1}</p>
                      <p className="mt-1 text-xs font-bold text-muted">{f.time}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{f.name}</p>
                      {f.body ? <p className="mt-1 text-muted leading-relaxed">{f.body}</p> : null}
                      {f.choices ? (
                        <ul className="mt-3 grid gap-1.5">
                          {lesson.choices.map((c) => (
                            <li key={c.id} className="rounded-lg border border-line bg-bg px-3 py-2 text-sm">
                              {c.text}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {f.list ? (
                        <ul className="mt-2 grid gap-1.5">
                          {f.list.map((q) => (
                            <li key={q} className="text-muted leading-relaxed">
                              · {q}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {f.second ? (
                        <p className="mt-2 text-muted leading-relaxed">
                          <span className="font-semibold text-ink">Exit ticket: </span>
                          {f.second}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="grid gap-6 self-start">
            <section className="card p-5">
              <Kicker>Assign</Kicker>
              <p className="mt-1 text-sm text-muted">Students in an assigned class see this lesson in their list.</p>
              {!ready ? (
                <p className="mt-3 text-sm text-faint">Loading your classes…</p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {allClasses(classes).map((c) => {
                    const on = (assigned[c.code] ?? []).includes(lesson.id);
                    return (
                      <button key={c.code} onClick={() => toggle(c.code, lesson.id)} className={`btn btn-sm ${on ? "btn-primary" : "btn-outline"}`} aria-pressed={on}>
                        {on ? "✓ " : ""}
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="card p-5">
              <Kicker>Answer key</Kicker>
              <p className="mt-1 text-sm text-muted">What each choice leads to, and how the coach scores it.</p>
              <ul className="mt-3 grid gap-3">
                {lesson.choices.map((c) => (
                  <li key={c.id} className="card-2 p-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold">{c.text}</p>
                      <LabelBadge label={labelFor(c.score)} />
                    </div>
                    <Meter value={c.score} className="mt-2" animate={false} />
                    <p className="mt-2 text-sm text-muted">{c.coachNote}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card p-5">
              <Kicker>Standards</Kicker>
              <p className="mt-2 text-sm leading-relaxed">
                California AB 2927 · Education Code 51284.5 · Subject {topic.n}: {topic.name}. {topic.blurb}.
              </p>
            </section>

            <section className="card p-5">
              <Kicker>On the dashboard</Kicker>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Each decision becomes a score out of 100: Risky under 50, Solid to 79, Strong from 80. A student under 50, or quiet for three days, shows as Needs attention.
              </p>
            </section>
          </aside>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
          {prev ? (
            <Link href={`/teacher/lessons/${prev.id}`} className="text-sm font-bold text-teal hover:underline">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/teacher/lessons/${next.id}`} className="text-sm font-bold text-teal hover:underline">
              {next.title} →
            </Link>
          ) : null}
        </div>
      </div>
    </Shell>
  );
}
