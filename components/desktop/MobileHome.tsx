"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Moon, Sun } from "lucide-react";
import { APP_META, type AppId } from "@/store/desktop";
import { DockGlyph } from "./DockIcons";
import Wallpaper from "./Wallpaper";
import AppContent from "@/components/apps/Registry";
import { MobileBuildCard } from "./BuildCards";
import { toggleTheme, useTheme } from "@/lib/theme";
import { LINKS, PROFILE } from "@/data/links";
import { FLAGSHIPS } from "@/data/projects";
import { GithubIcon } from "@/components/icons";
import type { GithubSnapshot } from "@/lib/github";

const GRID_APPS: AppId[] = [
  "finder",
  "projects",
  "notes",
  "terminal",
  "resume",
  "about",
];

const BAR_APPS: AppId[] = ["projects", "terminal", "notes", "about"];

interface SheetState {
  app: AppId;
  payload?: Record<string, unknown>;
}

export default function MobileHome({ github }: { github: GithubSnapshot | null }) {
  const [sheet, setSheet] = useState<SheetState | null>(null);
  const theme = useTheme();

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden">
      <Wallpaper />

      {/* Header */}
      <header className="relative z-10 flex items-start justify-between gap-3 p-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="build-card-glass flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5">
          <Image
            src="/avatar.webp"
            alt=""
            width={44}
            height={44}
            priority
            className="h-[44px] w-[44px] shrink-0 rounded-full object-cover ring-1 ring-white/30"
          />
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold leading-tight tracking-tight text-white">
              {PROFILE.name}
            </h1>
            <p className="mt-0.5 text-[11.5px] font-medium leading-snug text-white/85">
              {PROFILE.title}
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              {PROFILE.status}
            </span>
          </div>
        </div>
        <button
          type="button"
          aria-label="Toggle dark mode"
          onClick={() => toggleTheme()}
          className="build-card-glass shrink-0 p-2.5 text-white"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </header>

      {/* Scrollable middle: swipeable build cards + app grid */}
      <main className="relative z-10 flex flex-1 flex-col gap-5 overflow-y-auto pb-24 pt-1">
        <a
          href={github?.htmlUrl ?? LINKS.github}
          target="_blank"
          rel="noreferrer"
          className="build-card-glass mx-4 flex items-center gap-2.5 px-3 py-2 text-white"
          aria-label={`${github?.name ?? PROFILE.name} on GitHub`}
        >
          {github?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={github.avatarUrl}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 rounded-full ring-1 ring-white/25"
            />
          ) : (
            <GithubIcon size={16} />
          )}
          <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
            @{github?.login ?? "aryanference"}
          </span>
          <span className="shrink-0 text-[11px] font-medium text-white/75">
            {github ? `${github.publicRepos} repos` : "GitHub"}
          </span>
        </a>

        {/* Swipeable build cards row */}
        <section aria-label="Featured builds" className="w-full">
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
            {FLAGSHIPS.map((project) => (
              <MobileBuildCard
                key={project.slug}
                project={project}
                onOpenCase={() =>
                  setSheet({ app: "projects", payload: { slug: project.slug } })
                }
              />
            ))}
          </div>
        </section>

        {/* App grid */}
        <section className="px-6" aria-label="Applications">
          <ul className="mx-auto grid w-full max-w-xs grid-cols-4 gap-x-4 gap-y-4">
            {GRID_APPS.map((app) => (
              <li key={app} className="flex list-none flex-col items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`Open ${APP_META[app].title}`}
                  className="h-[54px] w-[54px] overflow-hidden rounded-[14px] shadow-lg transition-transform active:scale-90"
                  onClick={() => setSheet({ app })}
                >
                  <DockGlyph app={app} />
                </button>
                <span className="rounded-md bg-black/55 px-2 py-0.5 text-center text-[11px] font-medium text-white backdrop-blur-sm">
                  {app === "resume" ? "Resume" : APP_META[app].title}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Bottom bar */}
      <nav
        aria-label="Dock"
        className="dock-glass fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex justify-around rounded-2xl py-2"
      >
        {BAR_APPS.map((app) => (
          <button
            key={app}
            type="button"
            aria-label={`Open ${APP_META[app].title}`}
            className="h-[52px] w-[52px] overflow-hidden rounded-[14px] shadow transition-transform active:scale-90"
            onClick={() => setSheet({ app })}
          >
            <DockGlyph app={app} />
          </button>
        ))}
      </nav>

      {/* Full-screen sheet */}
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
