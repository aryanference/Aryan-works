"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export type TabItem = { id: string; label: string; sublabel?: string };

export default function Tabs({
  items,
  children,
  ariaLabel,
}: {
  items: TabItem[];
  children: (activeId: string) => ReactNode;
  ariaLabel: string;
}) {
  const [active, setActive] = useState(items[0].id);
  return (
    <div>
      <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-2">
        {items.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(item.id)}
              className={
                "rounded-md border px-4 py-2 text-[13px] font-medium transition-colors " +
                (selected
                  ? "border-accent bg-accent/5 text-accent"
                  : "border-line bg-white text-muted hover:border-[#c3ccd6] hover:text-ink")
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel">{children(active)}</div>
    </div>
  );
}
