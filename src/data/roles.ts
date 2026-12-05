import { projects, StudiedProject, hasCaseStudy } from "./projects";

/**
 * Each version of the site matches one resume. `?role=` in the URL picks it,
 * so a link on an application opens the matching version.
 */
interface Role {
  /** Short name on the switch. */
  label: string;
  intro: string;
  resume: string;
  /** Slugs of projects with a case study, in the order shown. */
  featured: string[];
}

export const roles = {
  swe: {
    label: "SWE",
    intro:
      "I work on backend services and distributed systems, mostly in Java, Python, Go and TypeScript.",
    resume: "/Sushil_Dalavi_SWE.pdf",
    featured: ["syncspace", "aegisfs", "converge", "plantrace"],
  },
  "ai-swe": {
    label: "AI SWE",
    intro:
      "I work on the systems around AI models: batch inference pipelines, LLM services and agents, mostly in Python.",
    resume: "/Sushil_Dalavi_AI_SWE.pdf",
    featured: ["traceback", "syncspace", "nanoserve", "sourcery"],
  },
  "applied-ai": {
    label: "Applied AI",
    intro:
      "I build agents and retrieval systems, and measure them against labelled data before trusting them.",
    resume: "/Sushil_Dalavi_Applied_AI.pdf",
    featured: ["traceback", "sourcery", "veritas", "soapflow"],
  },
} satisfies Record<string, Role>;

export type RoleId = keyof typeof roles;

export const roleIds = Object.keys(roles) as RoleId[];

export const defaultRole: RoleId = "swe";

export const isRoleId = (value: string | null): value is RoleId =>
  value !== null && Object.prototype.hasOwnProperty.call(roles, value);

const bySlug = (slug: string): StudiedProject => {
  const project = projects.find((item) => item.slug === slug);
  if (!project || !hasCaseStudy(project)) {
    throw new Error(`Featured project "${slug}" needs a case study`);
  }
  return project;
};

/** The role's featured projects, then the rest of the main list in its usual order. */
export const projectsFor = (role: RoleId) => {
  const featured = roles[role].featured.map(bySlug);
  const more = projects.filter(
    (project) =>
      project.group === "more" && !roles[role].featured.includes(project.slug)
  );
  return { featured, more };
};
