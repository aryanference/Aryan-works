"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import { profile } from "@/lib/data";

export default function ContactFooterCTA() {
  const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Full pitch request — via portfolio");
    const body = encodeURIComponent("Hi Aryan, reaching out from " + (email || "[your email]") + ". I'd like to hear the full pitch.");
    window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
  };
  return (
    <section id="contact" className="scroll-mt-24 border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Want the full pitch? <span className="text-muted">Let&apos;s talk.</span>
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                One email, one call, and you&apos;ll know exactly what you&apos;re hiring. Replies within 24 hours.
              </p>
            </div>
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="cta-email" className="sr-only">Your work email</label>
              <input
                id="cta-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 rounded-md border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2a2a2a]"
              >
                Get In Touch <Send size={14} />
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
