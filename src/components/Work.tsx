import { hasCaseStudy, Project, projects } from "../data/projects";
import { projectsFor, RoleId } from "../data/roles";
import "./Work.css";

const studentProjects = projects.filter(
  (project) => project.group === "student"
);

/** Projects with a case study open their page; the rest open their code. */
const linkProps = (project: Project) =>
  hasCaseStudy(project)
    ? { href: `/projects/${project.slug}/` }
    : { href: project.github, target: "_blank", rel: "noreferrer" };

const ProjectRow = ({ project }: { project: Project }) => (
  <li>
    <a className="project-row" {...linkProps(project)}>
      <span className="project-row-title">
        {project.title}
        <span className="arrow" aria-hidden="true">
          {hasCaseStudy(project) ? "→" : "↗"}
        </span>
      </span>
      <span className="project-row-summary muted">{project.summary}</span>
      <span className="project-row-result mono">
        {project.result && (
          <>
            <span className="accent-text">{project.result.value}</span>{" "}
            {project.result.label}
          </>
        )}
      </span>
    </a>
  </li>
);

const Work = ({ role }: { role: RoleId }) => {
  const { featured, more } = projectsFor(role);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title">
          Projects
        </h2>
        <p className="muted work-note">
          Numbers come from each project's own tests. Each card opens a write-up.
        </p>

        <ul className="featured-grid" key={role}>
          {featured.map((project) => {
            const metric = project.caseStudy.metrics[0];
            return (
              <li key={project.slug}>
                <a className="featured-card glass" href={`/projects/${project.slug}/`}>
                  <h3>{project.title}</h3>
                  <p className="muted">{project.summary}</p>
                  <div className="featured-metric">
                    <span className="featured-value">{metric.value}</span>
                    <span className="featured-label muted">{metric.label}</span>
                  </div>
                  <div className="featured-foot">
                    <span className="mono muted">
                      {project.technologies.join(" · ")}
                    </span>
                    <span className="featured-cta">
                      Read more <span className="arrow arrow-right" aria-hidden="true">→</span>
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <h3 className="list-title">More projects</h3>
        <ul className="project-list glass">
          {more.map((project) => (
            <ProjectRow project={project} key={project.slug} />
          ))}
        </ul>

        <details className="student">
          <summary>
            Student projects ({studentProjects.length})
          </summary>
          <ul className="project-list glass">
            {studentProjects.map((project) => (
              <ProjectRow project={project} key={project.slug} />
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
};

export default Work;
