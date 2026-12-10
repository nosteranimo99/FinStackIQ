import { notFound } from "next/navigation";
import { LESSONS, lessonById } from "@/lib/dash/content";
import { LessonClient } from "./LessonClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function StudentLessonPage({ params }: PageProps<"/dashboard/student/lessons/[id]">) {
  const { id } = await params;
  if (!lessonById(id)) notFound();
  return <LessonClient id={id} />;
}
