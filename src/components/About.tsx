import { profile } from "../data/profile";
import "./styles/About.css";

const About = () => {
  const [opening, work] = profile.about;

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          {opening} {work}
        </p>
        <div className="education">
          <h3 className="education-title">Education</h3>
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
};

export default About;
