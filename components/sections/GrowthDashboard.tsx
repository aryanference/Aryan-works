"use client";

import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { TrendingUp, Clock } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { growthLine, practiceHours, insights, shifting, doingNext } from "@/lib/data";

const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #e5e9ee",
  fontSize: 12,
  boxShadow: "0 8px 24px rgba(17,17,17,0.08)",
};

export default function GrowthDashboard() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Growth intelligence</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            I track my own growth like a pipeline.
          </h2>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-2">
            <div className="bg-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">
                <TrendingUp size={14} className="text-accent" /> Mock-call conversion rate (%)
              </h3>
              <div className="mt-4 h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={growthLine} margin={{ top: 8, right: 8, bottom: 0, left: -22 }}>
                    <CartesianGrid stroke="#eef2f5" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={{ stroke: "#e5e9ee" }} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line
                      type="monotone" dataKey="rate" stroke="#2f6fe4" strokeWidth={2.5}
                      dot={{ r: 3, fill: "#2f6fe4", strokeWidth: 0 }} animationDuration={1200}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">
                <Clock size={14} className="text-accent" /> Practice hours / month
              </h3>
              <div className="mt-4 h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={practiceHours} margin={{ top: 8, right: 8, bottom: 0, left: -22 }}>
                    <CartesianGrid stroke="#eef2f5" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={{ stroke: "#e5e9ee" }} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="hours" fill="#2f6fe4" radius={[4, 4, 0, 0]} animationDuration={1000} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <ul className="mt-6 grid gap-3 rounded-lg border border-line bg-white p-6 sm:grid-cols-3 sm:p-7">
            {insights.map((ins, i) => (
              <li key={ins} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink/80">
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                {ins}
              </li>
            ))}
          </ul>
        </FadeIn>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <FadeIn delay={0.22}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">What&apos;s shifting</h3>
              <ul className="mt-4 space-y-3">
                {shifting.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={0.28}>
            <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-7">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-muted">What I&apos;m doing next</h3>
              <ul className="mt-4 space-y-3">
                {doingNext.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.32}>
          <p className="mt-6 text-[11px] text-muted">
            // [PLACEHOLDER] — charts use sample trajectories; drop in Aryan's real practice log
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
