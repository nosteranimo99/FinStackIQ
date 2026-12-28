import { notFound } from "next/navigation";
import type { K8Slug } from "@/lib/site/k8lessons";

export const K8 = ["k-2", "3-5", "6-8"] as const;
export const bandParams = () => K8.map((band) => ({ band }));
export function asBand(b: string): K8Slug {
  if (!(K8 as readonly string[]).includes(b)) notFound();
  return b as K8Slug;
}
