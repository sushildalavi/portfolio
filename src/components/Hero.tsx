import { profile } from "../data/profile";
import { RoleId, roles } from "../data/roles";
import "./Hero.css";

const Hero = ({ role }: { role: RoleId }) => {
  const version = roles[role];

  return (
    <section className="hero container" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        {profile.name}
      </h1>
      <p className="hero-intro">{version.intro}</p>
      <p className="hero-facts muted">
        MS Computer Science, USC · Previously at USC Annenberg and Reliance Jio ·{" "}
        {profile.location}
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">
          Projects
        </a>
        <a className="button" href={version.resume} target="_blank" rel="noreferrer">
          {version.label} resume <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
