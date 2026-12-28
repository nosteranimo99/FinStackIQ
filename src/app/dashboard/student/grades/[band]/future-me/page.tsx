import { FutureMe } from "@/components/dash/K8Student";
import { asBand, bandParams } from "../shared";

export const generateStaticParams = bandParams;

export default async function Page({ params }: PageProps<"/dashboard/student/grades/[band]/future-me">) {
  return <FutureMe band={asBand((await params).band)} />;
}
