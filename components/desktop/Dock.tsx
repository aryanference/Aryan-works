"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { APP_META, useDesktopStore, type AppId } from "@/store/desktop";
import { DockGlyph } from "./DockIcons";
import { NOTES } from "@/data/posts";

const DOCK_APPS: { app: AppId; badge?: number; label: string }[] = [
  { app: "finder", label: "Finder" },
  { app: "notes", label: "Notes", badge: NOTES.length },
  { app: "terminal", label: "Terminal" },
  { app: "resume", label: "Preview" },
  { app: "about", label: "Contacts" },
];

function DockIcon({ app, badge, label, onOpen }: (typeof DOCK_APPS)[number] & { onOpen?: (app: AppId) => void }) {
  const reduceMotion = useReducedMotion();
  const { openApp, windows, bouncing, clearBounce } = useDesktopStore();
  const [hovered, setHovered] = useState(false);
  const isOpen = windows.some((window) => window.app === app);
  const isBouncing = bouncing.includes(app);

  return (
    <li className="dock-item list-none">
      <AnimatePresence>
        {hovered && (
          <motion.span
            id={`dock-tooltip-${app}`}
            role="tooltip"
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -3 }}
            className="dock-tooltip pointer-events-none absolute left-full top-1/2 z-20 ml-3 -translate-y-1/2 whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={`Open ${label}`}
        aria-describedby={hovered ? `dock-tooltip-${app}` : undefined}
        className="dock-icon-button relative block h-11 w-11 rounded-[13px] outline-none"
        animate={isBouncing && !reduceMotion ? { y: [0, -12, 0, -6, 0] } : { y: 0 }}
        transition={isBouncing ? { duration: 0.58, ease: "easeOut" } : { duration: 0.18 }}
        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.045 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        onAnimationComplete={() => isBouncing && clearBounce(app)}
        onClick={() => (onOpen ? onOpen(app) : openApp(app))}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <DockGlyph app={app} />
        {badge != null && badge > 0 && (
          <span className="dock-badge absolute -right-1.5 -top-1.5 z-10 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
            {badge}
          </span>
        )}
        <span aria-hidden className={`dock-running-indicator ${isOpen ? "is-open" : ""}`} />
      </motion.button>
    </li>
  );
}

export default function Dock({
  mobile = false,
  onOpen,
}: {
  mobile?: boolean;
  onOpen?: (app: AppId) => void;
}) {
  return (
    <nav aria-label="Applications dock" className={`desktop-dock-position fixed z-[998] ${mobile ? "mobile-dock-position" : ""}`}>
      <ul className="dock-glass desktop-dock flex flex-col items-center gap-6 rounded-[30px] p-3">
        {DOCK_APPS.map((item) => (
          <DockIcon key={item.app} {...item} onOpen={onOpen} />
        ))}
      </ul>
    </nav>
  );
}
