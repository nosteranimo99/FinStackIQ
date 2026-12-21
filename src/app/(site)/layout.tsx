import type { Metadata } from "next";
import { League_Spartan, Montserrat } from "next/font/google";
import "./site.css";

// The public site matches the FinStack IQ 2027 demo: League Spartan headings, Montserrat body.
const display = League_Spartan({ variable: "--fs-disp", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Montserrat({ variable: "--fs-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "FinStack IQ · Financial literacy for every classroom",
  description:
    "FinStack IQ gives teachers ready-to-teach personal finance lessons and gives students videos, simulations and team challenges, with pre- and post-tests that show real growth.",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <div className={`fs ${display.variable} ${body.variable}`}>{children}</div>;
}
