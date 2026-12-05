import { StudiedProject, studiedProjects } from "../data/projects";
import "./ProjectPage.css";

/** The case study behind a featured card, at /projects/<slug>/. */
const ProjectPage = ({ project }: { project: StudiedProject }) => {
  const { caseStudy } = project;
  const index = studiedProjects.indexOf(project);
  const next = studiedProjects[(index + 1) % studiedProjects.length];

  return (
    <article className="case" aria-labelledby="case-title">
      <div className="container">
        <a className="case-back mono muted" href="/#work">
          <span className="arrow" aria-hidden="true">←</span> All projects
        </a>

        <header className="case-head">
          <h1 id="case-title" className="case-title">
            {project.title}
          </h1>
          <p className="case-summary">
            {project.summary}
          </p>
          <div className="case-meta">
            <ul className="case-stack" aria-label="Built with">
              {project.technologies.map((tech) => (
                <li className="chip" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
            <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">
              View the code <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <section className="case-metrics glass" aria-label="Results">
          {caseStudy.metrics.map((metric) => (
            <div className="case-metric" key={metric.label}>
              <p className="case-metric-value">{metric.value}</p>
              <p className="case-metric-label muted">{metric.label}</p>
            </div>
          ))}
        </section>

        <div className="case-body">
          <section className="split case-section glass">
            <h2 className="case-heading">The problem</h2>
            <div className="prose">
              {caseStudy.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="split case-section glass">
            <h2 className="case-heading">How it works</h2>
            <ol className="decisions">
              {caseStudy.approach.map((step, stepIndex) => (
                <li key={step.title}>
                  <span className="decision-index">{stepIndex + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p className="muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="split case-section glass">
            <h2 className="case-heading">How it was measured</h2>
            <p className="prose muted">{caseStudy.measured}</p>
          </section>

          <section className="split case-section glass">
            <h2 className="case-heading">Limits and next steps</h2>
            <ul className="limits">
              {caseStudy.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </section>
        </div>

        <a className="case-next glass" href={`/projects/${next.slug}/`}>
          <span className="muted">Next project</span>
          <span className="case-next-title">
            {next.title} <span className="arrow arrow-right" aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </article>
  );
};

export default ProjectPage;
