"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, GraduationCap, ChevronDown } from "lucide-react";
import { GithubIcon, XIcon, MediumIcon } from "@/components/icons";
import { LINKS, PROFILE, EXPERIENCE, EDUCATION } from "@/data/links";
import { SKILL_GROUPS, FULL_STACK_GROUPS } from "@/data/skills";

export default function About() {
  const [showFullStack, setShowFullStack] = useState(false);

  return (
    <div className="mx-auto max-w-lg p-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Image
          src="/avatar.webp"
          alt={`Portrait of ${PROFILE.name}`}
          width={84}
          height={84}
          priority
          className="h-[84px] w-[84px] shrink-0 rounded-2xl object-cover shadow-[0_8px_24px_rgba(0,0,0,0.2)] ring-1 ring-black/10 dark:ring-white/15"
        />
        <div className="min-w-0 pt-0.5">
          <h2 className="type-headline text-[22px]">{PROFILE.name}</h2>
          <p className="mt-1 text-sm font-medium text-muted">{PROFILE.title}</p>
          <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11.5px] font-medium text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.status}
          </span>
        </div>
      </div>

      <p className="type-body mt-4">{PROFILE.bio}</p>

      {/* Experience */}
      <div className="mt-6">
        <div className="type-eyebrow text-muted">Experience</div>
        <ol className="relative ml-1 mt-3 space-y-4 border-l border-border pl-4">
          {EXPERIENCE.map((e) => (
            <li key={`${e.role}-${e.org}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-[21px] top-[7px] h-2 w-2 rounded-full bg-accent shadow-[0_0_0_3px_var(--surface)]"
              />
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[14px]">
                  <span className="font-semibold">{e.role}</span>
                  <span className="text-muted"> — {e.org}</span>
                </span>
                {e.period && (
                  <span className="shrink-0 text-[11px] tabular-nums text-muted">
                    {e.period}
                  </span>
                )}
              </div>
              {(e.businessProblem || e.goal || e.whatIDid || e.result) && (
                <div className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-muted">
                  {e.businessProblem && (
                    <p>
                      <span className="font-semibold text-text">Problem: </span>
                      {e.businessProblem}
                    </p>
                  )}
                  {e.goal && (
                    <p>
                      <span className="font-semibold text-text">Goal: </span>
                      {e.goal}
                    </p>
                  )}
                  {e.whatIDid && (
                    <p>
                      <span className="font-semibold text-text">What I did: </span>
                      {e.whatIDid}
                    </p>
                  )}
                  {e.result && (
                    <p>
                      <span className="font-semibold text-text">Result: </span>
                      {e.result}
                    </p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-3.5 flex items-start gap-2 text-[12.5px] text-muted">
          <GraduationCap size={14} className="mt-0.5 shrink-0" />
          {EDUCATION}
        </p>
      </div>

      {/* Skills */}
      <div className="mt-6">
        <div className="type-eyebrow text-muted">Skills</div>
        <div className="mt-3 space-y-2.5">
          {SKILL_GROUPS.map((g) => (
            <div key={g.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
              <span className="w-[8.5rem] shrink-0 text-[13px] font-semibold">
                {g.label}
              </span>
              <span className="flex flex-wrap gap-1">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-[11.5px] font-medium dark:bg-white/10"
                  >
                    {s}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        {/* Collapsed Full stack */}
        <div className="mt-3">
          <button
            type="button"
            aria-expanded={showFullStack}
            onClick={() => setShowFullStack((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-text"
          >
            <ChevronDown
              size={14}
              className={`transition-transform ${showFullStack ? "rotate-180" : ""}`}
            />
            Full stack
          </button>
          {showFullStack && (
            <div className="mt-2.5 space-y-2 rounded-xl border border-border p-3">
              {FULL_STACK_GROUPS.map((g) => (
                <div key={g.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="w-[7.5rem] shrink-0 text-xs font-semibold text-muted">
                    {g.label}
                  </span>
                  <span className="flex flex-wrap gap-1">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] dark:bg-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Links */}
      <div className="mt-6">
        <div className="type-eyebrow text-muted">Links</div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            <GithubIcon size={15} /> GitHub
          </a>
          <a
            href={LINKS.x}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            <XIcon size={14} /> X
          </a>
          <a
            href={LINKS.medium}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            <MediumIcon size={14} /> Medium
          </a>
          <a
            href={`mailto:${LINKS.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[13px] font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            <Mail size={15} /> Email
          </a>
        </div>
      </div>
    </div>
  );
}
