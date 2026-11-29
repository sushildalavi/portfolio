import { MdArrowOutward } from "react-icons/md";
import { Project, projects } from "../data/projects";
import "./styles/Work.css";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

const link = (project: Project) => ({
  href: project.github,
  target: "_blank",
  rel: "noreferrer",
});

const Work = () => (
  <section className="page-section" id="work">
    <h2>Projects</h2>
    <p className="muted work-note">
      Numbers are rounded, from tests on my own laptop. Each project links to
      its code and method.
    </p>
    <div className="project-cards">
      {featured.map((project) => (
        <a className="project-card" {...link(project)} key={project.title}>
          <h3>
            {project.title} <MdArrowOutward />
          </h3>
          <p>{project.summary}</p>
          <strong>{project.result.value}</strong>
          <span className="muted">{project.result.label}</span>
          <small>{project.technologies.join(" · ")}</small>
        </a>
      ))}
    </div>
    {others.map((project) => (
      <a className="row" {...link(project)} key={project.title}>
        <div>
          <h3>
            {project.title} <MdArrowOutward />
          </h3>
          <p className="muted">{project.technologies.join(" · ")}</p>
        </div>
        <div>
          <p>{project.summary}</p>
          <p className="muted">
            <span className="accent">{project.result.value}</span>{" "}
            {project.result.label}
          </p>
        </div>
      </a>
    ))}
  </section>
);

export default Work;
