import type { ComponentType } from "react";
import { MessageSquare, ShieldCheck, Database, Globe2, Zap } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import { capabilities } from "@/lib/data";

const icons: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  MessageSquare, ShieldCheck, Database, Globe2, Zap,
};

export default function DarkCapabilityGrid() {
  return (
    <section className="bg-dark px-5 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map((cap) => {
              const Icon = icons[cap.icon] ?? Zap;
              return (
                <div key={cap.title} className="bg-dark p-6 transition-colors duration-200 hover:bg-[#141414]">
                  <Icon size={18} className="text-accent" />
                  <h3 className="mt-4 text-[14px] font-semibold text-white">{cap.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/50">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
