import type { Metadata } from "next";
import { redirect } from "next/navigation";

const PAGE_URL = `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryangahlotworks.vercel.app"}/failed-payment-recovery`;

export const metadata: Metadata = {
  title: "Recovering revenue lost to failed payments — Obligation Recovery Console PRD",
  description:
    "A research-backed product PRD for recovering revenue lost to failed and declined payments for small merchants and freelancers. Built on 118 coded public user accounts (VoC) and 149 registered market-research sources. No interviews were conducted.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    title: "Recovering revenue lost to failed payments — Obligation Recovery Console PRD",
    description:
      "Across 118 coded public accounts, 57 of 118 described manually reconciling a failed payment. A 15-section PRD for a state-aware recovery workflow.",
    url: PAGE_URL,
  },
};

export default function FailedPaymentRecoveryPage() {
  redirect("/failed-payment-recovery/index.html");
}
