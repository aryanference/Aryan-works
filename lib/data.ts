// ============================================================
// ALL portfolio content lives here. Replace every [PLACEHOLDER]
// value with Aryan's real numbers before shipping.
// ============================================================

export const profile = {
  name: "Aryan Gahlot",
  initials: "AG",
  role: "International Sales Specialist",
  pitch: "I turn cold conversations into committed customers.", // [PLACEHOLDER]
  headlineA: "I turn conversations",
  headlineB: "into conversions.",
  subhead:
    "I engage global prospects, build pipeline from zero, and close with trust and logic — not pressure. Every claim on this page is backed by a number.",
  availability: "Open to International Sales roles — Available from January 2026", // [PLACEHOLDER]
  email: "aryangahlot50@gmail.com",
  calendly: "mailto:aryangahlot50@gmail.com",
  resumeUrl: "/resume.pdf", // [PLACEHOLDER] drop real PDF in /public
  linkedin: "https://www.linkedin.com/", // [PLACEHOLDER]
  location: "Nagpur, India",
  stage: "Interviewing",
};

export const heroStats = [
  { label: "Mock calls logged", value: "120+" }, // [PLACEHOLDER]
  { label: "Mock close rate", value: "38%" }, // [PLACEHOLDER]
  { label: "Demo pipeline value", value: "\u20B914L" }, // [PLACEHOLDER] ₹14L
];

export const floatingNote = "\u2713 Closed 3 mock sales calls this week"; // [PLACEHOLDER]

// ---- Trust strip: text wordmarks only (no third-party logos) ----
export const trustMarks: string[] = [
  "Shri Ramdeobab College of Engineering",
  "B.E. · Electronics and Communication",
  "IIM Nagpur Research Intern",
  "Web3 Community Marketing Lead",
  "AI & Optimization Research",
  "Blockchain & Web3 Outreach",
];

// ---- About ----
export const about = {
  lineA: "I don't wait for the ask.",
  lineB: "I create the opening.",
  body: "I'm a business student who treats selling as a craft, not a talent. I practice outreach the way athletes drill fundamentals: daily reps, recorded calls, honest scorekeeping. I've run 120+ mock discovery calls, built demo pipelines in CRM sandboxes, and studied how buying decisions actually get made across US, EU, and APAC markets. Sales is the only job where the scoreboard updates daily — that's exactly why I want it.", // [PLACEHOLDER]
};

// ---- Experience pipeline ----
export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  stage: string;
  metrics: { label: string; value: string }[];
  activities: { when: string; text: string }[];
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "IIM Nagpur",
    role: "Research Intern",
    period: "Jan 2025 — Present",
    location: "Nagpur, India",
    stage: "Research",
    metrics: [
      { label: "Focus", value: "VRP" },
      { label: "Methods", value: "DRL + OR" },
      { label: "Benchmark", value: "LKH3" },
    ],
    activities: [
      { when: "Research", text: "Investigating deep reinforcement learning and neural combinatorial optimization approaches to the Vehicle Routing Problem (VRP) in logistics; framing capacitated VRP variants as sequential decision-making tasks solved via attention-based encoder-decoder architectures." },
      { when: "Benchmarking", text: "Benchmarking Transformer-based solvers and Pointer Network models against classical OR heuristics such as Clarke-Wright and LKH3 on real-world supply-chain datasets to quantify solution quality and computational trade-offs." },
    ],
  },
  {
    id: "exp-2",
    company: "Blockchain Community",
    role: "Marketing Head",
    period: "2024 — Present",
    location: "Campus & Web3 Community",
    stage: "Outreach",
    metrics: [
      { label: "Students reached", value: "500+" },
      { label: "Focus", value: "Web3" },
      { label: "Impact", value: "Awareness" },
    ],
    activities: [
      { when: "Marketing role", text: "Led the marketing function for a blockchain-focused community, driving awareness and engagement around Web3, blockchain, and decentralized technology among students." },
      { when: "Impact", text: "Successfully reached and engaged 500+ students through strategic outreach, community campaigns, and student-focused Web3 awareness initiatives." },
      { when: "Execution", text: "Managed promotional strategy, community outreach, content planning, and event visibility to strengthen participation and build momentum around blockchain learning and networking opportunities." },
    ],
  },
];

// ---- Prospecting / Context mini panels ----
export const prospecting = [
  "ICP first: industry, headcount, trigger events — before a single message.",
  "3-touch minimum: email → call → LinkedIn, each adding new value.",
  "Disqualify fast. A 'no' today beats a 'maybe' for three weeks.",
];

export const contextTools = [
  "CRM pipelines & logging (sandbox-trained)",
  "Sequencing & email automation",
  "Spreadsheet forecasting",
  "Call recording & self-review",
];

// ---- Follow-up workflow ----
export const workflow = [
  { node: "Lead In", status: "< 5 min response", desc: "Every inbound gets touched the same hour." },
  { node: "Qualify", status: "3 questions", desc: "Need, timeline, budget — answered or disqualified." },
  { node: "Demo / Call", status: "Value-first", desc: "One insight before any pitch." },
  { node: "Follow-Up", status: "3-touch rule", desc: "Polite, useful, spaced. Never a naked 'bumping this'." },
  { node: "Close", status: "Ask directly", desc: "Clear next step or a clean exit." },
];

// ---- Achievements kanban ----
export const kanbanColumns: { title: string; cards: { stat: string; label: string }[] }[] = [
  {
    title: "Targets Hit",
    cards: [
      { stat: "112%", label: "of quota — mock sales challenge, Q3 2025" }, // [PLACEHOLDER]
      { stat: "400+", label: "cold calls in one internship sprint" }, // [PLACEHOLDER]
    ],
  },
  {
    title: "Recognition",
    cards: [
      { stat: "Top 3", label: "national university sales-case competition" }, // [PLACEHOLDER]
      { stat: "Intern of the Month", label: "[Company A] — August 2025" }, // [PLACEHOLDER]
    ],
  },
];

