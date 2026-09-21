"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { philosophy } from "@/lib/data";

export default function DarkPhilosophy() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-dark px-5 pb-16 pt-24 text-center sm:pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <Eyebrow dark>Sales philosophy</Eyebrow>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            &ldquo;{philosophy}&rdquo;
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <svg
            viewBox="0 0 1200 160"
            className="mx-auto mt-16 w-full max-w-4xl"
            role="img"
            aria-label="Glowing arc blending blue, cyan, yellow and purple"
          >
            <defs>
              <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2f6fe4" />
                <stop offset="0.33" stopColor="#22d3ee" />
                <stop offset="0.66" stopColor="#fbbf24" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <filter id="arcGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <motion.path
              d="M 60 150 Q 600 -60 1140 150"
              fill="none"
              stroke="url(#arcGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#arcGlow)"
              className={reduce ? "" : "arc-pulse"}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />
          </svg>
        </FadeIn>
      </div>
    </section>
  );
}
