"use client";

import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { Shell } from "@/components/Shell";
import { ButtonLink, Empty, Loading } from "@/components/ui";
import { LESSONS, lessonById } from "@/lib/course";
import { useReady } from "@/lib/hooks";
import { useApp } from "@/lib/store";

export function PlayClient({ id }: { id: string }) {
  const lesson = lessonById(id);
  const ready = useReady();
  const student = useApp((s) => s.student);
  const assigned = useApp((s) => (student ? s.assigned[student.classCode] : undefined));

  if (!lesson) {
    return (
      <Shell>
        <div className="pt-16">
          <Empty title="That lesson is not in the course" body="The course has 13 lessons, one for each subject in Ed Code 51284.5." action={<ButtonLink href="/student">Back to my lessons</ButtonLink>} />
        </div>
      </Shell>
    );
  }
  if (!ready) {
    return (
      <Shell>
        <Loading />
      </Shell>
    );
  }

  const order = assigned && assigned.length ? assigned : LESSONS.map((l) => l.id);
  const idx = order.indexOf(lesson.id);
  const nextId = idx >= 0 ? order[idx + 1] : undefined;

  return (
    <Shell>
      {!student ? (
        <div className="card-2 teal-wash mt-6 flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
          <p>
            You are not in a class yet, so this decision will not be saved.{" "}
            <ButtonLink href="/student" size="sm" variant="outline" className="ml-2">
              Join a class
            </ButtonLink>
          </p>
        </div>
      ) : null}
      <ScenarioPlayer
        lesson={lesson}
        persist={Boolean(student)}
        backHref="/student"
        backLabel="My lessons"
        nextHref={nextId ? `/student/play/${nextId}` : undefined}
      />
    </Shell>
  );
}
