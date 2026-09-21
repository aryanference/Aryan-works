"use client";

import { motion } from "framer-motion";
import { useDialKit } from "dialkit";
import { ArrowRight, Download, PhoneCall } from "lucide-react";
import Button from "@/ui/Button";
import Badge from "@/ui/Badge";
import FadeIn from "@/ui/FadeIn";
import { profile, heroStats, floatingNote } from "@/lib/data";

export default function Hero() {
  // DialKit controls — tune these live in the dev panel (bottom-right).
  // After tuning, use the panel's Copy button and paste values into the config.
  const dials = useDialKit(
    "Hero",
    {
      accent: "#2f6fe4",          // re-themes everything inside the deal card
      cardRadius: [16, 0, 28],    // mock CRM card corner radius
      bubbleDelay: [0.9, 0, 2, 0.05], // floating bubble entrance delay (s)
    },
    { id: "hero", persist: true }
  );
  return (
    <section id="top" className="overflow-hidden border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {profile.role}
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="mt-5 text-[42px] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[72px]">
              {profile.headlineA}
              <br />
              <span className="text-muted">{profile.headlineB}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.subhead}
            </p>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#experience">
                View My Pipeline <ArrowRight size={16} />
              </Button>
              <Button href={profile.resumeUrl} variant="secondary">
                <Download size={16} /> Download Resume
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Mock CRM deal card */}
        <FadeIn delay={0.32} y={40}>
          <div className="relative mx-auto mt-14 max-w-4xl sm:mt-20">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dials.bubbleDelay, duration: 0.5 }}
              className="absolute -top-5 right-4 z-10 flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-2.5 shadow-[0_12px_36px_rgba(17,17,17,0.12)] sm:right-8"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <PhoneCall size={12} />
              </span>
              <span className="text-[12px] font-medium text-ink">{floatingNote}</span>
            </motion.div>

            <div
              className="border border-b-0 border-line bg-white shadow-[0_-24px_80px_rgba(17,17,17,0.08)]"
              style={
                {
                  borderRadius: dials.cardRadius + "px " + dials.cardRadius + "px 0 0",
                  "--color-accent": dials.accent,
                } as React.CSSProperties
              }
            >
              <div className="flex items-center gap-2 border-b border-line px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e8ec]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e8ec]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e8ec]" />
                <span className="ml-3 rounded bg-surface px-3 py-1 text-[11px] text-muted">
                  crm.example/deals/{profile.initials.toLowerCase()}-2026
                </span>
              </div>
              <div className="grid gap-0 sm:grid-cols-[1.4fr_1fr]">
                <div className="border-b border-line p-6 sm:border-b-0 sm:border-r sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-muted">Deal record</p>
                      <p className="mt-1 text-xl font-semibold tracking-tight">{profile.name}</p>
                    </div>
                    <Badge tone="blue">Stage: {profile.stage}</Badge>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{profile.pitch}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4">
                    {heroStats.map((s) => (
                      <div key={s.label} className="rounded-lg border border-line bg-surface p-3">
                        <dt className="text-[10px] uppercase tracking-wider text-muted">{s.label}</dt>
                        <dd className="mt-1 text-lg font-semibold text-accent">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-[11px] uppercase tracking-widest text-muted">Next steps</p>
                  <ul className="mt-3 space-y-3 text-[13px]">
                    {["Discovery call with your team", "Role-play a live cold call", "References on request"].map((t, i) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-ink/80">
                          <span className="mr-2 font-mono text-[10px] text-muted">0{i + 1}</span>
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-lg border border-line bg-surface p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted">Owner</p>
                    <p className="mt-1 text-[13px] font-medium">{profile.name} · {profile.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
