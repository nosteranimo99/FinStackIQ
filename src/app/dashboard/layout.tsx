import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import "./dashboard.css";

const display = Bricolage_Grotesque({ variable: "--ff-display", subsets: ["latin"], weight: ["500", "600", "700"] });
const body = Public_Sans({ variable: "--ff-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = IBM_Plex_Mono({ variable: "--ff-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "FinStack IQ Dashboard · Teacher and student",
  description: "One FinStack IQ dashboard for teachers and students: Banking, Budgeting and Get Hired, with the course calendar, prep videos and materials.",
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return <div className={`dd ${display.variable} ${body.variable} ${mono.variable}`}>{children}</div>;
}
