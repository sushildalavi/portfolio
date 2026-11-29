import { experiences } from "../data/experience";

const Career = () => (
  <section className="page-section after-desk" id="experience">
    <h2>Experience</h2>
    {experiences.map((job) => (
      <div className="row" key={job.company}>
        <div>
          <h3>{job.role}</h3>
          <p className="accent">{job.company}</p>
          <p className="muted">{job.period}</p>
        </div>
        <ul>
          {job.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Career;
