import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"] });
const body = Outfit({ variable: "--font-body", subsets: ["latin"] });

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
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
