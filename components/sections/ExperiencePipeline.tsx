"use client";

import { useState } from "react";
import { MapPin, Search, Wrench } from "lucide-react";
import Badge from "@/ui/Badge";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { experiences, prospecting, contextTools } from "@/lib/data";

export default function ExperiencePipeline() {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const active = experiences.find((e) => e.id === activeId) ?? experiences[0];

  return (
    <section id="experience" className="scroll-mt-24 border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Experience</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            Every role, run like a pipeline.
            <span className="block text-muted">Stages, metrics, zero fluff.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-12 grid overflow-hidden rounded-lg border border-line bg-white lg:grid-cols-[280px_1fr]">
            {/* Vertical tab list */}
            <div role="tablist" aria-label="Roles" className="border-b border-line lg:border-b-0 lg:border-r">
              {experiences.map((exp, i) => {
                const selected = exp.id === activeId;
                return (
                  <button
                    key={exp.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(exp.id)}
                    className={
                      "block w-full border-b border-line px-5 py-4 text-left transition-colors last:border-b-0 lg:border-b " +
                      (i > 0 ? "border-t-0 " : "") +
                      (selected ? "bg-surface" : "hover:bg-surface/60")
                    }
                  >
                    <span
                      className={
                        "block text-[13.5px] font-semibold " + (selected ? "text-accent" : "text-ink")
                      }
                    >
                      {exp.role}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-muted">
                      {exp.company} · {exp.period}
                    </span>
                    {selected && <span className="mt-2 inline-block"><Badge tone="blue">{exp.stage}</Badge></span>}
                  </button>
                );
              })}
            </div>

            {/* Active record */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{active.role}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {active.company} · {active.period}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
                    <MapPin size={12} /> {active.location}
                  </p>
                </div>
                <Badge tone="green">Stage: {active.stage}</Badge>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-0 rounded-lg border border-line">
                {active.metrics.map((m, i) => (
                  <div key={m.label} className={"p-4 " + (i > 0 ? "border-l border-line" : "")}>
                    <dt className="text-[10px] uppercase tracking-wider text-muted">{m.label}</dt>
                    <dd className="mt-1 text-xl font-semibold text-accent">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Activity log
              </p>
              <ul className="mt-3 space-y-0 border-l border-line pl-0">
                {active.activities.map((a) => (
                  <li key={a.when} className="relative border-l-2 border-accent/60 py-2.5 pl-4">
                    <span className="absolute -left-[5px] top-4 h-2 w-2 rounded-full bg-accent" />
                    <span className="font-mono text-[11px] text-accent">{a.when}</span>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-ink/80">{a.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Two smaller panels */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.18}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                <Search size={13} className="text-accent" /> Prospecting
              </p>
              <ul className="mt-4 space-y-3">
                {prospecting.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                <Wrench size={13} className="text-accent" /> Context
              </p>
              <ul className="mt-4 space-y-3">
                {contextTools.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
