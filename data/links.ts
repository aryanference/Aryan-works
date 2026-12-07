export const LINKS = {
  github: "https://github.com/aryanference",
  x: "https://x.com/indeedlemonpie",
  xHandle: "@indeedlemonpie",
  medium: "https://medium.com/@isayhey",
  mediumHandle: "isayhey",
  email: "aryangahlot50@gmail.com",
  resume:
    "https://drive.google.com/file/d/1WK_-B1n7LUmYURGNdxpghS02xbI4plqv/view?usp=sharing",
  resumeEmbed:
    "https://drive.google.com/file/d/1WK_-B1n7LUmYURGNdxpghS02xbI4plqv/preview",
} as const;

export const PROFILE = {
  name: "Aryan Gahlot",
  title: "Product and growth, with an engineer's hands",
  roles: ["Product", "Growth & GTM", "Builder"],
  bio: "I build AI products from the problem up: who hurts, why now, what to ship first, and how it reaches them.",
  status: "Open to product, growth and GTM roles",
} as const;

export interface ExperienceItem {
  role: string;
  org: string;
  period?: string;
  /** First-principles / business framing for experience entries. */
  businessProblem?: string;
  goal?: string;
  whatIDid?: string;
  result?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Marketing Head",
    org: "BRC — Blockchain Community, RCOEM",
    period: "2024 — present",
    goal: "Grow awareness of and participation in the blockchain community at RCOEM.",
    whatIDid: "Lead marketing for the community.",
    // TODO(aryan): Confirm and fill real BRC audience size, events, sign-ups, and channels.
    result: undefined,
  },
  {
    role: "Resource Manager",
    org: "SRC",
    // TODO(aryan): Confirm and fill real SRC period, goal, actions, and measurable result if needed.
    period: undefined,
    goal: undefined,
    whatIDid: undefined,
    result: undefined,
  },
  {
    role: "Research Intern",
    org: "IIM Nagpur",
    period: "Jan 2025 — present",
    businessProblem:
      "Fleet routing costs spike when static heuristics fail to adapt to changing stop sequences and vehicle capacity constraints.",
    whatIDid:
      "Built deep reinforcement learning policies for the Vehicle Routing Problem to learn dynamic dispatch decisions.",
  },
];

export const EDUCATION =
  "B.E. Electronics and Communication Engineering, RCOEM — expected May 2027";

/**
 * Production URL used for metadata (canonical, OG, sitemap).
 * Resolution order: explicit override → Vercel production domain → default.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://aryangahlotworks.vercel.app");
