import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./dashboard.css";

// Kaplan's web typeface is Open Sans; the whole dashboard uses it.
const display = Open_Sans({ variable: "--ff-display", subsets: ["latin"], weight: ["500", "600", "700"] });
const body = Open_Sans({ variable: "--ff-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const mono = Open_Sans({ variable: "--ff-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "FinStack IQ Dashboard · Teacher and student",
  description: "One FinStack IQ dashboard for teachers and students: Banking, Budgeting and Get Hired, with the course calendar, prep videos and materials.",
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return <div className={`dd ${display.variable} ${body.variable} ${mono.variable}`}>{children}</div>;
}
