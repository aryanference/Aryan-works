import type { ComponentType } from "react";
import { Database, Mail, Users, Video, Table, BarChart3 } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { toolsRow } from "@/lib/data";

const toolIcons: ComponentType<{ size?: number; className?: string }>[] = [
  Database, Mail, Users, Video, Table, BarChart3,
];

export default function ToolsRow() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Connectivity</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            Tools I already know how to sell with.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            Platform-agnostic fundamentals, hands-on reps in each of these stacks.
            {/* [PLACEHOLDER] — list the actual CRMs Aryan has sandbox time in */}
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {toolsRow.map((tool, i) => {
              const Icon = toolIcons[i % toolIcons.length];
              return (
                <li
                  key={tool}
                  className="flex h-24 flex-col items-center justify-center gap-2 rounded-xl bg-ink px-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1c1c1c]"
                >
                  <Icon size={18} className="text-white/70" />
                  <span className="text-[12.5px] font-medium text-white/90">{tool}</span>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
