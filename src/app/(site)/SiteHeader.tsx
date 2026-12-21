import Link from "next/link";

export function SiteHeader({ onLogin = false }: { onLogin?: boolean }) {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="FinStack IQ home">
          FinStack<span className="iq" role="img" aria-label="IQ" />
        </Link>
        {!onLogin && (
          <nav className="topnav" aria-label="Site">
            <a href="#how">How it works</a>
            <a href="#app">The app</a>
            <a href="#courses">Courses</a>
            <a href="#get-hired">Get Hired</a>
          </nav>
        )}
        <div className="acts">
          {!onLogin && (
            <a className="btn ghost sm req" href="mailto:edu@finstackiq.com?subject=FinStack%20IQ%20access">
              Request access
            </a>
          )}
          {onLogin ? (
            <Link className="btn ghost sm" href="/">
              Back to site
            </Link>
          ) : (
            <Link className="btn sm" href="/login">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
