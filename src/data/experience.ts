export interface Experience {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    company: "USC Annenberg Norman Lear Center",
    role: "Software Engineer, AI Infrastructure",
    period: "Jun 2025 – May 2026",
    highlights: [
      "Delivered 1M+ checked multilingual records through an AWS pipeline.",
      "Cut manual checking by ~85% by validating and repairing AI output automatically.",
      "Made transcripts ~40% faster to produce by running the steps in parallel.",
    ],
  },
  {
    company: "Reliance Jio Platforms",
    role: "Software Engineer",
    period: "Dec 2023 – Jul 2024",
    highlights: [
      "Cut slowest-request (p99) time from ~3 s to ~500 ms at 1,500+ requests per second.",
      "Stopped repeat memory crashes on 25K+ files by streaming uploads through Kafka to S3.",
      "Gave 6 Java and Kotlin services one shared set of contracts and data models.",
    ],
  },
];
