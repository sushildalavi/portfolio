import type { RoleId } from "./roles";

/** The Technical Skills section of each resume in public/. */
type SkillGroup = { group: string; items: string[] };

const aiVersions: SkillGroup[] = [
  { group: "Languages", items: ["Python", "Java", "C++", "Go", "TypeScript", "JavaScript", "SQL", "Kotlin", "Bash"] },
  { group: "AI and ML", items: ["OpenAI API", "Gemini API", "LangChain", "LangGraph", "MCP", "RAG", "Tool Calling", "Ollama", "Embeddings", "Whisper"] },
  { group: "Data and evaluation", items: ["pandas", "NumPy", "scikit-learn", "LLM Evaluation", "Precision", "Recall", "F1", "ROC-AUC"] },
  { group: "Backend and frontend", items: ["FastAPI", "Spring Boot", "Node.js", "NestJS", "React", "Next.js", "REST", "GraphQL", "Kafka", "WebSockets"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "pgvector", "PostGIS", "Qdrant"] },
  { group: "Cloud and DevOps", items: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform"] },
  { group: "Testing and observability", items: ["Pytest", "JUnit", "Mockito", "Jest", "Playwright", "OpenTelemetry", "Prometheus", "Grafana"] },
];

export const skills: Record<RoleId, SkillGroup[]> = {
  swe: [
    { group: "Languages", items: ["Java", "Python", "C++", "Go", "TypeScript", "JavaScript", "SQL", "Kotlin", "Bash"] },
    { group: "Backend and APIs", items: ["Spring Boot", "FastAPI", "Node.js", "Express", "NestJS", "REST", "GraphQL", "WebSockets", "Kafka", "Redis"] },
    { group: "Frontend", items: ["React", "Next.js", "Angular", "Redux", "HTML", "CSS"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Cassandra", "pgvector", "PostGIS", "Qdrant"] },
    { group: "Cloud and DevOps", items: ["AWS (EC2, S3, Lambda, ECS, Glue, Athena)", "GCP", "Docker", "Kubernetes", "Terraform"] },
    { group: "Testing and observability", items: ["JUnit", "Mockito", "Pytest", "Jest", "Playwright", "Prometheus", "Grafana"] },
  ],
  "ai-swe": aiVersions,
  "applied-ai": aiVersions.map((group) =>
    group.group === "Data and evaluation"
      ? { ...group, items: ["pandas", "NumPy", "scikit-learn", "LLM Evaluation", "Experiment Design", "Precision", "Recall", "F1", "ROC-AUC"] }
      : group
  ),
};
