"use client";

import { useState } from "react";
import { NOTES, type NoteEntry } from "@/data/posts";
import { ExternalLink, ChevronLeft, Copy, Check } from "lucide-react";
import { XIcon, LinkedinIcon } from "@/components/icons";

export default function Notes({ payload }: { payload?: Record<string, unknown> }) {
  const slugParam = typeof payload?.slug === "string" ? payload.slug : undefined;
  const initial = NOTES.find((n) => n.slug === slugParam) ?? NOTES[0];
  const [selected, setSelected] = useState<NoteEntry>(initial);
  const [showListMobile, setShowListMobile] = useState(false);
  const [copied, setCopied] = useState(false);

  const pick = (n: NoteEntry) => {
    setSelected(n);
    setShowListMobile(false);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selected.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS or restricted context
    }
  };

  const xShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(selected.title)}&url=${encodeURIComponent(selected.url)}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(selected.url)}`;

  return (
    <div className="flex h-full min-h-0">
      {/* Left pane — note list */}
      <aside
        aria-label="Notes list"
        className={`w-full shrink-0 flex-col border-r border-border sm:flex sm:w-64 ${
          showListMobile ? "flex" : "hidden sm:flex"
        }`}
      >
        <div className="border-b border-border px-3 py-2 text-xs font-semibold text-muted">
          {NOTES.length} {NOTES.length === 1 ? "Note" : "Notes"}
        </div>
        <div className="flex-1 overflow-auto" role="listbox" aria-label="Notes">
          {NOTES.map((n) => (
            <button
              key={n.slug}
              type="button"
              role="option"
              aria-selected={selected.slug === n.slug}
              onClick={() => pick(n)}
              className={`block w-full border-b border-border px-3 py-3 text-left ${
                selected.slug === n.slug
                  ? "bg-accent/10"
                  : "hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
              }`}
            >
              <div className="line-clamp-2 text-sm font-semibold leading-snug">
                {n.title}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                {n.date && <span>{n.date}</span>}
                {n.date && <span aria-hidden>·</span>}
                <span>{n.publishedOn}</span>
                {n.readTime && (
                  <>
                    <span aria-hidden>·</span>
                    <span>{n.readTime}</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Right pane — article preview + share actions */}
      <article
        className={`min-w-0 flex-1 overflow-auto p-6 ${showListMobile ? "hidden" : "block"}`}
      >
        <button
          type="button"
          className="mb-3 inline-flex items-center gap-1 text-sm text-accent hover:underline sm:hidden"
          onClick={() => setShowListMobile(true)}
        >
          <ChevronLeft size={14} /> All notes
        </button>

        <div className="type-eyebrow text-muted">
          {selected.publishedOn}
          {selected.date ? ` · ${selected.date}` : ""}
          {selected.readTime ? ` · ${selected.readTime}` : ""}
        </div>

        <h2 className="type-headline mt-2 text-2xl">{selected.title}</h2>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {selected.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[11px] font-medium dark:bg-white/10"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-y border-border py-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10"
          >
            {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
            {copied ? "Copied" : "Copy link"}
          </button>
          <a
            href={xShareUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10"
          >
            <XIcon size={12} /> X
          </a>
          <a
            href={linkedinShareUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10"
          >
            <LinkedinIcon size={12} /> LinkedIn
          </a>
          <a
            href={selected.url}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#14171f] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 dark:bg-white dark:text-[#111318]"
          >
            Read full note <ExternalLink size={12} />
          </a>
        </div>

        <div className="type-body mt-5 space-y-4">
          {selected.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
