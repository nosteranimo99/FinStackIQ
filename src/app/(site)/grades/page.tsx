import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { BandCards } from "../Bits";

export const metadata: Metadata = { title: "Grades · FinStack IQ" };

export default function GradesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-g">
          <p className="eye">Grades</p>
          <h1 id="h-g">Choose your grades</h1>
          <p className="sub">Money lessons for every grade, kindergarten through 12th. Pick your grades to see what’s inside.</p>
        </section>
        <section className="wrap sec-tight" aria-label="Grade bands" style={{ paddingBottom: 64 }}>
          <BandCards />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
