import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import DialKitRoot from "@/components/dev/DialKitRoot";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aryan Gahlot — International Sales Specialist",
  description:
    "Portfolio of Aryan Gahlot, presented like a CRM pipeline: experience as deal stages, achievements as metrics, growth as a dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geistSans.variable + " " + geistMono.variable}>
      <body>
        {children}
        {/* DialKit live-tuning root — hidden in production builds */}
        <DialKitRoot />
      </body>
    </html>
  );
}
