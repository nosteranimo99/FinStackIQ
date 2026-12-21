import { notFound } from "next/navigation";
import { ROSTER } from "@/lib/dash/content";
import { StudentClient } from "./StudentClient";

export function generateStaticParams() {
  return ROSTER.map((s) => ({ id: s.id }));
}

export default async function StudentPage({ params }: PageProps<"/dashboard/teacher/students/[id]">) {
  const { id } = await params;
  if (!ROSTER.some((s) => s.id === id)) notFound();
  return <StudentClient id={id} />;
}
