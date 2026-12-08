"use client";

/** Custom vector app marks, drawn for this dock (no bitmap icon assets). */
export function DockGlyph({ app }: { app: string }) {
  switch (app) {
    case "finder":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--finder">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <path d="M28 8h13a7 7 0 0 1 7 7v26a7 7 0 0 1-7 7H28z" fill="#eaf7ff" />
            <path d="M17 21v6m9-6v6" fill="none" stroke="#123f70" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M14 34c4 6 10 8 15 7m0 0c6-1 11-4 14-9" fill="none" stroke="#123f70" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 8v40" stroke="#fff" strokeOpacity=".82" strokeWidth="1.4" />
            <path d="M9 17c0-5 3-8 8-8h22c5 0 8 3 8 8v3c-12 4-26 4-38 0z" fill="#fff" opacity=".2" />
          </svg>
        </span>
      );
    case "notes":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--notes">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <rect x="7" y="8" width="42" height="40" rx="9" fill="#fffdf5" />
            <path d="M7 17a9 9 0 0 1 9-9h24a9 9 0 0 1 9 9v5H7z" fill="#ffdc63" />
            <path d="M7 21h42" stroke="#e6b835" strokeOpacity=".72" />
            <path d="M14 29h28M14 35h28M14 41h19" stroke="#b9b9b2" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M10 16c0-3 2-5 5-5h26" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      );
    case "terminal":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--terminal">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <path d="M11 23l8 6-8 7" fill="none" stroke="#f4f5f7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 37h13" stroke="#f4f5f7" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M8 18c0-5 3-8 8-8h24c5 0 8 3 8 8v3c-13 4-27 4-40 0z" fill="#fff" opacity=".09" />
          </svg>
        </span>
      );
    case "resume":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--preview">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <path d="M8 28s7.2-12 20-12 20 12 20 12-7.2 12-20 12S8 28 8 28z" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="28" cy="28" r="6.5" fill="none" stroke="#fff" strokeWidth="2.8" />
            <path d="M8 18c0-5 3-8 8-8h24c5 0 8 3 8 8v3c-13 4-27 4-40 0z" fill="#fff" opacity=".17" />
          </svg>
        </span>
      );
    case "about":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--contacts">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <path d="M9 16c0-3 2-5 5-5h12l4 5h13c3 0 5 2 5 5v20c0 3-2 5-5 5H14c-3 0-5-2-5-5z" fill="#42afea" />
            <path d="M9 22c0-2 2-4 4-4h31c3 0 5 2 5 5v17c0 3-2 5-5 5H14c-3 0-5-2-5-5z" fill="#70c9f4" />
            <circle cx="28" cy="29" r="5.2" fill="#d9f1ff" />
            <path d="M18.5 40c1.1-4.4 4.4-6.8 9.5-6.8s8.4 2.4 9.5 6.8z" fill="#d9f1ff" />
            <path d="M12 24h34" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
          </svg>
        </span>
      );
    case "projects":
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--projects">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <path d="M7 18c0-3 2-5 5-5h12l4 5h16c3 0 5 2 5 5v16c0 3-2 5-5 5H12c-3 0-5-2-5-5z" fill="#329be0" />
            <path d="M7 24c0-2 2-4 4-4h34c2 0 4 2 4 4v15c0 3-2 5-5 5H12c-3 0-5-2-5-5z" fill="#70c9f4" />
            <path d="M11 24h34" stroke="#fff" strokeOpacity=".42" strokeWidth="1.4" />
          </svg>
        </span>
      );
    default:
      return (
        <span aria-hidden="true" className="dock-glyph dock-glyph--terminal">
          <svg viewBox="0 0 56 56" className="dock-glyph__art">
            <circle cx="28" cy="28" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      );
  }
}

/** Large standalone Projects folder for the desktop workspace. */
export function DesktopFolderGlyph() {
  return (
    <svg viewBox="0 0 64 56" className="desktop-folder-glyph" aria-hidden="true">
      <path d="M7 15c0-3 2.3-5 5.5-5h12c1.8 0 2.9.8 3.7 2.1l2.1 3.3c.6 1 1.7 1.6 3 1.6H51c3.1 0 5 2 5 5v4H7z" fill="#2699df" />
      <path d="M5 24c0-2 1.6-3.5 3.7-3.5h47c2.1 0 3.6 1.6 3.4 3.7l-2.7 23.3c-.2 2.3-2 3.9-4.3 3.9H12.4c-2.3 0-4.1-1.7-4.3-3.9z" fill="#55b9ed" />
      <path d="M8 27h48l-.6 6c-14.7 4-31.9 4-46.6 0z" fill="#fff" opacity=".18" />
      <path d="M11 13h12" stroke="#c6efff" strokeWidth="1.6" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}
