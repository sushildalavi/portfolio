import type { RoleId } from "./roles";

/**
 * Copied from the three resumes in public/, so the page and the PDF a
 * visitor downloads always say the same thing. Each version keeps its own bullets.
 */
export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: Record<RoleId, string[]>;
}

const sharedJio = [
  "Integrated OneLine Health’s AI clinical summaries, combining OCR data from 15+ lab and prescription formats with patient records for physician review.",
  "Implemented a Kafka and AWS S3 pipeline processing 25K+ medical documents daily, offloading large-file processing from API handlers.",
  "Reduced data retrieval latency by 60% with Redis caching in Spring Boot APIs serving SAP HANA hospital records.",
  "Connected hospital EHRs with Jio Health Hub via Spring Boot APIs covering 10+ clinical modules for reports, history, and appointments.",
];

export const experiences: Experience[] = [
  {
    company: "USC Annenberg",
    role: "AI Software Engineering Intern",
    location: "Los Angeles, CA",
    period: "Jun 2025 – May 2026",
    highlights: {
      swe: [
        "Engineered distributed batch inference across USC’s CARC cluster and AWS GPUs with automated checkpoint recovery, processing 3M+ records and 1,200+ hours of audio with zero lost progress across interrupted jobs.",
        "Wrote asynchronous Python services with GraphQL, Playwright, OAuth refresh, and idempotent retries, processing 3M+ multilingual records stored in S3 and queried via Athena.",
        "Developed a FastAPI/React application for LLM output validation with Pydantic schemas, JSON repair, and provider fallback, reducing manual review by 85%.",
        "Parallelized audio transcription and speaker diarization using Faster-Whisper and Pyannote, increasing throughput by 40% across 1,200+ hours of audio.",
      ],
      "ai-swe": [
        "Built distributed GPU batch inference across USC’s CARC Slurm cluster and AWS GPUs to process 1,200+ hours of audio, implementing S3 checkpoint recovery to resume interrupted jobs without recomputation.",
        "Wrote asynchronous Python services with GraphQL, Playwright, OAuth refresh, and idempotent retries, processing 3M+ records stored in AWS S3 and queried via Athena.",
        "Engineered a FastAPI/React platform for LLM output validation with Pydantic, JSON repair, and provider fallback, reducing manual review by 85%.",
        "Parallelized audio transcription and speaker diarization with Faster-Whisper and Pyannote, increasing throughput by 40% across 1,200+ hours of audio.",
      ],
      "applied-ai": [
        "Engineered distributed batch inference across USC’s CARC cluster and AWS GPUs with automated checkpoint recovery, processing 3M+ records and 1,200+ hours of audio with zero lost progress across interrupted jobs.",
        "Wrote asynchronous Python pipelines with GraphQL, Playwright, OAuth refresh, and idempotent retries, processing 3M+ multilingual records stored in AWS S3 and queried via Athena.",
        "Classified 130K+ social media posts with GPT-4o and embedding reranking; evaluated predictions against human-coded samples from Nigeria and Kenya.",
        "Developed a FastAPI/React platform for LLM output validation with Pydantic schemas, JSON repair, provider fallback, and human escalation, reducing manual review by 85%.",
      ],
    },
  },
  {
    company: "Reliance Jio",
    role: "Software Engineer",
    location: "Mumbai, India",
    period: "Dec 2023 – Jul 2024",
    highlights: {
      swe: [
        "Reduced average data retrieval latency by 60% with Redis caching in Spring Boot REST APIs serving SAP HANA hospital records and schedules.",
        "Implemented a Kafka and AWS S3 pipeline processing 25K+ medical documents daily, offloading large-file processing from API handlers.",
        "Integrated hospital EHRs with Jio Health Hub via Spring Boot APIs covering 10+ clinical modules for reports, patient history, and appointments.",
        "Delivered AI clinical summaries for OneLine Health, combining OCR data from 15+ lab and prescription formats with patient records for physician review.",
      ],
      "ai-swe": sharedJio,
      "applied-ai": sharedJio,
    },
  },
  {
    company: "DevTown",
    role: "Full-Stack Web Developer Intern",
    location: "Mumbai, India",
    period: "May 2022 – Aug 2022",
    highlights: {
      swe: [
        "Created a credential-verification and project showcase portal in React, TypeScript, and Node.js/Express for 5,000+ students and recruiters.",
        "Automated certificate generation through PostgreSQL-backed APIs for cohort tracking and mentor approvals for batches of 500+ students.",
      ],
      "ai-swe": [
        "Created a credential-verification and project showcase portal in React, TypeScript, and Node.js/Express for 5,000+ students and recruiters.",
        "Automated certificate generation through PostgreSQL-backed APIs for cohort tracking and mentor approvals for batches of 500+ students.",
      ],
      "applied-ai": [
        "Launched a credential-verification and project showcase portal in React, TypeScript, and Node.js/Express for 5,000+ students and recruiters.",
        "Designed PostgreSQL-backed APIs for cohort tracking and mentor approvals, automating certificates for batches of 500+ students.",
      ],
    },
  },
];
