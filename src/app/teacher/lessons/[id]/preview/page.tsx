import { LESSONS } from "@/lib/course";
import { PreviewClient } from "./PreviewClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function PreviewPage({ params }: PageProps<"/teacher/lessons/[id]/preview">) {
  const { id } = await params;
  return <PreviewClient id={id} />;
}
