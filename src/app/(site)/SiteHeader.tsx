import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="FinStack IQ home">
          FinStack<span className="iq" role="img" aria-label="IQ" />
        </Link>
        <nav className="topnav" aria-label="Site">
          <a href="#how">How it works</a>
          <a href="#app">The app</a>
          <a href="#courses">Courses</a>
          <a href="#get-hired">Get Hired</a>
        </nav>
        <div className="acts">
          <a className="btn ghost sm req" href="mailto:edu@finstackiq.com?subject=FinStack%20IQ%20access">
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
