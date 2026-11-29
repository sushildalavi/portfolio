import { MdArrowOutward } from "react-icons/md";
import { publications } from "../data/publications";

const Publications = () => (
  <section className="page-section" id="publications">
    <h2>Publications &amp; IP</h2>
    {publications.map((item) => (
      <a
        className="row"
        key={item.id}
        href={item.link}
        target="_blank"
        rel="noreferrer"
      >
        <p className="muted">
          {item.venue} · {item.year}
        </p>
        <h3>
          {item.title} <MdArrowOutward />
        </h3>
      </a>
    ))}
  </section>
);

export default Publications;
