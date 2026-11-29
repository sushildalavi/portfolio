import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { profile } from "../data/profile";
import "./styles/Contact.css";

const socials = [
  { label: "Github", href: profile.links.github },
  { label: "Linkedin", href: profile.links.linkedin },
  { label: "Spotify", href: profile.links.spotify },
];

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            {[profile.links.email, profile.links.email2].map((email) => (
              <p key={email}>
                <a href={`mailto:${email}`} data-cursor="disable">
                  {email}
                </a>
              </p>
            ))}
            <h4>Location</h4>
            <p>{profile.location}</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {social.label} <MdArrowOutward />
              </a>
            ))}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{profile.name}</span>
            </h2>
            <p className="contact-year">
              <MdCopyright /> {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
