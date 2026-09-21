import { Mail } from "lucide-react";
import Badge from "@/ui/Badge";
import Button from "@/ui/Button";
import FadeIn from "@/ui/FadeIn";
import Eyebrow from "@/ui/Eyebrow";
import { profile, profileTimeline, profileTags } from "@/lib/data";

export default function MidCTA() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <FadeIn>
          <Eyebrow>Ready to start</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Ready from day one.
            <span className="block text-muted">Onboard me Monday — I&apos;ll have pipeline by Friday.</span>
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href={profile.calendly} external={profile.calendly.startsWith("http")}>
              <Mail size={15} /> Let's Talk
            </Button>
          </div>
        </FadeIn>

        {/* CRM profile screenshot-style panel */}
        <FadeIn delay={0.14} y={32}>
          <div className="mx-auto mt-16 max-w-4xl overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[0_24px_80px_rgba(17,17,17,0.08)]">
            <div className="flex items-center gap-2 border-b border-line bg-surface px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#dde2e8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#dde2e8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#dde2e8]" />
              <span className="ml-3 rounded bg-white px-3 py-1 font-mono text-[11px] text-muted">
                crm.example/profiles/aryan-gahlot
              </span>
            </div>
            <div className="grid md:grid-cols-3">
              <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Contact</p>
                <p className="mt-3 text-[15px] font-semibold">{profile.name}</p>
                <p className="mt-1 text-[13px] text-muted">{profile.role}</p>
                <p className="mt-4 break-all text-[13px] text-accent">{profile.email}</p>
                <p className="mt-1 text-[13px] text-muted">{profile.location}</p>
                <div className="mt-4"><Badge tone="blue">Stage: {profile.stage}</Badge></div>
              </div>
              <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Activity timeline</p>
                <ul className="mt-4 space-y-4">
                  {profileTimeline.map((t) => (
                    <li key={t.when} className="relative border-l-2 border-accent/50 pl-4">
                      <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                      <p className="font-mono text-[11px] text-accent">{t.when}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-ink/80">{t.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Tags</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profileTags.map((tag) => (
                    <Badge key={tag} tone="gray">{tag}</Badge>
                  ))}
                </div>
                <p className="mt-6 rounded-lg border border-line bg-surface p-3 text-[12px] leading-relaxed text-muted">
                  References available on request. Deal owner responds within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
