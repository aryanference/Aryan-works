import { Search, Play } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { faqQuery, faqResponse } from "@/lib/data";

export default function QASection() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Q&A</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            Ask me anything about how I sell.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Query the candidate like a CRM would. Sample question, live answer.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-12 rounded-2xl border border-line bg-surface p-4 shadow-[0_24px_80px_rgba(17,17,17,0.06)] sm:p-6">
            {/* Mock query field */}
            <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
              <Search size={16} className="shrink-0 text-muted" />
              <p className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink/80">
                <span className="text-muted">query:</span> {faqQuery}
              </p>
              <span className="flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-[11px] font-medium text-white">
                <Play size={10} /> Run
              </span>
            </div>
            {/* Response */}
            <FadeIn delay={0.3}>
              <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-white p-5 font-mono text-[12.5px] leading-relaxed text-ink/80 sm:p-6">
                {faqResponse}
              </pre>
            </FadeIn>
            <p className="mt-3 px-1 text-[11px] text-muted">
              // [PLACEHOLDER] — replace with Aryan's most-handled objection and real outcome
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
