/**
 * Figures are rounded from each repository's README and recorded benchmark files,
 * which also say how they were measured.
 */
export interface Project {
  title: string;
  summary: string;
  result?: { value: string; label: string };
  technologies: string[];
  github: string;
  group: "featured" | "more" | "student";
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
    group: "featured",
  },
  {
    title: "syncspace",
    summary:
      "A shared document editor that keeps working offline and merges edits.",
    result: { value: "~300", label: "live connections, ~20 ms typical reply" },
    technologies: ["TypeScript", "NestJS", "PostgreSQL", "Redis"],
    github: repo("syncspace"),
    group: "featured",
  },
  {
    title: "nanoserve",
    summary: "A small server that runs a language model on Apple Silicon.",
    result: { value: "~80%", label: "of model steps batched, up from none" },
    technologies: ["Python", "PyTorch", "FastAPI"],
    github: repo("nanoserve"),
    group: "featured",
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
    group: "featured",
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
    group: "more",
  },
  {
    title: "driftgate",
    summary: "Warns you when the shape of an API's data changes.",
    result: { value: "32K", label: "requests from 200 users, no failures" },
    technologies: ["Python", "FastAPI", "PostgreSQL", "MongoDB"],
    github: repo("driftgate"),
    group: "more",
  },
  {
    title: "Sidequest",
    summary: "A map for finding places nearby and planning trips.",
    result: { value: "~2× faster", label: "nearby search across 100K places" },
    technologies: ["Java", "Spring Boot", "Angular", "PostGIS"],
    github: repo("sidequest"),
    group: "more",
  },
  {
    title: "plantrace",
    summary: "Finds PostgreSQL queries that have become slower.",
    result: { value: "8 of 8", label: "kinds of slowdown caught in tests" },
    technologies: ["C++20", "Python", "PostgreSQL"],
    github: repo("plantrace"),
    group: "more",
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
    group: "more",
  },
  {
    title: "retina",
    summary:
      "Finds images from a text description or a similar picture, on your own computer.",
    result: {
      value: "~64%",
      label: "of searches find the right image in the top 10, across 8K images",
    },
    technologies: ["Python", "CLIP", "FAISS", "React"],
    github: repo("retina"),
    group: "more",
  },
  {
    title: "veritas",
    summary:
      "Checks a claim against evidence and says whether it is supported.",
    result: {
      value: "~0.72",
      label: "F1 when given the right evidence, ~0.39 when it finds its own",
    },
    technologies: ["Python", "FastAPI", "React", "DeBERTa"],
    github: repo("veritas"),
    group: "more",
  },
  {
    title: "murmur",
    summary:
      "A voice memo app for iPhone, Mac and Watch that transcribes and searches on the device.",
    result: { value: "~7 ms", label: "typical search across 2K test memos" },
    technologies: ["Swift", "SwiftUI", "SQLite", "Go"],
    github: repo("murmur"),
    group: "more",
  },
  {
    title: "localmindkit",
    summary:
      "Searches the text in your screenshots and PDFs without sending anything online.",
    result: {
      value: "~1 ms",
      label: "typical search across 2K test documents",
    },
    technologies: ["Swift", "SwiftUI", "SQLite"],
    github: repo("localmindkit"),
    group: "more",
  },
  {
    title: "jobsense",
    summary:
      "Tracks a job search: listings, match scores, applications and interview emails. Still in progress.",
    technologies: ["Python", "FastAPI", "Celery", "Next.js"],
    github: repo("jobsense"),
    group: "more",
  },
  {
    title: "medledger",
    summary:
      "A tamper-evident log of who opened health records. A coursework prototype.",
    result: { value: "3", label: "nodes keeping signed copies" },
    technologies: ["Python", "Flask", "AES-GCM"],
    github: repo("medledger"),
    group: "student",
  },
  {
    title: "emosentry",
    summary: "Spots hateful tweets, reading emoji as words.",
    result: { value: "~92%", label: "accuracy on ~13K test tweets" },
    technologies: ["Python", "TensorFlow"],
    github: repo("emosentry"),
    group: "student",
  },
  {
    title: "heartrisk",
    summary:
      "Compares three models that predict heart disease from public patient data.",
    result: { value: "~0.88", label: "best AUC, on a 60-patient test set" },
    technologies: ["R", "XGBoost"],
    github: repo("heartrisk"),
    group: "student",
  },
  {
    title: "vaxitrace",
    summary:
      "A web app for registering for COVID-19 vaccination in three cities.",
    technologies: ["PHP", "MySQL"],
    github: repo("vaxitrace"),
    group: "student",
  },
  {
    title: "stockwise",
    summary: "A console program that records share trades and charts prices.",
    technologies: ["C++"],
    github: repo("stockwise"),
    group: "student",
  },
];
