import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { profile } from "@/lib/data";

export default function HowIWorkPanel() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <div className="grid overflow-hidden rounded-lg border border-dark/80 bg-dark md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <Eyebrow dark>How I work</Eyebrow>
              <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                A system, not a vibe.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-white/60">
                Prep before the dial, value before the pitch, log before I sleep. Every call gets a
                one-line pre-brief and a two-line post-mortem — what worked, what I&apos;d cut, what
                the next touch earns. Weekly I re-read my own notes before anyone has to ask.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/60">
                // [PLACEHOLDER] — link Aryan's teardown write-up or case study here
              </p>
              <a
                href={"mailto:" + profile.email + "?subject=Case%20study%20request"}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[#5b8cf0]"
              >
                Read my cold-call teardown <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="relative min-h-56 border-t border-white/10 md:border-l md:border-t-0">
              <svg
                viewBox="0 0 600 400"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {[...Array(7)].map((_, i) => (
                  <path
                    key={i}
                    d={
                      "M -20 " + (40 + i * 48).toString() +
                      " C 150 " + (10 + i * 52).toString() +
                      ", 350 " + (150 + i * 30).toString() +
                      ", 620 " + (20 + i * 44).toString()
                    }
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                ))}
                <circle cx="180" cy="150" r="3" fill="#2f6fe4" opacity="0.7" />
                <circle cx="420" cy="230" r="2.5" fill="#22d3ee" opacity="0.6" />
                <circle cx="520" cy="90" r="2" fill="#a855f7" opacity="0.5" />
              </svg>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
