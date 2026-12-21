import Link from "next/link";

/** Leaves the demo dashboard and returns to the public FinStack IQ site. */
export function BackToSite() {
  return (
    <Link className="btn btn--quiet btn--sm" href="/">
      Back to site
    </Link>
  );
}
