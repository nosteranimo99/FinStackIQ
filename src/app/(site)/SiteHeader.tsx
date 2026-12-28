import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="FinStack IQ home">
          FinStack<span className="iq" role="img" aria-label="IQ" />
        </Link>
        <nav className="topnav" aria-label="Site">
          <Link href="/grades">Grades</Link>
          <Link href="/families">Families</Link>
          <Link href="/get-hired">Get Hired</Link>
          <Link href="/paid-internships">Internships</Link>
          <Link href="/who">Who it’s for</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="acts">
          <a className="btn ghost sm req" href="mailto:info@finstackiq.com?subject=FinStack%20IQ%20access">
            Request access
          </a>
          <Link className="btn sm" href="/dashboard/teacher">
            Check out our demo
          </Link>
        </div>
      </div>
    </header>
  );
}
