import type { Metadata } from "next";
import { Suspense } from "react";
import VerifyTool from "./VerifyTool";

export const metadata: Metadata = { title: "Verify a credential" };

export default function Page() {
  return (
    <Suspense>
      <VerifyTool />
    </Suspense>
  );
}
