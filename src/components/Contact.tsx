import { profile } from "../data/profile";

const links = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Spotify", href: profile.links.spotify },
  { label: "Resume", href: profile.links.resume },
];

const Contact = () => (
  <section className="page-section" id="contact">
    <h2>Contact</h2>
    <div className="row">
      <p className="muted">Email</p>
      <p className="inline-links">
        {[profile.links.email, profile.links.email2].map((email) => (
          <a href={`mailto:${email}`} key={email}>
            {email}
          </a>
        ))}
      </p>
    </div>
    <div className="row">
      <p className="muted">Elsewhere</p>
      <p className="inline-links">
        {links.map((item) => (
          <a href={item.href} target="_blank" rel="noreferrer" key={item.label}>
            {item.label}
          </a>
        ))}
      </p>
    </div>
    <div className="row">
      <p className="muted">Location</p>
      <p>{profile.location}</p>
    </div>
    <p className="muted footer">
      © {new Date().getFullYear()} {profile.name}
    </p>
  </section>
);

export default Contact;
