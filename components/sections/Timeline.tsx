import { ArrowRight } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { timeline, profile } from "@/lib/data";

export default function Timeline() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <FadeIn>
            <Eyebrow>Latest</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
              Momentum, logged.
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted">
              Newest entries first — certifications, competitions, first closes.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <a
              href={profile.calendly}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[#255bc0]"
            >
              Book a call <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.16}>
          <div className="vlines mt-12 grid gap-4 rounded-lg border border-line p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            {timeline.map((t) => (
              <article
                key={t.date}
                className="rounded-lg border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c3ccd6] hover:shadow-[0_8px_24px_rgba(17,17,17,0.06)]"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{t.date}</p>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug">{t.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{t.desc}</p>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
