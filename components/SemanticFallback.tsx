import { FLAGSHIPS, EXPERIMENTS, ARCHIVE } from "@/data/projects";
import { NOTES } from "@/data/posts";
import { SKILL_GROUPS, FULL_STACK_GROUPS, EXPLORING } from "@/data/skills";
import { LINKS, PROFILE, EXPERIENCE, EDUCATION } from "@/data/links";

/**
 * Server-rendered, semantic copy of the portfolio:
 * - an sr-only block for crawlers and screen readers (the desktop UI is
 *   client-rendered, so this carries the full content in the DOM), and
 * - a <noscript> block that becomes visible without JS.
 */
function Content() {
  return (
    <main>
      <h1>
        {PROFILE.name} — {PROFILE.title}
      </h1>
      <p>{PROFILE.bio}</p>
      <p>{PROFILE.status}</p>

      <section aria-label="Flagship projects">
        <h2>Flagship Projects</h2>
        {FLAGSHIPS.map((p) => (
          <article key={p.slug}>
            <h3>
              {p.liveUrl ? <a href={p.liveUrl}>{p.title}</a> : p.title} ({p.status})
            </h3>
            {p.description && <p>{p.description}</p>}
            {p.caseStudy?.problem && (
              <p>
                <strong>Problem:</strong> {p.caseStudy.problem}
              </p>
            )}
            {p.caseStudy?.whoHasIt && (
              <p>
                <strong>Who has it:</strong> {p.caseStudy.whoHasIt}
              </p>
            )}
            {p.caseStudy?.whyExistingFallShort && (
              <p>
                <strong>Why existing options fall short:</strong>{" "}
                {p.caseStudy.whyExistingFallShort}
              </p>
            )}
            {p.caseStudy?.myBet && (
              <p>
                <strong>My bet:</strong> {p.caseStudy.myBet}
              </p>
            )}
            {p.caseStudy?.whatsBuilt && (
              <p>
                <strong>What&apos;s built:</strong> {p.caseStudy.whatsBuilt}
              </p>
            )}
            {p.caseStudy?.gtm && (
              <p>
                <strong>How it would reach users (GTM):</strong> {p.caseStudy.gtm}
              </p>
            )}
            {p.caseStudy?.whatIdMeasure && (
              <p>
                <strong>What I&apos;d measure:</strong> {p.caseStudy.whatIdMeasure}
              </p>
            )}
            {p.caseStudy?.whatsNext && (
              <p>
                <strong>What&apos;s next:</strong> {p.caseStudy.whatsNext}
              </p>
            )}
          </article>
        ))}
      </section>

      <section aria-label="Experiments">
        <h2>Experiments</h2>
        <ul>
          {EXPERIMENTS.map((p) => (
            <li key={p.slug}>
              {p.repoUrl ? <a href={p.repoUrl}>{p.title}</a> : p.title}
              {p.tagline ? ` — ${p.tagline}` : ""}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Archive">
        <h2>Archive</h2>
        <ul>
          {ARCHIVE.map((p) => (
            <li key={p.slug}>
              {p.repoUrl ? <a href={p.repoUrl}>{p.title}</a> : p.title}
              {p.tagline ? ` — ${p.tagline}` : ""}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Notes">
        <h2>Notes</h2>
        <ul>
          {NOTES.map((n) => (
            <li key={n.slug}>
              <a href={n.url}>{n.title}</a> — {n.publishedOn}
              {n.date ? `, ${n.date}` : ""}. {n.excerpt}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Skills">
        <h2>Skills</h2>
        {SKILL_GROUPS.map((g) => (
          <p key={g.label}>
            <strong>{g.label}:</strong> {g.items.join(", ")}
          </p>
        ))}
        <p>
          <strong>Full stack:</strong>{" "}
          {FULL_STACK_GROUPS.flatMap((g) => g.items).join(", ")}
        </p>
        <p>
          <strong>Currently exploring:</strong> {EXPLORING.join(", ")}
        </p>
      </section>

      <section aria-label="Experience and education">
        <h2>Experience &amp; Education</h2>
        <ul>
          {EXPERIENCE.map((e) => (
            <li key={`${e.role}-${e.org}`}>
              <strong>{e.role}</strong> — {e.org}
              {e.period ? ` (${e.period})` : ""}
              {e.businessProblem ? ` · Problem: ${e.businessProblem}` : ""}
              {e.goal ? ` · Goal: ${e.goal}` : ""}
              {e.whatIDid ? ` · What I did: ${e.whatIDid}` : ""}
              {e.result ? ` · Result: ${e.result}` : ""}
            </li>
          ))}
        </ul>
        <p>{EDUCATION}</p>
      </section>

      <section aria-label="Contact">
        <h2>Contact</h2>
        <ul>
          <li>
            Email: <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </li>
          <li>
            GitHub: <a href={LINKS.github}>{LINKS.github}</a>
          </li>
          <li>
            X: <a href={LINKS.x}>{LINKS.xHandle}</a>
          </li>
          <li>
            Medium: <a href={LINKS.medium}>@{LINKS.mediumHandle}</a>
          </li>
          <li>
            Resume: <a href={LINKS.resume}>PDF</a>
          </li>
        </ul>
      </section>
    </main>
  );
}

export default function SemanticFallback() {
  return (
    <>
      <div className="sr-only">
        <Content />
      </div>
      <noscript>
        <div
          className="fixed inset-0 z-[2000] overflow-auto bg-white p-6 text-black"
          style={{ clip: "auto", width: "auto", height: "auto" }}
        >
          <p className="mb-4 border-b border-black/10 pb-2 text-sm text-black/60">
            JavaScript is disabled — showing the full portfolio content below.
          </p>
          <Content />
        </div>
      </noscript>
    </>
  );
}
