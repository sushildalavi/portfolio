import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cards = [
  {
    title: "BACKEND",
    subtitle: "Systems that hold up under traffic",
    text: "APIs, async workers and data stores built for low latency, safe replay and clear observability.",
    tags: [
      "C++",
      "Go",
      "Java",
      "Kotlin",
      "Python",
      "FastAPI",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Kafka",
    ],
  },
  {
    title: "AI & DATA",
    subtitle: "Pipelines and AI infrastructure",
    text: "Validated datasets from noisy multilingual input, with schema checks, model fallback and cited retrieval.",
    tags: [
      "AWS",
      "S3",
      "Glue",
      "pgvector",
      "Pydantic",
      "Docker",
      "Prometheus",
      "Grafana",
    ],
  },
];

/** A dashed divider across the card, at the given height. */
const Divider = ({ y }: { y: string }) => (
  <line
    x1="0"
    y1={y}
    x2="100%"
    y2={y}
    stroke="white"
    strokeWidth="2"
    strokeDasharray="6,6"
  />
);

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    // Keep each handler so the same function can be removed again.
    const bound = containerRef.current.flatMap((container) => {
      if (!container) return [];
      const onClick = () => handleClick(container);
      container.classList.remove("what-noTouch");
      container.addEventListener("click", onClick);
      return [() => container.removeEventListener("click", onClick)];
    });
    return () => bound.forEach((unbind) => unbind());
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {cards.map((card, index) => (
            <div
              className="what-content what-noTouch"
              key={card.title}
              ref={(el) => setRef(el, index)}
            >
              <div className="what-border1">
                <svg height="100%">
                  {index === 0 && <Divider y="0" />}
                  <Divider y="100%" />
                </svg>
              </div>
              <div className="what-corner"></div>
              <div className="what-content-in">
                <h3>{card.title}</h3>
                <span className="what-sub">{card.subtitle}</span>
                <p>{card.text}</p>
                <span className="what-label">Skillset &amp; tools</span>
                <div className="what-content-flex">
                  {card.tags.map((tag) => (
                    <div className="what-tags" key={tag}>
                      {tag}
                    </div>
                  ))}
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
