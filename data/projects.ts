export type ProjectCategory = "flagship" | "experiment" | "archive";

export interface FlagshipCase {
  problem?: string;
  whoHasIt?: string;
  whyExistingFallShort?: string;
  myBet?: string;
  whatsBuilt?: string;
  gtm?: string;
  /** Planned metrics — always labeled "What I'd measure", never as results. */
  whatIdMeasure?: string;
  whatsNext?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: "Live" | "In build" | "Experiment" | "Archive";
  eyebrow?: "Live" | "Now building";
  tagline?: string;
  problemOneLiner?: string;
  description?: string;
  tech: string[];
  liveUrl?: string;
  /** Set only when the repository is public. */
  repoUrl?: string;
  demoVideoUrl?: string;
  caseStudy?: FlagshipCase;
}

export const FLAGSHIPS: Project[] = [
  {
    slug: "neaural",
    title: "Neaural",
    category: "flagship",
    status: "Live",
    eyebrow: "Live",
    tagline: "AI support agent with passage-level receipts and zero-credit handoffs.",
    problemOneLiner: "Support teams can't trust AI answers they can't trace.",
    description:
      "An AI support agent built from a company's website and files. It cites the exact passage behind each answer and hands off when the docs don't cover the question.",
    tech: ["Next.js", "TypeScript", "pgvector", "RAG", "Slack"],
    liveUrl: "https://neaural.vercel.app",
    // TODO(aryan): Add public GitHub repo URL if Neaural is public.
    repoUrl: undefined,
    demoVideoUrl: "https://neaural.vercel.app/demo/neaural-launch-demo.mp4",
    caseStudy: {
      problem:
        "Support teams can't trust AI answers they can't trace. When a bot hallucinates a warranty or refund policy without showing its source, agents end up double-checking every reply anyway.",
      whoHasIt:
        "Small SaaS and product teams that have help docs but no dedicated support team.",
      whyExistingFallShort:
        "Most chat widgets act like black boxes that guess when docs are silent and burn usage credits on unhelpful fallback replies, while surprise auto-recharges punish traffic spikes.",
      myBet:
        "Treat citations as verifiable receipts on every reply, charge zero credits whenever an uncovered question triggers a handoff, and enforce a hard monthly cap with no auto-recharge.",
      whatsBuilt:
        "Live at neaural.vercel.app: website crawler and file ingestion (PDF, DOCX, Markdown) into 1,000-character pgvector chunks, keyword fallback on Free with hybrid semantic search + gpt-4o-mini when keyed, inline passage receipts, unanswered-question analytics, one-script website embed, and Slack slash-command webhook.",
      gtm:
        "Self-serve PLG wedge: free tier with 100 replies/month and no card required, expanding into $15 Starter, $39 Growth, and $99 Scale plans, distributed through a one-script site embed and Slack integration.",
      // TODO(aryan): Add real usage numbers when ready; keep planned metrics labeled as "What I'd measure".
      whatIdMeasure:
        "Share of questions answered with a citation, handoff rate, time to first cited answer, and free-to-paid conversion.",
      whatsNext:
        "Turn unanswered-question analytics into guided doc gap alerts so teams fix missing help pages directly from their handoff log.",
    },
  },
  {
    slug: "prodwic",
    title: "Prodwic",
    category: "flagship",
    status: "In build",
    eyebrow: "Now building",
    tagline: "Turns a rough product idea into a clear PRD and roadmap.",
    problemOneLiner:
      "Early teams start building before the problem, user and success metric are written down.",
    description: "Turns a rough product idea into a clear PRD and roadmap.",
    tech: [],
    // TODO(aryan): Add public GitHub repo URL and what's built once ready.
    repoUrl: undefined,
    caseStudy: {
      problem:
        "Early teams start building before the problem, user and success metric are written down.",
      whoHasIt: "Founders and first-time PMs.",
      whyExistingFallShort: undefined,
      myBet:
        "Asking the right questions before drafting produces a more useful PRD.",
      whatsBuilt: undefined,
      gtm: "Start with student builders and early founders through free PRD templates and community posts.",
      whatIdMeasure:
        "PRDs completed, share edited and exported, and weekly return rate.",
      whatsNext: "Test with a first group of builders.",
    },
  },
  {
    slug: "revolut-india-teardown",
    title: "Revolut India Teardown",
    category: "flagship",
    status: "Live",
    eyebrow: "Live",
    tagline:
      "Outside-in growth teardown comparing Revolut Global vs. India Beta across 1,863 public reviews & RBI PPI rules.",
    problemOneLiner:
      "India-beta 1–2★ reviews cite KYC 2× more than Global (+19.2pp, p<0.001).",
    description:
      "Independent product growth teardown analyzing 1,863 cleaned app-store reviews, a 10% manual theme audit (76.9% agreement), RBI PPI constraints, 8-stage funnel drop-off scoring, and a persistent KYC-status A/B experiment.",
    tech: ["Python", "Statsmodels", "Funnel Scoring", "RBI PPI", "A/B Sizing"],
    liveUrl: "/revolut-teardown/index.html",
    caseStudy: {
      problem:
        "Revolut aims for 20M India customers by 2030 starting from a 350k+ waitlist, yet early India-beta 1–2★ reviews cite KYC/verification at 38.6% (66/171) vs. 19.4% (82/423) globally (+19.2pp; non-overlapping 95% Wilson CI, p<0.001) alongside India-localisation friction (19.9% vs. 0.2%).",
      whoHasIt:
        "Waitlisted and newly onboarded Revolut India (Beta) users navigating PAN/Aadhaar, DigiLocker, Video-KYC, and UPI expectations under RBI PPI caps.",
      whyExistingFallShort:
        "Users hit opaque KYC rejection/pending states without clear reason codes or recovery paths, while comparing the wallet against UPI-first incumbents (PhonePe, Google Pay, CRED).",
      myBet:
        "Prioritize a persistent KYC-status & recovery experience for users pending >24h—surfacing stage progress, mismatch reason codes, and one-tap DigiLocker/V-CIP retry—rather than launching new features.",
      whatsBuilt:
        "Reproducible Python pipeline (52/52 automated validation checks passed), 12-theme codebook + 10% manual adjudication (143/186 exact agreement), 8-stage drop-off model (KYC submitted leads at 0.765), live Excel workbook (172 formulas), 8-page PDF report, and interactive web case study.",
      gtm:
        "Targeted onboarding recovery flow for pending KYC cohorts, anchored around Weekly Active Paying Customers as the North Star metric.",
      whatIdMeasure:
        "In the proposed 50/50 experiment (3,130 users total under explicitly labeled assumptions: 50% 7-day baseline, +5pp MDE, α=0.05, 80% power): 7-day KYC approval rate, Weekly Active Paying Customers, support contact rate, and RBI V-CIP / fraud guardrails.",
      whatsNext:
        "Interactive 6-chart explorer, 8-page inline report viewer, sensitivity sliders, and downloadable PDF + XLSX are live at /revolut-teardown.",
    },
  },
];

