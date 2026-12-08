"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, X } from "lucide-react";
import { APP_META, type AppId } from "@/store/desktop";
import { DesktopFolderGlyph } from "./DockIcons";
import Dock from "./Dock";
import AppContent from "@/components/apps/Registry";
import { toggleTheme, useTheme } from "@/lib/theme";
import { FLAGSHIPS } from "@/data/projects";

interface SheetState {
  app: AppId;
  payload?: Record<string, unknown>;
}

export default function MobileHome() {
  const [sheet, setSheet] = useState<SheetState | null>(null);
  const theme = useTheme();

  return (
    <div className="mobile-desktop fixed inset-0 overflow-hidden">
      <div aria-hidden className="mobile-desktop-wallpaper" />

      <button
        type="button"
        aria-label="Toggle dark mode"
        onClick={() => toggleTheme()}
        className="mobile-theme-toggle fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-9 w-9 items-center justify-center rounded-full"
      >
        {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      <button
        type="button"
        aria-label="Open Projects folder"
        onClick={() => setSheet({ app: "projects" })}
        className="mobile-project-folder fixed z-10 flex flex-col items-center gap-1.5"
      >
        <span className="mobile-project-folder__art relative block h-14 w-16">
          <DesktopFolderGlyph />
          <span className="dock-badge absolute -right-1 -top-0.5 z-10 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
            {FLAGSHIPS.length}
          </span>
        </span>
        <span className="project-shortcut__label rounded-md px-2.5 py-1 text-[11px] font-semibold text-white">
          Projects
        </span>
      </button>

      <Dock mobile onOpen={(app) => setSheet({ app })} />

      <AnimatePresence>
        {sheet && (
          <motion.div
            key={sheet.app}
            role="dialog"
            aria-modal="true"
            aria-label={APP_META[sheet.app].title}
            className="fixed inset-0 z-30 flex flex-col bg-bg"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="titlebar flex items-center gap-2 border-b border-border px-3 py-2">
              <button
                type="button"
                aria-label="Close"
                className="rounded-full p-1.5 hover:bg-black/10 dark:hover:bg-white/10"
                onClick={() => setSheet(null)}
                autoFocus
              >
                <X size={18} />
              </button>
              <span className="text-sm font-semibold">{APP_META[sheet.app].title}</span>
            </div>
            <div className="min-h-0 flex-1 overflow-auto">
              <AppContent app={sheet.app} payload={sheet.payload} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
