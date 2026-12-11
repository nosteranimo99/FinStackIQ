import { notFound } from "next/navigation";
import { LESSONS, lessonById } from "@/lib/dash/content";
import { PrepClient } from "./PrepClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function PrepPage({ params }: PageProps<"/dashboard/teacher/lessons/[id]">) {
  const { id } = await params;
  if (!lessonById(id)) notFound();
  return <PrepClient id={id} />;
}
