import { K8Home } from "@/components/dash/K8Student";
import { asBand, bandParams } from "./shared";

export const generateStaticParams = bandParams;

export default async function Page({ params }: PageProps<"/dashboard/student/grades/[band]">) {
  return <K8Home band={asBand((await params).band)} />;
}
