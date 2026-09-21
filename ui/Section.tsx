import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

export default function Section({
  id,
  eyebrow,
  title,
  titleMuted,
  intro,
  children,
  dark = false,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  titleMuted?: string;
  intro?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={(dark ? "bg-dark text-white " : "bg-white ") + className}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        {(eyebrow || title) && (
          <header className="mb-12 max-w-3xl sm:mb-16">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
                {title}
                {titleMuted && (
                  <span className={dark ? "block text-white/40" : "block text-muted"}>{titleMuted}</span>
                )}
              </h2>
            )}
            {intro && <p className={"mt-5 max-w-2xl text-base leading-relaxed " + (dark ? "text-white/60" : "text-muted")}>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
