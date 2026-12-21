"use client";

import Link from "next/link";

/** Ends the demo sign-in and returns to the public FinStack IQ site. */
export function LogOut() {
  return (
    <Link
      className="btn btn--quiet btn--sm"
      href="/"
      onClick={() => {
        try {
          localStorage.removeItem("finstackiq:session");
        } catch {}
      }}
    >
      Log out
    </Link>
  );
}
