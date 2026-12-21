import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./site.css";

// Same typeface and colors as the dashboard (Open Sans, green #10B981, blue #2563EB).
const font = Open_Sans({ variable: "--fs-font", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "FinStack IQ · Financial literacy for every classroom",
  description:
    "FinStack IQ gives teachers ready-to-teach personal finance lessons and gives students videos, simulations and team challenges, with pre- and post-tests that show real growth.",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <div className={`fs ${font.variable}`}>{children}</div>;
}
