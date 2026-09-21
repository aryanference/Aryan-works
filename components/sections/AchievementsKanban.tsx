"use client";

import { Target, Award, ScrollText, Radar, FileBarChart } from "lucide-react";
import Badge from "@/ui/Badge";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { kanbanColumns, catchEarly, reporting } from "@/lib/data";

const colIcons = [Target, Award, ScrollText];

export default function AchievementsKanban() {
  return (
    <section id="pipeline" className="scroll-mt-24 border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Achievements</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            Every number here is real.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Sorted the way I sort pipeline: by what it proves. // [PLACEHOLDER] — swap in Aryan's verified stats
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-12 grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-3">
            {kanbanColumns.map((col, ci) => {
              const Icon = colIcons[ci] ?? Target;
              return (
                <div
                  key={col.title}
                  className={"border-line p-5 sm:p-6 " + (ci > 0 ? "border-t md:border-l md:border-t-0" : "")}
                >
                  <h3 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">
                    <Icon size={14} className="text-accent" /> {col.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {col.cards.map((card) => (
                      <li
                        key={card.stat}
                        className="rounded-lg border border-line bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c3ccd6] hover:bg-white hover:shadow-[0_8px_24px_rgba(17,17,17,0.06)]"
                      >
                        <p className="text-xl font-semibold tracking-tight text-accent">{card.stat}</p>
                        <p className="mt-1 text-[13px] leading-snug text-muted">{card.label}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </FadeIn>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.18}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <h3 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">
                <Radar size={14} className="text-accent" /> What I catch early
              </h3>
              <ul className="mt-4 space-y-3">
                {catchEarly.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">
                  <FileBarChart size={14} className="text-accent" /> How I report
                </h3>
                <Badge tone="green">{reporting.status}</Badge>
              </div>
              <p className="mt-4 text-[15px] font-medium">{reporting.title}</p>
              <dl className="mt-4 divide-y divide-line rounded-lg border border-line">
                {reporting.lines.map((l) => (
                  <div key={l.k} className="flex items-center justify-between gap-4 px-4 py-3">
                    <dt className="text-[13px] text-muted">{l.k}</dt>
                    <dd className="font-mono text-[13px] font-medium text-ink">{l.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
