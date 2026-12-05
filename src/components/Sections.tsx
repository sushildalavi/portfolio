import { experiences } from "../data/experience";
import { profile } from "../data/profile";
import { publications } from "../data/publications";
import { RoleId, roles } from "../data/roles";
import { skills } from "../data/skills";
import "./Sections.css";

export const Experience = ({ role }: { role: RoleId }) => (
  <section className="section" id="experience" aria-labelledby="experience-title">
    <div className="container split">
      <div>
        <h2 className="section-title" id="experience-title">
          Experience
        </h2>
      </div>
      <ol className="timeline glass">
        {experiences.map((job) => (
          <li className="job" key={job.company}>
            <div className="job-head">
              <h3>{job.role}</h3>
              <p className="mono muted">{job.period}</p>
            </div>
            <p className="job-company">
              {job.company} <span className="muted">· {job.location}</span>
            </p>
            <ul className="job-points">
              {job.highlights[role].map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const About = ({ role }: { role: RoleId }) => (
  <section className="section" id="about" aria-labelledby="about-title">
    <div className="container split">
      <div>
        <h2 className="section-title" id="about-title">
          About
        </h2>
      </div>
      <div className="about-body glass">
        {profile.about.map((paragraph) => (
          <p className="about-lead" key={paragraph}>
            {paragraph}
          </p>
        ))}

        <dl className="facts">
          {profile.education.map((school) => (
            <div className="fact" key={school.school}>
              <dt className="mono muted">{school.period}</dt>
              <dd>
                <strong>{school.degree}</strong>
                <span className="muted">
                  {school.school} · GPA {school.gpa}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="sub-title">Technical skills</h3>
        <dl className="skills">
          {skills[role].map((group) => (
            <div className="skill-group" key={group.group}>
              <dt className="muted">{group.group}</dt>
              <dd>
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="sub-title">Publications and IP</h3>
        <ul className="pubs">
          {publications.map((item) => (
            <li key={item.id}>
              <a href={item.link} target="_blank" rel="noreferrer">
                <span className="pub-title">
                  {item.title} <span className="arrow" aria-hidden="true">↗</span>
                </span>
                <span className="mono muted">
                  {item.venue} · {item.year}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export const Contact = ({ role }: { role: RoleId }) => (
  <footer className="section contact" id="contact" aria-labelledby="contact-title">
    <div className="container">
      <h2 className="contact-title" id="contact-title">
        Contact
        <br />
        <a className="contact-email" href={`mailto:${profile.links.email}`}>
          {profile.links.email}
        </a>
      </h2>
      <div className="contact-links">
        <a className="button" href={profile.links.github} target="_blank" rel="noreferrer">
          GitHub <span className="arrow" aria-hidden="true">↗</span>
        </a>
        <a className="button" href={profile.links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <span className="arrow" aria-hidden="true">↗</span>
        </a>
        <a className="button" href={roles[role].resume} target="_blank" rel="noreferrer">
          {roles[role].label} resume <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="footer-note mono muted">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
    </div>
  </footer>
);
