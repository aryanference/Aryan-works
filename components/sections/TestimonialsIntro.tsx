import { ArrowRight } from "lucide-react";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { profile } from "@/lib/data";

export default function TestimonialsIntro() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <FadeIn>
          <Eyebrow>References</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            People who&apos;ve watched me sell.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            Two managers, one professor, zero scripts.
          </p>
          <a
            href={"mailto:" + profile.email + "?subject=Reference%20request"}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[#255bc0]"
          >
            Read more — ask me for references <ArrowRight size={14} />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
