import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>About Me</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
            {about.lineA}
            <span className="block text-muted">{about.lineB}</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {about.body}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
