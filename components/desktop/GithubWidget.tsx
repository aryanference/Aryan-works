"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { LINKS } from "@/data/links";
import type { GithubSnapshot } from "@/lib/github";
import { formatDistanceToNow } from "@/lib/timeago";

const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#DA5B0B",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  Shell: "#89e051",
  Dart: "#00B4AB",
  Vue: "#41b883",
};

function languageColor(language: string | null) {
  if (!language) return "#8b949e";
  return LANG_COLOR[language] ?? "#8b949e";
}

function PushedAgo({ iso }: { iso: string }) {
  const [label, setLabel] = useState("");
  useEffect(() => {
    setLabel(formatDistanceToNow(new Date(iso)));
  }, [iso]);
  return <span className="shrink-0 tabular-nums text-white/55">{label}</span>;
}

export default function GithubWidget({ github, mobile = false }: { github: GithubSnapshot | null; mobile?: boolean }) {
  const href = github?.htmlUrl ?? LINKS.github;
  const login = github?.login ?? "aryanference";

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${github?.name ?? "Aryan Gahlot"} on GitHub`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.42 }}
      className={mobile ? "mobile-github-widget pointer-events-auto block w-full" : "pointer-events-auto absolute bottom-[21.5rem] right-4 hidden w-[228px] lg:block"}
    >
      <div className="dock-glass overflow-hidden rounded-2xl p-2">
        <div className="relative overflow-hidden rounded-xl bg-[#0d1117] p-2.5 text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #3fb950 1px, transparent 1px), linear-gradient(to bottom, #3fb950 1px, transparent 1px)",
              backgroundSize: "14px 14px",
              maskImage: "linear-gradient(to bottom, black, transparent 72%)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent 72%)",
            }}
          />
          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                <GithubIcon size={12} />
                GitHub
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                live
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              {github?.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={github.avatarUrl}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded-full ring-1 ring-white/20"
                />
              ) : (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                  <GithubIcon size={16} />
                </span>
              )}
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold leading-tight">
                  {github?.name ?? "Aryan Gahlot"}
                </span>
                <span className="block truncate text-[11px] text-white/65">@{login}</span>
              </span>
            </div>

            {github ? (
              <div className="mt-2.5 grid grid-cols-3 gap-1 text-center">
                {(
                  [
                    ["Repos", github.publicRepos],
                    ["Followers", github.followers],
                    ["Following", github.following],
                  ] as const
                ).map(([label, value]) => (
                  <span
                    key={label}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-1 py-1"
                  >
                    <span className="block text-[12px] font-bold tabular-nums leading-none">
                      {value}
                    </span>
                    <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-wide text-white/55">
                      {label}
                    </span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2.5 text-[11.5px] font-medium leading-snug text-white/80">
                Open GitHub
              </p>
            )}

            {github && github.repos.length > 0 && (
              <ul className="mt-2 space-y-1">
                {github.repos.map((repo) => (
                  <li
                    key={repo.name}
                    className="flex items-center gap-1.5 rounded-md bg-black/25 px-1.5 py-1"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: languageColor(repo.language) }}
                    />
                    <span className="min-w-0 flex-1 truncate text-[11px] font-medium">
                      {repo.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] tabular-nums text-white/70">
                      <Star size={9} className="fill-current" />
                      {repo.stars}
                    </span>
                    <PushedAgo iso={repo.pushedAt} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.a>
  );
}
