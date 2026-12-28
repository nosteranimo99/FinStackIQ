"use client";

import Link from "next/link";
import { PageHead, Shell } from "@/components/Shell";
import { Loading } from "@/components/ui";
import { useReady } from "@/lib/hooks";
import { FACTS } from "@/lib/sample";
import { useApp } from "@/lib/store";

const STOPS = [
  { n: 1, title: "The mandate", href: "/", body: `${FACTS.statesRequiring} states. California’s ${FACTS.californiaClass}. Teachers handed a course they never taught.` },
  { n: 2, title: "The teacher’s week", href: "/teacher", body: "Who needs attention, and what to say to Tyler." },
  { n: 3, title: "A lesson, ready to teach", href: "/teacher/lessons/minimum-payment", body: "Objective, key idea, 45 minutes, answer key." },
  { n: 4, title: "The student’s decision", href: "/student/play/minimum-payment", body: "Minimum payment or $150 a month. The consequence teaches." },
  { n: 5, title: "The district", href: "/district", body: "Beta teachers become a pipeline. $25 per student per year." },
  { n: 6, title: "What comes next", href: "/internships", body: "The teacher beta, districts, Money Muvz, FinStack IQ Plus." },
];

export default function TourPage() {
  const ready = useReady();
  const demo = useApp((s) => s.demo);
  const loadPreview = useApp((s) => s.loadPreview);
  const resetAll = useApp((s) => s.resetAll);

  return (
    <Shell>
      <PageHead
        kicker="Guided tour"
        title="The whole preview in six stops."
        lead="Load the preview data first."
        right={
          !ready ? (
            <Loading label="Loading" />
          ) : demo ? (
            <button onClick={resetAll} className="btn btn-ghost">
              Clear preview data
            </button>
          ) : (
            <button onClick={loadPreview} className="btn btn-primary">
              Load preview data
            </button>
          )
        }
      />

      <ol className="grid gap-3 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {STOPS.map((s) => (
          <li key={s.n}>
            <Link href={s.href} className="card block h-full p-6 transition hover:border-teal-deep">
              <p className="font-display text-4xl leading-none text-teal">{s.n}</p>
              <p className="font-display mt-3 text-xl">{s.title}</p>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
