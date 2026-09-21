"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/ui/Button";
import { profile } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-ink text-[12px] font-bold text-white">
            {profile.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[13.5px] text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <Button href={profile.resumeUrl} variant="secondary">
            Download Resume
          </Button>
          <Button href={profile.calendly} external={profile.calendly.startsWith("http")}>
            Let&apos;s Talk
          </Button>
        </div>
        <button
          className="rounded-md p-2 text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-line bg-white px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block text-sm text-muted hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Button href={profile.resumeUrl} variant="secondary" className="flex-1">
              Resume
            </Button>
            <Button href={profile.calendly} className="flex-1">
              Let&apos;s Talk
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
