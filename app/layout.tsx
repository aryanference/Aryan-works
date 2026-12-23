import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { PROFILE, SITE_URL } from "@/data/links";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
});

const SITE_TITLE = "Aryan Gahlot — Product & Growth Builder";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Aryan Gahlot",
  },
  description: PROFILE.bio,
  applicationName: "Aryan Gahlot",
  keywords: [
    "Aryan Gahlot",
    "Product Builder",
    "Growth",
    "GTM",
    "AI Products",
    "Neaural",
    "Prodwic",
    "Technical Product Manager",
  ],
  authors: [{ name: "Aryan Gahlot", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Aryan Gahlot",
    title: SITE_TITLE,
    description: PROFILE.bio,
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: PROFILE.bio,
    images: ["/og.png"],
    creator: "@indeedlemonpie",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f6" },
    { media: "(prefers-color-scheme: dark)", color: "#111216" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={figtree.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("portfolio-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.add(d?"dark":"light");}catch(e){document.documentElement.classList.add("dark")}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
