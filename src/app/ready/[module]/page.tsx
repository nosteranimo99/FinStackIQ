import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MODULES } from "@/lib/ready";
import type { ModuleId } from "@/lib/types";
import ModulePlayer from "./ModulePlayer";

export function generateStaticParams() {
  return MODULES.map((m) => ({ module: m.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/ready/[module]">): Promise<Metadata> {
  const { module } = await params;
  return { title: MODULES.find((m) => m.id === module)?.title ?? "Work-Ready" };
}

export default async function Page({ params }: PageProps<"/ready/[module]">) {
  const { module } = await params;
  if (!MODULES.some((m) => m.id === module)) notFound();
  return (
    <Suspense>
      <ModulePlayer id={module as ModuleId} />
    </Suspense>
  );
}
