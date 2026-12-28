import { redirect } from "next/navigation";

/** Grades now live on the Who it's for page. */
export default function GradesPage() {
  redirect("/who#grades");
}
