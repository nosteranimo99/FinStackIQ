import type { Metadata } from "next";
import { Suspense } from "react";
import PaycheckTool from "./PaycheckTool";

export const metadata: Metadata = { title: "Paycheck calculator" };

export default function Page() {
  return (
    <Suspense>
      <PaycheckTool />
    </Suspense>
  );
}
