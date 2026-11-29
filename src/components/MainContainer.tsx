import { PropsWithChildren, useEffect, useState } from "react";
import gsap from "gsap";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import Publications from "./Publications";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackLoader from "./TechStackLoader";
import setSplitText from "./utils/splitText";
import { initialFX } from "./utils/initialFX";

/** Longest the intro waits for the web font before starting anyway. */
const FONT_WAIT_MS = 1200;

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let intro: gsap.Context | undefined;
    const fontWait = new Promise((resolve) =>
      window.setTimeout(resolve, FONT_WAIT_MS)
    );
    Promise.race([document.fonts.ready, fontWait]).then(() => {
      if (cancelled) return;
      intro = gsap.context(() => initialFX());
      setIntroReady(true);
    });
    return () => {
      cancelled = true;
      intro?.revert();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    let width = window.innerWidth;
    // Line breaks depend on the font, so wait for it before measuring.
    document.fonts.ready.then(() => {
      if (!cancelled) setSplitText();
    });
    const resizeHandler = () => {
      setIsDesktopView(window.innerWidth > 1024);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        // A height-only change does not move any line breaks.
        if (window.innerWidth === width) return;
        width = window.innerWidth;
        setSplitText();
      }, 200);
    };
    window.addEventListener("resize", resizeHandler);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView]);

  return (
    <div
      className={`container-main ${introReady ? "" : "intro-pending"}`}
    >
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Publications />
            {isDesktopView && <TechStackLoader />}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
