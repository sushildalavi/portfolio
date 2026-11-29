import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <p className="landing-hello">Hello! I'm</p>
            <h1>
              SUSHIL
              <br />
              <span>DALAVI</span>
            </h1>
          </div>
          <div className="landing-info">
            <p className="landing-lead">Backend &amp; AI</p>
            <h2>Engineer</h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
