import type { ReactNode } from "react";

export default function Card({
  children,
  className = "",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={
        "rounded-lg border border-line bg-white " +
        (hover ? "transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c3ccd6] hover:shadow-[0_8px_24px_rgba(17,17,17,0.06)] " : "") +
        className
      }
    >
      {children}
    </div>
  );
}