export const EXPERIMENTS: Project[] = [
  {
    slug: "secorai",
    title: "SecorAi",
    category: "experiment",
    status: "Experiment",
    tagline: "Self-hosted safety and governance control layer for AI agents.",
    description:
      "Explored real-time scope enforcement, containment, and tamper-evident hash-chained evidence for production AI agents running inside a team's own environment, including a Go/Rust enforcement gateway and independent kill switch.",
    tech: ["Go", "Rust", "AI Agents", "Policy Enforcement"],
  },
  {
    slug: "evolving-deeper-llm-thinking",
    title: "Evolving Deeper LLM Thinking",
    category: "experiment",
    status: "Experiment",
    tagline: "Evolutionary inference-scaling framework over reasoning traces.",
    description:
      "An implementation study testing how much deeper LLM reasoning is a search problem over inference trajectories: generating, scoring, and evolving candidate reasoning traces across rounds without retraining.",
    tech: ["Python", "LLMs", "Evolutionary Search", "Inference"],
    repoUrl: "https://github.com/aryanference/Evolving-Deeper-LLM-Thinking-impl",
  },
];

export const ARCHIVE: Project[] = [
  {
    slug: "heisenberg",
    title: "Heisenberg",
    category: "archive",
    status: "Archive",
    tagline: "Autonomous financial research agent",
    description:
      "An autonomous agent that plans market investigations, cross-checks financial data, and composes structured research briefs using typed LLM agent tooling.",
    tech: ["TypeScript", "LLM Agents", "Finance"],
    repoUrl: "https://github.com/aryanference/Heisenberg-",
  },
  {
    slug: "brain-tumor-detection",
    title: "Brain Tumor Detection",
    category: "archive",
    status: "Archive",
    tagline: "CNN classification on MRI scans",
    description:
      "Convolutional neural network pipeline classifying brain MRI scans from data preparation and augmentation through training and evaluation.",
    tech: ["Python", "CNNs", "Deep Learning"],
    repoUrl: "https://github.com/usergotnewexp/brain-tumor-res",
  },
  {
    slug: "bayesian-modeling",
    title: "Bayesian Modeling",
    category: "archive",
    status: "Archive",
    tagline: "Probabilistic modeling and inference",
    description:
      "Specifying priors, fitting posterior distributions, and quantifying uncertainty in model parameters and predictions.",
    tech: ["Python", "Bayesian Methods", "Statistics"],
    repoUrl: "https://github.com/usergotnewexp/Bayesian-Model-re",
  },
  {
    slug: "pyspark-pipeline",
    title: "PySpark Data Pipeline",
    category: "archive",
    status: "Archive",
    tagline: "Distributed ETL and feature engineering",
    description:
      "PySpark data pipeline covering distributed ingestion, transformation, and reproducible feature engineering jobs.",
    tech: ["PySpark", "ETL", "Distributed Compute"],
    repoUrl: "https://github.com/usergotnewexp/Pyspark-pipeline-implementation",
  },
];

export const PROJECTS: Project[] = [...FLAGSHIPS, ...EXPERIMENTS, ...ARCHIVE];

export function getProject(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug);
}
