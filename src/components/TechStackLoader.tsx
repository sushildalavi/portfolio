import { lazy, Suspense, useEffect, useRef, useState } from "react";

const loadTechStack = () => import("./TechStack");
const TechStack = lazy(loadTechStack);

/** Gives the opening animation the main thread before the 3D bundle loads. */
const IDLE_DELAY_MS = 4000;

const placeholder = <div className="techstack" />;

const TechStackLoader = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    if (wanted) return;
    const load = () => setWanted(true);
    // Whichever comes first: a quiet moment, or the reader getting close.
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && load(),
      { rootMargin: "200% 0px" }
    );
    observer.observe(ref.current!);
    let idle = 0;
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(load);
      else load();
    }, IDLE_DELAY_MS);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, [wanted]);

  return wanted ? (
    <Suspense fallback={placeholder}>
      <TechStack />
    </Suspense>
  ) : (
    <div className="techstack" ref={ref} />
  );
};

export default TechStackLoader;
