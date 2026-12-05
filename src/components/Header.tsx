import { profile } from "../data/profile";
import { RoleId, roleIds, roles } from "../data/roles";
import "./Header.css";

const sections = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["about", "About"],
  ["contact", "Contact"],
];

interface HeaderProps {
  role: RoleId;
  onRoleChange: (role: RoleId) => void;
}

const Header = ({ role, onRoleChange }: HeaderProps) => (
  <header className="header">
    <div className="container header-inner glass">
      <a href="/" className="header-name">
        <span className="name-full">{profile.name}</span>
        <span className="name-short" aria-hidden="true">
          SD
        </span>
      </a>

      <nav className="header-nav" aria-label="Sections">
        {sections.map(([id, label]) => (
          <a href={`/#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <div className="role-switch" role="group" aria-label="Resume version">
          {roleIds.map((id) => (
            <button
              type="button"
              key={id}
              aria-pressed={id === role}
              onClick={() => onRoleChange(id)}
            >
              {roles[id].label}
            </button>
          ))}
        </div>
        <a
          className="header-resume"
          href={roles[role].resume}
          target="_blank"
          rel="noreferrer"
        >
          Resume <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </header>
);

export default Header;
