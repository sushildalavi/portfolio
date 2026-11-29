import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaSpotify,
} from "react-icons/fa6";
import { profile } from "../data/profile";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const social = document.getElementById("social") as HTMLElement;
    const icons = Array.from(social.querySelectorAll("span"), (item) => ({
      item,
      link: item.querySelector("a") as HTMLElement,
      rect: null as DOMRect | null,
      target: { x: 25, y: 25 },
      current: { x: 25, y: 25 },
    }));
    let frame = 0;

    const update = () => {
      let moving = false;
      for (const icon of icons) {
        const dx = icon.target.x - icon.current.x;
        const dy = icon.target.y - icon.current.y;
        if (Math.abs(dx) + Math.abs(dy) < 0.1) continue;
        moving = true;
        icon.current.x += dx * 0.15;
        icon.current.y += dy * 0.15;
        icon.link.style.setProperty("--siLeft", `${icon.current.x}px`);
        icon.link.style.setProperty("--siTop", `${icon.current.y}px`);
      }
      // Runs only while an icon is travelling.
      frame = moving ? requestAnimationFrame(update) : 0;
    };

    const onMouseMove = (event: MouseEvent) => {
      for (const icon of icons) {
        icon.rect ??= icon.item.getBoundingClientRect();
        const { rect } = icon;
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const inside = x < 40 && x > 10 && y < 40 && y > 5;
        icon.target.x = inside ? x : rect.width / 2;
        icon.target.y = inside ? y : rect.height / 2;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => icons.forEach((icon) => (icon.rect = null));

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href={`mailto:${profile.links.email}`} aria-label="Email">
            <FaEnvelope />
          </a>
        </span>
        <span>
          <a href={profile.links.spotify} target="_blank" rel="noreferrer" aria-label="Spotify">
            <FaSpotify />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href={profile.links.resume}
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
