import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "FinStack IQ · Ready-to-teach personal finance for high school",
  description:
    "FinStack IQ is a ready-to-teach, AI-powered personal finance course for high school. Students learn by making real money decisions and seeing the consequences. Teachers start free. Districts license the full platform.",
};

export const viewport: Viewport = {
  themeColor: "#0e0922",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
