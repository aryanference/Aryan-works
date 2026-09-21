"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { scaleMetrics } from "@/lib/data";

export default function ScaleMetrics() {
  const reduce = useReducedMotion();
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>At scale</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            The numbers compound.
            <span className="block text-muted">Every single month.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.12}>
          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-lg border border-line lg:grid-cols-4">
            {scaleMetrics.map((m, i) => (
              <div
                key={m.label}
                className={
                  "flex flex-col border-line p-6 sm:p-8 " +
                  (i % 2 === 0 ? "border-r " : "") +
                  (i < 2 ? "border-b lg:border-b-0 " : "") +
                  (i === 1 ? "lg:border-r" : "") +
                  (i === 2 ? "lg:border-r" : "")
                }
              >
                <dt className="order-2 mt-2 text-[13px] leading-snug text-muted">{m.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-accent sm:text-4xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        {/* Exponential curve over fine vertical lines */}
        <FadeIn delay={0.2}>
          <div className="vlines relative mt-14 h-56 overflow-hidden rounded-lg border border-line bg-white">
            <svg
              viewBox="0 0 1200 224"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <motion.path
                d="M 0 216 C 420 212, 760 196, 940 130 C 1060 86, 1140 44, 1200 10"
                fill="none"
                stroke="#2f6fe4"
                strokeWidth="2"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
              <motion.circle
                cx="1200" cy="10" r="4" fill="#2f6fe4"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.6 }}
              />
            </svg>
            <span className="absolute bottom-4 right-5 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[11px] font-medium text-accent">
              trajectory // [PLACEHOLDER]
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
