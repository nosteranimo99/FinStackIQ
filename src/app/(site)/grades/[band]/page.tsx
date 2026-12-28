import { redirect } from "next/navigation";
import { BANDS } from "@/lib/site/grades";
import { demoHref, type DemoBand } from "@/lib/site/demo";

export function generateStaticParams() {
  return BANDS.map((b) => ({ band: b.slug }));
}

/** Grade content lives in the demo app now: send visitors to the demo sign-in for that grade band. */
export default async function BandRedirect({ params }: PageProps<"/grades/[band]">) {
  const { band } = await params;
  redirect(BANDS.some((b) => b.slug === band) ? demoHref("teacher", { grades: band as DemoBand }) : "/grades");
}
