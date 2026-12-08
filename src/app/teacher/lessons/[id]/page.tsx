import { LESSONS } from "@/lib/course";
import { LessonClient } from "./LessonClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function LessonPage({ params }: PageProps<"/teacher/lessons/[id]">) {
  const { id } = await params;
  return <LessonClient id={id} />;
}
