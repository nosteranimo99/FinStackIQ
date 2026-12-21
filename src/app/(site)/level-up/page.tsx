import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";

export const metadata: Metadata = { title: "FinStack IQ Level Up: Get Hired" };

export default function LevelUp() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero lu wrap" aria-labelledby="h-lu">
          <p className="eye">FinStack IQ Level Up · free · 11th and 12th graders</p>
          <h1 id="h-lu">
            Get Hired: <span className="gt">your first real job.</span>
          </h1>
          <p className="sub">Paid internships for high school juniors and seniors in San Francisco and Oakland, starting with the Summer 2027 pilot.</p>
          <div className="row">
            <a className="btn lg" href="mailto:info@finstackiq.com?subject=FinStack%20IQ%20Level%20Up%3A%20Get%20Hired">Get in touch</a>
            <Link className="btn ghost lg" href="/">Back to home</Link>
          </div>
        </section>
        <section className="wrap lu-frame" aria-label="Level Up: Get Hired dashboard">
          <iframe title="FinStack IQ Level Up: Get Hired" src="/get-hired/index.html#student" />
          <p className="note">
            Sample data. Parent/Guardian supervision is required before students pursue employment opportunities.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
