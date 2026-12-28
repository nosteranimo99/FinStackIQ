import { redirect } from "next/navigation";
import { demoHref } from "@/lib/site/demo";

/** The family page lives in the demo app now. */
export default function FamiliesRedirect() {
  redirect(demoHref("family"));
}
