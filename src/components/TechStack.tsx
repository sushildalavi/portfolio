import { skills } from "../data/skills";
import "./styles/TechStack.css";

const TechStack = () => (
  <div className="stack-section section-container" id="techstack">
    <h2>
      Tech <span>Stack</span>
    </h2>
    <dl>
      {skills.map(({ group, items }) => (
        <div className="stack-row" key={group}>
          <dt>{group}</dt>
          <dd>{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default TechStack;
