"use client";

import Link from "next/link";
import { useState } from "react";
import { labelFor, topicById } from "@/lib/course";
import { useApp } from "@/lib/store";
import type { Choice, Lesson, Result } from "@/lib/types";
import { LabelBadge, Meter, Monogram } from "./ui";

type Stage = "decide" | "consequence" | "reflect" | "done";

interface Props {
  lesson: Lesson;
  /** Save to the student on this browser (default), or keep it on screen only, for a teacher preview. */
  persist?: boolean;
  backHref: string;
  backLabel: string;
  nextHref?: string;
  nextLabel?: string;
}

export function ScenarioPlayer({ lesson, persist = true, backHref, backLabel, nextHref, nextLabel = "Next lesson" }: Props) {
  const saved = useApp((s) => s.results[lesson.id]);
  const decide = useApp((s) => s.decide);
  const replyTo = useApp((s) => s.reply);
  const reflect = useApp((s) => s.reflect);
  const redo = useApp((s) => s.redo);
  const [local, setLocal] = useState<Result | null>(null);
  const [draft, setDraft] = useState("");

  const result: Result | undefined = persist ? saved : (local ?? undefined);
  const choice: Choice | undefined = result ? lesson.choices.find((c) => c.id === result.choiceId) : undefined;
  const stage: Stage = !result || !choice ? "decide" : result.reply === undefined ? "consequence" : result.reflection === undefined ? "reflect" : "done";
  const reply = result?.reply !== undefined ? lesson.replies[result.reply] : undefined;
  const topic = topicById(lesson.topic);
  const step = stage === "decide" ? 0 : stage === "consequence" ? 1 : stage === "reflect" ? 2 : 3;

  const onDecide = (c: Choice) => {
    if (persist) decide(lesson.id, c.id);
    else setLocal({ choiceId: c.id, score: c.score, t: 0 });
  };
  const onReply = (i: number) => {
    if (persist) replyTo(lesson.id, i);
    else setLocal((l) => (l ? { ...l, reply: i } : l));
  };
  const onReflect = (text: string) => {
    if (persist) reflect(lesson.id, text);
    else setLocal((l) => (l ? { ...l, reflection: text.trim() } : l));
  };
  const onRedo = () => {
    setDraft("");
    if (persist) redo(lesson.id);
    else setLocal(null);
  };

  return (
    <div className="mx-auto max-w-3xl pt-8 pb-16">
      <Link href={backHref} className="text-sm font-bold text-teal hover:underline">
        ← {backLabel}
      </Link>
      <p className="kicker mt-6">
        Lesson {topic.n} of 13 · {topic.name} · {lesson.minutes} min
      </p>
      <h1 className="font-display mt-2 text-3xl sm:text-4xl leading-tight">{lesson.title}</h1>
      <Stepper step={step} />

      {stage === "decide" ? (
        <div className="mt-8 slide-up">
          <div className="card p-5 sm:p-6">
            <p className="kicker">The situation</p>
            <p className="mt-3 text-lg leading-relaxed">{lesson.situation}</p>
          </div>
          <p className="font-display mt-7 text-xl">What do you do?</p>
          <div className="mt-3 grid gap-2">
            {lesson.choices.map((c) => (
              <button key={c.id} onClick={() => onDecide(c)} className="btn btn-ghost justify-start text-left font-semibold py-4 leading-snug">
                {c.text}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-faint">No grade for the choice. A consequence, then a conversation.</p>
        </div>
      ) : null}

      {stage !== "decide" && result && choice ? (
        <div className="mt-8 grid gap-4">
          <div className="card p-5 sm:p-6 slide-up">
            <p className="kicker">You chose</p>
            <p className="mt-2 text-lg font-semibold leading-snug">{choice.text}</p>
            <p className="kicker mt-5">What happened</p>
            <p className="mt-2 leading-relaxed text-muted">{choice.outcome}</p>
          </div>

          <Coach delay={120}>
            <p>{choice.coachNote}</p>
            <div className="mt-3 flex items-center gap-3">
              <LabelBadge label={labelFor(choice.score)} />
              <Meter value={choice.score} className="flex-1" />
              <span className="text-sm font-extrabold">{choice.score}</span>
            </div>
          </Coach>

          <Coach delay={260}>
            <p className="font-semibold">{lesson.coachAsk}</p>
          </Coach>

          {stage === "consequence" ? (
            <div className="grid gap-2 pl-0 sm:pl-12 slide-up" style={{ animationDelay: "400ms" }}>
              {lesson.replies.map((r, i) => (
                <button key={r.text} onClick={() => onReply(i)} className="btn btn-outline justify-start text-left font-semibold py-3.5 leading-snug">
                  {r.text}
                </button>
              ))}
            </div>
          ) : null}

          {reply ? (
            <>
              <You>{reply.text}</You>
              <Coach>
                <p>{reply.back}</p>
              </Coach>
            </>
          ) : null}

          {stage === "reflect" ? (
            <div className="card p-5 sm:p-6 slide-up" style={{ animationDelay: "160ms" }}>
              <p className="kicker">Reflect</p>
              <p className="font-display mt-2 text-xl leading-snug">{lesson.reflection}</p>
              <textarea className="input mt-4" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="A sentence is enough." aria-label="Your reflection" />
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn btn-primary" onClick={() => onReflect(draft)} disabled={!draft.trim()}>
                  Save reflection
                </button>
                <button className="btn btn-ghost" onClick={() => onReflect("")}>
                  Skip for now
                </button>
              </div>
            </div>
          ) : null}

          {stage === "done" ? (
            <div className="card teal-wash p-5 sm:p-6 slide-up">
              <p className="kicker">Done</p>
              <div className="mt-3 flex items-center gap-4">
                <p className="font-display text-5xl leading-none">{result.score}</p>
                <div>
                  <LabelBadge label={labelFor(result.score)} />
                  <p className="mt-1.5 text-sm text-muted">Decision score for this lesson</p>
                </div>
              </div>
              {result.reflection ? <blockquote className="mt-4 border-l-2 border-teal pl-4 italic text-muted">{result.reflection}</blockquote> : null}
              <div className="mt-5 flex flex-wrap gap-2">
                {nextHref ? (
                  <Link href={nextHref} className="btn btn-primary">
                    {nextLabel}
                  </Link>
                ) : (
                  <Link href={backHref} className="btn btn-primary">
                    {backLabel}
                  </Link>
                )}
                <button className="btn btn-ghost" onClick={onRedo}>
                  Decide differently
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      <p className="mt-10 text-xs text-faint">In this preview the coach follows a script. The beta coach is AI-powered.</p>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const steps = ["Decide", "Consequence and coach", "Reflect"];
  return (
    <ol className="mt-6 flex flex-wrap gap-2" aria-label="Progress">
      {steps.map((s, i) => {
        const state = i < step ? "done" : i === step ? "now" : "todo";
        return (
          <li
            key={s}
            aria-current={state === "now" ? "step" : undefined}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${state === "now" ? "bg-teal text-bg" : state === "done" ? "bg-panel-2 text-ink" : "border border-line text-faint"}`}
          >
            <span>{i + 1}</span>
            <span>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Coach({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="flex gap-3 slide-up" style={{ animationDelay: `${delay}ms` }}>
      <Monogram name="Coach" size={34} />
      <div className="card-2 teal-wash flex-1 p-4">
        <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-teal">Coach</p>
        <div className="mt-1 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function You({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end slide-up">
      <div className="card-2 max-w-[85%] p-4">
        <p className="text-[0.68rem] font-extrabold tracking-[0.16em] uppercase text-muted">You</p>
        <p className="mt-1 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
