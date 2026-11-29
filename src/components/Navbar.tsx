import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { profile } from "../data/profile";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reduced ? 0 : 0.8,
      speed: reduced ? 1 : 1.7,
      autoResize: true,
      ignoreMobileResize: true,
    });
    smoother.scrollTop(0);

    const links =
      document.querySelectorAll<HTMLAnchorElement>(".header ul a");
    const onClick = (event: MouseEvent) => {
      if (window.innerWidth <= 1024) return;
      event.preventDefault();
      const link = event.currentTarget as HTMLAnchorElement;
      smoother.scrollTo(link.getAttribute("data-href"), true, "top top");
    };
    links.forEach((link) => link.addEventListener("click", onClick));
    return () => {
      links.forEach((link) => link.removeEventListener("click", onClick));
      smoother.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          SD
        </a>
        <a
          href={`mailto:${profile.links.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {profile.links.email}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#experience" href="#experience">
              <HoverLinks text="EXPERIENCE" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="PROJECTS" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
