import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data/profile";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const sections = [
  ["about", "ABOUT"],
  ["experience", "EXPERIENCE"],
  ["work", "PROJECTS"],
  ["contact", "CONTACT"],
];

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

    const links = document.querySelectorAll<HTMLAnchorElement>(
      ".header a[data-href]"
    );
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
        <a href="/#" className="navbar-title">
          <span className="name-full">{profile.name}</span>
          <span className="name-short">SD</span>
        </a>
        <ul>
          {sections.map(([id, label]) => (
            <li key={id} className={`nav-${id}`}>
              <a data-href={`#${id}`} href={`#${id}`}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.links.resume} target="_blank" rel="noreferrer">
              RESUME
            </a>
          </li>
        </ul>
      </div>

      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
