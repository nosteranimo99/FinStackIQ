"use client";

import { ScenarioPlayer } from "@/components/ScenarioPlayer";
import { Shell } from "@/components/Shell";
import { ButtonLink, Empty } from "@/components/ui";
import { lessonById } from "@/lib/course";

export function PreviewClient({ id }: { id: string }) {
  const lesson = lessonById(id);
  if (!lesson) {
    return (
      <Shell>
        <div className="pt-16">
          <Empty title="That lesson is not in the course" body="The course has 13 lessons, one for each subject in Ed Code 51284.5." action={<ButtonLink href="/teacher">Back to the course</ButtonLink>} />
        </div>
      </Shell>
    );
  }
  return (
    <Shell>
      <div className="card-2 teal-wash mt-6 p-4 text-sm">
        <span className="font-extrabold text-teal">Teacher preview.</span> This is what a student sees. Nothing here is saved to a student.
      </div>
      <ScenarioPlayer lesson={lesson} persist={false} backHref={`/teacher/lessons/${lesson.id}`} backLabel="Back to the lesson plan" nextLabel="Back to the lesson plan" />
    </Shell>
  );
}
