import type { Metadata } from "next";
import { SignIn } from "./SignIn";
import type { DemoBand, DemoRole } from "@/lib/site/demo";

export const metadata: Metadata = { title: "Sign in · FinStack IQ demo" };

const ROLES = ["teacher", "student", "principal", "district", "family"];
const BANDS = ["k-2", "3-5", "6-8", "9-12"];

export default async function SignInPage({ searchParams }: PageProps<"/dashboard/sign-in">) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const as = ROLES.includes(one(q.as)) ? (one(q.as) as DemoRole) : "teacher";
  const grades = BANDS.includes(one(q.grades)) ? (one(q.grades) as DemoBand) : "9-12";
  const go = one(q.go) === "get-hired" ? "get-hired" : "";
  return <SignIn as={as} grades={grades} go={go} />;
}
