import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERNSHIPS, internship } from "@/lib/data";
import InternshipDetail from "./InternshipDetail";

export function generateStaticParams() {
  return INTERNSHIPS.map((i) => ({ id: i.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/internships/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: internship(id)?.title ?? "Internship" };
}

export default async function Page({ params }: PageProps<"/internships/[id]">) {
  const { id } = await params;
  if (!internship(id)) notFound();
  return <InternshipDetail id={id} />;
}
