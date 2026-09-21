import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { signals } from "@/lib/data";

export default function SignalsList() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Signals</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
            What I bring to the table.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted">
            Sparse by design — each line is load-bearing.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {signals.map((sig) => (
              <li key={sig.title} className="py-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <h3 className="text-[17px] font-medium tracking-tight sm:text-lg">{sig.title}</h3>
                  <p className="max-w-md text-[14px] leading-relaxed text-muted sm:text-right">
                    {sig.desc}
                  </p>
                </div>
                {sig.expanded && (
                  <div className="mt-4 max-w-xl border-l-2 border-accent pl-4 text-[13.5px] leading-relaxed text-muted">
                    English-first markets read brevity as confidence; APAC buyers reward patience and
                    context before the ask. I write and call for the room I'm in — same data,
                    different tempo. // [PLACEHOLDER] — tailor to Aryan's actual markets
                  </div>
                )}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
