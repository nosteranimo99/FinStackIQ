import Link from "next/link";

/** Leaves the demo dashboard and returns to the public FinStack IQ site. */
export function BackToSite() {
  return (
    <Link className="btn btn--quiet btn--sm" href="/">
      Back to site
    </Link>
  );
}

/** Signs out of the demo account: back to the demo sign-in page to pick another role. */
export function SignOut() {
  return (
    <Link className="btn btn--secondary btn--sm signout" href="/dashboard/sign-in">
      Sign out
    </Link>
  );
}
