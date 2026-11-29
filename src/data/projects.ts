/**
 * Names, descriptions and figures come from each repository's README and
 * recorded benchmark files. Keep the `note` with its numbers: it says how
 * they were measured.
 */
export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  note?: string;
  technologies: string[];
  github: string;
  featured: boolean;
}

const repo = (name: string) => `https://github.com/sushildalavi/${name}`;

/** Listed in the order they appear on the page. */
export const projects: Project[] = [
  {
    id: "aegisfs",
    title: "aegisfs",
    category: "Distributed storage",
    tagline: "Replicated file system in C++20",
    description:
      "Keeps three copies of each file on three nodes and lets any node coordinate any request, with no leader or metadata server. Built on consistent hashing, SWIM-style gossip, crash-safe immutable segments and background repair.",
    metrics: [
      { label: "100 MiB create, median", value: "496 → 254 ms" },
      { label: "100 MiB create, p95", value: "1,254 → 294 ms" },
      { label: "Copies of each file", value: "3" },
    ],
    note: "Historical loopback benchmark: five local nodes on one Apple M3, 40 samples per build.",
    technologies: ["C++20", "CMake", "OpenSSL", "Docker", "Python"],
    github: repo("aegisfs"),
    featured: true,
  },
  {
    id: "syncspace",
    title: "syncspace",
    category: "Real-time collaboration",
    tagline: "Collaborative editor that survives dropped connections",
    description:
      "Several people edit one document at once and keep typing offline. Yjs merges edits, PostgreSQL is the source of truth, a Redis stream links API instances, and roles are checked on every update.",
    metrics: [
      { label: "WebSocket clients", value: "280" },
      { label: "Median acknowledgement", value: "17.5 ms" },
      { label: "Updates acknowledged", value: "12,000 / 12,000" },
    ],
    note: "Historical load test on one Apple M3 laptop, median of three runs, no diverged clients.",
    technologies: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "Yjs",
      "PostgreSQL",
      "Redis Streams",
    ],
    github: repo("syncspace"),
    featured: true,
  },
  {
    id: "nanoserve",
    title: "nanoserve",
    category: "LLM serving",
    tagline: "Small LLM serving engine for Apple Silicon",
    description:
      "Its own scheduler and decode loop on PyTorch around TinyLlama, serving a subset of the OpenAI chat API, with prefix caching, quantization experiments and benchmarks against Hugging Face, llama.cpp and MLX.",
    metrics: [
      { label: "Batched forward steps", value: "0% → 83%" },
      { label: "Requests per second", value: "0.74 → 0.82" },
      { label: "INT8 perplexity", value: "6.87, same as fp16" },
    ],
    note: "Single local runs from April 2026. Switching to synchronized admission produced the batching change.",
    technologies: ["Python", "PyTorch", "FastAPI", "MLX", "Prometheus"],
    github: repo("nanoserve"),
    featured: true,
  },
  {
    id: "sourcery",
    title: "sourcery",
    category: "Retrieval",
    tagline: "Cited answers over research papers",
    description:
      "Searches uploaded PDFs or sources such as arXiv and OpenAlex, answers with inline citations, and scores how well the cited passages support each claim.",
    metrics: [
      { label: "Labelled claim pairs", value: "530" },
      { label: "Cross-validated AUC", value: "0.84–0.85" },
      { label: "Cross-validated Brier", value: "0.163–0.164" },
    ],
    note: "Calibration study on a 15-paper corpus, with no separate held-out test set.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "React",
      "LangGraph",
    ],
    github: repo("sourcery"),
    featured: true,
  },
  {
    id: "sidequest",
    title: "Sidequest",
    category: "Full stack",
    tagline: "Map-first local discovery and trip planning",
    description:
      "Browse places on a live map, save favourites and turn them into plans. A Spring Boot API with PostGIS spatial queries behind an Angular and Leaflet front end.",
    metrics: [
      { label: "Radius query, 100K rows", value: "298 → 133 ms" },
      { label: "Radius search, HTTP p95", value: "7.09 → 2.21 s" },
      { label: "Recommendations, 400 users", value: "0% errors" },
    ],
    note: "Local runs on one Apple M3. The first two compare before and after a spatial index.",
    technologies: ["Java", "Spring Boot", "Angular", "PostGIS", "Leaflet"],
    github: repo("sidequest"),
    featured: false,
  },
  {
    id: "converge",
    title: "Converge",
    category: "Workflows",
    tagline: "Event replay and recovery engine",
    description:
      "Ingests workflow events singly or in batches, processes them through Redis Streams with Go workers, retries and dead-letters failures, and reports when the system has drained.",
    metrics: [
      { label: "Events per chaos run", value: "100,000" },
      { label: "Rate, one worker killed", value: "3,900+ events/s" },
      { label: "Lost or processed twice", value: "0" },
    ],
    note: "Three local runs on one Apple M3 with simulated processing and a 15-second timeout for retaking a dead worker's events.",
    technologies: ["Go", "Python", "FastAPI", "Redis Streams", "PostgreSQL"],
    github: repo("converge"),
    featured: false,
  },
  {
    id: "plantrace",
    title: "plantrace",
    category: "Databases",
    tagline: "PostgreSQL query diagnostics",
    description:
      "Collects query statistics and execution plans, keeps their history, and flags regressions such as latency jumps or an index scan becoming a sequential scan. Includes a C++ collector and a web console.",
    metrics: [
      { label: "Regression classes detected", value: "8 of 8" },
      { label: "Events in largest run", value: "100,000" },
      { label: "Dead-lettered", value: "0" },
    ],
    note: "Classes checked in 9 seeded scenarios. Event run: synthetic, local, May 2026.",
    technologies: ["C++20", "Python", "FastAPI", "PostgreSQL", "Redpanda"],
    github: repo("plantrace"),
    featured: false,
  },
  {
    id: "driftgate",
    title: "driftgate",
    category: "API reliability",
    tagline: "API contract drift detection",
    description:
      "Infers the shape of JSON payloads, versions it per route, classifies each change as safe or breaking, and notifies subscribers by webhook with dead-letter replay.",
    metrics: [
      { label: "Requests per run", value: "32,000" },
      { label: "Virtual users", value: "200" },
      { label: "Failed requests", value: "0" },
    ],
    note: "Three local runs on one Apple M3: 395–679 requests per second, p95 0.74–1.43 s.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "MongoDB", "Angular"],
    github: repo("driftgate"),
    featured: false,
  },
  {
    id: "soapflow",
    title: "soapflow",
    category: "Clinical NLP",
    tagline: "Transcript to SOAP note",
    description:
      "Turns a doctor-patient transcript into a structured SOAP note through six generation backends, flags quality problems and scores output with ROUGE and BLEU. A research project, not a medical device.",
    metrics: [
      { label: "Generation backends", value: "6" },
      { label: "ROUGE-L, rules → Qwen 7B", value: "0.09 → 0.18" },
      { label: "Consultations evaluated", value: "57" },
    ],
    note: "Historical evaluation on mock consultations, May 2026.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "MLX"],
    github: repo("soapflow"),
    featured: false,
  },
  {
    id: "medledger",
    title: "medledger",
    category: "Security",
    tagline: "Hash-chained audit log for health records",
    description:
      "Encrypts each record-access event and writes the same hash-chained block to three audit nodes, which sign their own copies. Includes demos that tamper with a node and verify the chain.",
    metrics: [
      { label: "Audit nodes", value: "3" },
      { label: "Encryption", value: "AES-256-GCM" },
      { label: "Signatures", value: "Ed25519" },
    ],
    note: "Coursework prototype, not suitable for real patient data.",
    technologies: ["Python", "Flask", "AES-GCM", "Ed25519", "TLS"],
    github: repo("medledger"),
    featured: false,
  },
];
