import { ACCESS_MAIL } from "@/lib/site/contact";
import Link from "next/link";
import { demoHref } from "@/lib/site/demo";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="FinStack IQ home">
          FinStack<span className="iq" role="img" aria-label="IQ" />
        </Link>
        <nav className="topnav" aria-label="Site">
          <Link href="/about">About</Link>
          <Link href="/who">Who it’s for</Link>
          <Link href="/get-hired">Get Hired</Link>
          <Link href="/paid-internships">Internships</Link>
        </nav>
        <div className="acts">
          <a className="btn ghost sm req" href={ACCESS_MAIL}>
            Request access
          </a>
          <Link className="btn sm" href={demoHref()}>
            Check out our demo
          </Link>
        </div>
      </div>
    </header>
  );
}
