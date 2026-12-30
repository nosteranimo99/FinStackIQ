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
          <Link href="/internships">Internships</Link>
        </nav>
        <div className="acts">
          <Link className="btn ghost sm req" href="/request">
            Request access
          </Link>
          <Link className="btn sm" href={demoHref()}>
            Check out the app
          </Link>
        </div>
      </div>
    </header>
  );
}
