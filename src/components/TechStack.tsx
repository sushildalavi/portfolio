import { skills } from "../data/skills";

const TechStack = () => (
  <section className="page-section" id="techstack">
    <h2>Tech Stack</h2>
    {skills.map(({ group, items }) => (
      <div className="row" key={group}>
        <p className="muted">{group}</p>
        <p>{items.join(", ")}</p>
      </div>
    ))}
  </section>
);

export default TechStack;
