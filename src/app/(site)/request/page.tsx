import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { RequestForm } from "./RequestForm";

export const metadata: Metadata = { title: "Request access · FinStack IQ" };

export default function RequestPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero sm wrap" aria-labelledby="h-r">
          <p className="eye">Request access</p>
          <h1 id="h-r">
            Bring FinStack IQ <span className="gt">to your school.</span>
          </h1>
          <p className="sub">Tell us a little about you. We will reply to your school email.</p>
        </section>
        <section className="wrap" style={{ paddingBottom: 72 }}>
          <RequestForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
