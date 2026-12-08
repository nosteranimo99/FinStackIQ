import { LESSONS } from "@/lib/course";
import { PlayClient } from "./PlayClient";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function PlayPage({ params }: PageProps<"/student/play/[id]">) {
  const { id } = await params;
  return <PlayClient id={id} />;
}
