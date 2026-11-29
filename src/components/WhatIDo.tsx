import "./styles/WhatIDo.css";

const areas = [
  {
    title: "Backend",
    points: [
      "APIs and background workers",
      "Faster queries and caching",
      "Metrics that show what broke",
    ],
  },
  {
    title: "AI & Data",
    points: [
      "Pipelines that clean messy data",
      "Checks on what AI models return",
      "Search that cites its sources",
    ],
  },
];

const WhatIDo = () => (
  <div className="whatIDO">
    <div className="what-box">
      <h2>
        WHAT
        <br />I <span>DO</span>
      </h2>
    </div>
    <div className="what-box">
      {/* Revealed by the scroll animation once the desk is in view. */}
      <div className="what-box-in">
        {areas.map((area) => (
          <div className="what-card" key={area.title}>
            <h3>{area.title}</h3>
            <ul>
              {area.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default WhatIDo;
