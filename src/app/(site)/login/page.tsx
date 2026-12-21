import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "../SiteHeader";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in · FinStack IQ" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader onLogin />
      <main id="main" className="wrap login">
        <Suspense>
          <LoginForm />
        </Suspense>
      </main>
    </>
  );
}
