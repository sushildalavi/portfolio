import { MdArrowOutward } from "react-icons/md";
import { Project, projects } from "../data/projects";
import "./styles/Work.css";

const inGroup = (group: Project["group"]) =>
  projects.filter((project) => project.group === group);

const lists = [
  { title: "More projects", items: inGroup("more") },
  { title: "Student projects", items: inGroup("student") },
];

const link = (project: Project) => ({
  href: project.github,
  target: "_blank",
  rel: "noreferrer",
});

const Work = () => (
  <section className="page-section" id="work">
    <h2>Projects</h2>
    <p className="muted work-note">
      Numbers are rounded test results. Each project links to its code.
    </p>
    <div className="project-cards">
      {inGroup("featured").map((project) => (
        <a className="project-card" {...link(project)} key={project.title}>
          <h3>
            {project.title} <MdArrowOutward />
          </h3>
          <p>{project.summary}</p>
          <strong>{project.result?.value}</strong>
          <span className="muted">{project.result?.label}</span>
          <small>{project.technologies.join(" · ")}</small>
        </a>
      ))}
    </div>
    {lists.map((list) => (
      <div className="project-list" key={list.title}>
        <h4>{list.title}</h4>
        {list.items.map((project) => (
          <a className="row" {...link(project)} key={project.title}>
            <div>
              <h3>
                {project.title} <MdArrowOutward />
              </h3>
              <p className="muted">{project.technologies.join(" · ")}</p>
            </div>
            <div>
              <p>{project.summary}</p>
              {project.result && (
                <p className="muted">
                  <span className="accent">{project.result.value}</span>{" "}
                  {project.result.label}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>
    ))}
  </section>
);

export default Work;
