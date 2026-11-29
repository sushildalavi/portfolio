import { experiences } from "../data/experience";
import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experiences.map((job) => (
            <div className="career-info-box" key={job.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <h3>{job.role}</h3>
                  <span className="career-company">{job.company}</span>
                </div>
                <span className="career-year">
                  {job.period.match(/\d{4}/)?.[0]}
                </span>
              </div>
              <p>
                {job.description} {job.achievements[0]}.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