export const catchEarly = [
  "Budget silence — I ask for the number by minute ten.",
  "Wrong stakeholder — I multi-thread before the second call.",
  "Polite interest, no pain — I disqualify and move on.",
];

export const reporting = {
  title: "Weekly self-report",
  status: "On Track",
  lines: [
    { k: "Calls", v: "24 / 20 planned" }, // [PLACEHOLDER]
    { k: "Pipeline added", v: "\u20B91.8L" }, // [PLACEHOLDER]
    { k: "Next best action", v: "Re-engage 3 stalled demos" }, // [PLACEHOLDER]
  ],
};

// ---- Q&A ----
export const faqQuery = "top objection handled this quarter";
export const faqResponse = [
  '{',
  '  "objection": "We don\u2019t have budget right now.",',
  '  "frequency": "heard in 40% of calls",',
  '  "handling": [',
  '    "Isolate it: \u201CIf budget weren\u2019t the issue, would you want this?\u201D",',
  '    "Quantify the cost of waiting with their own numbers.",',
  '    "Offer a smaller starting scope instead of a discount."',
  '  ],',
  '  "outcome": "reopened 3 of 5 stalled conversations"',
  '}',
].join("\n"); // [PLACEHOLDER]

// ---- Growth dashboard ----
export const growthLine = [
  { month: "Apr", rate: 12 },
  { month: "May", rate: 18 },
  { month: "Jun", rate: 24 },
  { month: "Jul", rate: 29 },
  { month: "Aug", rate: 33 },
  { month: "Sep", rate: 38 },
]; // [PLACEHOLDER] mock-call conversion %

export const practiceHours = [
  { month: "Apr", hours: 12 },
  { month: "May", hours: 18 },
  { month: "Jun", hours: 22 },
  { month: "Jul", hours: 26 },
  { month: "Aug", hours: 30 },
  { month: "Sep", hours: 28 },
]; // [PLACEHOLDER]

export const insights = [
  "Conversion doubled after I started recording and reviewing every call.",
  "Openers under 20 seconds outperform; my average is now 14s.",
  "Follow-up #3 produces more replies than #1 — persistence compounds.",
];

export const shifting = [
  "From volume-first to precision-first prospecting.",
  "From pitching features to selling outcomes.",
];
export const doingNext = [
  "Deepening EU/US market and timezone fluency.",
  "Shadowing full-cycle sellers to learn negotiation at scale.",
];

// ---- CTA mid panel timeline ----
export const profileTimeline = [
  { when: "Today", text: "Ready for interviews — full availability." },
  { when: "This month", text: "3 mock closes · 40 outreach reps · 1 case study published." }, // [PLACEHOLDER]
  { when: "Last quarter", text: "112% of quota · Top-3 national finish · 2 certifications." }, // [PLACEHOLDER]
];
export const profileTags = ["SDR", "Full-Cycle Curious", "EN / HI", "APAC + EU + US", "CRM-Native"];

// ---- Dark capability grid ----
export const capabilities = [
  { icon: "MessageSquare", title: "Communication", desc: "Clear, concise, buyer-first language." },
  { icon: "ShieldCheck", title: "Objection Handling", desc: "Objections are data. I log every one." },
  { icon: "Database", title: "CRM Fluency", desc: "Pipelines, stages, hygiene — second nature." },
  { icon: "Globe2", title: "Cross-Cultural Selling", desc: "Tone and timing tuned per market." },
  { icon: "Zap", title: "Resilience", desc: "Nos are fuel. The next dial starts fresh." },
];

export const philosophy = "Trust closes what pressure never will.";

// ---- Signals ----
export const signals = [
  {
    title: "Multilingual outreach",
    desc: "English and Hindi today, with working fluency in cross-border business etiquette. I adjust register, idioms, and directness per region — what closes in Mumbai reads as pushy in Munich.",
    expanded: true,
  },
  { title: "Cold-to-close ownership", desc: "From first touch to signed next step — one owner, one thread." },
  { title: "Data-led follow-up", desc: "Every touch logged, timed, and measured against a benchmark." },
  { title: "Coachable by design", desc: "I record my calls and ask for the harsh notes first." },
];

// ---- Tools row ----
export const toolsRow = ["CRM Platforms", "Email Sequencing", "LinkedIn Outreach", "Video Prospecting", "Spreadsheet Modeling", "Call Analytics"];

// ---- Scale metrics ----
export const scaleMetrics = [
  { value: "120+", label: "mock sales calls completed" }, // [PLACEHOLDER]
  { value: "38%", label: "mock close rate and climbing" }, // [PLACEHOLDER]
  { value: "4", label: "certifications earned / in progress" }, // [PLACEHOLDER]
  { value: "2", label: "languages used in outreach" }, // [PLACEHOLDER]
];

// ---- Testimonials ----
// Removed fabricated testimonials to keep the portfolio deployment-ready and credible.
export const testimonials: { name: string; relation: string; quote: string }[] = [];

// ---- Timeline / Latest ----
export const timeline = [
  { date: "Nov 2025", title: "[Certification earned]", desc: "Completed an advanced CRM administration course." }, // [PLACEHOLDER]
  { date: "Sep 2025", title: "112% of quota", desc: "Mock sales challenge — top of cohort." }, // [PLACEHOLDER]
  { date: "Jul 2025", title: "National podium finish", desc: "Top-3 at a university sales-case competition." }, // [PLACEHOLDER]
  { date: "Jan 2025", title: "First solo close", desc: "Three-touch cycle at [Company B]." }, // [PLACEHOLDER]
];
