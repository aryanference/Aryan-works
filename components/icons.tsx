"use client";

/** Simple inline brand glyphs for outbound links (original renderings). */

export function GithubIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function XIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12.6 1h2.45l-5.36 6.14L16 15h-4.94l-3.87-5.06L2.86 15H.4l5.73-6.56L0 1h5.06l3.5 4.63L12.6 1zm-.86 12.6h1.36L4.32 2.33H2.86l8.88 11.27z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
    </svg>
  );
}

/** Medium logomark — an "M" of columns. */
export function MediumIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M2.4 18.2h3.1c.3 0 .5-.2.5-.5V9.1c0-.3-.2-.5-.5-.5H2.4c-.3 0-.5.2-.5.5v8.6c0 .3.2.5.5.5zm4.8 0h3.1c.3 0 .5-.2.5-.5V5.6c0-.3-.2-.5-.5-.5H7.2c-.3 0-.5.2-.5.5v12.1c0 .3.2.5.5.5zm4.9 0h3.1c.3 0 .5-.2.5-.5v-6.9c0-.3-.2-.5-.5-.5h-3.1c-.3 0-.5.2-.5.5v6.9c0 .3.2.5.5.5zm4.8 0h3.1c.3 0 .5-.2.5-.5V3.3c0-.3-.2-.5-.5-.5h-3.1c-.3 0-.5.2-.5.5v14.4c0 .3.2.5.5.5z" />
    </svg>
  );
}

/** YouTube play tile. */
export function YoutubeIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000" />
      <path d="M10 8.5v7l6-3.5-6-3.5z" fill="#fff" />
    </svg>
  );
}

/**
 * Tactile 3D brand tiles inspired by opensourceui.in's ThreeDIconButton bevel
 * combined with Neaural's and Prodwic's real app marks.
 */
export function ProductIcon({
  slug,
  size = "md",
}: {
  slug: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim =
    size === "lg"
      ? "h-14 w-14 rounded-2xl"
      : size === "sm"
        ? "h-9 w-9 rounded-[10px]"
        : "h-10 w-10 rounded-[11px]";

  const bevelDark =
    "shadow-[0_1px_1px_rgba(0,0,0,0.4),0_4px_8px_rgba(0,0,0,0.32),0_10px_20px_rgba(0,0,0,0.22),inset_0_1px_1.5px_rgba(255,255,255,0.22),inset_0_-3px_5px_rgba(0,0,0,0.55)]";

  if (slug === "neaural") {
    return (
      <div
        className={`relative shrink-0 overflow-hidden bg-gradient-to-b from-[#1a1b22] via-[#101116] to-[#08080b] ring-1 ring-white/15 ${dim} ${bevelDark}`}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="neaural-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="1" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" fill="url(#neaural-sheen)" />
          <rect x="7" y="8" width="18" height="3" rx="1.5" fill="#f4f4f2" />
          <rect x="7" y="14.5" width="12.5" height="3" rx="1.5" fill="#9ca0a8" />
          <rect x="7" y="21" width="18" height="3" rx="1.5" fill="#f59e0b" />
        </svg>
      </div>
    );
  }

  if (slug === "prodwic") {
    return (
      <div
        className={`relative shrink-0 overflow-hidden bg-gradient-to-b from-[#17181d] via-[#0c0d10] to-[#050507] ring-1 ring-white/15 ${dim} ${bevelDark}`}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="prodwic-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="1" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" fill="url(#prodwic-sheen)" />
          <path
            d="M15.5 4h-1a8 8 0 0 0-8 8v16h1a8 8 0 0 0 8-8V4Z"
            fill="#ffffff"
          />
          <path
            d="M16.5 4h9v5.2a8 8 0 0 1-8 8h-1V4Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    );
  }

  if (slug === "revolut-india-teardown") {
    const bevelLight =
      "shadow-[0_1px_1px_rgba(0,0,0,0.22),0_4px_8px_rgba(0,0,0,0.2),0_10px_20px_rgba(0,0,0,0.16),inset_0_1px_1.5px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(0,0,0,0.12)]";
    return (
      <div
        className={`relative shrink-0 overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f4f4f6] to-[#e5e7ec] ring-1 ring-black/15 ${dim} ${bevelLight}`}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="revolut-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" fill="url(#revolut-sheen)" />
          {/* Revolut-style geometric R symbol with split left stem */}
          <rect x="7.8" y="13.4" width="3.8" height="11.6" fill="#0b0c0e" />
          <path
            d="M7.8 7h9.8c3.6 0 6.1 2.2 6.1 5.4 0 2.5-1.5 4.4-4 5.1L24.4 25h-4.4l-4.3-7.1h-2.3v-3.3h3.9c1.6 0 2.6-.8 2.6-2.2s-1-2.1-2.6-2.1H7.8V7z"
            fill="#0b0c0e"
          />
        </svg>
      </div>
    );
  }

  if (slug === "failed-payment-recovery") {
    return (
      <div
        className={`relative shrink-0 overflow-hidden bg-gradient-to-b from-[#2563eb] via-[#1d4ed8] to-[#172554] ring-1 ring-blue-300/25 ${dim} ${bevelDark}`}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="recovery-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="1" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" fill="url(#recovery-sheen)" />
          <path
            d="M16 6.5L23.5 9.6v6.1c0 4.6-3.1 8.6-7.5 9.8-4.4-1.2-7.5-5.2-7.5-9.8V9.6L16 6.5z"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 16.2l2.3 2.3 4.8-4.9"
            stroke="#86efac"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return null;
}
