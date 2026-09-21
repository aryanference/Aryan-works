"use client";

import { Quote } from "lucide-react";
import Tabs from "@/ui/Tabs";
import FadeIn from "@/ui/FadeIn";
import { testimonials } from "@/lib/data";

export default function TestimonialsFeature() {
  return (
    <section id="testimonials" className="scroll-mt-24 border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Tabs
            ariaLabel="Testimonial sources"
            items={testimonials.map((t) => ({ id: t.name, label: t.name }))}
          >
            {(activeId) => {
              const t = testimonials.find((x) => x.name === activeId) ?? testimonials[0];
              const initials = t.name
                .replace(/[^a-zA-Z ]/g, "")
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0])
                .join("") || "AG";
              return (
                <div className="mt-6 grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-[1.6fr_1fr]">
                  <div className="p-8 sm:p-12">
                    <Quote size={20} className="text-accent" />
                    <blockquote className="mt-5 text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <p className="mt-6 text-sm font-semibold">{t.name}</p>
                    <p className="mt-0.5 text-[13px] text-muted">{t.relation}</p>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-4 border-t border-line bg-surface p-8 md:border-l md:border-t-0">
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-2xl bg-ink text-2xl font-semibold text-white"
                      aria-hidden="true"
                    >
                      {initials}
                    </div>
                    <p className="text-center text-[12px] leading-relaxed text-muted">
                      {/* [PLACEHOLDER] — swap for a real photo with alt text */}
                      Photo placeholder
                    </p>
                  </div>
                </div>
              );
            }}
          </Tabs>
        </FadeIn>
      </div>
    </section>
  );
}
