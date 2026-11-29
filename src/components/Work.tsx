import { MdArrowOutward } from "react-icons/md";
import { Project, projects } from "../data/projects";
import "./styles/Work.css";

const ordered = [...projects].sort((a, b) => a.order - b.order);
const featured = ordered.filter((project) => project.featured);
const others = ordered.filter((project) => !project.featured);

const TAG_LIMIT = 5;

const ProjectCard = ({ project }: { project: Project }) => {
  const hidden = project.technologies.length - TAG_LIMIT;
  return (
    <a
      className="project"
      href={project.links.github}
      target="_blank"
      rel="noreferrer"
      data-cursor="disable"
    >
      <span className="project-category">{project.categories[0]}</span>
      <h3>{project.title}</h3>
      <h4>{project.tagline}</h4>
      <p>{project.description}</p>
      <dl className="project-metrics">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="project-tags">
        {project.technologies.slice(0, TAG_LIMIT).map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
        {hidden > 0 && <li>+{hidden}</li>}
      </ul>
      <span className="project-link">
        View on GitHub <MdArrowOutward />
      </span>
    </a>
  );
};

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <h3 className="work-group">Featured</h3>
        <div className="projects projects-featured">
          {featured.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
        <h3 className="work-group">More projects</h3>
        <div className="projects projects-more">
          {others.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
