"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import { GithubIcon, ProductIcon } from "@/components/icons";
import {
  FLAGSHIPS,
  EXPERIMENTS,
  ARCHIVE,
  getProject,
  type Project,
  type FlagshipCase,
} from "@/data/projects";
import { DockGlyph } from "@/components/desktop/DockIcons";

const CASE_FIELDS: { key: keyof FlagshipCase; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "whoHasIt", label: "Who has it" },
  { key: "whyExistingFallShort", label: "Why existing options fall short" },
  { key: "myBet", label: "My bet" },
  { key: "whatsBuilt", label: "What's built" },
  { key: "gtm", label: "How it would reach users (GTM)" },
  { key: "whatIdMeasure", label: "What I'd measure" },
  { key: "whatsNext", label: "What's next" },
];

function StatusBadge({ status }: { status: Project["status"] }) {
  const cls =
    status === "Live"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
      : status === "In build"
        ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
        : status === "Experiment"
          ? "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
          : "bg-black/10 text-muted dark:bg-white/10";
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${cls}`}>
      {status}
    </span>
  );
}

function DemoVideoPlayer({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border bg-[#0d0f14] text-white">
      {!loaded ? (
        <div className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center">
          <div>
            <div className="type-eyebrow text-emerald-400">49s Product Walkthrough</div>
            <div className="mt-1 text-sm font-semibold">
              {title} launch demo — indexing, cited reply, zero-credit handoff
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
          >
            <Play size={13} fill="currentColor" /> Load 49s demo
          </button>
        </div>
      ) : (
        <div>
          <video
            src={url}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="aspect-video w-full bg-black"
          />
          <div className="flex items-center justify-between border-t border-white/10 px-3 py-2 text-xs text-white/75">
            <span>Recorded walkthrough ({title})</span>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-white underline-offset-2 hover:underline"
            >
              Open MP4 <ExternalLink size={11} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      onDoubleClick={onOpen}
      className="group flex w-full items-start gap-3 rounded-xl border border-border p-4 text-left transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
    >
      {project.slug === "neaural" || project.slug === "prodwic" || project.slug === "revolut-india-teardown" || project.slug === "failed-payment-recovery" ? (
        <ProductIcon slug={project.slug} size="md" />
      ) : (
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-sm">
          <DockGlyph app="projects" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-semibold">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>
        {(project.problemOneLiner || project.tagline) && (
          <p className="mt-0.5 text-sm text-muted">
            {project.problemOneLiner ?? project.tagline}
          </p>
        )}
      </div>
    </button>
  );
}

function ProjectGroup({
  heading,
  items,
  onSelect,
}: {
  heading: string;
  items: Project[];
  onSelect: (p: Project) => void;
}) {
  return (
    <section className="space-y-2">
      <h2 className="type-eyebrow px-1 text-muted">{heading}</h2>
      <div className="space-y-2" role="list" aria-label={heading}>
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => onSelect(p)} />
        ))}
      </div>
    </section>
  );
}

export default function Projects({ payload }: { payload?: Record<string, unknown> }) {
  const slugParam = typeof payload?.slug === "string" ? payload.slug : undefined;
  const [selected, setSelected] = useState<Project | null>(() => getProject(slugParam) ?? null);

  const populatedCaseFields = selected?.caseStudy
    ? CASE_FIELDS.filter(({ key }) => Boolean(selected.caseStudy?.[key]))
    : [];

  return (
    <div className="flex h-full flex-col">
      <AnimatePresence mode="wait" initial={false}>
        {selected ? (
          <motion.div
            key={selected.slug}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.18 }}
            className="h-full overflow-auto p-6"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mb-4 inline-flex w-fit items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              <ArrowLeft size={14} /> All projects
            </button>

            <div className="flex items-start gap-4">
              {selected.slug === "neaural" || selected.slug === "prodwic" || selected.slug === "revolut-india-teardown" || selected.slug === "failed-payment-recovery" ? (
                <ProductIcon slug={selected.slug} size="lg" />
              ) : (
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow">
                  <DockGlyph app="projects" />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="type-headline text-2xl">{selected.title}</h2>
                  <StatusBadge status={selected.status} />
                </div>
                {selected.tagline && (
                  <p className="mt-1 text-sm text-muted">{selected.tagline}</p>
                )}
              </div>
            </div>

            {selected.description && (
              <p className="type-body mt-4">{selected.description}</p>
            )}

            {selected.demoVideoUrl && (
              <DemoVideoPlayer url={selected.demoVideoUrl} title={selected.title} />
            )}

            {selected.category === "flagship" && (
              <div className="mt-5 space-y-4">
                {populatedCaseFields.length > 0 ? (
                  populatedCaseFields.map(({ key, label }) => (
                    <section key={key} className="rounded-xl border border-border p-4">
                      <h3 className="type-eyebrow text-muted">{label}</h3>
                      <p className="type-body mt-1.5 text-[15px]">
                        {selected.caseStudy?.[key]}
                      </p>
                    </section>
                  ))
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-5 text-sm text-muted">
                    Currently in build — first-principles case write-up will be published here once the core workflow is ready.
                  </div>
                )}
              </div>
            )}

            {selected.tech.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {(selected.liveUrl || selected.repoUrl) && (
              <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-white bg-[#14171f] hover:opacity-90 dark:bg-white dark:text-[#111318]"
                  >
                    Try it live <ExternalLink size={14} />
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <GithubIcon size={15} /> View on GitHub
                  </a>
                )}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full space-y-6 overflow-auto p-5"
          >
            <ProjectGroup heading="Flagships" items={FLAGSHIPS} onSelect={setSelected} />
            <ProjectGroup heading="Experiments" items={EXPERIMENTS} onSelect={setSelected} />
            <ProjectGroup heading="Archive" items={ARCHIVE} onSelect={setSelected} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
