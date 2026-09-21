import { ExternalLink, Mail, FileText } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="mt-1 text-[13px] text-white/50">{profile.role}</p>
        </div>
        <nav aria-label="Social" className="flex items-center gap-4">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
             className="rounded-md p-2 text-white/60 transition-colors hover:text-white">
            <ExternalLink size={18} />
          </a>
          <a href={"mailto:" + profile.email} aria-label="Email"
             className="rounded-md p-2 text-white/60 transition-colors hover:text-white">
            <Mail size={18} />
          </a>
          <a href={profile.resumeUrl} aria-label="Resume PDF"
             className="rounded-md p-2 text-white/60 transition-colors hover:text-white">
            <FileText size={18} />
          </a>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-4 text-[12px] text-white/40 sm:px-8">
          © {new Date().getFullYear()} {profile.name}. Built like a pipeline — every stage earned.
        </p>
      </div>
    </footer>
  );
}
