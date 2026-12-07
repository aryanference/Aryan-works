export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Product",
    // TODO(aryan): Confirm each Product skill item.
    items: ["Discovery", "PRDs", "Prioritisation"],
  },
  {
    label: "Growth and GTM",
    // TODO(aryan): Confirm each Growth and GTM skill item.
    items: ["Positioning", "Content", "Community"],
  },
  {
    label: "Data",
    items: ["SQL", "Python", "Pandas"],
  },
  {
    label: "Build",
    items: ["TypeScript", "Python", "Go", "Rust", "LLM agents"],
  },
];

/** Collapsed under "Full stack" in the About window. */
export const FULL_STACK_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & Web",
    items: ["Next.js", "React", "Vue 3", "Tailwind CSS", "REST APIs"],
  },
  {
    label: "Backend & Infra",
    items: ["Java (Spring Boot)", ".NET 8", "Docker", "Kubernetes", "Kafka", "AWS / GCP / Azure", "CI/CD"],
  },
  {
    label: "Data & ML Systems",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "PySpark", "NumPy", "PostgreSQL & SQLite", "pgvector"],
  },
];

export const EXPLORING = [
  "Agent products",
  "Distribution for developer tools",
  "AI unit economics in India",
];
