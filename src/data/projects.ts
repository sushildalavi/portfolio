/**
 * Figures are rounded from each repository's README and recorded benchmark files,
 * which also say how they were measured.
 */
export interface Project {
  title: string;
  summary: string;
  result: { value: string; label: string };
  technologies: string[];
  github: string;
  featured: boolean;
}

const repo = (name: string) => `https://github.com/sushildalavi/${name}`;

/** Listed in the order they appear on the page. */
export const projects: Project[] = [
  {
    title: "aegisfs",
    summary: "A distributed file system that keeps three copies of every file.",
    result: {
      value: "~2× faster",
      label: "typical 100 MiB save, ~500 to ~250 ms",
    },
    technologies: ["C++20", "OpenSSL", "Docker"],
    github: repo("aegisfs"),
    featured: true,
  },
  {
    title: "syncspace",
    summary:
      "A shared document editor that keeps working offline and merges edits.",
    result: { value: "~300", label: "live connections, ~20 ms typical reply" },
    technologies: ["TypeScript", "NestJS", "PostgreSQL", "Redis"],
    github: repo("syncspace"),
    featured: true,
  },
  {
    title: "nanoserve",
    summary: "A small server that runs a language model on Apple Silicon.",
    result: { value: "~80%", label: "of model steps batched, up from none" },
    technologies: ["Python", "PyTorch", "FastAPI"],
    github: repo("nanoserve"),
    featured: true,
  },
  {
    title: "sourcery",
    summary:
      "Answers questions about research papers and cites where each claim came from.",
    result: {
      value: "~0.85",
      label: "AUC for citation scoring, ~500 labelled claims",
    },
    technologies: ["Python", "FastAPI", "pgvector", "React"],
    github: repo("sourcery"),
    featured: true,
  },
  {
    title: "Converge",
    summary:
      "Processes events, retries failures and recovers when a worker crashes.",
    result: {
      value: "~4K/s",
      label: "100K events, one worker killed, none lost (simulated work)",
    },
    technologies: ["Go", "Python", "Redis Streams", "PostgreSQL"],
    github: repo("converge"),
    featured: false,
  },
  {
    title: "driftgate",
    summary: "Warns you when the shape of an API's data changes.",
    result: { value: "32K", label: "requests from 200 users, no failures" },
    technologies: ["Python", "FastAPI", "PostgreSQL", "MongoDB"],
    github: repo("driftgate"),
    featured: false,
  },
  {
    title: "Sidequest",
    summary: "A map for finding places nearby and planning trips.",
    result: { value: "~2× faster", label: "nearby search across 100K places" },
    technologies: ["Java", "Spring Boot", "Angular", "PostGIS"],
    github: repo("sidequest"),
    featured: false,
  },
  {
    title: "plantrace",
    summary: "Finds PostgreSQL queries that have become slower.",
    result: { value: "8 of 8", label: "kinds of slowdown caught in tests" },
    technologies: ["C++20", "Python", "PostgreSQL"],
    github: repo("plantrace"),
    featured: false,
  },
  {
    title: "soapflow",
    summary:
      "Drafts clinical notes from doctor and patient transcripts. A research project.",
    result: {
      value: "~2×",
      label: "ROUGE-L over rules, on mock consultations",
    },
    technologies: ["Python", "FastAPI", "React", "MLX"],
    github: repo("soapflow"),
    featured: false,
  },
  {
    title: "medledger",
    summary:
      "A tamper-evident log of who opened health records. A coursework prototype.",
    result: { value: "3", label: "nodes keeping signed copies" },
    technologies: ["Python", "Flask", "AES-GCM"],
    github: repo("medledger"),
    featured: false,
  },
];
