import { profile } from "../data/profile";
import "./styles/About.css";

const About = () => (
  <div className="about-section" id="about">
    <div className="about-me">
      <h3>About Me</h3>
      {profile.about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <div className="education">
        <h3>Education</h3>
        {profile.education.map((item) => (
          <div className="education-item" key={item.degree}>
            <h4>{item.school}</h4>
            <p>{item.degree}</p>
            <span>
              {item.location} · {item.period}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default About;
