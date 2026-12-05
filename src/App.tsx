import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectPage from "./components/ProjectPage";
import { About, Contact, Experience } from "./components/Sections";
import Work from "./components/Work";
import { findStudiedProject } from "./data/projects";
import { useRole } from "./useRole";

/** Matches /projects/<slug> with or without the trailing slash. */
const projectSlug = () =>
  window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];

const NotFound = () => (
  <section className="container" style={{ paddingBlock: "var(--section)" }}>
    <p className="eyebrow">404</p>
    <h1 className="section-title">That page doesn't exist.</h1>
    <p className="muted" style={{ marginTop: 16 }}>
      <a className="link" href="/">
        Back to the home page
      </a>
    </p>
  </section>
);

const App = () => {
  const [role, setRole] = useRole();
  const slug = projectSlug();
  const project = slug ? findStudiedProject(slug) : undefined;
  const isHome = window.location.pathname === "/";

  useEffect(() => {
    if (project) document.title = `${project.title} — Sushil Dalavi`;
  }, [project]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header role={role} onRoleChange={setRole} />
      <main id="main">
        {project ? (
          <ProjectPage project={project} />
        ) : isHome ? (
          <>
            <Hero role={role} />
            <Work role={role} />
            <Experience role={role} />
            <About role={role} />
          </>
        ) : (
          <NotFound />
        )}
      </main>
      <Contact role={role} />
    </>
  );
};

export default App;
