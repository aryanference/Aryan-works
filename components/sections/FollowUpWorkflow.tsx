"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import Badge from "@/ui/Badge";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { workflow } from "@/lib/data";

export default function FollowUpWorkflow() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Speed to lead</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            I follow up before the lead goes cold.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Response time is a skill, not a setting. Here is the loop I run on every opportunity.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-12 rounded-lg border border-line bg-panel p-6 sm:p-10">
            <ol className="flex flex-col lg:flex-row lg:items-stretch" role="list">
              {workflow.map((step, i) => (
                <li key={step.node} className="flex flex-1 flex-col lg:flex-row lg:items-stretch">
                  <div className="flex-1 rounded-lg border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                      <Badge tone="blue">{step.status}</Badge>
                    </div>
                    <h3 className="mt-3 text-[15px] font-semibold">{step.node}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.desc}</p>
                  </div>
                  {i < workflow.length - 1 && (
                    <>
                      <motion.div
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.12 * (i + 1) }}
                        className="hidden h-px w-10 flex-none origin-left self-center bg-[#c3ccd6] lg:block"
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.12 * (i + 1) + 0.25 }}
                        className="hidden self-center text-muted lg:block"
                      >
                        <ArrowRight size={14} />
                      </motion.span>
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.12 * (i + 1) }}
                        className="mx-auto my-1 text-muted lg:hidden"
                      >
                        <ArrowDown size={14} />
                      </motion.span>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
