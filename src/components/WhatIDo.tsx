import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>BACKEND</h3>
              <span className="what-sub">Systems that hold up under traffic</span>
              <p>
                APIs, async workers and data stores built for low latency, safe replay and clear observability.
              </p>
              <span className="what-label">Skillset & tools</span>
              <div className="what-content-flex">
                <div className="what-tags">C++</div>
                <div className="what-tags">Go</div>
                <div className="what-tags">Java</div>
                <div className="what-tags">Kotlin</div>
                <div className="what-tags">Python</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">Spring Boot</div>
                <div className="what-tags">PostgreSQL</div>
                <div className="what-tags">Redis</div>
                <div className="what-tags">Kafka</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI &amp; DATA</h3>
              <span className="what-sub">Pipelines and AI infrastructure</span>
              <p>
                Validated datasets from noisy multilingual input, with schema checks, model fallback and cited retrieval.
              </p>
              <span className="what-label">Skillset & tools</span>
              <div className="what-content-flex">
                <div className="what-tags">AWS</div>
                <div className="what-tags">S3</div>
                <div className="what-tags">Glue</div>
                <div className="what-tags">pgvector</div>
                <div className="what-tags">Pydantic</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">Prometheus</div>
                <div className="what-tags">Grafana</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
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
