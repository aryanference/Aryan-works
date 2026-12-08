export interface NoteEntry {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  url: string;
  publishedOn: "Medium";
  date?: string;
  readTime?: string;
  tags: string[];
}

export const NOTES: NoteEntry[] = [
  {
    slug: "success-recipe-2026",
    title: "Success recipe 2026",
    excerpt:
      "A satirical look at the startup playbook of credentials, deep-tech buzz, founder branding, and fundraising—and what gets lost when the story overtakes the product.",
    body: [
      "Success Recipe 2026 takes a satirical look at the startup playbook: assemble a credentialed, compact team, choose a hyped technical niche, and market the story as carefully as the product.",
      "It follows that playbook through founder branding, fundraising, and the chase for an exit, asking how those incentives can pull attention away from users and the work of building. Read the full piece on Medium.",
    ],
    url: "https://medium.com/@isayhey/success-recipe-2026-d8dd9eecae8c",
    publishedOn: "Medium",
    date: "Oct 2026",
    readTime: "4 min read",
    tags: ["Startups", "Founder Stories", "Deep Tech"],
  },
  {
    slug: "indias-ai-boom-account-deficit",
    title: "India's AI boom might be terrible for our account deficit",
    excerpt:
      "Every foreign AI inference call is a small dollar outflow. GPUs are only half the problem — the real question is whether India exports intelligence, or keeps renting it.",
    body: [
      "Every foreign AI inference call is a small dollar outflow. GPUs are only half the problem — the real question is whether India exports intelligence, or keeps renting it.",
      "Published on Medium — open the full piece to read the complete argument on inference unit economics, domestic compute demand, and what it means for builders in India.",
    ],
    url: "https://medium.com/@isayhey/indias-ai-boom-might-be-terrible-for-our-account-deficit-711d37daea4e",
    publishedOn: "Medium",
    date: "Oct 2026",
    readTime: "4 min read",
    tags: ["AI", "LLM Inference", "India"],
  },
];

export type Post = NoteEntry;
export const POSTS = NOTES;
