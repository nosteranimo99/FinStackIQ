import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { Tour } from "./Tour";

export const metadata: Metadata = {
  title: "The 2 minute tour · FinStack IQ",
  description: "Click through ten screens to see what FinStack IQ does for teachers, students, school leaders and families.",
};

export default function TourPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Tour />
      </main>
      <SiteFooter />
    </>
  );
}
