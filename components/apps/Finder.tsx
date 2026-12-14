"use client";

import { useState } from "react";
import {
  FolderOpen,
  FlaskConical,
  Archive as ArchiveIcon,
  FileText,
  LayoutGrid,
  List,
} from "lucide-react";
import { FLAGSHIPS, EXPERIMENTS, ARCHIVE } from "@/data/projects";
import { NOTES } from "@/data/posts";
import { useDesktopStore } from "@/store/desktop";
import { DockGlyph } from "@/components/desktop/DockIcons";
import { ProductIcon } from "@/components/icons";

type Section = "flagships" | "experiments" | "archive" | "notes" | "resume";
type ViewMode = "grid" | "list";

const SIDEBAR: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "flagships", label: "Flagships", icon: FolderOpen },
  { id: "experiments", label: "Experiments", icon: FlaskConical },
  { id: "archive", label: "Archive", icon: ArchiveIcon },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "resume", label: "Resume", icon: FileText },
];

export default function Finder() {
  const [section, setSection] = useState<Section>("flagships");
  const [view, setView] = useState<ViewMode>("grid");
  const openApp = useDesktopStore((s) => s.openApp);

  const openItem = (slug: string) => {
    if (section === "notes") openApp("notes", { slug });
    else if (section === "resume") openApp("resume");
    else openApp("projects", { slug });
  };

  const items =
    section === "flagships"
      ? FLAGSHIPS.map((p) => ({
          slug: p.slug,
          title: p.title,
          sub: p.tagline ?? p.status,
          glyph: "projects" as const,
        }))
      : section === "experiments"
        ? EXPERIMENTS.map((p) => ({
            slug: p.slug,
            title: p.title,
            sub: p.tagline ?? p.status,
            glyph: "projects" as const,
          }))
        : section === "archive"
          ? ARCHIVE.map((p) => ({
              slug: p.slug,
              title: p.title,
              sub: p.tagline ?? p.status,
              glyph: "projects" as const,
            }))
          : section === "notes"
            ? NOTES.map((n) => ({
                slug: n.slug,
                title: n.title,
                sub: `${n.publishedOn}${n.date ? ` · ${n.date}` : ""}`,
                glyph: "notes" as const,
              }))
            : [
                {
                  slug: "resume",
                  title: "Aryan Gahlot — Resume.pdf",
                  sub: "PDF document",
                  glyph: "resume" as const,
                },
              ];

  return (
    <div className="flex h-full min-h-0">
      {/* Sidebar */}
      <aside className="hidden w-44 shrink-0 flex-col gap-0.5 border-r border-border bg-black/[0.02] p-2 dark:bg-white/[0.03] sm:flex">
        <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
          Folders
        </div>
        {SIDEBAR.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            aria-pressed={section === s.id}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] ${
              section === s.id
                ? "bg-accent/15 font-medium text-accent"
                : "hover:bg-black/[0.05] dark:hover:bg-white/[0.07]"
            }`}
          >
            <s.icon size={14} className="shrink-0" />
            {s.label}
          </button>
        ))}
      </aside>

      {/* Main pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="finder-toolbar flex items-center justify-between border-b border-border px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className="finder-section-label text-xs font-medium text-muted">
              {SIDEBAR.find((s) => s.id === section)?.label}
            </span>
            <div className="finder-mobile-tabs flex gap-1 sm:hidden">
              {SIDEBAR.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSection(s.id)}
                  className={`rounded px-1.5 py-0.5 text-[11px] ${
                    section === s.id ? "bg-accent/15 font-semibold text-accent" : "text-muted"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-0.5" role="group" aria-label="View mode">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={`rounded p-1 ${view === "grid" ? "bg-black/10 dark:bg-white/15" : "opacity-60 hover:opacity-100"}`}
              onClick={() => setView("grid")}
            >
              <LayoutGrid size={14} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              className={`rounded p-1 ${view === "list" ? "bg-black/10 dark:bg-white/15" : "opacity-60 hover:opacity-100"}`}
              onClick={() => setView("list")}
            >
              <List size={14} />
            </button>
          </div>
        </div>

        <div
          className={
            view === "grid"
              ? "grid flex-1 grid-cols-[repeat(auto-fill,minmax(115px,1fr))] content-start gap-2 overflow-auto p-3"
              : "flex-1 divide-y divide-border overflow-auto"
          }
          role="list"
        >
          {items.map((item) =>
            view === "grid" ? (
              <button
                key={item.slug}
                type="button"
                role="listitem"
                onDoubleClick={() => openItem(item.slug)}
                onClick={() => openItem(item.slug)}
                className="flex flex-col items-center gap-1.5 rounded-lg p-2 text-center hover:bg-black/[0.05] dark:hover:bg-white/[0.07]"
              >
                {item.slug === "neaural" || item.slug === "prodwic" || item.slug === "revolut-india-teardown" ? (
                  <ProductIcon slug={item.slug} size="lg" />
                ) : (
                  <div className="h-12 w-12 overflow-hidden rounded-xl shadow-sm">
                    <DockGlyph app={item.glyph} />
                  </div>
                )}
                <span className="line-clamp-2 text-xs font-medium leading-tight">{item.title}</span>
                <span className="line-clamp-1 text-[10px] text-muted">{item.sub}</span>
              </button>
            ) : (
              <button
                key={item.slug}
                type="button"
                role="listitem"
                onClick={() => openItem(item.slug)}
                onDoubleClick={() => openItem(item.slug)}
                className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
              >
                {item.slug === "neaural" || item.slug === "prodwic" || item.slug === "revolut-india-teardown" ? (
                  <ProductIcon slug={item.slug} size="sm" />
                ) : (
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg shadow-sm">
                    <DockGlyph app={item.glyph} />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{item.title}</div>
                  <div className="truncate text-xs text-muted">{item.sub}</div>
                </div>
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
