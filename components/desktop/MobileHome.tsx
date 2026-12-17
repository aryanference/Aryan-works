"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, X } from "lucide-react";
import { APP_META, type AppId } from "@/store/desktop";
import { DesktopFolderGlyph } from "./DockIcons";
import Dock from "./Dock";
import Wallpaper from "./Wallpaper";
import GithubWidget from "./GithubWidget";
import { MobileBuildCard } from "./BuildCards";
import AppContent from "@/components/apps/Registry";
import { toggleTheme, useTheme } from "@/lib/theme";
import { FLAGSHIPS } from "@/data/projects";
import { PROFILE } from "@/data/links";
import { useDesktopStore } from "@/store/desktop";
import type { GithubSnapshot } from "@/lib/github";

interface SheetState {
  app: AppId;
  payload?: Record<string, unknown>;
}

export default function MobileHome({ github }: { github: GithubSnapshot | null }) {
  const [sheet, setSheet] = useState<SheetState | null>(null);
  const theme = useTheme();
  const openApp = useDesktopStore((s) => s.openApp);

  return (
    <div className="mobile-desktop fixed inset-0 overflow-hidden">
      <Wallpaper className="mobile-wallpaper absolute inset-0 z-0" />

      <button
        type="button"
        aria-label="Toggle dark mode"
        onClick={() => toggleTheme()}
        className="mobile-theme-toggle fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-20 flex h-10 w-10 items-center justify-center rounded-full"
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

      <section className="mobile-widget-tray" aria-label="Live profile widgets">
        <button
          type="button"
          onClick={() => openApp("about")}
          className="mobile-profile-widget build-card-glass flex w-full items-center gap-3 p-3 text-left"
        >
          <Image
            src="/avatar.webp"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-2xl object-cover ring-1 ring-white/20"
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold text-white">{PROFILE.name}</span>
            <span className="mt-0.5 block truncate text-xs text-white/80">{PROFILE.title}</span>
            <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-medium text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {PROFILE.status}
            </span>
          </span>
        </button>
        <GithubWidget github={github} mobile />
        <div className="mobile-project-widgets" aria-label="Current projects">
          {FLAGSHIPS.filter((project) => project.slug === "neaural" || project.slug === "prodwic" || project.slug === "revolut-india-teardown" || project.slug === "failed-payment-recovery").map((project) => (
            <MobileBuildCard
              key={project.slug}
              project={project}
              compact
              onOpenCase={() => setSheet({ app: "projects", payload: { slug: project.slug } })}
            />
          ))}
        </div>
      </section>

      <Dock mobile onOpen={(app) => setSheet({ app })} />

      <AnimatePresence>
        {sheet && (
          <motion.div
            key={sheet.app}
            role="dialog"
            aria-modal="true"
            aria-label={APP_META[sheet.app].title}
            className="mobile-app-sheet fixed inset-0 z-[1000] flex flex-col bg-bg"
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
