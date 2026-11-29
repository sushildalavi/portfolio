import { lazy, Suspense, useEffect, useState } from "react";
import About from "./components/About";
import Career from "./components/Career";
import Contact from "./components/Contact";
import Landing from "./components/Landing";
import Navbar from "./components/Navbar";
import Publications from "./components/Publications";
import SocialIcons from "./components/SocialIcons";
import TechStack from "./components/TechStack";
import WhatIDo from "./components/WhatIDo";
import Work from "./components/Work";
import "./components/styles/Section.css";

const Scene = lazy(() => import("./components/Character/Scene"));

/** Lets the text paint before the 3D code and model start downloading. */
const DeferredCharacter = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  return ready ? (
    <Suspense>
      <Scene />
    </Suspense>
  ) : null;
};

const isWide = () => window.innerWidth > 1024;

const App = () => {
  // Wide screens pin the character over the page; narrow ones keep it in the hero.
  const [wide, setWide] = useState(isWide);

  useEffect(() => {
    const onResize = () => setWide(isWide());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <main>
      <Navbar />
      <SocialIcons />
      {wide && <DeferredCharacter />}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Landing>{!wide && <DeferredCharacter />}</Landing>
          <About />
          <WhatIDo />
          <Career />
          <Work />
          <Publications />
          <TechStack />
          <Contact />
        </div>
      </div>
    </main>
  );
};

export default App;
