export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
}

export const experiences: Experience[] = [
  {
    id: "usc",
    company: "USC Annenberg Norman Lear Center",
    role: "Software Engineer - AI Infrastructure",
    period: "Jun 2025 — May 2026",
    summary:
      "Built production-style AI data infrastructure, ingestion automation, and validation services for large-scale multilingual social and media datasets. Delivered 1M+ validated multilingual records across 3 country datasets through an AWS pipeline (S3, Glue, Athena, Lambda) with schema-versioned outputs.",
  },
  {
    id: "jio",
    company: "Reliance Jio Platforms",
    role: "Software Engineer",
    period: "Dec 2023 — Jul 2024",
    summary:
      "Built and optimized high-throughput backend services and distributed data flows across inventory and service-management systems. Cut p99 latency from 2.8s to 480ms at 1,500+ RPS by profiling hot paths, adding targeted MySQL composite indexes, and isolating high-frequency reads with Redis look-aside caching.",
  },
];
