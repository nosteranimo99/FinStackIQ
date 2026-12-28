import { K8Progress } from "@/components/dash/K8Student";
import { asBand, bandParams } from "../shared";

export const generateStaticParams = bandParams;

export default async function Page({ params }: PageProps<"/dashboard/student/grades/[band]/progress">) {
  return <K8Progress band={asBand((await params).band)} />;
}
