import { FaEnvelope, FaGithub, FaLinkedinIn, FaSpotify } from "react-icons/fa6";
import { profile } from "../data/profile";
import "./styles/SocialIcons.css";

const icons = [
  { label: "GitHub", href: profile.links.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.links.email}`, Icon: FaEnvelope },
  { label: "Spotify", href: profile.links.spotify, Icon: FaSpotify },
];

const SocialIcons = () => (
  <div className="social-icons">
    {icons.map(({ label, href, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        title={label}
      >
        <Icon />
      </a>
    ))}
  </div>
);

export default SocialIcons;
